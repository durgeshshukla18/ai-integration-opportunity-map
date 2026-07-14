# Verification Methodology

## Composio AI Product Ops Integration Research System

**Version:** 1.0\
**Related documents:** `PLAN.md`, `TRD.md`, `GUARDRAILS.md`,
`RESEARCH_METHODOLOGY.md`

------------------------------------------------------------------------

# 1. Purpose

This document defines how first-pass app research is checked, corrected,
confidence-scored, escalated, and evaluated against manual review.

The objective is not to claim perfect accuracy. The objective is to
demonstrate a credible process that:

``` text
First-pass research
        ↓
Detects weak or unsupported claims
        ↓
Performs targeted corrections
        ↓
Escalates unresolved cases
        ↓
Measures improvement through human checks
```

------------------------------------------------------------------------

# 2. Verification Principles

1.  Raw research is never automatically final.
2.  Verify claims against evidence, not against the researcher's
    confidence.
3.  Use deterministic checks before expensive model-based checks.
4.  Retry only the weak or contradictory field.
5.  Preserve first-pass values and corrections.
6.  Bound retries.
7.  Escalate unresolved ambiguity.
8.  Keep confidence separate from measured accuracy.
9.  Sample across easy and difficult cases.
10. Report misses honestly.

------------------------------------------------------------------------

# 3. Verification Inputs

For each app:

``` text
RawResearchRecord
+
Accepted source records
+
Evidence records
+
Classification rules
```

The verifier should not rely on hidden conversational state.

------------------------------------------------------------------------

# 4. Verification Pipeline

``` text
Raw Result
   ↓
1. Schema & Consistency Validation
   ↓
2. Claim-Evidence Verification
   ↓
3. Contradiction Detection
   ↓
4. Confidence Calculation
   ↓
Pass threshold?
   ├── Yes → Verified facts
   └── No
         ↓
5. Targeted Retry
         ↓
6. Reverification
         ↓
Still unresolved?
   ├── No → Verified facts
   └── Yes → Human Review
```

------------------------------------------------------------------------

# 5. Layer 1: Deterministic Validation

Run programmatic checks on every raw record.

## Schema Checks

-   Required fields exist.
-   Values match controlled enums.
-   IDs are valid.
-   URLs are structurally valid.
-   Lists and booleans have correct types.

## Logical Consistency Checks

Examples:

``` text
API unavailable + API breadth Broad → invalid
Partner-gated + Build Now → invalid
Official MCP + no official evidence → invalid
No auth evidence + high-confidence auth → warning
No access evidence + Self-serve → retry candidate
```

## Output

``` json
{
  "schema_valid": true,
  "rule_violations": [],
  "warnings": [],
  "retry_fields": []
}
```

------------------------------------------------------------------------

# 6. Layer 2: Claim-Evidence Verification

Verify major claims independently.

Required claim groups:

``` text
Authentication
Access model
API availability/surface
MCP status
Primary blocker
```

For each claim, provide the verifier only the relevant evidence.

Example input:

``` text
CLAIM:
The API supports OAuth2.

EVIDENCE:
[Official authentication documentation excerpt]

TASK:
Determine whether the evidence directly supports the claim.
```

Output:

``` json
{
  "claim_type": "authentication",
  "supported": true,
  "confidence": 0.94,
  "reason": "The official documentation explicitly describes OAuth2.",
  "evidence_urls": ["..."]
}
```

Allowed support status:

``` text
Supported
Partially supported
Unsupported
Unclear
```

A verifier model's numeric confidence is an input to the process, not
the final project confidence score.

------------------------------------------------------------------------

# 7. Layer 3: Contradiction Detection

Search for contradictions within:

-   multiple sources;
-   raw extracted fields;
-   source dates/status;
-   official versus third-party claims.

Examples:

``` text
Source A: self-serve developer credentials
Source B: partner approval required
```

or:

``` text
Community GitHub repository
vs.
Research result: Official MCP
```

Output:

