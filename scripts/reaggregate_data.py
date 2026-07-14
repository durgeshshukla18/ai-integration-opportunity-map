import os
import json
import logging
from src.models.verification import VerifiedAppRecord
from src.review.queue_service import review_queue_service
from src.review.evaluator import generate_evaluation_csv
from src.analytics.metrics import compile_pipeline_metrics, save_summary_stats
from src.analytics.reporter import generate_markdown_report
from scripts.compile_dashboard_data import compile_dashboard_data

# Configure logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(name)s - %(message)s")
logger = logging.getLogger("scripts.reaggregate")

def run_reaggregation():
    logger.info("Starting manual reaggregation of 100 reconstructed verified records...")

    verified_dir = "data/verified"
    verified_files = [
        os.path.join(verified_dir, f) 
        for f in os.listdir(verified_dir) 
        if f.endswith(".json") and not f.endswith("_composio.json")
    ]
    
    all_verified = []
    for filepath in verified_files:
        try:
            with open(filepath, "r") as f:
                all_verified.append(json.load(f))
        except Exception as e:
            logger.error(f"Failed to read {filepath}: {e}")

    logger.info(f"Loaded {len(all_verified)} verified JSON records.")

    # 1. Promote to review queue
    for record_dict in all_verified:
        try:
            rec = VerifiedAppRecord(**record_dict)
            review_queue_service.process_queue_entry(rec)
        except Exception as e:
            logger.error(f"Failed to process review queue trigger: {str(e)}")

    # 2. Re-fetch the verified list as VerifiedAppRecord list for csv generation
    verified_records = []
    for r_dict in all_verified:
        try:
            verified_records.append(VerifiedAppRecord(**r_dict))
        except Exception as e:
            logger.error(f"Failed to instantiate VerifiedAppRecord: {e}")

    # 3. Generate manual evaluation worksheet CSV
    os.makedirs("data/review", exist_ok=True)
    generate_evaluation_csv(verified_records, filepath="data/review/evaluation.csv")
    logger.info("Generated evaluation CSV: data/review/evaluation.csv")

    # 4. Run aggregate metrics compile and write report
    os.makedirs("data/final", exist_ok=True)
    stats = compile_pipeline_metrics(verified_dir=verified_dir, review_dir="data/review")
    save_summary_stats(stats, filepath="data/final/summary_stats.json")
    logger.info("Generated summary stats: data/final/summary_stats.json")

    generate_markdown_report(stats, filepath="data/final/analytics_report.md")
    logger.info("Generated analytics report: data/final/analytics_report.md")

    # 5. Compile consolidated dashboard database
    compile_dashboard_data(
        verified_dir=verified_dir,
        review_dir="data/review",
        summary_path="data/final/summary_stats.json",
        dest_path="dashboard/data.js"
    )
    logger.info("Compiled dashboard database: dashboard/data.js")

    logger.info("==================================================")
    logger.info("Reaggregation Completed Successfully!")
    logger.info(f"Total Apps Finalized: {stats.get('total_apps', 0)}")
    logger.info(f"Build Now: {stats.get('buildability_distribution', {}).get('Build Now', 0)}")
    logger.info(f"Build with Constraints: {stats.get('buildability_distribution', {}).get('Build with Constraints', 0)}")
    logger.info(f"Blocked: {stats.get('buildability_distribution', {}).get('Blocked', 0)}")
    logger.info(f"Unclear: {stats.get('buildability_distribution', {}).get('Unclear', 0)}")
    logger.info(f"Average Confidence: {stats.get('confidence_average', 0)}/100")
    logger.info(f"Human Review Queue: {stats.get('total_review_queue', 0)}")
    logger.info("==================================================")

if __name__ == "__main__":
    run_reaggregation()
