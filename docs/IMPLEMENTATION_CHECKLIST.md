# Implementation Checklist

## Composio AI Product Ops Integration Research System

**Version:** 1.0\
**Related documents:** `PLAN.md`, `TRD.md`, `GUARDRAILS.md`,
`RESEARCH_METHODOLOGY.md`, `VERIFICATION_METHODOLOGY.md`,
`DASHBOARD_SPEC.md`

Use this document as the execution checklist for the complete
assignment.

------------------------------------------------------------------------

# Phase 0: Project Setup

## Repository

-   [ ] Create project repository.
-   [ ] Add `README.md`.
-   [ ] Add `.gitignore`.
-   [ ] Add `.env.example` with variable names only.
-   [ ] Add Python project/dependency configuration.
-   [ ] Create `docs/`, `config/`, `data/`, `src/`, `tests/`,
    `dashboard/`, and `scripts/`.

## Documentation

-   [ ] Add `PLAN.md`.
-   [ ] Add `TRD.md`.
-   [ ] Add `GUARDRAILS.md`.
-   [ ] Add `RESEARCH_METHODOLOGY.md`.
-   [ ] Add `VERIFICATION_METHODOLOGY.md`.
-   [ ] Add `DASHBOARD_SPEC.md`.
-   [ ] Add `IMPLEMENTATION_CHECKLIST.md`.

## Security

-   [ ] Confirm real `.env` is ignored.
-   [ ] Confirm no real secrets are present in tracked files.
-   [ ] Confirm code reads secrets only from environment variables.

**Exit criteria:** Repository structure and operating rules are ready.

------------------------------------------------------------------------

# Phase 1: Input Dataset and Contracts

## App Dataset

-   [ ] Create `data/input/apps.json`.
-   [ ] Add all 100 apps from the assignment.
-   [ ] Preserve assignment IDs 1--100.
-   [ ] Preserve category names.
-   [ ] Add provided website hints.
-   [ ] Validate exactly 100 unique IDs.
-   [ ] Validate no duplicate apps.

## Enums

-   [ ] Define authentication values.
-   [ ] Define access-model values.
-   [ ] Define API-breadth values.
-   [ ] Define MCP-status values.
-   [ ] Define buildability values.
-   [ ] Define confidence levels.
-   [ ] Define verification statuses.

## Data Models

-   [ ] Implement `InputApp`.
-   [ ] Implement `SourceRecord`.
-   [ ] Implement `EvidenceRecord`.
-   [ ] Implement `RawResearchRecord`.
-   [ ] Implement `ClaimVerification`.
-   [ ] Implement `VerifiedAppRecord`.

## Rules

-   [ ] Implement buildability rules.
-   [ ] Implement confidence rules.
-   [ ] Add unit tests for classification.
-   [ ] Add unit tests for schema validation.

**Exit criteria:** Input and output contracts are stable.

------------------------------------------------------------------------

# Phase 2: Manual Calibration

-   [ ] Select one clearly self-serve app.
-   [ ] Select one clearly gated app.
-   [ ] Select one ambiguous app.
-   [ ] Manually inspect official docs for all three.
-   [ ] Record expected auth behavior.
-   [ ] Record expected access behavior.
-   [ ] Record expected API surface.
-   [ ] Record expected MCP status.
-   [ ] Note likely edge cases.
-   [ ] Refine schema if required.
-   [ ] Lock core methodology before scaling.

**Exit criteria:** The system has representative reference cases.

------------------------------------------------------------------------

# Phase 3: Research Agent MVP

## Query Builder

-   [ ] Generate API query.
-   [ ] Generate auth query.
-   [ ] Generate access query.
-   [ ] Generate MCP query.
-   [ ] Keep query count bounded.
-   [ ] Use website hints where appropriate.

## Search Adapter

-   [ ] Configure search provider.
-   [ ] Read API key from environment.
-   [ ] Normalize search results.
-   [ ] Add timeouts.
-   [ ] Add bounded retries.
-   [ ] Handle provider errors without crashing batch.

## Source Ranking

-   [ ] Prefer official domain.
-   [ ] Prefer docs/developer pages.
-   [ ] Deduplicate URLs.
-   [ ] Rank by research purpose.
-   [ ] Limit selected sources.

## Retrieval

