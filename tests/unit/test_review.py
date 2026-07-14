import os
import csv
import json
import pytest
from datetime import datetime, timezone
from src.models.verification import VerifiedAppRecord, ClaimVerification
from src.models.research import EvidenceRecord
from src.review.queue_service import ReviewQueueService
from src.review.evaluator import generate_evaluation_csv
from config.enums import VerificationStatus

@pytest.fixture
def temp_review_dirs(tmp_path):
    review_dir = tmp_path / "review"
    review_dir.mkdir()
    return str(review_dir)

def test_queue_service_bypass(temp_review_dirs):
    # Setup a perfectly verified record (VERIFIED status, 100 score, no issues)
    record = VerifiedAppRecord(
        id=1,
        app_name="PerfectApp",
        category="Test",
        description="Desc",
        auth_methods=["API Key"],
        primary_auth="API Key",
        access_model="Self-serve",
        access_requirements="None",
        api_available=True,
        api_types=["REST"],
        api_breadth="Broad",
        api_summary="API",
        mcp_status="None found",
        mcp_details=None,
        proposed_blocker="None significant",
        evidence=[],
        uncertainties=[],
        research_notes=[],
        source_count=1,
        official_source_count=1,
        research_timestamp=datetime.now(timezone.utc),
        buildability="Build Now",
        main_blocker=None,
        claim_verifications=[],
        confidence_score=100,
        confidence_level="High",
        verification_status=VerificationStatus.VERIFIED.value,
        retry_count=0,
        first_pass_changes=[],
        unresolved_issues=[],
        verified_at=datetime.now(timezone.utc)
    )

    service = ReviewQueueService(review_dir=temp_review_dirs)
    queue_rec = service.process_queue_entry(record)
    
    assert queue_rec is None
    # No file should be created
    assert len(os.listdir(temp_review_dirs)) == 0

def test_queue_service_escalate(temp_review_dirs):
    # Setup a record requiring review (HUMAN_REVIEW_REQUIRED, unresolved issues)
    record = VerifiedAppRecord(
        id=2,
        app_name="WeakApp",
        category="Test",
        description="Desc",
        auth_methods=["API Key"],
        primary_auth="API Key",
        access_model="Self-serve",
        access_requirements="None",
        api_available=True,
        api_types=["REST"],
        api_breadth="Broad",
        api_summary="API",
        mcp_status="None found",
        mcp_details=None,
        proposed_blocker="None significant",
        evidence=[
            EvidenceRecord(
                claim_type="access",
                claim="Claim details",
                url="https://test.com",
                source_type="secondary_source"
            )
        ],
        uncertainties=[],
        research_notes=[],
        source_count=1,
        official_source_count=0,
        research_timestamp=datetime.now(timezone.utc),
        buildability="Build Now",
        main_blocker=None,
        claim_verifications=[],
        confidence_score=45,  # low confidence
        confidence_level="Low",
        verification_status=VerificationStatus.HUMAN_REVIEW_REQUIRED.value,
        retry_count=1,
        first_pass_changes=[],
        unresolved_issues=["Validation check for access_model failed."],
        verified_at=datetime.now(timezone.utc)
    )

    service = ReviewQueueService(review_dir=temp_review_dirs)
    queue_rec = service.process_queue_entry(record)
    
    assert queue_rec is not None
    assert queue_rec.app_id == 2
    assert "access_model" in queue_rec.fields
    assert any("Low confidence" in r or "HUMAN_REVIEW_REQUIRED" in r for r in queue_rec.reasons)
    assert "https://test.com" in queue_rec.suggested_sources
    
    # Assert that file is created on disk
    expected_filename = "002_weakapp.json"
    assert expected_filename in os.listdir(temp_review_dirs)

def test_generate_evaluation_csv(tmp_path):
    csv_file = str(tmp_path / "evaluation.csv")
    
    # Setup list of records
    record = VerifiedAppRecord(
        id=10,
        app_name="AppTen",
        category="Test",
        description="Desc",
        auth_methods=["OAuth2"],
        primary_auth="OAuth2",
        access_model="Paid plan required",
        access_requirements="Enterprise subscription.",
        api_available=True,
        api_types=["REST"],
        api_breadth="Broad",
        api_summary="Query data",
        mcp_status="Official",
        mcp_details="github.com/mcp",
        proposed_blocker="Paid-plan requirement",
        evidence=[
            EvidenceRecord(
                claim_type="access",
                claim="Pricing plan gated",
                url="https://pricing.appten.com",
                source_type="official_help_center"
            )
        ],
        uncertainties=[],
        research_notes=[],
        source_count=1,
        official_source_count=1,
        research_timestamp=datetime.now(timezone.utc),
        buildability="Build with Constraints",
        main_blocker="Paid-plan requirement",
        claim_verifications=[],
        confidence_score=95,
        confidence_level="High",
        verification_status=VerificationStatus.VERIFIED.value,
        retry_count=1,
        first_pass_changes=[
            '{"field": "access_model", "first_pass": "Self-serve", "final": "Paid plan required", "reason": "Retry resolved"}'
        ],
        unresolved_issues=[],
        verified_at=datetime.now(timezone.utc)
    )

    generate_evaluation_csv([record], filepath=csv_file)
    
    assert os.path.exists(csv_file)
    
    with open(csv_file, "r") as f:
        reader = csv.reader(f)
        rows = list(reader)
        
        # Expect header + 5 fields = 6 rows
        assert len(rows) == 6
        
        # Verify header structure
        assert rows[0][0] == "app_id"
        assert rows[0][3] == "field"
        assert rows[0][4] == "first_pass_value"
        assert rows[0][5] == "final_pipeline_value"
        assert rows[0][6] == "human_value" # empty
        
        # Verify values for access_model row (which changed from Self-serve to Paid plan required)
        access_row = next(r for r in rows if r[3] == "access_model")
        assert access_row[0] == "10"
        assert access_row[1] == "AppTen"
        assert access_row[4] == "Self-serve" # first pass
        assert access_row[5] == "Paid plan required" # final
        assert access_row[6] == "" # empty placeholder
        assert access_row[10] == "https://pricing.appten.com" # evidence url
