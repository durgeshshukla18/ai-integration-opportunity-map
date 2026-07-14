from src.models import InputApp

def build_queries(app: InputApp) -> list[dict]:
    """
    Formulates a list of purpose-specific, bounded queries for a given app.
    """
    name = app.name
    hint = app.website_hint
    queries = []

    # 1. API documentation query
    api_query = f"{name} official API documentation"
    if hint:
        api_query += f" site:{hint}"
    queries.append({"query": api_query, "purpose": "api"})

    # 2. Authentication query
    auth_query = f"{name} API authentication OAuth API key"
    if hint:
        auth_query += f" site:{hint}"
    queries.append({"query": auth_query, "purpose": "auth"})

    # 3. Access/Gating query
    access_query = f"{name} create developer credentials API access requirements"
    if hint:
        access_query += f" site:{hint}"
    queries.append({"query": access_query, "purpose": "access"})

    # 4. MCP Server query (searched independently without site gating to find community or main repo listings)
    mcp_query = f"{name} MCP server Model Context Protocol"
    queries.append({"query": mcp_query, "purpose": "mcp"})

    return queries