-   [ ] Implement standard HTTP retrieval.
-   [ ] Handle redirects.
-   [ ] Enforce timeout.
-   [ ] Enforce response-size limit.
-   [ ] Reject unsupported content types.
-   [ ] Add browser fallback.
-   [ ] Do not bypass authentication/access controls.

## Content Processing

-   [ ] Remove navigation and boilerplate.
-   [ ] Preserve useful headings.
-   [ ] Extract relevant sections.
-   [ ] Label content with source URL/title.
-   [ ] Bound LLM context size.

## Structured Extraction

-   [ ] Configure LLM adapter.
-   [ ] Use strict structured output.
-   [ ] Validate with Pydantic.
-   [ ] Permit explicit uncertainty.
-   [ ] Require evidence for major claims.
-   [ ] Add one bounded schema-repair attempt.

## Persistence

-   [ ] Save one raw JSON per app.
-   [ ] Use stable filenames.
-   [ ] Avoid overwriting raw history silently.
-   [ ] Use safe/atomic writes where practical.

**Exit criteria:** Three calibration apps produce valid raw JSON.

------------------------------------------------------------------------

# Phase 4: Composio Integration

-   [ ] Install/configure Composio SDK if used.
-   [ ] Create a dedicated Composio adapter.
-   [ ] Keep Composio-specific logic isolated from core pipeline.
-   [ ] Define the exact purpose of Composio in the system.
-   [ ] Use least privilege.
-   [ ] Do not expose connected-account data.
-   [ ] Test selected tool discovery/execution if applicable.
-   [ ] Decide whether toolkit metadata is useful enrichment.
-   [ ] Decide whether Composio powers the live single-app proof.
-   [ ] Document the integration in README.

**Exit criteria:** Composio has a clear, non-decorative role.

------------------------------------------------------------------------

# Phase 5: Verification MVP

## Deterministic Validation

-   [ ] Validate required fields.
-   [ ] Validate enums.
-   [ ] Validate URLs.
-   [ ] Detect logical contradictions.
-   [ ] Detect missing evidence.
-   [ ] Produce retry candidates.

## Claim Verification

-   [ ] Verify authentication claim.
-   [ ] Verify access claim.
-   [ ] Verify API claim.
-   [ ] Verify MCP claim.
-   [ ] Verify blocker claim where applicable.
-   [ ] Use only relevant evidence per claim.

## Contradiction Detection

-   [ ] Detect conflicting sources.
-   [ ] Detect official/community MCP confusion.
-   [ ] Detect outdated/deprecated source conflicts.
-   [ ] Record unresolved conflicts.

## Confidence

-   [ ] Implement documented score weights.
-   [ ] Calculate score programmatically.
-   [ ] Map score to High/Medium/Low.
-   [ ] Keep confidence distinct from accuracy.

## Retry Planner

-   [ ] Generate field-specific retry question.
-   [ ] Generate narrow retry queries.
-   [ ] Retry only affected fields.
-   [ ] Set maximum retry count.
-   [ ] Preserve first-pass values.

## Human Review Queue

-   [ ] Define escalation rules.
-   [ ] Write queue records.
-   [ ] Preserve reasons and affected fields.

**Exit criteria:** Three calibration apps pass through full
verification.

------------------------------------------------------------------------

# Phase 6: Small-Batch Validation

-   [ ] Select 5--10 diverse apps.
-   [ ] Cover multiple categories.
-   [ ] Cover different auth methods.
-   [ ] Cover self-serve and gated apps.
-   [ ] Run complete research pipeline.
-   [ ] Inspect raw outputs.
-   [ ] Inspect evidence quality.
-   [ ] Inspect verification results.
-   [ ] Inspect retries.
-   [ ] Inspect confidence scores.
-   [ ] Identify common failure modes.
-   [ ] Refine prompts only if necessary.
-   [ ] Refine rules only if justified.
-   [ ] Re-run the small batch.
-   [ ] Lock pipeline behavior before full run.

**Exit criteria:** Pipeline is stable enough for 100 apps.

------------------------------------------------------------------------

# Phase 7: Pipeline Orchestration

## Execution Modes

-   [ ] Single-app mode.
-   [ ] Limited-batch mode.
-   [ ] Full-run mode.
-   [ ] Resume mode.
-   [ ] Force-rerun selected app.
-   [ ] Verification-only mode.
-   [ ] Analysis-only mode.

## State Management

