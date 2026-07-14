from src.models.research import RawResearchRecord

def detect_contradictions(record: RawResearchRecord) -> dict:
    """
    Scans the extracted fields of RawResearchRecord for logical conflicts or cross-source contradictions.
    """
    conflicts = []
    fields_involved = []

    # 1. API Availability vs. Blockers
    if record.api_available is True:
        if record.proposed_blocker == "No public API":
            conflicts.append("API is marked as available, but proposed blocker is set to 'No public API'.")
            fields_involved.extend(["api_available", "proposed_blocker"])
    elif record.api_available is False:
        if record.proposed_blocker == "None significant":
            conflicts.append("API is marked as unavailable, but proposed blocker is set to 'None significant'.")
            fields_involved.extend(["api_available", "proposed_blocker"])

    # 2. Access Model vs. Blockers
    if record.access_model in ["Partner-gated", "Contact sales", "Paid plan required"]:
        if record.proposed_blocker == "None significant":
            conflicts.append(f"Access model is gated ('{record.access_model}'), but proposed blocker is 'None significant'.")
            fields_involved.extend(["access_model", "proposed_blocker"])
            
    # 3. Access Model vs. Auth methods contradictions
    if record.access_model == "Self-serve" and "Unclear" in record.auth_methods:
        conflicts.append("Access is marked 'Self-serve', but authentication methods are 'Unclear'.")
        fields_involved.extend(["access_model", "auth_methods"])

    # 4. Check for contradiction indicators in uncertainties or notes
    for note in record.research_notes:
        if "contradict" in note.lower() or "conflict" in note.lower():
            conflicts.append(f"Research note indicates conflict: '{note}'")
            fields_involved.append("research_notes")

    # Deduplicate fields
    fields_involved = list(set(fields_involved))

    return {
        "has_conflict": len(conflicts) > 0,
        "fields": fields_involved,
        "details": conflicts,
        "recommended_action": "TARGETED_RETRY" if conflicts else "NONE"
    }