``` json
{
  "has_conflict": true,
  "fields": ["access_model"],
  "details": ["..."],
  "recommended_action": "TARGETED_RETRY"
}
```

------------------------------------------------------------------------

# 8. Targeted Retry Method

A retry must address a specific unresolved question.

Bad retry:

``` text
Research Slack again.
```

Good retry:

``` text
Determine whether Slack API credentials can be created by a developer without partner approval.
```

The retry planner produces:

``` json
{
  "field": "access_model",
  "reason": "Current evidence is insufficient",
  "queries": [
    "...",
    "..."
  ]
}
```

Retry process:

``` text
Weak field
   ↓
Generate narrow queries
   ↓
Discover additional evidence
   ↓
Retrieve relevant pages
   ↓
Update affected field
   ↓
Re-run validation and claim verification
```

Default maximum:

``` text
2 targeted retries per app
```

After that, unresolved fields move to human review.

------------------------------------------------------------------------

# 9. Confidence Methodology

Confidence represents the strength of evidence and verification coverage
for a record.

It is not measured accuracy.

Suggested scoring:

  Dimension                            Weight
  --------------------------------- ---------
  Official source coverage                 20
  Authentication verified                  15
  Access verified                          20
  API surface verified                     15
  MCP check completed                      10
  No unresolved contradictions             10
  Deterministic validation passed          10
  **Total**                           **100**

Suggested levels:

``` text
85–100 → High
60–84  → Medium
0–59   → Low
```

Rules:

-   Scoring must be programmatic.
-   Weights should be locked before the full run.
-   Scores must not be manually inflated.
-   Unresolved contradictions reduce confidence.
-   Human correction does not erase the fact that the first pass was
    wrong.

------------------------------------------------------------------------

# 10. Verification Statuses

Allowed final verification states:

``` text
VERIFIED
VERIFIED_WITH_LIMITATIONS
HUMAN_REVIEW_REQUIRED
FAILED
```

## VERIFIED

Major claims are adequately supported and no material contradiction
remains.

## VERIFIED_WITH_LIMITATIONS

The record is usable, but one or more non-critical uncertainties remain.

## HUMAN_REVIEW_REQUIRED

A material field remains unresolved after bounded retries.

## FAILED

The system could not produce a usable record.

------------------------------------------------------------------------

# 11. First-Pass Change Tracking

Every material correction should preserve:

``` text
field
first-pass value
final value
reason
verification method
supporting evidence
```

Example:

``` json
{
  "field": "access_model",
  "first_pass": "Self-serve",
  "final": "Application/approval required",
  "reason": "Official access documentation requires application review."
}
```

These records power the dashboard's "what the agent got wrong" section.

------------------------------------------------------------------------

# 12. Human Review Queue

An app enters the queue when:

-   retries are exhausted;
-   official sources conflict;
-   access is materially ambiguous;
-   MCP ownership is uncertain;
-   weak secondary sources are the only evidence;
-   a field may materially change buildability.

Queue record:

``` json
{
  "app_id": 90,
  "app_name": "Example",
  "fields": ["access_model"],
  "reasons": ["Conflicting official evidence"],
  "current_values": {},
  "suggested_sources": []
}
```

------------------------------------------------------------------------

# 13. Manual Accuracy Evaluation

The assignment requires human cross-checking of the agent's answers.

The evaluation must compare:

``` text
First-pass result
vs.
Human ground-truth review

and

Final pipeline result
vs.
Human ground-truth review
```

This allows measurement of whether verification improved accuracy.

------------------------------------------------------------------------

# 14. Sampling Strategy

Use a stratified sample.

The sample should cover:

-   all or most categories;
-   different authentication methods;
-   Build Now, constrained, and blocked verdicts;
-   high-, medium-, and low-confidence records;
-   some records that required retries.

Recommended:

``` text
10–20 apps
```

A strong default is:

``` text
2 apps × 10 categories = 20 apps
```

if time permits.

Do not choose only easy apps.

------------------------------------------------------------------------

# 15. Manual Review Procedure

For each sampled app:

