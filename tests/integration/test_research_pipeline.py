import os
import shutil
import pytest
from unittest.mock import AsyncMock, patch
from src.models import InputApp
from src.research.service import ResearchService, slugify
from src.research.extractor import ExtractedResearchData
from src.models.research import EvidenceRecord

@pytest.fixture
def temp_raw_dir(tmp_path):
    """
    Temporary directory for saving test research outputs.
    """
    temp_dir = tmp_path / "raw"
    temp_dir.mkdir()
    return str(temp_dir)

@pytest.mark.anyio
@patch("src.research.search_client.search_client.execute_search")
@patch("src.research.retriever.retriever.fetch_page")
@patch("src.integrations.llm.llm_client.get_structured_completion")
async def test_full_research_pipeline_orchestration(
    mock_llm_completion,
    mock_fetch_page,
    mock_execute_search,
    temp_raw_dir
):
    # 1. Setup mock returns
    mock_execute_search.return_value = [
        {"title": "Slack API Reference", "url": "https://api.slack.com/methods"},
        {"title": "Slack App Setup", "url": "https://api.slack.com/apps"}
    ]
    
    mock_fetch_page.return_value = {
        "url": "https://api.slack.com/methods",
        "status": 200,
        "content": "<html><h1>Slack Web API</h1><p>Our REST Web API supports OAuth2 tokens. This is some extra placeholder text to make sure the content length is at least two hundred characters long so that it doesn't trigger the browser fallback logic in our research service. Let's add some more detailed descriptions here.</p></html>"
    }

    mock_llm_completion.return_value = ExtractedResearchData(
        description="A channel-based messaging platform.",
        auth_methods=["OAuth2"],
        primary_auth="OAuth2",
        access_model="Self-serve",
        access_requirements="Developer portal sandbox setup.",
        api_available=True,
        api_types=["REST"],
        api_breadth="Broad",
        api_summary="Channels and messages endpoints.",
        mcp_status="Official",
        mcp_details="GitHub modelcontextprotocol/servers/slack",
        proposed_blocker="None significant",
        evidence=[
            EvidenceRecord(
                claim_type="authentication",
                claim="Supports OAuth2",
                url="https://api.slack.com/methods",
                source_type="official_developer_docs",
                source_title="Slack Web API",
                excerpt="REST Web API supports OAuth2 tokens"
            )
        ],
        uncertainties=[],
        research_notes=["Test note."]
    )

    # 2. Run service pipeline
    service = ResearchService(raw_dir=temp_raw_dir)
    app = InputApp(id=21, name="Slack", category="Messaging", website_hint="slack.com")
    
    record = await service.research_app(app, limit_sources=2)

    # 3. Verify object creation
    assert record.id == 21
    assert record.app_name == "Slack"
    assert record.primary_auth == "OAuth2"
    assert record.source_count == 2
    assert record.official_source_count == 2  # slack.com matches api.slack.com

    # 4. Verify file persistence on disk
    expected_filename = f"021_{slugify(app.name)}.json"
    expected_path = os.path.join(temp_raw_dir, expected_filename)
    
    assert os.path.exists(expected_path)
    with open(expected_path, "r") as f:
        saved_data = json_data = f.read()
        assert "Slack" in saved_data
        assert "OAuth2" in saved_data
