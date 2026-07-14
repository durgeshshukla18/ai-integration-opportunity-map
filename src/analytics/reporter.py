import os
import logging

logger = logging.getLogger("analytics.reporter")

def generate_markdown_report(stats: dict, filepath: str = "data/final/analytics_report.md") -> str:
    """
    Constructs a human-readable Markdown analytics report and writes it to disk.
    """
    total = stats.get("total_apps", 0)
    build_dist = stats.get("buildability_distribution", {})
    conf_dist = stats.get("confidence_level_distribution", {})
    escalation_reasons = stats.get("top_escalation_reasons", {})

    report = f"""# Integration Research Pipeline Analytics Report

> [!NOTE]
> This is a programmatically generated summary of the Composio AI Product Ops research and verification execution pipeline.

---

## 1. Executive Summary

- **Total Applications Processed:** {total}
- **Average Evidence Confidence Score:** {stats.get("confidence_average", 0)} / 100
- **Escalation to Human Review Rate:** {round((stats.get("total_review_queue", 0) / total * 100), 2) if total > 0 else 0}%

---

## 2. Buildability Verdict Distribution

The deterministic buildability engine classified the verified records into the following categories:

| Buildability Verdict | Count | Percentage |
| :--- | :---: | :---: |
| **Build Now** | {build_dist.get("Build Now", 0)} | {round((build_dist.get("Build Now", 0) / total * 100), 1) if total > 0 else 0}% |
| **Build with Constraints** | {build_dist.get("Build with Constraints", 0)} | {round((build_dist.get("Build with Constraints", 0) / total * 100), 1) if total > 0 else 0}% |
| **Blocked** | {build_dist.get("Blocked", 0)} | {round((build_dist.get("Blocked", 0) / total * 100), 1) if total > 0 else 0}% |
| **Unclear** | {build_dist.get("Unclear", 0)} | {round((build_dist.get("Unclear", 0) / total * 100), 1) if total > 0 else 0}% |

---

## 3. Evidence Quality & Confidence

Score levels represent source verification coverage (High: 85-100, Medium: 60-84, Low: 0-59):

| Confidence Level | Count | Percentage |
| :--- | :---: | :---: |
| **High** | {conf_dist.get("High", 0)} | {round((conf_dist.get("High", 0) / total * 100), 1) if total > 0 else 0}% |
| **Medium** | {conf_dist.get("Medium", 0)} | {round((conf_dist.get("Medium", 0) / total * 100), 1) if total > 0 else 0}% |
| **Low** | {conf_dist.get("Low", 0)} | {round((conf_dist.get("Low", 0) / total * 100), 1) if total > 0 else 0}% |

- **Average Retrieved Web Sources:** {stats.get("average_source_count", 0)} per app
- **Average Official Developer Sources:** {stats.get("average_official_source_count", 0)} per app

---

## 4. Targeted Retry & Correction Efficacy

The pipeline resolved extraction ambiguities by planning and launching targeted search queries:

- **Total Query Retries Executed:** {stats.get("total_retries_run", 0)}
- **Average Retries per App:** {stats.get("average_retries_per_app", 0)}
- **Volume of Gated Apps Retried:** {stats.get("apps_retried_count", 0)}
- **Retry Resolution Success Rate:** {round((stats.get("retry_resolution_success_rate", 0) * 100), 2)}% *(percentage of retried apps resolving to VERIFIED or VERIFIED_WITH_LIMITATIONS)*

---

## 5. Human Review Escalation Queue

A total of **{stats.get("total_review_queue", 0)}** applications were promoted to the review queue due to unresolved validation rule checks or low confidence.

### Top Escalation Reasons
"""
    if escalation_reasons:
        for reason, count in escalation_reasons.items():
            report += f"- **{reason}:** {count} app(s) ({round((count / stats.get('total_review_queue', 1) * 100), 1)}% of queue)\n"
    else:
        report += "- No apps currently in the review queue.\n"

    # Ensure parent directories exist
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(report)
        
    logger.info(f"Generated Markdown report at: {filepath}")
    return filepath
