from datetime import datetime, timezone
import pytest
from pydantic import ValidationError
from src.models import InputApp, RawResearchRecord, EvidenceRecord, ClaimVerification, VerifiedAppRecord

def test_input_app_valid():
    app = InputApp(
        id=1,
        name="Salesforce",
        category="CRM and Sales",
        website_hint="salesforce.com"
    )
    assert app.id == 1
    assert app.name == "Salesforce"
    assert app.website_hint == "salesforce.com"

def test_input_app_frozen():
    app = InputApp(
        id=1,
        name="Salesforce",
        category="CRM and Sales",
        website_hint="salesforce.com"
    )
    with pytest.raises(ValidationError):
        # frozen=True should prevent assignment
        app.name = "Salesforce2"  # type: ignore

def test_evidence_record():
    ev = EvidenceRecord(
        claim_type="authentication",
        claim="OAuth2 is supported",
        url="https://example.com/docs",
        source_type="official_docs",
        source_title="Auth Documentation",
        excerpt="We support OAuth2 auth."
    )
    assert ev.claim_type == "authentication"
    assert ev.excerpt == "We support OAuth2 auth."

def test_raw_research_record_valid():
    raw = RawResearchRecord(
        id=1,
        app_name="Salesforce",
        category="CRM and Sales",
        description="A CRM tool.",
        auth_methods=["OAuth2", "API Key"],
        primary_auth="OAuth2",
        access_model="Self-serve",
        access_requirements="Sign up.",
        api_available=True,
        api_types=["REST", "SOAP"],
        api_breadth="Broad",
        api_summary="Broad API surface",
        mcp_status="None found",
        mcp_details=None,
        proposed_blocker=None,
        evidence=[],
        uncertainties=[],
        research_notes=[],
        source_count=5,
        official_source_count=3,
        research_timestamp=datetime.now(timezone.utc)
    )
    assert raw.app_name == "Salesforce"
    assert raw.primary_auth == "OAuth2"

def test_raw_research_record_invalid_enum():
    with pytest.raises(ValidationError) as excinfo:
        RawResearchRecord(
            id=1,
            app_name="Salesforce",
            category="CRM and Sales",
            description="A CRM tool.",
            auth_methods=["OAuth3"], # Invalid
            primary_auth="OAuth2",
            access_model="Self-serve",
            access_requirements="Sign up.",
            api_available=True,
            api_types=["REST"],
            api_breadth="Broad",
            api_summary="Broad API surface",
            mcp_status="None found",
            mcp_details=None,
            proposed_blocker=None,
            evidence=[],
            uncertainties=[],
            research_notes=[],
            source_count=5,
            official_source_count=3,
            research_timestamp=datetime.now(timezone.utc)
        )
    assert "Invalid auth method: OAuth3" in str(excinfo.value)

def test_verified_app_record_valid():
    raw_data = {
        "id": 1,
        "app_name": "Salesforce",
        "category": "CRM and Sales",
        "description": "A CRM tool.",
        "auth_methods": ["OAuth2"],
        "primary_auth": "OAuth2",
        "access_model": "Self-serve",
        "access_requirements": "Sign up.",
        "api_available": True,
        "api_types": ["REST"],
        "api_breadth": "Broad",
        "api_summary": "Broad API surface",
        "mcp_status": "None found",
        "mcp_details": None,
        "proposed_blocker": None,
        "evidence": [],
        "uncertainties": [],
        "research_notes": [],
        "source_count": 5,
        "official_source_count": 3,
        "research_timestamp": datetime.now(timezone.utc)
    }
    
    verified = VerifiedAppRecord(
        **raw_data,
        buildability="Build Now",
        main_blocker=None,
        claim_verifications=[
            ClaimVerification(
                claim_type="authentication",
                claim="OAuth2 is supported",
                supported=True,
                confidence=0.95,
                reason="Supported.",
                evidence_urls=["https://example.com"]
            )
        ],
        confidence_score=95,
        confidence_level="High",
        verification_status="VERIFIED",
        retry_count=0,
        first_pass_changes=[],
        unresolved_issues=[],
        verified_at=datetime.now(timezone.utc)
    )
    assert verified.buildability == "Build Now"
    assert verified.confidence_score == 95
    assert len(verified.claim_verifications) == 1

