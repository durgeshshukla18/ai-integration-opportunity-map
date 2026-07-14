from config.enums import ConfidenceLevel

def calculate_confidence(
    official_source_count: int,
    auth_verified: bool,
    access_verified: bool,
    api_verified: bool,
    mcp_checked: bool,
    no_contradictions: bool,
    validation_passed: bool
) -> tuple[int, ConfidenceLevel]:
    """
    Deterministic confidence score and level calculation.
    """
    score = 0

    # 1. Official source coverage (20 points if count > 0)
    if official_source_count > 0:
        score += 20

    # 2. Authentication verified (15 points)
    if auth_verified:
        score += 15

    # 3. Access verified (20 points)
    if access_verified:
        score += 20

    # 4. API surface verified (15 points)
    if api_verified:
        score += 15

    # 5. MCP check completed (10 points)
    if mcp_checked:
        score += 10

    # 6. No unresolved contradictions (10 points)
    if no_contradictions:
        score += 10

    # 7. Deterministic validation passed (10 points)
    if validation_passed:
        score += 10

    # Map to level
    if score >= 85:
        level = ConfidenceLevel.HIGH
    elif score >= 60:
        level = ConfidenceLevel.MEDIUM
    else:
        level = ConfidenceLevel.LOW

    return score, level
