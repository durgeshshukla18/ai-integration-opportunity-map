import json
import os
from src.models import VerifiedAppRecord
from config.classification_rules import classify_buildability
from config.confidence_rules import calculate_confidence

def test_calibration_fixtures_validation():
    # Load calibration fixture file
    fixture_path = os.path.join(os.path.dirname(__file__), "../fixtures/calibration_apps.json")
    with open(fixture_path, "r") as f:
        data = json.load(f)

    assert len(data) == 3

    for item in data:
        # 1. Verify schema contract validation (will raise if invalid)
        record = VerifiedAppRecord(**item)
        assert record.app_name in {"Slack", "Salesforce", "Paygent Connect"}

        # 2. Verify deterministic buildability rules
        derived_verdict, derived_reason = classify_buildability(
            api_available=record.api_available,
            api_breadth=record.api_breadth,
            access_model=record.access_model
        )
        assert derived_verdict.value == record.buildability

        # 3. Verify deterministic confidence scoring
        # Calculate flags from record
        auth_verified = any(c.claim_type == "authentication" and c.supported is True for c in record.claim_verifications)
        access_verified = any(c.claim_type == "access" and c.supported is True for c in record.claim_verifications)
        api_verified = any(c.claim_type == "api_surface" and c.supported is True for c in record.claim_verifications)
        mcp_checked = any(c.claim_type == "mcp" and c.supported is not None for c in record.claim_verifications)
        no_contradictions = len(record.unresolved_issues) == 0
        validation_passed = True # Deterministic validation passed by definition for loaded validated records

        derived_score, derived_level = calculate_confidence(
            official_source_count=record.official_source_count,
            auth_verified=auth_verified,
            access_verified=access_verified,
            api_verified=api_verified,
            mcp_checked=mcp_checked,
            no_contradictions=no_contradictions,
            validation_passed=validation_passed
        )
        assert derived_score == record.confidence_score
        assert derived_level.value == record.confidence_level
