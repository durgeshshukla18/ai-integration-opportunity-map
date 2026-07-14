import os
import json
from src.research.service import slugify

def seed_data():
    fixture_path = "tests/fixtures/calibration_apps.json"
    if not os.path.exists(fixture_path):
        print("Calibration fixture not found!")
        return

    with open(fixture_path, "r") as f:
        apps = json.load(f)

    os.makedirs("data/verified", exist_ok=True)
    os.makedirs("data/review", exist_ok=True)

    for app in apps:
        slug = slugify(app["app_name"])
        
        # 1. Write verified file
        verified_path = f"data/verified/{app['id']:03d}_{slug}.json"
        with open(verified_path, "w") as f_out:
            json.dump(app, f_out, indent=2)
        print(f"Seeded verified file: {verified_path}")

        # 2. Write Composio mock coverage file
        comp_coverage = {
            "toolkit_found": app["id"] in [21, 1], # Slack and Salesforce have official toolkits
            "toolkit_identifier": app["app_name"].lower(),
            "tool_count": 42 if app["id"] == 21 else (75 if app["id"] == 1 else 0),
            "notes": "Available in Composio registry" if app["id"] in [21, 1] else "No toolkit matching"
        }
        comp_path = f"data/verified/{app['id']:03d}_{slug}_composio.json"
        with open(comp_path, "w") as cf_out:
            json.dump(comp_coverage, cf_out, indent=2)

        # 3. If Blocked or low confidence, write review file
        if app["buildability"] == "Blocked" or app["verification_status"] == "VERIFIED_WITH_LIMITATIONS":
            review_rec = {
                "app_id": app["id"],
                "app_name": app["app_name"],
                "fields": ["access_model"],
                "reasons": ["Verification status is VERIFIED_WITH_LIMITATIONS", "Access is partner-gated"],
                "current_values": {"access_model": app["access_model"]},
                "suggested_sources": [ev["url"] for ev in app["evidence"]]
            }
            review_path = f"data/review/{app['id']:03d}_{slug}.json"
            with open(review_path, "w") as r_out:
                json.dump(review_rec, r_out, indent=2)
            print(f"Seeded review queue file: {review_path}")

    # 4. Write summary stats
    stats = {
        "total_apps": len(apps),
        "buildability_distribution": {
            "Build Now": sum(1 for a in apps if a["buildability"] == "Build Now"),
            "Build with Constraints": sum(1 for a in apps if a["buildability"] == "Build with Constraints"),
            "Blocked": sum(1 for a in apps if a["buildability"] == "Blocked"),
            "Unclear": sum(1 for a in apps if a["buildability"] == "Unclear")
        },
        "confidence_average": round(sum(a["confidence_score"] for a in apps) / len(apps), 2),
        "confidence_level_distribution": {
            "High": sum(1 for a in apps if a["confidence_level"] == "High"),
            "Medium": sum(1 for a in apps if a["confidence_level"] == "Medium"),
            "Low": sum(1 for a in apps if a["confidence_level"] == "Low")
        },
        "average_source_count": round(sum(a["source_count"] for a in apps) / len(apps), 2),
        "average_official_source_count": round(sum(a["official_source_count"] for a in apps) / len(apps), 2),
        "total_retries_run": 0,
        "average_retries_per_app": 0.0,
        "apps_retried_count": 0,
        "retry_resolution_success_rate": 0.0,
        "total_review_queue": sum(1 for a in apps if a["buildability"] == "Blocked" or a["verification_status"] == "VERIFIED_WITH_LIMITATIONS"),
        "top_escalation_reasons": {
            "Verification status is VERIFIED_WITH_LIMITATIONS": 1,
            "Access is partner-gated": 1
        }
    }
    stats_path = "data/final/summary_stats.json"
    os.makedirs(os.path.dirname(stats_path), exist_ok=True)
    with open(stats_path, "w") as sf_out:
        json.dump(stats, sf_out, indent=2)
    print(f"Seeded summary stats: {stats_path}")

if __name__ == "__main__":
    seed_data()
