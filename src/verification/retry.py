from src.models.research import RawResearchRecord

def plan_retry(record: RawResearchRecord, failed_fields: list[str]) -> list[str]:
    """
    Formulates narrow, targeted search queries to resolve specific unverified or contradictory fields.
    """
    queries = []
    name = record.app_name

    for field in failed_fields:
        if field in ["access_model", "access_requirements"]:
            queries.append(f"{name} API credential registration developer account costs")
            queries.append(f"{name} API access requirements partner approval")
        elif field in ["auth_methods", "primary_auth"]:
            queries.append(f"{name} API authentication token type OAuth2 API Key")
        elif field in ["api_available", "api_breadth", "api_types"]:
            queries.append(f"{name} official developer API reference documentation endpoints")
        elif field in ["mcp_status"]:
            queries.append(f"{name} Model Context Protocol MCP server github npm")
        elif field in ["proposed_blocker"]:
            queries.append(f"{name} API access restrictions integration blocker")

    # Deduplicate queries and return at most 3 targeted queries to keep it bounded
    unique_queries = []
    for q in queries:
        if q not in unique_queries:
            unique_queries.append(q)
            
    return unique_queries[:3]