-   [ ] Implement `PENDING`.
-   [ ] Implement `RESEARCHING`.
-   [ ] Implement `RAW_COMPLETE`.
-   [ ] Implement `VERIFYING`.
-   [ ] Implement `RETRY_REQUIRED`.
-   [ ] Implement `HUMAN_REVIEW`.
-   [ ] Implement `VERIFIED`.
-   [ ] Implement `FAILED`.

## Reliability

-   [ ] Save after every app.
-   [ ] Continue batch after single-app failure.
-   [ ] Add bounded concurrency.
-   [ ] Respect provider rate limits.
-   [ ] Add structured logging.
-   [ ] Sanitize logs.
-   [ ] Add cache where useful.

**Exit criteria:** Interrupted runs can safely resume.

------------------------------------------------------------------------

# Phase 8: Full 100-App Run

## Pre-Run

-   [ ] Validate `apps.json`.
-   [ ] Confirm provider keys locally.
-   [ ] Confirm limits and concurrency.
-   [ ] Confirm output directories.
-   [ ] Confirm no placeholder test data will mix with production
    research.
-   [ ] Run one final smoke test.

## Batch Execution

-   [ ] Run apps in manageable batches.
-   [ ] Monitor failures.
-   [ ] Monitor provider limits.
-   [ ] Inspect sample outputs during execution.
-   [ ] Resume failed/incomplete apps.
-   [ ] Do not rerun successful apps unnecessarily.

## Completion Audit

-   [ ] Account for IDs 1--100.
-   [ ] Confirm raw output for every completed app.
-   [ ] Confirm verification status for every app.
-   [ ] List failed apps explicitly.
-   [ ] Generate human-review queue.

**Exit criteria:** All 100 apps are accounted for.

------------------------------------------------------------------------

# Phase 9: Human Review and Accuracy Evaluation

## Sampling

-   [ ] Define sampling strategy before checking results.
-   [ ] Select representative apps.
-   [ ] Cover categories.
-   [ ] Cover verdict types.
-   [ ] Cover confidence levels.
-   [ ] Include retry cases.
-   [ ] Include difficult cases.

## Manual Review

-   [ ] Verify auth against official docs.
-   [ ] Verify access/gating.
-   [ ] Verify API availability/breadth.
-   [ ] Verify MCP status.
-   [ ] Record human value.
-   [ ] Record evidence URL.
-   [ ] Mark first-pass correctness.
-   [ ] Mark final-pipeline correctness.
-   [ ] Record notes.

## Accuracy

-   [ ] Define field-level accuracy.
-   [ ] Count verifiable fields.
-   [ ] Calculate first-pass accuracy.
-   [ ] Calculate final-pipeline accuracy.
-   [ ] Record unverifiable fields.
-   [ ] Identify failure categories.
-   [ ] Select real correction examples.

**Exit criteria:** Accuracy improvement is measured, not asserted.

------------------------------------------------------------------------

# Phase 10: Final Dataset Assembly

-   [ ] Load all verified records.
-   [ ] Apply approved human corrections.
-   [ ] Preserve correction history.
-   [ ] Recalculate buildability after corrections.
-   [ ] Validate every final record.
-   [ ] Detect duplicate IDs.
-   [ ] Detect missing IDs.
-   [ ] Keep unresolved apps visible.
-   [ ] Sort by assignment ID.
-   [ ] Generate `final_dataset.json`.
-   [ ] Generate `final_dataset.csv`.

**Exit criteria:** One canonical, auditable dataset exists.

------------------------------------------------------------------------

# Phase 11: Analysis Engine

## Overall Metrics

-   [ ] Total apps.
-   [ ] Build Now count/rate.
-   [ ] Build with Constraints count/rate.
-   [ ] Blocked count/rate.
-   [ ] Unclear count/rate.
-   [ ] Access distribution.
-   [ ] Auth distribution.
-   [ ] API breadth distribution.
-   [ ] MCP distribution.
-   [ ] Confidence distribution.

## Category Metrics

-   [ ] Buildability by category.
-   [ ] Self-serve rate by category.
-   [ ] Dominant auth by category.
-   [ ] Top blocker by category.
-   [ ] MCP availability by category.

## Opportunity Segmentation

-   [ ] Quick Wins.
-   [ ] Build with Constraints.
-   [ ] Outreach Opportunities.
-   [ ] Blocked / Low Priority.

## Insights

