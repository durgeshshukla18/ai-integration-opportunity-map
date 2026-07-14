from src.models.research import RawResearchRecord, EvidenceRecord
from src.verification.checker import check_deterministic_consistency
from src.verification.contradiction import detect_contradictions
from src.verification.retry import plan_retry
from datetime import datetime, timezone

def test_checker_valid_record():
    record = RawResearchRecord(
        id=1,
        app_name="Slack",
        category="Chat",
        description="Messaging app",
        auth_methods=["OAuth2"],
        primary_auth="OAuth2",
        access_model="Self-serve",
        access_requirements="None",
        api_available=True,
        api_types=["REST"],
        api_breadth="Broad",
        api_summary="Channels, chat",
        mcp_status="Official",
        mcp_details="github.com/modelcontextprotocol/servers",
        proposed_blocker="None significant",
        evidence=[
            EvidenceRecord(
                claim_type="authentication",
                claim="OAuth2 supported",
                url="https://api.slack.com",
                source_type="official_developer_docs"
            )
        ],
        uncertainties=[],
        research_notes=["Notes."],
        source_count=1,
        official_source_count=1,
        research_timestamp=datetime.now(timezone.utc)
    )
    
    results = check_deterministic_consistency(record)
    assert results["schema_valid"] is True
    assert len(results["rule_violations"]) == 0
    assert len(results["warnings"]) == 0

def test_checker_api_inconsistency():
    record = RawResearchRecord(
        id=1,
        app_name="GatedApp",
        category="Test",
        description="App",
        auth_methods=["Token"],
        primary_auth="Token",
        access_model="Self-serve",
        access_requirements="None",
        api_available=False,  # API is marked unavailable
        api_types=["REST"],   # But protocols are specified
        api_breadth="Broad",  # And breadth is Broad
        api_summary="Summary",
        mcp_status="None found",
        mcp_details=None,
        proposed_blocker="No public API",
        evidence=[
            EvidenceRecord(
                claim_type="access",
                claim="No API key registration possible",
                url="https://gated.com/signup",
                source_type="official_help_center"
            )
        ],
        uncertainties=[],
        research_notes=[],
        source_count=1,
        official_source_count=1,
        research_timestamp=datetime.now(timezone.utc)
    )
    
    results = check_deterministic_consistency(record)
    assert len(results["rule_violations"]) > 0
    assert "api_breadth" in results["rule_violations"][0]
    assert "api_available" in results["retry_fields"]

def test_checker_invalid_url():
    record = RawResearchRecord(
        id=1,
        app_name="BadUrlApp",
        category="Test",
        description="App",
        auth_methods=["API Key"],
        primary_auth="API Key",
        access_model="Self-serve",
        access_requirements="None",
        api_available=True,
        api_types=["REST"],
        api_breadth="Limited",
        api_summary=None,
        mcp_status="None found",
        mcp_details=None,
        proposed_blocker="None significant",
        evidence=[
            EvidenceRecord(
                claim_type="authentication",
                claim="Requires API Key",
                url="invalid-url-string",  # Invalid URL pattern
                source_type="official_developer_docs"
            )
        ],
        uncertainties=[],
        research_notes=[],
        source_count=1,
        official_source_count=1,
        research_timestamp=datetime.now(timezone.utc)
    )
    
    results = check_deterministic_consistency(record)
    assert results["schema_valid"] is False
    assert any("invalid URL" in v for v in results["rule_violations"])

def test_detect_contradictions():
    record = RawResearchRecord(
        id=1,
        app_name="ConflictApp",
        category="Test",
        description="App",
        auth_methods=["API Key"],
        primary_auth="API Key",
        access_model="Partner-gated",  # Gated access model
        access_requirements="Partner onboarding",
        api_available=True,
        api_types=["REST"],
        api_breadth="Broad",
        api_summary="Query data",
        mcp_status="None found",
        mcp_details=None,
        proposed_blocker="None significant",  # Contradicting blocker
        evidence=[],
        uncertainties=[],
        research_notes=[],
        source_count=1,
        official_source_count=1,
        research_timestamp=datetime.now(timezone.utc)
    )
    
    conflict_results = detect_contradictions(record)
    assert conflict_results["has_conflict"] is True
    assert "access_model" in conflict_results["fields"]
    assert "proposed_blocker" in conflict_results["fields"]
    assert conflict_results["recommended_action"] == "TARGETED_RETRY"

def test_plan_retry():
    record = RawResearchRecord(
        id=1,
        app_name="Salesforce",
        category="CRM",
        description="CRM",
        auth_methods=["OAuth2"],
        primary_auth="OAuth2",
        access_model="Paid plan required",
        access_requirements="Enterprise subscription needed.",
        api_available=True,
        api_types=["REST"],
        api_breadth="Broad",
        api_summary="Standard records",
        mcp_status="Official",
        mcp_details="github.com/salesforce/mcp",
        proposed_blocker="Paid-plan requirement",
        evidence=[],
        uncertainties=[],
        research_notes=[],
        source_count=1,
        official_source_count=1,
        research_timestamp=datetime.now(timezone.utc)
    )
    
    queries = plan_retry(record, ["access_model", "mcp_status"])
    assert len(queries) > 0
    # Queries should contain the app name and specific target words
    assert any("Salesforce" in q for q in queries)
    assert any("partner approval" in q or "developer account" in q for q in queries)
    assert any("Model Context Protocol" in q or "mcp server" in q for q in queries)
