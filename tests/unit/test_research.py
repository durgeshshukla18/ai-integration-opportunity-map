from src.models import InputApp
from src.research.query_builder import build_queries
from src.research.source_ranker import rank_sources, clean_url
from src.research.content_processor import clean_html_content

def test_build_queries_with_hint():
    app = InputApp(id=1, name="HubSpot", category="CRM", website_hint="hubspot.com")
    queries = build_queries(app)
    
    assert len(queries) == 4
    assert queries[0]["purpose"] == "api"
    assert "hubspot.com" in queries[0]["query"]
    assert "site:hubspot.com" in queries[0]["query"]
    assert "HubSpot" in queries[0]["query"]
    
    # MCP query should not be site-gated to allow finding open source community implementations
    assert queries[3]["purpose"] == "mcp"
    assert "site:hubspot.com" not in queries[3]["query"]

def test_build_queries_without_hint():
    app = InputApp(id=1, name="HubSpot", category="CRM", website_hint=None)
    queries = build_queries(app)
    
    assert len(queries) == 4
    for q in queries:
        assert "site:" not in q["query"]

def test_clean_url():
    assert clean_url("https://api.slack.com/methods/") == "https://api.slack.com/methods"
    assert clean_url("HTTPS://API.SLACK.COM/methods?query=1") == "https://api.slack.com/methods"

def test_rank_sources():
    results = [
        {"title": "Slack API Reference", "url": "https://api.slack.com/methods"},
        {"title": "G2 Review", "url": "https://www.g2.com/products/slack"},
        {"title": "Duplicate Slack API Reference", "url": "https://api.slack.com/methods/"}, # Duplicate
        {"title": "Slack Homepage", "url": "https://slack.com"},
        {"title": "Github MCP Server", "url": "https://github.com/modelcontextprotocol/servers"},
    ]
    
    ranked = rank_sources(results, website_hint="slack.com")
    
    # Expect 4 unique items after deduplication
    assert len(ranked) == 4
    
    # Slack API reference should be ranked first because it has official domain (slack.com) AND doc/developer subdomain/path (api.)
    assert ranked[0]["url"] == "https://api.slack.com/methods"
    
    # Slack homepage has official domain but no doc path, so it ranks high but lower than API docs
    assert ranked[1]["url"] == "https://slack.com"
    
    # G2 review should be penalized heavily and ranked last
    assert ranked[-1]["url"] == "https://www.g2.com/products/slack"

def test_clean_html_content():
    html = """
    <html>
      <head><title>Test Page</title></head>
      <body>
        <nav><a href="/home">Home</a></nav>
        <script>console.log("hello");</script>
        <style>body { color: red; }</style>
        <h1>Developer Guide</h1>
        <p>Slack API authentication utilizes OAuth2 tokens.</p>
        <footer>© 2026 Slack Inc.</footer>
      </body>
    </html>
    """
    cleaned = clean_html_content(html)
    
    # Script, style, nav, and footer must be removed
    assert "Home" not in cleaned
    assert "console.log" not in cleaned
    assert "Slack Inc" not in cleaned
    
    # Target text should be cleanly extracted
    assert "Developer Guide" in cleaned
    assert "Slack API authentication utilizes OAuth2 tokens." in cleaned
