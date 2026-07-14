from config.enums import ConfidenceLevel
from config.confidence_rules import calculate_confidence

def test_confidence_perfect_score():
    score, level = calculate_confidence(
        official_source_count=1,
        auth_verified=True,
        access_verified=True,
        api_verified=True,
        mcp_checked=True,
        no_contradictions=True,
        validation_passed=True
    )
    assert score == 100
    assert level == ConfidenceLevel.HIGH

def test_confidence_no_official_sources():
    score, level = calculate_confidence(
        official_source_count=0, # -20
        auth_verified=True,
        access_verified=True,
        api_verified=True,
        mcp_checked=True,
        no_contradictions=True,
        validation_passed=True
    )
    assert score == 80
    assert level == ConfidenceLevel.MEDIUM

def test_confidence_minimum_score():
    score, level = calculate_confidence(
        official_source_count=0,
        auth_verified=False,
        access_verified=False,
        api_verified=False,
        mcp_checked=False,
        no_contradictions=False,
        validation_passed=False
    )
    assert score == 0
    assert level == ConfidenceLevel.LOW

def test_confidence_boundary_high():
    # We want to test a score of exactly 85 (e.g. 100 - 15 for auth not verified = 85)
    score, level = calculate_confidence(
        official_source_count=1,
        auth_verified=False, # -15
        access_verified=True,
        api_verified=True,
        mcp_checked=True,
        no_contradictions=True,
        validation_passed=True
    )
    assert score == 85
    assert level == ConfidenceLevel.HIGH

def test_confidence_boundary_medium_high():
    # Test a score of 80 (e.g. 100 - 20 for access not verified = 80)
    score, level = calculate_confidence(
        official_source_count=1,
        auth_verified=True,
        access_verified=False, # -20
        api_verified=True,
        mcp_checked=True,
        no_contradictions=True,
        validation_passed=True
    )
    assert score == 80
    assert level == ConfidenceLevel.MEDIUM

def test_confidence_boundary_medium_low():
    # Test a score of exactly 60
    # access verified (20) + api verified (15) + mcp checked (10) + no contradictions (10) + validation passed (10) = 65 (medium)
    # let's get exactly 60: official (20) + auth (15) + access (20) + validation (10) = 65.
    # What about official (20) + access (20) + mcp (10) + validation (10) = 60?
    score, level = calculate_confidence(
        official_source_count=1, # 20
        auth_verified=False,
        access_verified=True, # 20
        api_verified=False,
        mcp_checked=True, # 10
        no_contradictions=False,
        validation_passed=True # 10
    )
    assert score == 60
    assert level == ConfidenceLevel.MEDIUM

def test_confidence_boundary_low():
    # Test a score of 55 (e.g. official (20) + auth (15) + access (20) = 55)
    score, level = calculate_confidence(
        official_source_count=1, # 20
        auth_verified=True, # 15
        access_verified=True, # 20
        api_verified=False,
        mcp_checked=False,
        no_contradictions=False,
        validation_passed=False
    )
    assert score == 55
    assert level == ConfidenceLevel.LOW
