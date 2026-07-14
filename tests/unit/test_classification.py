from config.enums import Buildability, AccessModel, APIBreadth
from config.classification_rules import classify_buildability

def test_classify_api_unavailable():
    verdict, reason = classify_buildability(api_available=False, api_breadth=APIBreadth.BROAD, access_model=AccessModel.SELF_SERVE)
    assert verdict == Buildability.BLOCKED
    assert "No meaningful public API found" in reason

def test_classify_breadth_none():
    verdict, reason = classify_buildability(api_available=True, api_breadth=APIBreadth.NONE, access_model=AccessModel.SELF_SERVE)
    assert verdict == Buildability.BLOCKED
    assert "breadth is None" in reason

def test_classify_partner_gated():
    verdict, reason = classify_buildability(api_available=True, api_breadth=APIBreadth.BROAD, access_model=AccessModel.PARTNER_GATED)
    assert verdict == Buildability.BLOCKED
    assert "outreach or partnership" in reason

def test_classify_contact_sales():
    verdict, reason = classify_buildability(api_available=True, api_breadth=APIBreadth.BROAD, access_model=AccessModel.CONTACT_SALES)
    assert verdict == Buildability.BLOCKED
    assert "outreach or partnership" in reason

def test_classify_paid_plan():
    verdict, reason = classify_buildability(api_available=True, api_breadth=APIBreadth.BROAD, access_model=AccessModel.PAID_PLAN_REQUIRED)
    assert verdict == Buildability.BUILD_WITH_CONSTRAINTS
    assert "gated" in reason

def test_classify_admin_approval():
    verdict, reason = classify_buildability(api_available=True, api_breadth=APIBreadth.BROAD, access_model=AccessModel.ADMIN_APPROVAL_REQUIRED)
    assert verdict == Buildability.BUILD_WITH_CONSTRAINTS
    assert "gated" in reason

def test_classify_application_approval():
    verdict, reason = classify_buildability(api_available=True, api_breadth=APIBreadth.BROAD, access_model=AccessModel.APPLICATION_APPROVAL_REQUIRED)
    assert verdict == Buildability.BUILD_WITH_CONSTRAINTS
    assert "gated" in reason

def test_classify_limited_self_serve():
    verdict, reason = classify_buildability(api_available=True, api_breadth=APIBreadth.LIMITED, access_model=AccessModel.SELF_SERVE)
    assert verdict == Buildability.BUILD_WITH_CONSTRAINTS
    assert "breadth is Limited" in reason

def test_classify_build_now_broad():
    verdict, reason = classify_buildability(api_available=True, api_breadth=APIBreadth.BROAD, access_model=AccessModel.SELF_SERVE)
    assert verdict == Buildability.BUILD_NOW
    assert "Self-serve access" in reason

def test_classify_build_now_moderate():
    verdict, reason = classify_buildability(api_available=True, api_breadth=APIBreadth.MODERATE, access_model=AccessModel.SELF_SERVE)
    assert verdict == Buildability.BUILD_NOW
    assert "Self-serve access" in reason

def test_classify_unclear():
    verdict, reason = classify_buildability(api_available=True, api_breadth=APIBreadth.UNCLEAR, access_model=AccessModel.UNCLEAR)
    assert verdict == Buildability.UNCLEAR
    assert "Insufficient or contradictory evidence" in reason
