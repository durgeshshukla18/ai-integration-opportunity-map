from config.enums import Buildability, AccessModel, APIBreadth

def classify_buildability(
    api_available: bool | None,
    api_breadth: str | APIBreadth,
    access_model: str | AccessModel
) -> tuple[Buildability, str]:
    """
    Deterministic buildability classification rules.
    Takes verified API facts and derives a Buildability verdict and a reason.
    """
    # Normalize inputs to string/enum values
    try:
        breadth = APIBreadth(api_breadth)
    except ValueError:
        breadth = APIBreadth.UNCLEAR

    try:
        access = AccessModel(access_model)
    except ValueError:
        access = AccessModel.UNCLEAR

    # 1. Blocked Cases
    if api_available is False:
        return Buildability.BLOCKED, "No meaningful public API found."

    if breadth == APIBreadth.NONE:
        return Buildability.BLOCKED, "No meaningful API surface (breadth is None)."

    if access in {AccessModel.PARTNER_GATED, AccessModel.CONTACT_SALES}:
        return Buildability.BLOCKED, f"Access is gated requiring outreach or partnership: {access.value}."

    # 2. Build with Constraints Cases
    if access in {
        AccessModel.PAID_PLAN_REQUIRED,
        AccessModel.ADMIN_APPROVAL_REQUIRED,
        AccessModel.APPLICATION_APPROVAL_REQUIRED
    }:
        return Buildability.BUILD_WITH_CONSTRAINTS, f"Access is gated: {access.value}."

    if api_available is True and breadth == APIBreadth.LIMITED and access == AccessModel.SELF_SERVE:
        return Buildability.BUILD_WITH_CONSTRAINTS, "API exists and is self-serve, but breadth is Limited."

    # 3. Build Now Cases
    if api_available is True and breadth in {APIBreadth.BROAD, APIBreadth.MODERATE} and access == AccessModel.SELF_SERVE:
        return Buildability.BUILD_NOW, f"Self-serve access to a {breadth.value} API."

    # 4. Unclear Cases (default fallback)
    return Buildability.UNCLEAR, "Insufficient or contradictory evidence to determine buildability."
