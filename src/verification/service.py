import os
import json
import logging
from datetime import datetime, timezone
from src.models import InputApp
from src.models.research import RawResearchRecord
from src.models.verification import VerifiedAppRecord, ClaimVerification
from src.verification.checker import check_deterministic_consistency
from src.verification.verifier import verify_claims
from src.verification.contradiction import detect_contradictions
from src.verification.retry import plan_retry
from src.research.search_client import search_client
from src.research.retriever import retriever
from src.research.browser import fetch_with_browser
from src.research.content_processor import clean_html_content
from src.research.extractor import extract_research_data, ExtractedResearchData
from src.research.service import slugify
from config.confidence_rules import calculate_confidence
from config.classification_rules import classify_buildability
from config.enums import VerificationStatus

logger = logging.getLogger("verification.service")

class VerificationService:
    def __init__(self, verified_dir: str = "data/verified", raw_dir: str = "data/raw"):
        self.verified_dir = verified_dir
        self.raw_dir = raw_dir
        os.makedirs(self.verified_dir, exist_ok=True)

    async def verify_app(self, record: RawResearchRecord, max_retries: int = 2) -> VerifiedAppRecord:
        """
        Orchestrates full claim verification, contradiction checking, and targeted retries.
        """
        logger.info(f"Starting verification pipeline for App {record.id}: {record.app_name}")
        
        # Store original first-pass values to track changes
        first_pass_state = {
            "auth_methods": list(record.auth_methods),
            "primary_auth": record.primary_auth,
            "access_model": record.access_model,
            "access_requirements": record.access_requirements,
            "api_available": record.api_available,
            "api_types": list(record.api_types),
            "api_breadth": record.api_breadth,
            "api_summary": record.api_summary,
            "mcp_status": record.mcp_status,
            "mcp_details": record.mcp_details,
            "proposed_blocker": record.proposed_blocker
        }

        retry_count = 0
        first_pass_changes = []
        unresolved_issues = []
        claim_verifications = []

        # We keep all sources (original + new ones discovered during retries)
        # Note: In standard flow, we don't store full content in record.evidence, but we keep it in memory
        # to re-extract if we do a retry. We can reconstruct starting sources from the record evidence.
        reconstructed_sources = []
        for ev in record.evidence:
            reconstructed_sources.append({
                "url": ev.url,
                "title": ev.source_title,
                "content": ev.excerpt, # use excerpt as start content
                "is_official": "official" in ev.source_type
            })

        while True:
            # 1. Run Layer 1: Programmatic Checks
            check_results = check_deterministic_consistency(record)
            validation_passed = check_results["schema_valid"] and not check_results["rule_violations"]

            # 2. Run Layer 2: LLM Claim Verification
            claim_verifications = await verify_claims(record)

            # 3. Run Layer 3: Contradiction Detection
            contradiction_results = detect_contradictions(record)

            # 4. Identify failed fields that need retry
            failed_fields = list(check_results["retry_fields"])
            
            # Map failed verifications to retry candidate fields
            for cv in claim_verifications:
                if not cv.supported or cv.confidence < 0.7:
                    if cv.claim_type == "authentication":
                        failed_fields.extend(["auth_methods", "primary_auth"])
                    elif cv.claim_type == "access":
                        failed_fields.extend(["access_model", "access_requirements"])
                    elif cv.claim_type == "api_surface":
                        failed_fields.extend(["api_available", "api_breadth", "api_types"])
                    elif cv.claim_type == "mcp":
                        failed_fields.extend(["mcp_status", "mcp_details"])
                    elif cv.claim_type == "blocker":
                        failed_fields.extend(["proposed_blocker"])

            # Map contradictions to retry candidate fields
            if contradiction_results["has_conflict"]:
                failed_fields.extend(contradiction_results["fields"])

            # Clean failed fields
            failed_fields = list(set(failed_fields))

            # 5. Check if retries are needed and available
            if failed_fields and retry_count < max_retries:
                retry_count += 1
                logger.info(f"Targeted retry {retry_count}/{max_retries} for fields: {failed_fields}")
                
                # Plan and execute targeted retries
                retry_queries = plan_retry(record, failed_fields)
                new_sources = []
                
                for query in retry_queries:
                    search_results = await search_client.execute_search(query, limit=2)
                    for sr in search_results:
                        url = sr.get("url")
                        page_data = await retriever.fetch_page(url)
                        if not page_data or len(page_data.get("content", "")) < 200:
                            page_data = await fetch_with_browser(url)
                            
                        if page_data:
                            clean_text = clean_html_content(page_data["content"])
                            is_official = record.app_name.lower().replace(" ", "") in url.lower() # simple check
                            new_sources.append({
                                "url": url,
                                "title": sr.get("title", ""),
                                "content": clean_text,
                                "is_official": is_official
                            })
                
                # Combine original reconstructed sources with new retry sources
                reconstructed_sources.extend(new_sources)
                
                # Re-extract structure using combined evidence
                app = InputApp(id=record.id, name=record.app_name, category=record.category, website_hint=None)
                try:
                    updated_extracted = await extract_research_data(app, reconstructed_sources)
                    
                    # Update local record fields
                    record.description = updated_extracted.description
                    record.auth_methods = updated_extracted.auth_methods
                    record.primary_auth = updated_extracted.primary_auth
                    record.access_model = updated_extracted.access_model
                    record.access_requirements = updated_extracted.access_requirements
                    record.api_available = updated_extracted.api_available
                    record.api_types = updated_extracted.api_types
                    record.api_breadth = updated_extracted.api_breadth
                    record.api_summary = updated_extracted.api_summary
                    record.mcp_status = updated_extracted.mcp_status
                    record.mcp_details = updated_extracted.mcp_details
                    record.proposed_blocker = updated_extracted.proposed_blocker
                    record.evidence = updated_extracted.evidence
                    record.uncertainties = updated_extracted.uncertainties
                    record.research_notes = updated_extracted.research_notes
                    record.source_count = len(reconstructed_sources)
                    record.official_source_count = sum(1 for s in reconstructed_sources if s.get("is_official"))
                except Exception as ex:
                    logger.error(f"Re-extraction during retry failed: {str(ex)}")
                
                # Repeat loop to verify updated record
                continue
            else:
                # No retries left or no failed fields
                unresolved_issues.extend(check_results["rule_violations"])
                unresolved_issues.extend(contradiction_results["details"])
                for cv in claim_verifications:
                    if not cv.supported:
                        unresolved_issues.append(f"Claim verification failed for {cv.claim_type}: {cv.reason}")
                break

        # 6. Calculate programmatic confidence score
        auth_verified = any(cv.claim_type == "authentication" and cv.supported is True for cv in claim_verifications)
        access_verified = any(cv.claim_type == "access" and cv.supported is True for cv in claim_verifications)
        api_verified = any(cv.claim_type == "api_surface" and cv.supported is True for cv in claim_verifications)
        mcp_checked = any(cv.claim_type == "mcp" and cv.supported is not None for cv in claim_verifications)
        no_contradictions = not contradiction_results["has_conflict"]
        
        conf_score, conf_level = calculate_confidence(
            official_source_count=record.official_source_count,
            auth_verified=auth_verified,
            access_verified=access_verified,
            api_verified=api_verified,
            mcp_checked=mcp_checked,
            no_contradictions=no_contradictions,
            validation_passed=validation_passed
        )

        # 7. Classify final buildability
        buildability_verdict, verdict_reason = classify_buildability(
            api_available=record.api_available,
            api_breadth=record.api_breadth,
            access_model=record.access_model
        )

        # 8. Determine final verification status
        if conf_score >= 85 and validation_passed and no_contradictions:
            status = VerificationStatus.VERIFIED
        elif conf_score >= 60:
            status = VerificationStatus.VERIFIED_WITH_LIMITATIONS
        else:
            status = VerificationStatus.HUMAN_REVIEW_REQUIRED

        # Override to human review if there are severe violations or contradictions
        if unresolved_issues:
            status = VerificationStatus.HUMAN_REVIEW_REQUIRED

        # 9. Track final first-pass changes
        for field, original_val in first_pass_state.items():
            current_val = getattr(record, field)
            if current_val != original_val:
                change_record = {
                    "field": field,
                    "first_pass": original_val,
                    "final": current_val,
                    "reason": f"Resolved during targeted retries (retry count: {retry_count})."
                }
                first_pass_changes.append(json.dumps(change_record))

        # 10. Instantiate and finalize VerifiedAppRecord
        verified_record = VerifiedAppRecord(
            id=record.id,
            app_name=record.app_name,
            category=record.category,
            description=record.description,
            auth_methods=record.auth_methods,
            primary_auth=record.primary_auth,
            access_model=record.access_model,
            access_requirements=record.access_requirements,
            api_available=record.api_available,
            api_types=record.api_types,
            api_breadth=record.api_breadth,
            api_summary=record.api_summary,
            mcp_status=record.mcp_status,
            mcp_details=record.mcp_details,
            proposed_blocker=record.proposed_blocker,
            evidence=record.evidence,
            uncertainties=record.uncertainties,
            research_notes=record.research_notes,
            source_count=record.source_count,
            official_source_count=record.official_source_count,
            research_timestamp=record.research_timestamp,
            buildability=buildability_verdict.value,
            main_blocker=record.proposed_blocker if record.proposed_blocker != "None significant" else None,
            claim_verifications=claim_verifications,
            confidence_score=conf_score,
            confidence_level=conf_level.value,
            verification_status=status.value,
            retry_count=retry_count,
            first_pass_changes=first_pass_changes,
            unresolved_issues=unresolved_issues,
            verified_at=datetime.now(timezone.utc)
        )

        # 11. Write atomically to disk
        self.save_verified_record(verified_record)
        return verified_record

    def save_verified_record(self, record: VerifiedAppRecord):
        """
        Saves VerifiedAppRecord using atomic writes to prevent partial file writes.
        """
        filename = f"{record.id:03d}_{slugify(record.app_name)}.json"
        final_path = os.path.join(self.verified_dir, filename)
        temp_path = final_path + ".tmp"

        # Write to temp file
        with open(temp_path, "w") as f:
            f.write(record.model_dump_json(indent=2))

        # Validate that the temp file contains parsable JSON before renaming
        try:
            with open(temp_path, "r") as f:
                json.load(f)
        except Exception as e:
            if os.path.exists(temp_path):
                os.remove(temp_path)
            raise ValueError(f"Failed to validate serialized VerifiedAppRecord JSON: {str(e)}")

        # Atomically replace final file
        os.replace(temp_path, final_path)
        logger.info(f"Atomically saved verified research output to: {final_path}")

verification_service = VerificationService()
