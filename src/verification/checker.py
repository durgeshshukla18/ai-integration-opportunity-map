import re
from src.models.research import RawResearchRecord

def check_deterministic_consistency(record: RawResearchRecord) -> dict:
    """
    Executes programmatic validation rules and logical consistency checks on a RawResearchRecord.
    """
    violations = []
    warnings = []
    retry_fields = []
    schema_valid = True

    # 1. URL pattern validation for evidence records
    for i, ev in enumerate(record.evidence):
        url = ev.url
        if not url:
            violations.append(f"Evidence[{i}] has an empty URL.")
            schema_valid = False
        elif not re.match(r"^https?://[^\s/$.?#].[^\s]*$", url, re.IGNORECASE):
            violations.append(f"Evidence[{i}] has an structurally invalid URL: '{url}'")
            schema_valid = False

    # 2. Logical consistency checks
    # API availability logic
    if record.api_available is False or record.api_available is None:
        if record.api_breadth not in ["None", "Unclear"]:
            violations.append(
                f"API is marked unavailable/unclear, but api_breadth is set to '{record.api_breadth}'"
            )
        if len(record.api_types) > 0:
            violations.append(
                f"API is marked unavailable/unclear, but api_types lists protocols: {record.api_types}"
            )
            retry_fields.append("api_available")

    # Access model and proposed blockers logic
    if record.access_model == "Self-serve":
        if record.proposed_blocker not in ["None significant", "Unclear documentation", None]:
            violations.append(
                f"Access is marked 'Self-serve', but proposed_blocker is set to '{record.proposed_blocker}'"
            )
            retry_fields.append("access_model")

    # MCP status verification
    if record.mcp_status in ["Official", "Community"]:
        if not record.mcp_details:
            warnings.append(
                f"MCP status is '{record.mcp_status}', but mcp_details field is empty."
            )
            retry_fields.append("mcp_status")

    # No evidence warning
    if not record.evidence:
        warnings.append("No evidence records provided in the research result.")
        retry_fields.extend(["auth_methods", "access_model", "api_available"])

    # Unique retry fields
    retry_fields = list(set(retry_fields))

    return {
        "schema_valid": schema_valid,
        "rule_violations": violations,
        "warnings": warnings,
        "retry_fields": retry_fields
    }
