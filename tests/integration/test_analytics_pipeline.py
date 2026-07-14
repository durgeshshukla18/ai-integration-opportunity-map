import os
import json
import pytest
from src.analytics.metrics import compile_pipeline_metrics, save_summary_stats
from src.analytics.reporter import generate_markdown_report

@pytest.fixture
def temp_analytics_pipeline_dirs(tmp_path):
    """
    Creates temporary paths for verified, review, and final final outputs.
    """
    return {
        "verified": str(tmp_path / "verified"),
        "review": str(tmp_path / "review"),
        "final_json": str(tmp_path / "summary_stats.json"),
        "final_md": str(tmp_path / "analytics_report.md")
    }

def test_full_analytics_pipeline_flow(temp_analytics_pipeline_dirs):
    verified_dir = temp_analytics_pipeline_dirs["verified"]
    review_dir = temp_analytics_pipeline_dirs["review"]
    os.makedirs(verified_dir, exist_ok=True)
    os.makedirs(review_dir, exist_ok=True)

    # 1. Setup mock verified files
    app_data = {
        "id": 21,
        "app_name": "Slack",
        "buildability": "Build Now",
        "confidence_score": 100,
        "confidence_level": "High",
        "source_count": 4,
        "official_source_count": 4,
        "retry_count": 0,
        "verification_status": "VERIFIED"
    }
    with open(os.path.join(verified_dir, "021_slack.json"), "w") as f:
        json.dump(app_data, f)

    # 2. Setup mock review queue file
    review_data = {
        "app_id": 84,
        "app_name": "Paygent Connect",
        "fields": ["access_model"],
        "reasons": ["Unresolved issue: access_model validation failed."],
        "current_values": {"access_model": "Self-serve"}
    }
    with open(os.path.join(review_dir, "084_paygent_connect.json"), "w") as f:
        json.dump(review_data, f)

    # 3. Compile stats
    stats = compile_pipeline_metrics(verified_dir=verified_dir, review_dir=review_dir)
    
    # 4. Save JSON and Markdown report
    save_summary_stats(stats, filepath=temp_analytics_pipeline_dirs["final_json"])
    generate_markdown_report(stats, filepath=temp_analytics_pipeline_dirs["final_md"])

    # 5. Assertions on JSON and MD existence and content
    assert os.path.exists(temp_analytics_pipeline_dirs["final_json"])
    assert os.path.exists(temp_analytics_pipeline_dirs["final_md"])

    with open(temp_analytics_pipeline_dirs["final_json"], "r") as f:
        stats_data = json.load(f)
        assert stats_data["total_apps"] == 1
        assert stats_data["total_review_queue"] == 1
        assert stats_data["buildability_distribution"]["Build Now"] == 1
        assert stats_data["confidence_average"] == 100.0

    with open(temp_analytics_pipeline_dirs["final_md"], "r") as f:
        report_text = f.read()
        assert "# Integration Research Pipeline Analytics Report" in report_text
        assert "Total Applications Processed:** 1" in report_text
        assert "Build Now" in report_text
        assert "Paygent Connect" not in report_text  # only listed in stats counts, not by name
