import os
import json
import pytest
from src.analytics.metrics import compile_pipeline_metrics, save_summary_stats
from src.analytics.reporter import generate_markdown_report

@pytest.fixture
def temp_analytics_dirs(tmp_path):
    verified_dir = tmp_path / "verified"
    review_dir = tmp_path / "review"
    final_dir = tmp_path / "final"
    verified_dir.mkdir()
    review_dir.mkdir()
    final_dir.mkdir()
    
    return {
        "verified": str(verified_dir),
        "review": str(review_dir),
        "final": str(final_dir)
    }

def test_compile_pipeline_metrics(temp_analytics_dirs):
    verified_dir = temp_analytics_dirs["verified"]
    review_dir = temp_analytics_dirs["review"]
    
    # 1. Setup mock verified files
    app_1 = {
        "id": 1,
        "app_name": "Slack",
        "buildability": "Build Now",
        "confidence_score": 100,
        "confidence_level": "High",
        "source_count": 4,
        "official_source_count": 4,
        "retry_count": 0,
        "verification_status": "VERIFIED"
    }
    app_2 = {
        "id": 2,
        "app_name": "Salesforce",
        "buildability": "Build with Constraints",
        "confidence_score": 80,
        "confidence_level": "Medium",
        "source_count": 3,
        "official_source_count": 2,
        "retry_count": 1,
        "verification_status": "VERIFIED_WITH_LIMITATIONS"
    }
    
    with open(os.path.join(verified_dir, "001_slack.json"), "w") as f:
        json.dump(app_1, f)
    with open(os.path.join(verified_dir, "002_salesforce.json"), "w") as f:
        json.dump(app_2, f)

    # 2. Setup mock review queue file
    review_app = {
        "app_id": 3,
        "app_name": "GatedApp",
        "fields": ["access_model"],
        "reasons": ["Low confidence score (<60)"],
        "current_values": {"access_model": "Partner-gated"}
    }
    with open(os.path.join(review_dir, "003_gatedapp.json"), "w") as f:
        json.dump(review_app, f)

    # 3. Run compiler
    stats = compile_pipeline_metrics(verified_dir=verified_dir, review_dir=review_dir)
    
    assert stats["total_apps"] == 2
    assert stats["buildability_distribution"]["Build Now"] == 1
    assert stats["buildability_distribution"]["Build with Constraints"] == 1
    assert stats["confidence_average"] == 90.0  # (100 + 80) / 2
    assert stats["confidence_level_distribution"]["High"] == 1
    assert stats["confidence_level_distribution"]["Medium"] == 1
    assert stats["average_source_count"] == 3.5  # (4 + 3) / 2
    assert stats["apps_retried_count"] == 1
    assert stats["retry_resolution_success_rate"] == 1.0  # app_2 retried and resolved successfully
    
    assert stats["total_review_queue"] == 1
    assert stats["top_escalation_reasons"]["Low confidence score (<60)"] == 1

def test_save_summary_stats(temp_analytics_dirs):
    final_dir = temp_analytics_dirs["final"]
    dest_path = os.path.join(final_dir, "summary_stats.json")
    
    stats = {"total_apps": 10, "confidence_average": 85.5}
    save_summary_stats(stats, filepath=dest_path)
    
    assert os.path.exists(dest_path)
    with open(dest_path, "r") as f:
        data = json.load(f)
        assert data["total_apps"] == 10
        assert data["confidence_average"] == 85.5

def test_generate_markdown_report(temp_analytics_dirs):
    final_dir = temp_analytics_dirs["final"]
    dest_path = os.path.join(final_dir, "analytics_report.md")
    
    stats = {
        "total_apps": 2,
        "buildability_distribution": {"Build Now": 1, "Blocked": 1},
        "confidence_average": 78.5,
        "confidence_level_distribution": {"High": 1, "Low": 1},
        "average_source_count": 3.0,
        "average_official_source_count": 1.5,
        "total_retries_run": 2,
        "average_retries_per_app": 1.0,
        "apps_retried_count": 1,
        "retry_resolution_success_rate": 1.0,
        "total_review_queue": 1,
        "top_escalation_reasons": {"Low confidence score (<60)": 1}
    }
    
    generate_markdown_report(stats, filepath=dest_path)
    
    assert os.path.exists(dest_path)
    with open(dest_path, "r") as f:
        content = f.read()
        assert "# Integration Research Pipeline Analytics Report" in content
        assert "Total Applications Processed:** 2" in content
        assert "78.5" in content
        assert "Build Now" in content
        assert "Blocked" in content
        assert "Low confidence score (<60)" in content
