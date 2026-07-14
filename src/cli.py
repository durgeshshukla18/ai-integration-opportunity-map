import os
import json
import argparse
import asyncio
import logging
from src.models import InputApp
from src.research.service import research_service, slugify
from src.verification.service import verification_service
from src.integrations.composio import composio_adapter
from src.review.queue_service import review_queue_service
from src.review.evaluator import generate_evaluation_csv
from src.analytics.metrics import compile_pipeline_metrics, save_summary_stats
from src.analytics.reporter import generate_markdown_report

# Configure logging to stdout
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s - %(message)s"
)
logger = logging.getLogger("cli.runner")

def parse_args():
    parser = argparse.ArgumentParser(description="Composio AI Product Ops Integration Research Pipeline")
    parser.add_argument(
        "--input",
        type=str,
        default="data/input/apps.json",
        help="Path to the input JSON apps file."
    )
    parser.add_argument(
        "--concurrency",
        type=int,
        default=5,
        help="Maximum concurrent workers to run."
    )
    parser.add_argument(
        "--skip-existing",
        type=bool,
        default=True,
        help="Whether to skip apps that already have verified results."
    )
    parser.add_argument(
        "--single",
        type=int,
        default=None,
        help="Run only a single app with this ID."
    )
    parser.add_argument(
        "--enrich-composio",
        type=bool,
        default=True,
        help="Whether to query Composio directory for toolkit coverage."
    )
    return parser.parse_args()

async def process_app(app: InputApp, semaphore: asyncio.Semaphore, enrich_composio: bool):
    """
    Worker task to process a single application through research, verification, and enrichment.
    """
    async with semaphore:
        logger.info(f"Processing App: {app.name} (ID: {app.id})")
        try:
            # 1. Automated web research
            raw_record = await research_service.research_app(app)
            
            # 2. Automated verification & retries
            verified_record = await verification_service.verify_app(raw_record)
            
            # 3. Composio enrichment (kept separate)
            if enrich_composio:
                coverage = composio_adapter.check_toolkit_coverage(app.name)
                # Save enrichment model output alongside verified record
                slug = slugify(app.name)
                enrich_path = os.path.join("data/verified", f"{app.id:03d}_{slug}_composio.json")
                with open(enrich_path, "w") as f:
                    f.write(coverage.model_dump_json(indent=2))
                logger.info(f"Enriched Composio details written to: {enrich_path}")
            
            # Rate-limit delay between query triggers
            await asyncio.sleep(1.0)
            
        except Exception as e:
            logger.error(f"Error processing app '{app.name}': {str(e)}", exc_info=True)

async def run_batch_pipeline(args):
    """
    Main orchestration loop for batch execution.
    """
    # 1. Load input apps
    if not os.path.exists(args.input):
        logger.error(f"Input file not found: {args.input}")
        return

    with open(args.input, "r") as f:
        data = json.load(f)

    # Validate against input app schema
    apps = [InputApp(**item) for item in data]

    # Filter to single if requested
    if args.single is not None:
        apps = [a for a in apps if a.id == args.single]
        if not apps:
            logger.error(f"No app found in input list with ID: {args.single}")
            return

    # Checkpoint/Resume logic: skip already verified apps
    if args.skip_existing and args.single is None:
        filtered_apps = []
        for a in apps:
            slug = slugify(a.name)
            final_path = os.path.join("data/verified", f"{a.id:03d}_{slug}.json")
            if os.path.exists(final_path):
                logger.info(f"App {a.id}: {a.name} is already verified (checkpoint found). Skipping.")
            else:
                filtered_apps.append(a)
        apps = filtered_apps

    if not apps:
        logger.info("No new applications to process. Re-running aggregation and post-execution hooks.")
    else:
        logger.info(f"Starting pipeline execution for {len(apps)} app(s) with concurrency={args.concurrency}")

        # Initialize semaphore and launch tasks
        semaphore = asyncio.Semaphore(args.concurrency)
        tasks = [process_app(app, semaphore, args.enrich_composio) for app in apps]

        # Execute workers concurrently
        await asyncio.gather(*tasks)

    # 4. Post-execution hooks
    logger.info("Batch execution workers completed. Running aggregation hooks.")

    # Read verified records from data/verified directory
    verified_dir = "data/verified"
    verified_files = [os.path.join(verified_dir, f) for f in os.listdir(verified_dir) if f.endswith(".json") and not f.endswith("_composio.json")]
    
    all_verified = []
    for filepath in verified_files:
        try:
            with open(filepath, "r") as f:
                # Mock loading to VerifiedAppRecord (will parse correctly)
                all_verified.append(json.load(f))
        except Exception:
            pass

    # Promote weak records to review queue
    from src.models.verification import VerifiedAppRecord
    for record_dict in all_verified:
        try:
            rec = VerifiedAppRecord(**record_dict)
            review_queue_service.process_queue_entry(rec)
        except Exception as e:
            logger.error(f"Failed to process review queue trigger: {str(e)}")

    # Re-fetch the verified list as VerifiedAppRecord list for csv generation
    verified_records = []
    for r_dict in all_verified:
        try:
            verified_records.append(VerifiedAppRecord(**r_dict))
        except Exception:
            pass

    # Generate manual evaluation worksheet CSV
    generate_evaluation_csv(verified_records, filepath="data/review/evaluation.csv")

    # Run aggregate metrics compile and write report
    stats = compile_pipeline_metrics(verified_dir=verified_dir, review_dir="data/review")
    save_summary_stats(stats, filepath="data/final/summary_stats.json")
    generate_markdown_report(stats, filepath="data/final/analytics_report.md")

    # Compile consolidated dashboard database
    from scripts.compile_dashboard_data import compile_dashboard_data
    compile_dashboard_data(
        verified_dir=verified_dir,
        review_dir="data/review",
        summary_path="data/final/summary_stats.json",
        dest_path="dashboard/data.js"
    )

    logger.info("==================================================")
    logger.info("Pipeline Batch Run Completed Successfully!")
    logger.info(f"Total Apps Finalized: {stats.get('total_apps', 0)}")
    logger.info(f"Build Now: {stats.get('buildability_distribution', {}).get('Build Now', 0)}")
    logger.info(f"Build with Constraints: {stats.get('buildability_distribution', {}).get('Build with Constraints', 0)}")
    logger.info(f"Blocked: {stats.get('buildability_distribution', {}).get('Blocked', 0)}")
    logger.info(f"Unclear: {stats.get('buildability_distribution', {}).get('Unclear', 0)}")
    logger.info(f"Average Confidence: {stats.get('confidence_average', 0)}/100")
    logger.info(f"Human Review Queue: {stats.get('total_review_queue', 0)}")
    logger.info("==================================================")

async def main():
    args = parse_args()
    await run_batch_pipeline(args)

if __name__ == "__main__":
    asyncio.run(main())