-   [ ] Generate headline findings only from calculated metrics.
-   [ ] Map every insight to supporting metric keys.
-   [ ] Remove weak or obvious observations.
-   [ ] Select 3--5 decision-relevant findings.

## Outputs

-   [ ] Generate `analytics.json`.
-   [ ] Generate `opportunity_segments.json`.
-   [ ] Generate `verification_summary.json`.
-   [ ] Validate totals against final dataset.

**Exit criteria:** All dashboard numbers are generated programmatically.

------------------------------------------------------------------------

# Phase 12: Dashboard Foundation

-   [ ] Create React + Vite app.
-   [ ] Configure Tailwind.
-   [ ] Configure Recharts.
-   [ ] Add generated JSON data.
-   [ ] Create global layout.
-   [ ] Create responsive navigation.
-   [ ] Define consistent status badges.
-   [ ] Define reusable chart/card components.

**Exit criteria:** Dashboard shell renders generated data.

------------------------------------------------------------------------

# Phase 13: Dashboard Sections

## Hero

-   [ ] Project title.
-   [ ] One-line project explanation.
-   [ ] Main headline finding.
-   [ ] Four key metrics.
-   [ ] Accuracy metric includes sample context.

## Opportunity Section

-   [ ] Quick Wins.
-   [ ] Build with Constraints.
-   [ ] Outreach Opportunities.
-   [ ] Blocked / Low Priority.
-   [ ] Representative apps.
-   [ ] Recommended action.

## Patterns

-   [ ] Auth distribution.
-   [ ] Access distribution.
-   [ ] Buildability distribution.
-   [ ] Common blockers.
-   [ ] MCP distribution.

## Category Analysis

-   [ ] Compare all 10 categories.
-   [ ] Show buildability rate.
-   [ ] Show self-serve rate.
-   [ ] Support category drill-down if useful.

## 100-App Explorer

-   [ ] Search.
-   [ ] Category filter.
-   [ ] Auth filter.
-   [ ] Access filter.
-   [ ] Buildability filter.
-   [ ] MCP filter.
-   [ ] Confidence filter.
-   [ ] App detail view.
-   [ ] Evidence links.

## Agent Workflow

-   [ ] Show input.
-   [ ] Show source discovery.
-   [ ] Show retrieval.
-   [ ] Show structured extraction.
-   [ ] Show verification.
-   [ ] Show targeted retry.
-   [ ] Show human review.
-   [ ] Show analysis output.

## Verification

-   [ ] Sample size.
-   [ ] Sampling method.
-   [ ] Fields checked.
-   [ ] First-pass accuracy.
-   [ ] Final accuracy.
-   [ ] Retry count.
-   [ ] Human-review count.
-   [ ] Real correction examples.

## Failure Modes

-   [ ] Show common failure categories.
-   [ ] Explain where humans were required.
-   [ ] Show unresolved limitations honestly.

## Proof

-   [ ] GitHub link.
-   [ ] Run instructions.
-   [ ] Live case-study URL.
-   [ ] Optional bounded single-app demo.

**Exit criteria:** Complete reviewer story exists without narration.

------------------------------------------------------------------------

# Phase 14: Optional Live Demo

-   [ ] Decide whether live execution is reliable within time budget.
-   [ ] Implement single-app endpoint only.
-   [ ] Validate input.
-   [ ] Block unsafe URLs/private network targets.
-   [ ] Keep API keys server-side.
-   [ ] Add rate limiting.
-   [ ] Add timeout.
-   [ ] Bound searches/retries.
-   [ ] Return structured result only.
-   [ ] Do not expose prompts or secrets.
-   [ ] Test deployed runtime limits.

If unsafe or unreliable:

-   [ ] Provide a local runnable trigger instead.
-   [ ] Explain how to run it in README.

------------------------------------------------------------------------

# Phase 15: Testing

## Unit Tests

-   [ ] Models.
-   [ ] Enum normalization.
-   [ ] Buildability classification.
-   [ ] Confidence scoring.
-   [ ] Dataset merge.
-   [ ] Analytics calculations.

## Integration Tests

-   [ ] Search → retrieval.
-   [ ] Retrieval → extraction.
-   [ ] Raw → verification.
-   [ ] Verification → retry.
-   [ ] Verified → final dataset.

## Dashboard Tests

-   [ ] Search works.
-   [ ] Filters work.
-   [ ] App details map correctly.
-   [ ] Evidence links map correctly.
-   [ ] Chart totals match analytics.
-   [ ] Mobile layout works.
-   [ ] No raw data powers headline metrics.

