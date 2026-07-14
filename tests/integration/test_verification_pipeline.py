import os
import json
import pytest
from datetime import datetime, timezone
from unittest.mock import AsyncMock, patch
from src.models.research import RawResearchRecord, EvidenceRecord
from src.verification.service import VerificationService
from src.verification.verifier import ClaimVerification
from src.research.extractor import ExtractedResearchData

@pytest.fixture
def temp_verified_dir(tmp_path):
    """
    Temporary directory for saving test verified outputs.
    """
    verified_dir = tmp_path / "verified"
    verified_dir.mkdir()
    return str(verified_dir)

@pytest.mark.anyio
@patch("src.verification.service.verify_claims")
@patch("src.research.search_client.search_client.execute_search")
@patch("src.research.retriever.retriever.fetch_page")
@patch("src.integrations.llm.llm_client.get_structured_completion")
async def test_full_verification_pipeline_with_retry(
    mock_llm_completion,
    mock_fetch_page,
    mock_execute_search,
    mock_verify_claims,
    temp_verified_dir
):
    # Set up first-pass record (contradictory: access is Self-serve, but blocker is Partner gating)
    raw_record = RawResearchRecord(
        id=84,
        app_name="Paygent Connect",
        category="Fintech",
        description="Payment gateway.",
        auth_methods=["API Key"],
        primary_auth="API Key",
        access_model="Self-serve",  # Inconsistent with partner gating blocker
        access_requirements="None",
        api_available=True,
        api_types=["REST"],
        api_breadth="Limited",
        api_summary="Transactions API.",
        mcp_status="None found",
        mcp_details=None,
        proposed_blocker="Partner gating",
        evidence=[
            EvidenceRecord(
                claim_type="access",
                claim="Gated NMI system",
                url="https://paygent.com",
                source_type="secondary_source",
                excerpt="Gated NMI system placeholder excerpt to pass validators."
            )
        ],
        uncertainties=[],
        research_notes=["Note."],
        source_count=1,
        official_source_count=0,
        research_timestamp=datetime.now(timezone.utc)
    )

    # 1. Setup verify_claims side effect to fail on first pass, but pass on second pass
    first_pass_claims = [
        ClaimVerification(claim_type="authentication", claim="Auth check", supported=True, confidence=0.8, reason="Verified API key", evidence_urls=["https://paygent.com"]),
        ClaimVerification(claim_type="access", claim="Access check", supported=False, confidence=0.3, reason="Access claim is weak/unverified", evidence_urls=[]),
        ClaimVerification(claim_type="api_surface", claim="API check", supported=True, confidence=0.8, reason="REST API verified", evidence_urls=["https://paygent.com"]),
        ClaimVerification(claim_type="mcp", claim="MCP check", supported=False, confidence=1.0, reason="No MCP server found", evidence_urls=[]),
        ClaimVerification(claim_type="blocker", claim="Blocker check", supported=True, confidence=0.8, reason="Blocker is partner gating", evidence_urls=["https://paygent.com"])
    ]
    second_pass_claims = [
        ClaimVerification(claim_type="authentication", claim="Auth check", supported=True, confidence=0.8, reason="Verified API key", evidence_urls=["https://paygent.com"]),
        ClaimVerification(claim_type="access", claim="Access check", supported=True, confidence=0.9, reason="Access is partner gated as verified by retry", evidence_urls=["https://paygent.com"]),
        ClaimVerification(claim_type="api_surface", claim="API check", supported=True, confidence=0.8, reason="REST API verified", evidence_urls=["https://paygent.com"]),
        ClaimVerification(claim_type="mcp", claim="MCP check", supported=False, confidence=1.0, reason="No MCP server found", evidence_urls=[]),
        ClaimVerification(claim_type="blocker", claim="Blocker check", supported=True, confidence=0.8, reason="Blocker is partner gating", evidence_urls=["https://paygent.com"])
    ]
    mock_verify_claims.side_effect = [first_pass_claims, second_pass_claims]

    # 2. Setup retry research and extraction mocks
    mock_execute_search.return_value = [{"title": "Paygent Partner Portal", "url": "https://nmi.com/partners"}]
    
    mock_fetch_page.return_value = {
        "url": "https://nmi.com/partners",
        "status": 200,
        "content": "<html><h1>Partners Program</h1><p>Our payment gateway requires custom partner onboarding and underwriting. Paid plan and reseller relationship required. This is additional test string content designed to increase the size of the fetched page content to exceed the two hundred character threshold, preventing the verification service from triggering the browser rendering fallback.</p></html>"
    }

    mock_llm_completion.return_value = ExtractedResearchData(
        description="An NMI-powered gateway.",
        auth_methods=["API Key"],
        primary_auth="API Key",
        access_model="Partner-gated",  # Corrected value
        access_requirements="Underwriting needed.",
        api_available=True,
        api_types=["REST"],
        api_breadth="Limited",
        api_summary="Payment wrapper.",
        mcp_status="None found",
        mcp_details=None,
        proposed_blocker="Partner gating",
        evidence=[
            EvidenceRecord(
                claim_type="access",
                claim="Gated partner onboarding",
                url="https://nmi.com/partners",
                source_type="official_developer_docs",
                source_title="Partners Program",
                excerpt="Our payment gateway requires custom partner onboarding"
            )
        ],
        uncertainties=[],
        research_notes=["Resolved via retry."]
    )

    # 3. Execute verification service
    service = VerificationService(verified_dir=temp_verified_dir)
    verified_record = await service.verify_app(raw_record, max_retries=1)

    # 4. Asserts
    # Verifies that it retried exactly once
    assert verified_record.retry_count == 1
    # Verifies the access model was corrected to Partner-gated
    assert verified_record.access_model == "Partner-gated"
    # Verifies that buildability maps to Blocked (due to Partner-gated)
    assert verified_record.buildability == "Blocked"
    # Verifies changes are tracked in first_pass_changes
    assert len(verified_record.first_pass_changes) >= 1
    changes = [json.loads(c) for c in verified_record.first_pass_changes]
    access_change = next(c for c in changes if c["field"] == "access_model")
    assert access_change["first_pass"] == "Self-serve"
    assert access_change["final"] == "Partner-gated"

    # Verifies that output file exists on disk
    expected_filename = "084_paygent_connect.json"
    expected_path = os.path.join(temp_verified_dir, expected_filename)
    assert os.path.exists(expected_path)
