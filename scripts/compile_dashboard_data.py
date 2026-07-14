import os
import json
import logging

logger = logging.getLogger("scripts.compile_dashboard_data")

def compile_dashboard_data(
    verified_dir: str = "data/verified",
    review_dir: str = "data/review",
    summary_path: str = "data/final/summary_stats.json",
    dest_path: str = "dashboard/data.js"
):
    """
    Consolidates verified records, review queue items, and summary statistics 
    into a single dashboard/data.js file to support offline local browser file loading (bypassing CORS).
    """
    summary_data = {}
    if os.path.exists(summary_path):
        try:
            with open(summary_path, "r") as f:
                summary_data = json.load(f)
        except Exception as e:
            logger.error(f"Failed to read summary stats: {str(e)}")

    apps_list = []
    if os.path.exists(verified_dir):
        verified_files = [f for f in os.listdir(verified_dir) if f.endswith(".json") and not f.endswith("_composio.json")]
        for vf in sorted(verified_files):
            try:
                with open(os.path.join(verified_dir, vf), "r") as f:
                    app_obj = json.load(f)
                    # Check for matching Composio enrichment file
                    comp_file = vf.replace(".json", "_composio.json")
                    comp_path = os.path.join(verified_dir, comp_file)
                    if os.path.exists(comp_path):
                        try:
                            with open(comp_path, "r") as cf:
                                app_obj["composio_coverage"] = json.load(cf)
                        except Exception:
                            pass
                    apps_list.append(app_obj)
            except Exception as e:
                logger.error(f"Failed to read verified app {vf}: {str(e)}")

    review_list = []
    if os.path.exists(review_dir):
        review_files = [f for f in os.listdir(review_dir) if f.endswith(".json")]
        for rf in sorted(review_files):
            try:
                with open(os.path.join(review_dir, rf), "r") as f:
                    review_list.append(json.load(f))
            except Exception as e:
                logger.error(f"Failed to read review queue item {rf}: {str(e)}")

    os.makedirs(os.path.dirname(dest_path), exist_ok=True)
    
    with open(dest_path, "w", encoding="utf-8") as f:
        f.write("// Programmatically consolidated database of research facts\n")
        f.write("const SUMMARY_STATS = ")
        json.dump(summary_data, f, indent=2)
        f.write(";\n\nconst APPS_DATA = ")
        json.dump(apps_list, f, indent=2)
        f.write(";\n\nconst REVIEW_QUEUE = ")
        json.dump(review_list, f, indent=2)
        f.write(";\n")

    logger.info(f"Dashboard data compiled successfully at: {dest_path}")

if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    compile_dashboard_data()
