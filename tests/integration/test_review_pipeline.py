import os
import csv
import pytest
from unittest.mock import AsyncMock, patch
from datetime import datetime, timezone
from src.models import InputApp
from src.models.research import RawResearchRecord, EvidenceRecord
from src.verification.service import VerificationService
from src.verification.verifier import ClaimVerification
from src.review.queue_service import ReviewQueueService
from src.review.evaluator import generate_evaluation_csv

@pytest.fixture
def temp_review_pipeline_dir(tmp_path):
    """
    Creates temporary paths for verified, review, and csv files.
    """
    return {
        "verified": str(tmp_path / "verified"),
        "review": str(tmp_path / "review"),
        "csv": str(tmp_path / "evaluation.csv")
    }

@pytest.mark.anyio
@patch("src.verification.service.verify_claims")
@patch("src.research.search_client.search_client.execute_search")
@patch("src.research.retriever.retriever.fetch_page")
async def test_full_review_pipeline_flow(
    mock_fetch_page,
    mock_execute_search,
    mock_verify_claims,
    temp_review_pipeline_dir
):
    # Setup first-pass record (fails verification)
    raw_record = RawResearchRecord(
        id=99,
        app_name="EscalateApp",
        category="Test",
        description="Escalated app.",
        auth_methods=["Unclear"],
        primary_auth="Unclear",
        access_model="Unclear",
        access_requirements=None,
        api_available=None,
        api_types=[],
        api_breadth="None",
        api_summary=None,
        mcp_status="None found",
        mcp_details=None,
        proposed_blocker="Unclear documentation",
        evidence=[],
        uncertainties=["No docs found."],
        research_notes=["Test review queue."],
        source_count=0,
        official_source_count=0,
        research_timestamp=datetime.now(timezone.utc)
    )

    # 1. Setup verify_claims to fail (returns unsupported claims)
    mock_verify_claims.return_value = [
        ClaimVerification(claim_type="authentication", claim="Auth", supported=False, confidence=0.0, reason="No docs", evidence_urls=[]),
        ClaimVerification(claim_type="access", claim="Access", supported=False, confidence=0.0, reason="No docs", evidence_urls=[]),
        ClaimVerification(claim_type="api_surface", claim="API", supported=False, confidence=0.0, reason="No docs", evidence_urls=[]),
        ClaimVerification(claim_type="mcp", claim="MCP", supported=False, confidence=1.0, reason="No MCP", evidence_urls=[]),
        ClaimVerification(claim_type="blocker", claim="Blocker", supported=False, confidence=0.0, reason="No blocker info", evidence_urls=[])
    ]

    # 2. Run verification (with 0 retries to trigger quick failure)
    v_service = VerificationService(
        verified_dir=temp_review_pipeline_dir["verified"],
        raw_dir=temp_review_pipeline_dir["verified"]
    )
    verified_record = await v_service.verify_app(raw_record, max_retries=0)

    # Verify status is HUMAN_REVIEW_REQUIRED due to failed verification
    assert verified_record.verification_status == "HUMAN_REVIEW_REQUIRED"

    # 3. Process review queue entry
    q_service = ReviewQueueService(review_dir=temp_review_pipeline_dir["review"])
    queue_rec = q_service.process_queue_entry(verified_record)

    # Verify queue record is created and matches expectations
    assert queue_rec is not None
    assert queue_rec.app_id == 99
    assert "access_model" in queue_rec.fields
    
    # Assert JSON file is written to the review queue directory
    expected_json_path = os.path.join(temp_review_pipeline_dir["review"], "099_escalateapp.json")
    assert os.path.exists(expected_json_path)

    # 4. Generate evaluation CSV template
    csv_path = temp_review_pipeline_dir["csv"]
    generate_evaluation_csv([verified_record], filepath=csv_path)

    # Assert CSV file exists and has correct rows count
    assert os.path.exists(csv_path)
    with open(csv_path, "r") as f:
        reader = csv.reader(f)
        rows = list(reader)
        # Header + 5 fields = 6 rows
        assert len(rows) == 6
        # Check matching columns
        assert rows[1][0] == "99"
        assert rows[1][1] == "EscalateApp"
        assert rows[1][3] in ["auth_methods", "access_model", "api_available", "mcp_status", "proposed_blocker"]
