import csv
import json
import os
import logging
from src.models.verification import VerifiedAppRecord

logger = logging.getLogger("review.evaluator")

def generate_evaluation_csv(records: list[VerifiedAppRecord], filepath: str = "data/review/evaluation.csv") -> str:
    """
    Exports a structured CSV template containing system facts vs human placeholders for manual evaluation.
    Each app will have exactly 5 comparison rows matching key integration fields.
    """
    headers = [
        "app_id",
        "app_name",
        "category",
        "field",
        "first_pass_value",
        "final_pipeline_value",
        "human_value",
        "first_pass_status",
        "final_status",
        "notes",
        "evidence_url"
    ]

    fields_to_check = ["auth_methods", "access_model", "api_available", "mcp_status", "proposed_blocker"]

    # Ensure parent directories exist
    os.makedirs(os.path.dirname(filepath), exist_ok=True)

    with open(filepath, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)

        for rec in records:
            # 1. Parse first-pass values from first_pass_changes
            first_pass_vals = {}
            for change_str in rec.first_pass_changes:
                try:
                    change = json.loads(change_str)
                    f_name = change.get("field")
                    if f_name in fields_to_check:
                        first_pass_vals[f_name] = change.get("first_pass")
                except Exception:
                    pass

            for field in fields_to_check:
                # final value from record
                final_val = getattr(rec, field)
                if isinstance(final_val, list):
                    final_val_str = ", ".join(final_val)
                else:
                    final_val_str = str(final_val) if final_val is not None else "None"

                # first pass value (default to final value if it was never changed during retries)
                first_val = first_pass_vals.get(field)
                if first_val is None:
                    first_val_str = final_val_str
                elif isinstance(first_val, list):
                    first_val_str = ", ".join(first_val)
                else:
                    first_val_str = str(first_val)

                # find matching evidence URL
                ev_urls = []
                for ev in rec.evidence:
                    if ev.claim_type == field or (field == "auth_methods" and ev.claim_type == "authentication") or (field == "api_available" and ev.claim_type == "api_surface"):
                        ev_urls.append(ev.url)
                evidence_url = ev_urls[0] if ev_urls else (rec.evidence[0].url if rec.evidence else "")

                # Write row with empty evaluation placeholders (human_value, first_pass_status, final_status, notes)
                writer.writerow([
                    rec.id,
                    rec.app_name,
                    rec.category,
                    field,
                    first_val_str,
                    final_val_str,
                    "",       # human_value (empty placeholder)
                    "",       # first_pass_status (empty placeholder)
                    "",       # final_status (empty placeholder)
                    "",       # notes (empty placeholder)
                    evidence_url
                ])

    logger.info(f"Successfully generated evaluation template CSV at: {filepath}")
    return filepath
