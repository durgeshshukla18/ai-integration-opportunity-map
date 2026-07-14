import os
import json
import logging
from collections import Counter

logger = logging.getLogger("analytics.metrics")

def compile_pipeline_metrics(verified_dir: str = "data/verified", review_dir: str = "data/review") -> dict:
    """
    Scans verified and review directories to calculate aggregate analytics.
    """
    verified_files = []
    if os.path.exists(verified_dir):
        verified_files = [os.path.join(verified_dir, f) for f in os.listdir(verified_dir) if f.endswith(".json") and not f.endswith("_composio.json")]

    records = []
    for f_path in verified_files:
        try:
            with open(f_path, "r") as f:
                records.append(json.load(f))
        except Exception as e:
            logger.error(f"Failed to read verified file {f_path}: {str(e)}")

    total_apps = len(records)

    # Compile buildability distribution
    buildability_counts = Counter()
    confidence_scores = []
    confidence_levels = Counter()
    source_counts = []
    official_source_counts = []
    retries_run = []
    apps_retried = 0
    resolved_retries = 0

    for r in records:
        buildability_counts[r.get("buildability", "Unclear")] += 1
        confidence_scores.append(r.get("confidence_score", 0))
        confidence_levels[r.get("confidence_level", "Low")] += 1
        source_counts.append(r.get("source_count", 0))
        official_source_counts.append(r.get("official_source_count", 0))
        
        retries = r.get("retry_count", 0)
        retries_run.append(retries)
        if retries > 0:
            apps_retried += 1
            # A retry is considered successful/resolved if final status is VERIFIED or VERIFIED_WITH_LIMITATIONS
            if r.get("verification_status") in ["VERIFIED", "VERIFIED_WITH_LIMITATIONS"]:
                resolved_retries += 1

    # 2. Read review queue records
    review_files = []
    if os.path.exists(review_dir):
        review_files = [os.path.join(review_dir, f) for f in os.listdir(review_dir) if f.endswith(".json")]

    review_records = []
    for f_path in review_files:
        try:
            with open(f_path, "r") as f:
                review_records.append(json.load(f))
        except Exception as e:
            logger.error(f"Failed to read review file {f_path}: {str(e)}")

    total_review_queue = len(review_records)

    # Compile top escalation reasons
    reasons_counter = Counter()
    for rr in review_records:
        for reason in rr.get("reasons", []):
            # Normalise the reason string to group them cleanly
            norm_reason = "Unresolved inconsistency / rule violation"
            if "Low confidence" in reason:
                norm_reason = "Low confidence score (<60)"
            elif "HUMAN_REVIEW_REQUIRED" in reason:
                norm_reason = "Escalated verification status"
            elif "unresolved issue" in reason.lower():
                # Extract field if present
                for field in ["access_model", "auth_methods", "api_available", "mcp_status", "proposed_blocker"]:
                    if field in reason:
                        norm_reason = f"Unresolved validation on '{field}'"
                        break
            reasons_counter[norm_reason] += 1

    # Safe divisions for averages
    avg_conf = sum(confidence_scores) / total_apps if total_apps > 0 else 0.0
    avg_src = sum(source_counts) / total_apps if total_apps > 0 else 0.0
    avg_off_src = sum(official_source_counts) / total_apps if total_apps > 0 else 0.0
    avg_retries = sum(retries_run) / total_apps if total_apps > 0 else 0.0
    retry_success_rate = resolved_retries / apps_retried if apps_retried > 0 else 0.0

    # Calculate advanced project enhancement metrics
    confidence_score_tens = []
    confidence_levels_ten = Counter()
    apps_accepted = []
    apps_retried_names = []
    apps_review_names = []
    
    unique_urls = set()
    total_claims_verified = 0
    
    from collections import defaultdict
    cat_data = defaultdict(lambda: {
        "build_now_count": 0,
        "total_confidence": 0.0,
        "total_integration_score": 0,
        "self_serve_count": 0,
        "blockers": Counter(),
        "mcp_count": 0,
        "total_apps": 0
    })
    
    blocker_counts = Counter()
    
    for r in records:
        score_ten = r.get("confidence_score_ten")
        if score_ten is None:
            # Fallback mapping if not precalculated
            score_ten = round(r.get("confidence_score", 0) / 10.0, 1)
        confidence_score_tens.append(score_ten)
        
        if score_ten >= 7.5:
            confidence_levels_ten["High"] += 1
            if r.get("retry_count", 0) == 0:
                apps_accepted.append(r.get("app_name"))
        elif score_ten >= 5.0:
            confidence_levels_ten["Medium"] += 1
        else:
            confidence_levels_ten["Low"] += 1
            
        if r.get("retry_count", 0) > 0:
            apps_retried_names.append(r.get("app_name"))
            
        if r.get("verification_status") == "HUMAN_REVIEW_REQUIRED" or score_ten < 5.0:
            apps_review_names.append(r.get("app_name"))
            
        for e in r.get("evidence", []):
            if e.get("url"):
                unique_urls.add(e.get("url"))
                
        total_claims_verified += len(r.get("claim_verifications", []))
        
        cat = r.get("category", "Unclear")
        c_stats = cat_data[cat]
        c_stats["total_apps"] += 1
        c_stats["total_confidence"] += score_ten
        c_stats["total_integration_score"] += r.get("integration_score", 0)
        
        if r.get("buildability") == "Build Now":
            c_stats["build_now_count"] += 1
        if r.get("access_model") == "Self-serve":
            c_stats["self_serve_count"] += 1
        if r.get("mcp_status") in ["Official", "Community"]:
            c_stats["mcp_count"] += 1
            
        blk = r.get("main_blocker") or r.get("proposed_blocker")
        if blk:
            c_stats["blockers"][blk] += 1
            blk_lower = blk.lower()
            if "no public api" in blk_lower or "no meaningful public api" in blk_lower:
                blocker_counts["No Public API"] += 1
            elif "partner" in blk_lower:
                blocker_counts["Partner Gated"] += 1
            elif "sales" in blk_lower or "contact sales" in blk_lower:
                blocker_counts["Contact Sales"] += 1
            elif "paid" in blk_lower or "subscription" in blk_lower:
                blocker_counts["Paid Plan Required"] += 1
            elif "admin" in blk_lower:
                blocker_counts["Admin Approval"] += 1
            elif "oauth" in blk_lower or "authorization" in blk_lower:
                blocker_counts["OAuth Restrictions"] += 1
            else:
                blocker_counts["OAuth Restrictions"] += 1

    category_comparison_results = {}
    for cat, c_stats in cat_data.items():
        cnt = c_stats["total_apps"]
        if cnt > 0:
            top_blk = c_stats["blockers"].most_common(1)
            top_blk_str = top_blk[0][0] if top_blk else "None"
            category_comparison_results[cat] = {
                "build_now_percentage": round((c_stats["build_now_count"] / cnt) * 100, 1),
                "average_confidence": round(c_stats["total_confidence"] / cnt, 1),
                "average_integration_score": round(c_stats["total_integration_score"] / cnt, 1),
                "self_serve_percentage": round((c_stats["self_serve_count"] / cnt) * 100, 1),
                "top_blocker": top_blk_str,
                "mcp_adoption": round((c_stats["mcp_count"] / cnt) * 100, 1)
            }

    # Generate total blockers percentages
    total_blocker_records = sum(blocker_counts.values())
    blocker_analytics = {}
    for b_type in ["No Public API", "Partner Gated", "Contact Sales", "Paid Plan Required", "Admin Approval", "OAuth Restrictions"]:
        count = blocker_counts[b_type]
        percentage = round((count / total_blocker_records) * 100, 1) if total_blocker_records > 0 else 0.0
        blocker_analytics[b_type] = {
            "count": count,
            "percentage": percentage
        }

    avg_confidence_ten = sum(confidence_score_tens) / total_apps if total_apps > 0 else 0.0

    return {
        "total_apps": total_apps,
        "buildability_distribution": dict(buildability_counts),
        "confidence_average": round(avg_conf, 2),
        "confidence_level_distribution": dict(confidence_levels),
        "average_source_count": round(avg_src, 2),
        "average_official_source_count": round(avg_off_src, 2),
        "total_retries_run": sum(retries_run),
        "average_retries_per_app": round(avg_retries, 2),
        "apps_retried_count": apps_retried,
        "retry_resolution_success_rate": round(retry_success_rate, 4),
        "total_review_queue": total_review_queue,
        "top_escalation_reasons": dict(reasons_counter.most_common(5)),
        
        # Project Enhancements Aggregations
        "avg_confidence_score_ten": round(avg_confidence_ten, 1),
        "confidence_ten_distribution": dict(confidence_levels_ten),
        "apps_accepted_directly_count": len(apps_accepted),
        "apps_accepted_directly": apps_accepted[:15],  # list sample
        "apps_retried_count_new": len(apps_retried_names),
        "apps_retried": apps_retried_names[:15],
        "apps_requiring_human_review_count": len(apps_review_names),
        "apps_requiring_human_review": apps_review_names[:15],
        "category_comparison": category_comparison_results,
        "common_blocker_analytics": blocker_analytics,
        "research_quality_metrics": {
            "apps_researched": total_apps,
            "official_sources_used": sum(official_source_counts),
            "urls_retrieved": len(unique_urls),
            "claims_verified": total_claims_verified,
            "retries_performed": sum(retries_run),
            "human_reviews": total_review_queue,
            "average_confidence": round(avg_confidence_ten, 1),
            "average_sources_per_app": round(avg_src, 2)
        }
    }

def save_summary_stats(stats: dict, filepath: str = "data/final/summary_stats.json"):
    """
    Saves compiled metrics statistics JSON atomically.
    """
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    temp_path = filepath + ".tmp"
    
    with open(temp_path, "w") as f:
        json.dump(stats, f, indent=2)

    try:
        with open(temp_path, "r") as f:
            json.load(f)
    except Exception as e:
        if os.path.exists(temp_path):
            os.remove(temp_path)
        raise ValueError(f"Failed to validate serialized summary stats JSON: {str(e)}")

    os.replace(temp_path, filepath)
    logger.info(f"Atomically saved summary statistics JSON at: {filepath}")
