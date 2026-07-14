import os
import json
import pytest
from unittest.mock import AsyncMock, MagicMock, patch
from src.cli import run_batch_pipeline
from src.models.research import RawResearchRecord
from src.models.verification import VerifiedAppRecord
from src.integrations.composio import ComposioCoverage
from datetime import datetime, timezone

@pytest.fixture
def temp_cli_pipeline_dirs(tmp_path):
    """
    Creates temporary paths for testing batch execution.
    """
    input_file = tmp_path / "apps.json"
    
    # Write mock input apps array
    apps_data = [
        {"id": 1, "name": "AppOne", "category": "Sales", "website_hint": "one.com"},
        {"id": 2, "name": "AppTwo", "category": "Support", "website_hint": "two.com"}
    ]
    with open(input_file, "w") as f:
        json.dump(apps_data, f)
        
    return {
        "input": str(input_file),
        "verified": str(tmp_path / "verified"),
        "review": str(tmp_path / "review"),
        "final_stats": str(tmp_path / "final" / "summary_stats.json"),
        "final_report": str(tmp_path / "final" / "analytics_report.md"),
        "csv": str(tmp_path / "review" / "evaluation.csv")
    }

@pytest.mark.anyio
@patch("src.cli.research_service.research_app")
@patch("src.cli.verification_service.verify_app")
@patch("src.cli.composio_adapter.check_toolkit_coverage")
@patch("src.cli.review_queue_service.process_queue_entry")
@patch("src.cli.generate_evaluation_csv")
@patch("src.cli.compile_pipeline_metrics")
@patch("src.cli.save_summary_stats")
@patch("src.cli.generate_markdown_report")
async def test_full_cli_batch_run_orchestration(
    mock_generate_markdown_report,
    mock_save_summary_stats,
    mock_compile_pipeline_metrics,
    mock_generate_evaluation_csv,
    mock_process_queue_entry,
    mock_check_toolkit_coverage,
    mock_verify_app,
    mock_research_app,
    temp_cli_pipeline_dirs
):
    # Setup CLI command arguments mock
    args = MagicMock()
    args.input = temp_cli_pipeline_dirs["input"]
    args.concurrency = 2
    args.skip_existing = False
    args.single = None
    args.enrich_composio = True

    # 1. Setup service mocks
    mock_research_app.return_value = RawResearchRecord(
        id=1, app_name="AppOne", category="Sales",
        auth_methods=["API Key"], primary_auth="API Key",
        access_model="Self-serve", api_available=True,
        api_types=["REST"], api_breadth="Broad",
        mcp_status="None found", proposed_blocker="None significant",
        source_count=1, official_source_count=1,
        research_timestamp=datetime.now(timezone.utc)
    )

    mock_verify_app.return_value = VerifiedAppRecord(
        id=1, app_name="AppOne", category="Sales",
        auth_methods=["API Key"], primary_auth="API Key",
        access_model="Self-serve", api_available=True,
        api_types=["REST"], api_breadth="Broad",
        mcp_status="None found", proposed_blocker="None significant",
        source_count=1, official_source_count=1,
        research_timestamp=datetime.now(timezone.utc),
        buildability="Build Now", confidence_score=95,
        confidence_level="High", verification_status="VERIFIED",
        retry_count=0, verified_at=datetime.now(timezone.utc)
    )

    mock_check_toolkit_coverage.return_value = ComposioCoverage(
        toolkit_found=True, toolkit_identifier="app_one", tool_count=10, notes="Available"
    )

    # 2. Patch filesystem directories inside cli.py execution paths to skip loading real files
    with patch("os.listdir", return_value=[]):
        with patch("src.cli.compile_pipeline_metrics") as mock_metrics:
            mock_metrics.return_value = {
                "total_apps": 2,
                "buildability_distribution": {"Build Now": 2},
                "confidence_average": 95.0,
                "total_review_queue": 0
            }
            # Run the batch orchestration
            await run_batch_pipeline(args)

    # 3. Assertions checking that each pipeline step was invoked
    assert mock_research_app.call_count == 2 # two apps processed
    assert mock_verify_app.call_count == 2
    assert mock_check_toolkit_coverage.call_count == 2
    
    # Assertions on hook exports
    assert mock_generate_evaluation_csv.call_count == 1
    assert mock_save_summary_stats.call_count == 1
    assert mock_generate_markdown_report.call_count == 1