------------------------------------------------------------------------

# Phase 16: README

README should include:

-   [ ] Project overview.
-   [ ] Architecture summary.
-   [ ] What the agent does.
-   [ ] Where Composio is used.
-   [ ] Prerequisites.
-   [ ] Environment variable names.
-   [ ] Installation.
-   [ ] Single-app command.
-   [ ] Batch command.
-   [ ] Verification command.
-   [ ] Analysis command.
-   [ ] Dashboard command.
-   [ ] Known limitations.
-   [ ] Repository structure.

Do not include real credentials.

------------------------------------------------------------------------

# Phase 17: Security and Repository Audit

-   [ ] No `.env` committed.
-   [ ] No API keys in source.
-   [ ] No secrets in logs.
-   [ ] No secrets in JSON outputs.
-   [ ] No secrets in frontend bundle.
-   [ ] `.env.example` contains placeholders only.
-   [ ] No private connected-account data.
-   [ ] No unsafe arbitrary URL fetching.
-   [ ] No destructive scripts.
-   [ ] No accidental large browser/cache artifacts committed.
-   [ ] No raw private data in public repository.

------------------------------------------------------------------------

# Phase 18: Data Integrity Audit

-   [ ] IDs 1--100 accounted for.
-   [ ] No duplicate IDs.
-   [ ] Final status exists for every app.
-   [ ] Buildability follows final facts.
-   [ ] Human corrections are logged.
-   [ ] Low-confidence records remain visible.
-   [ ] Failed records are not silently removed.
-   [ ] Hero totals match dataset.
-   [ ] Chart totals match dataset.
-   [ ] Opportunity totals reconcile.
-   [ ] Accuracy values match manual review file.

------------------------------------------------------------------------

# Phase 19: UX and Reviewer Audit

Perform a two-minute review as if you are a senior PM.

## First 10 Seconds

-   [ ] Can I tell what was built?
-   [ ] Can I see the main finding?
-   [ ] Can I see the scale of the work?

## First 30 Seconds

-   [ ] Can I tell what Composio should do?
-   [ ] Can I see quick wins versus outreach needs?

## First 60 Seconds

-   [ ] Can I understand the major patterns?
-   [ ] Can I compare categories?

## First 120 Seconds

-   [ ] Can I understand how the agent worked?
-   [ ] Can I trust the verification?
-   [ ] Can I see real misses and corrections?
-   [ ] Can I inspect the underlying apps?

------------------------------------------------------------------------

# Phase 20: Deployment

## Dashboard

-   [ ] Production build succeeds.
-   [ ] Deploy to Vercel.
-   [ ] Verify live URL.
-   [ ] Verify responsive behavior.
-   [ ] Verify data loads.
-   [ ] Verify evidence links.

## Repository

-   [ ] Repository visibility is correct.
-   [ ] README is complete.
-   [ ] Setup instructions are tested.
-   [ ] Required files are committed.
-   [ ] No secrets are present.

------------------------------------------------------------------------

# Final Submission Checklist

-   [ ] Live case-study URL ready.
-   [ ] Source repository URL ready.
-   [ ] 100 apps accounted for.
-   [ ] Research agent runnable.
-   [ ] Composio usage documented.
-   [ ] Verification methodology visible.
-   [ ] Manual sample completed.
-   [ ] First-pass accuracy reported.
-   [ ] Final accuracy reported.
-   [ ] Real misses shown.
-   [ ] Product recommendations shown.
-   [ ] Evidence inspectable.
-   [ ] Limitations disclosed.
-   [ ] No placeholder numbers.
-   [ ] No secrets.
-   [ ] Reviewer can understand the work without narration.

------------------------------------------------------------------------

# Recommended Execution Order

``` text
1. Repository + docs
2. Input dataset + schema
3. Manual calibration
4. Research MVP
5. Verification MVP
6. Small batch
7. Full 100-app run
8. Human accuracy evaluation
9. Final dataset
10. Analysis
11. Dashboard
12. Optional live proof
13. Audit
14. Deploy
15. Submit
```

------------------------------------------------------------------------

# Final Rule

Do not optimize for the appearance of completeness.

Optimize for:

``` text
Trustworthy research
+
Visible verification
+
Useful product decisions
+
Clear communication
```
