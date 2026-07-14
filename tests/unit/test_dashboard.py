import os
import json
import pytest
from scripts.compile_dashboard_data import compile_dashboard_data

def test_compile_dashboard_data_logic(tmp_path):
    verified_dir = tmp_path / "verified"
    review_dir = tmp_path / "review"
    summary_file = tmp_path / "summary_stats.json"
    dest_js = tmp_path / "data.js"
    
    verified_dir.mkdir()
    review_dir.mkdir()

    # 1. Setup mock stats
    stats = {"total_apps": 1, "confidence_average": 90.0}
    with open(summary_file, "w") as f:
        json.dump(stats, f)

    # 2. Setup mock verified file and composio file
    app_data = {"id": 1, "app_name": "Slack", "buildability": "Build Now"}
    with open(verified_dir / "001_slack.json", "w") as f:
        json.dump(app_data, f)
        
    comp_data = {"toolkit_found": True, "tool_count": 42}
    with open(verified_dir / "001_slack_composio.json", "w") as f:
        json.dump(comp_data, f)

    # 3. Setup mock review queue
    review_data = {"app_id": 1, "app_name": "Slack", "reasons": ["Low confidence"]}
    with open(review_dir / "001_slack.json", "w") as f:
        json.dump(review_data, f)

    # 4. Compile
    compile_dashboard_data(
        verified_dir=str(verified_dir),
        review_dir=str(review_dir),
        summary_path=str(summary_file),
        dest_path=str(dest_js)
    )

    assert os.path.exists(dest_js)
    
    with open(dest_js, "r") as f:
        content = f.read()
        assert "const SUMMARY_STATS = {" in content
        assert "const APPS_DATA = [" in content
        assert "const REVIEW_QUEUE = [" in content
        
        # Verify nested Composio coverage was embedded
        assert '"composio_coverage": {' in content
        assert '"tool_count": 42' in content
