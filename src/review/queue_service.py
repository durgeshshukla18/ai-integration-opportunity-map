import os
import json
import logging
from src.models.verification import VerifiedAppRecord
from src.models.review import ReviewQueueRecord
from src.research.service import slugify
from config.enums import VerificationStatus

logger = logging.getLogger("review.queue_service")

class ReviewQueueService:
    def __init__(self, review_dir: str = "data/review"):
        self.review_dir = review_dir
        os.makedirs(self.review_dir, exist_ok=True)

    def process_queue_entry(self, record: VerifiedAppRecord) -> ReviewQueueRecord | None:
        """
        Evaluates a VerifiedAppRecord, escalates it to the review queue if needed,
        and atomically writes the queue record file to data/review.
        """
        # Triggers for queue entry
        needs_review = (
            record.verification_status == VerificationStatus.HUMAN_REVIEW_REQUIRED.value
            or record.confidence_score < 60
            or len(record.unresolved_issues) > 0
        )

        if not needs_review:
            logger.info(f"App {record.id}: {record.app_name} passed verification. Bypassing review queue.")
            return None

        # Build list of reasons
        reasons = []
        if record.verification_status == VerificationStatus.HUMAN_REVIEW_REQUIRED.value:
            reasons.append("Verification status is HUMAN_REVIEW_REQUIRED")
        if record.confidence_score < 60:
            reasons.append(f"Low confidence score: {record.confidence_score}")
        for issue in record.unresolved_issues:
            reasons.append(f"Unresolved issue: {issue}")

        # Determine flagged fields
        flagged_fields = []
        for issue in record.unresolved_issues:
            # simple string match helper to find which fields are failed
            for field in ["access_model", "auth_methods", "primary_auth", "api_available", "api_breadth", "mcp_status", "proposed_blocker"]:
                if field in issue.lower() and field not in flagged_fields:
                    flagged_fields.append(field)
                    
        # Fallback if no specific fields matched
        if not flagged_fields:
            flagged_fields = ["access_model", "auth_methods", "api_available"]

        # Collect current values for flagged fields
        current_values = {}
        for f in flagged_fields:
            val = getattr(record, f, None)
            if isinstance(val, list):
                current_values[f] = ", ".join(val)
            else:
                current_values[f] = str(val) if val is not None else None

        # Get list of source URLs
        urls = [ev.url for ev in record.evidence]

        queue_record = ReviewQueueRecord(
            app_id=record.id,
            app_name=record.app_name,
            fields=flagged_fields,
            reasons=reasons,
            current_values=current_values,
            suggested_sources=list(set(urls))
        )

        # Write atomically
        self.save_queue_record(queue_record)
        return queue_record

    def save_queue_record(self, record: ReviewQueueRecord):
        """
        Saves ReviewQueueRecord atomically.
        """
        filename = f"{record.app_id:03d}_{slugify(record.app_name)}.json"
        final_path = os.path.join(self.review_dir, filename)
        temp_path = final_path + ".tmp"

        with open(temp_path, "w") as f:
            f.write(record.model_dump_json(indent=2))

        try:
            with open(temp_path, "r") as f:
                json.load(f)
        except Exception as e:
            if os.path.exists(temp_path):
                os.remove(temp_path)
            raise ValueError(f"Failed to validate serialized ReviewQueueRecord JSON: {str(e)}")

        os.replace(temp_path, final_path)
        logger.info(f"Atomically saved review queue record to: {final_path}")

review_queue_service = ReviewQueueService()