1.  Open current official documentation.
2.  Independently verify required fields.
3.  Record the human-reviewed value.
4.  Compare against first-pass output.
5.  Compare against final pipeline output.
6.  Mark each checked field:
    -   Correct
    -   Partially correct
    -   Incorrect
    -   Unverifiable
7.  Record evidence and notes.

Suggested CSV fields:

``` text
app_id
app_name
category
field
first_pass_value
final_pipeline_value
human_value
first_pass_status
final_status
notes
evidence_url
```

------------------------------------------------------------------------

# 16. Accuracy Calculation

Define the metric before reporting it.

Recommended field-level accuracy:

``` text
Accuracy =
Correct checked fields
÷
Total verifiable checked fields
```

Report:

``` text
Sample size
Number of fields checked
Unverifiable fields
First-pass accuracy
Final pipeline accuracy
```

Optionally report app-level exact-match accuracy separately.

Do not mix app-level and field-level accuracy without labeling them.

------------------------------------------------------------------------

# 17. Accuracy Improvement Reporting

Example structure:

``` text
First-pass field accuracy: X%
        ↓
Evidence verification
+ targeted retries
+ human escalation
        ↓
Final field accuracy: Y%
```

Also report:

``` text
Number of corrected fields
Most common first-pass error
Number of unresolved fields
```

Use actual measured values only.

------------------------------------------------------------------------

# 18. Verification Metrics

Track:

``` text
Apps verified without retry
Apps requiring retry
Total targeted retries
Apps sent to human review
Unsupported claims detected
Contradictions detected
First-pass corrections
Average final confidence
```

These process metrics can be displayed separately from accuracy.

------------------------------------------------------------------------

# 19. Failure Analysis

Categorize misses.

Suggested categories:

``` text
Outdated documentation
Weak source selection
Auth misclassification
Access/gating ambiguity
API breadth overestimation
Official/community MCP confusion
Retrieval failure
LLM extraction error
Classification rule edge case
```

The final case study should show representative examples.

------------------------------------------------------------------------

# 20. Buildability Recalculation

Buildability must be recalculated after:

-   verification corrections;
-   targeted retries;
-   human corrections.

Do not preserve an old verdict when the underlying facts changed.

------------------------------------------------------------------------

# 21. Verification Output Contract

Each verified record should include:

``` json
{
  "verification_status": "VERIFIED",
  "confidence_score": 92,
  "confidence_level": "High",
  "retry_count": 1,
  "claim_verifications": [],
  "first_pass_changes": [],
  "unresolved_issues": []
}
```

------------------------------------------------------------------------

# 22. Verification Summary Output

Generate:

``` text
data/final/verification_summary.json
```

Suggested structure:

``` json
{
  "sample": {
    "apps_reviewed": 0,
    "fields_checked": 0,
    "sampling_method": "stratified"
  },
  "accuracy": {
    "first_pass": null,
    "final_pipeline": null
  },
  "process": {
    "apps_retried": 0,
    "apps_human_reviewed": 0,
    "claims_corrected": 0
  },
  "failure_modes": [],
  "correction_examples": []
}
```

No placeholder value may remain in the submitted dashboard.

------------------------------------------------------------------------

# 23. Verification Completion Criteria

An app may enter the canonical dataset when:

-   [ ] Schema validation passed.
-   [ ] Major claims were checked.
-   [ ] Material contradictions are resolved or disclosed.
-   [ ] Retry policy was followed.
-   [ ] Confidence was calculated programmatically.
-   [ ] Verification status is explicit.
-   [ ] First-pass changes are preserved.
-   [ ] Human corrections, if any, are logged.
-   [ ] Buildability was recalculated from final facts.

------------------------------------------------------------------------

# 24. Final Standard

The verification system should make it possible to answer:

> Why should I trust this row?

For any app, the reviewer should be able to inspect:

``` text
The final claim
→ supporting evidence
→ verification status
→ confidence
→ corrections or limitations
```

The goal is not to hide mistakes. The goal is to show that the system
can detect, correct, measure, and communicate them.
