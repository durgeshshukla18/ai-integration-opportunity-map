# Technical Requirements Document (TRD)

## Composio AI Product Ops Integration Research System

**Version:** 1.0\
**Status:** Implementation-ready\
**Related document:** `PLAN.md`

------------------------------------------------------------------------

# 1. Purpose

This document defines the technical architecture and implementation
requirements for an AI-powered system that researches 100 apps, verifies
integration-related claims, analyzes the verified dataset, and powers a
public case-study dashboard.

The system must answer, with evidence:

-   What does each app do?
-   Which authentication methods are supported?
-   Is developer access self-serve or gated?
-   What public API surface exists?
-   Is an MCP server available?
-   Can an agent toolkit be built today?
-   What is the main blocker if not?
-   How trustworthy is the result?

The system is optimized for:

-   Accuracy
-   Evidence traceability
-   Recoverable batch execution
-   Structured outputs
-   Verification before analysis
-   Clear separation between research, analysis, and presentation

------------------------------------------------------------------------

# 2. Scope

## In Scope

-   Input dataset of 100 assigned apps
-   Automated source discovery
-   Official documentation retrieval
-   Structured LLM-based extraction
-   Evidence storage
-   Deterministic validation
-   Evidence verification
-   Targeted research retries
-   Confidence scoring
-   Human-review queue
-   Manual accuracy evaluation
-   Final dataset generation
-   Deterministic analytics
-   Product insight generation
-   Public case-study dashboard
-   Optional single-app live research demo
-   Meaningful Composio SDK integration

## Out of Scope

-   Building production integrations for all 100 apps
-   Authenticating into all 100 services
-   Paying for gated API access
-   Circumventing authentication, paywalls, robots restrictions, or
    access controls
-   Full autonomous browsing without bounded controls
-   A production-scale distributed crawler
-   A mandatory database for the static case study
-   A vector database unless later proven necessary

------------------------------------------------------------------------

# 3. System Architecture

``` text
                         ┌─────────────────────┐
                         │   data/input        │
                         │   apps.json         │
                         └──────────┬──────────┘
                                    │
                                    ▼
                    ┌──────────────────────────────┐
                    │      Pipeline Orchestrator   │
                    │                              │
                    │ app selection                │
                    │ checkpointing                │
                    │ retries                      │
                    │ stage transitions            │
                    └──────────────┬───────────────┘
                                   │
                                   ▼
┌────────────────────────────────────────────────────────────┐
│                    RESEARCH SUBSYSTEM                      │
│                                                            │
│ Query Builder                                              │
│      ↓                                                     │
│ Search Provider                                            │
│      ↓                                                     │
│ Source Ranker                                              │
│      ↓                                                     │
│ HTTP Retriever ──────→ Browser Fallback                    │
│      ↓                                                     │
│ Content Cleaner / Relevant Chunk Selector                  │
│      ↓                                                     │
│ Structured LLM Extractor                                   │
│      ↓                                                     │
│ Pydantic Validation                                        │
└──────────────────────────┬─────────────────────────────────┘
                           │
                           ▼
                  data/raw/{app_id}.json
                           │
                           ▼
┌────────────────────────────────────────────────────────────┐
│                  VERIFICATION SUBSYSTEM                    │
│                                                            │
│ Deterministic Validator                                    │
│      ↓                                                     │
│ Claim-Evidence Verifier                                    │
│      ↓                                                     │
│ Contradiction Detector                                     │
│      ↓                                                     │
│ Confidence Calculator                                      │
│      ↓                                                     │
│ Retry Decision ───→ Targeted Research ───→ Reverification │
│      ↓                                                     │
│ Human Review Decision                                      │
└──────────────────────────┬─────────────────────────────────┘
                           │
                           ▼
              data/verified/{app_id}.json
                           │
                           ▼
                 Final Dataset Builder
                           │
                           ▼
              data/final/final_dataset.json
                           │
              ┌────────────┴────────────┐
              ▼                         ▼
       Analytics Engine          Human Evaluation
              │                         │
              ▼                         ▼
       analytics.json       verification_summary.json
              │                         │
              └────────────┬────────────┘
                           ▼
                    React Dashboard
                           │
                           ▼
                    Vercel Deployment
```

------------------------------------------------------------------------

# 4. Architectural Principles

## 4.1 Stage Isolation

Each stage reads a defined input and writes a defined output.

A stage must not depend on hidden in-memory state from a previous stage.

## 4.2 Persistent Checkpoints

Each app is saved independently after meaningful stages.

``` text
input → raw → verified → final
```

A failed batch must be resumable.

## 4.3 Evidence Before Conclusion

Important claims must be connected to source evidence.

Unsupported certainty is not allowed.

## 4.4 Facts Before Verdict

The LLM extracts facts. Buildability is derived from normalized facts
using deterministic rules wherever possible.

## 4.5 Verification Before Analysis

Raw research must never feed headline dashboard metrics.

## 4.6 Explicit Uncertainty

The system must support:

``` text
Unclear
Not publicly documented
Conflicting evidence
Human review required
```

## 4.7 Minimal Necessary Infrastructure

Use files for persistence unless a database becomes necessary.

Do not add orchestration frameworks, vector databases, or distributed
infrastructure without a concrete requirement.

------------------------------------------------------------------------

# 5. Recommended Technology Stack

  Layer              Technology
  ------------------ ----------------------------------------------
  Core runtime       Python 3.11+
  Data models        Pydantic
  HTTP client        httpx
  HTML parsing       BeautifulSoup / readability-style extraction
  Browser fallback   Playwright
  LLM                Provider selected through an adapter
  Search             Tavily, Exa, Serper, or equivalent
  Agent tool layer   Composio SDK where useful
  Data analysis      Pandas
  File formats       JSON and CSV
  Frontend           React + Vite
  Styling            Tailwind CSS
  Charts             Recharts
  Deployment         Vercel
  Version control    GitHub
  Testing            pytest

The implementation should avoid hard-coding the entire system to one LLM
or search provider.

------------------------------------------------------------------------

# 6. Repository Structure

``` text
composio-integration-research/
│
├── README.md
├── .env.example
├── .gitignore
├── pyproject.toml
│
├── docs/
│   ├── PLAN.md
│   ├── TRD.md
│   ├── GUARDRAILS.md
│   ├── RESEARCH_METHODOLOGY.md
│   ├── VERIFICATION_METHODOLOGY.md
│   └── DASHBOARD_SPEC.md
│
├── config/
│   ├── settings.py
│   ├── enums.py
│   ├── classification_rules.py
│   └── confidence_rules.py
│
├── data/
│   ├── input/
│   │   └── apps.json
│   ├── cache/
│   ├── raw/
│   ├── verified/
│   ├── review/
│   │   ├── human_review_queue.json
│   │   └── human_review.csv
│   └── final/
│       ├── final_dataset.json
│       ├── final_dataset.csv
│       ├── analytics.json
│       ├── opportunity_segments.json
│       └── verification_summary.json
│
├── src/
│   ├── models/
│   │   ├── app.py
│   │   ├── source.py
│   │   ├── research.py
│   │   └── verification.py
│   │
│   ├── research/
│   │   ├── query_builder.py
│   │   ├── search_client.py
│   │   ├── source_ranker.py
│   │   ├── retriever.py
│   │   ├── browser.py
│   │   ├── content_processor.py
│   │   ├── extractor.py
│   │   └── service.py
│   │
│   ├── verification/
│   │   ├── deterministic.py
│   │   ├── evidence_verifier.py
│   │   ├── contradiction_detector.py
│   │   ├── confidence.py
│   │   ├── retry_planner.py
│   │   └── service.py
│   │
│   ├── classification/
│   │   └── buildability.py
│   │
│   ├── analysis/
│   │   ├── dataset_builder.py
│   │   ├── metrics.py
│   │   ├── opportunities.py
│   │   └── insights.py
│   │
│   ├── integrations/
│   │   ├── llm.py
│   │   ├── search.py
│   │   └── composio.py
│   │
│   ├── pipeline/
│   │   ├── orchestrator.py
│   │   ├── state.py
│   │   └── run.py
│   │
│   └── utils/
│       ├── files.py
│       ├── urls.py
│       └── logging.py
│
├── dashboard/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── fixtures/
│
└── scripts/
    ├── build_dataset.py
    ├── run_analysis.py
    └── export_dashboard_data.py
```

------------------------------------------------------------------------

# 7. Core Data Models

## 7.1 Input App

``` python
class InputApp(BaseModel):
    id: int
    name: str
    category: str
    website_hint: str | None = None
```

Example:

``` json
{
  "id": 1,
  "name": "Salesforce",
  "category": "CRM and Sales",
  "website_hint": "salesforce.com"
}
```

------------------------------------------------------------------------

## 7.2 Source Record

``` python
class SourceRecord(BaseModel):
    url: str
    title: str | None
    source_type: str
    domain: str
    is_official: bool
    retrieved_at: datetime
    relevant_text: str
    retrieval_method: str
```

Allowed `source_type` examples:

``` text
official_developer_docs
official_api_reference
official_help_center
official_github
official_company_page
secondary_source
```

------------------------------------------------------------------------

## 7.3 Evidence Record

``` python
class EvidenceRecord(BaseModel):
    claim_type: str
    claim: str
    url: str
    source_type: str
    source_title: str | None
    excerpt: str | None
```

`claim_type` examples:

``` text
description
authentication
access
api_surface
mcp
blocker
```

Evidence excerpts should remain short and used only to support internal
verification and reviewer traceability.

------------------------------------------------------------------------

## 7.4 Raw Research Record

``` python
class RawResearchRecord(BaseModel):
    id: int
    app_name: str
    category: str
    description: str | None

    auth_methods: list[str]
    primary_auth: str

    access_model: str
    access_requirements: str | None

    api_available: bool | None
    api_types: list[str]
    api_breadth: str
    api_summary: str | None

    mcp_status: str
    mcp_details: str | None

    proposed_blocker: str | None

    evidence: list[EvidenceRecord]
    uncertainties: list[str]
    research_notes: list[str]

    source_count: int
    official_source_count: int

    research_timestamp: datetime
```

The raw record does not contain the authoritative final buildability
verdict.

------------------------------------------------------------------------

## 7.5 Claim Verification

``` python
class ClaimVerification(BaseModel):
    claim_type: str
    claim: str
    supported: bool | None
    confidence: float
    reason: str
    evidence_urls: list[str]
```

------------------------------------------------------------------------

## 7.6 Verified App Record

``` python
class VerifiedAppRecord(RawResearchRecord):
    buildability: str
    main_blocker: str | None

    claim_verifications: list[ClaimVerification]

    confidence_score: int
    confidence_level: str

    verification_status: str
    retry_count: int

    first_pass_changes: list[str]
    unresolved_issues: list[str]

    verified_at: datetime
```

Allowed `verification_status`:

``` text
VERIFIED
VERIFIED_WITH_LIMITATIONS
HUMAN_REVIEW_REQUIRED
FAILED
```

------------------------------------------------------------------------

# 8. Controlled Enums

Normalization must happen before records enter the final dataset.

## Authentication

``` text
OAuth2
API Key
Basic Auth
Token
Other
None
Unclear
```

An app may support multiple methods.

## Access Model

``` text
Self-serve
Paid plan required
Admin approval required
Application/approval required
Partner-gated
Contact sales
Unclear
```

## API Breadth

``` text
Broad
Moderate
Limited
None
Unclear
```

## MCP Status

``` text
Official
Community
None found
Unclear
```

## Buildability

``` text
Build Now
Build with Constraints
Blocked
Unclear
```

## Confidence

``` text
High
Medium
Low
```

------------------------------------------------------------------------

# 9. Research Subsystem

## 9.1 Query Builder

### Input

``` text
InputApp
```

### Output

A bounded list of targeted search queries.

Example:

``` json
[
  {
    "purpose": "api",
    "query": "HubSpot official API documentation"
  },
  {
    "purpose": "auth",
    "query": "HubSpot API OAuth authentication official"
  },
  {
    "purpose": "access",
    "query": "HubSpot developer credentials API access requirements official"
  },
  {
    "purpose": "mcp",
    "query": "HubSpot MCP server Model Context Protocol"
  }
]
```

### Requirements

-   Query purposes must remain distinct.
-   Prefer the supplied website hint where appropriate.
-   Do not generate an unbounded number of searches.
-   MCP must be searched independently.

------------------------------------------------------------------------

## 9.2 Search Client

### Responsibilities

-   Send queries to the configured search provider.
-   Normalize provider-specific responses.
-   Return title, URL, snippet, and rank.
-   Enforce timeouts and bounded retries.

### Interface

``` python
async def search(query: str, limit: int = 5) -> list[SearchResult]:
    ...
```

### Requirements

-   Search results are candidates, not verified evidence.
-   Provider credentials must come from environment variables.
-   Search failures must not crash the entire batch.

------------------------------------------------------------------------

## 9.3 Source Ranker

Rank candidate URLs using:

1.  Official domain match
2.  Developer/docs subdomain
3.  Query-purpose relevance
4.  API/auth/MCP keyword relevance
5.  Duplicate removal

Prefer:

``` text
developers.company.com
docs.company.com
company.com/developers
official GitHub organization
```

Avoid treating:

``` text
SEO aggregators
copied documentation
forum speculation
search snippets
```

as primary evidence when official sources exist.

------------------------------------------------------------------------

## 9.4 Retriever

### Standard path

``` python
async def fetch(url: str) -> RetrievedPage:
    ...
```

Use:

-   Timeout
-   Redirect handling
-   Content-type checks
-   Response-size limits
-   User-agent identification if required

### Browser fallback

Use Playwright only when:

-   Page requires JavaScript rendering.
-   Standard retrieval returns unusable content.
-   Documentation content is hidden behind client-side navigation.

The browser must not attempt to bypass authentication or access
restrictions.

------------------------------------------------------------------------

## 9.5 Content Processor

### Input

Raw HTML or rendered page text.

### Processing

-   Remove scripts/styles/navigation noise.
-   Extract readable content.
-   Preserve headings where possible.
-   Select chunks relevant to the research purpose.
-   Enforce a maximum context budget.

### Output

``` json
{
  "url": "...",
  "title": "...",
  "relevant_text": "...",
  "matched_topics": ["authentication", "api"]
}
```

------------------------------------------------------------------------

## 9.6 Structured Extractor

The extractor uses the configured LLM.

### Input

``` text
App metadata
+
Ranked source records
+
Research schema
+
Controlled vocabularies
+
Extraction instructions
```

### Requirements

-   Use structured output/function calling where supported.
-   Validate output with Pydantic.
-   Reject malformed responses.
-   Allow one bounded repair attempt for schema errors.
-   Do not accept uncited major claims.
-   Preserve uncertainty.

### LLM Responsibilities

The LLM may:

-   Summarize what the app does.
-   Identify authentication methods from evidence.
-   Interpret access requirements.
-   Summarize API breadth.
-   distinguish official/community MCP evidence.
-   identify uncertainty.

The LLM must not:

-   Invent credentials.
-   Assume self-serve because documentation exists.
-   Assume no MCP merely because one source does not mention it.
-   Produce the final business verdict without rule evaluation.

------------------------------------------------------------------------

# 10. Composio SDK Integration

Composio should be used where it adds real value.

## 10.1 Integration Adapter

Create:

``` text
src/integrations/composio.py
```

Responsibilities may include:

-   Initialize the Composio client/session.
-   Expose selected agent tools.
-   Discover or inspect relevant toolkit/tool metadata if supported by
    the chosen implementation.
-   Support the optional live demo.

All Composio-specific logic must remain behind an adapter so the core
pipeline is not tightly coupled to SDK internals.

## 10.2 Optional Enrichment Model

If reliable toolkit metadata is collected:

``` python
class ComposioCoverage(BaseModel):
    toolkit_found: bool | None
    toolkit_identifier: str | None
    tool_count: int | None
    notes: str | None
```

This should remain separate from the assignment's core required facts
unless it directly contributes to the final analysis.

## 10.3 Live Demo Use

Recommended flow:

``` text
User selects one app
        ↓
Backend receives app identifier
        ↓
Research pipeline runs in bounded single-app mode
        ↓
Composio-enabled agent tools are used where configured
        ↓
Structured result returned
        ↓
UI shows stages, evidence, and verdict
```

Do not trigger the entire 100-app pipeline from the public dashboard.

------------------------------------------------------------------------

# 11. Verification Subsystem

## 11.1 Deterministic Validator

Rules include:

``` text
Build Now + Partner-gated → invalid
API unavailable + Broad API → invalid
Official MCP + no official evidence → invalid
No evidence for authentication → retry candidate
No evidence for access model → retry candidate
Malformed or duplicate URLs → warning/error
```

Interface:

``` python
def validate_record(record: RawResearchRecord) -> ValidationReport:
    ...
```

------------------------------------------------------------------------

## 11.2 Claim-Evidence Verifier

Verify major claims individually.

### Input

``` text
Claim
+
Relevant evidence only
```

### Output

``` json
{
  "supported": true,
  "confidence": 0.93,
  "reason": "Official documentation explicitly supports the claim."
}
```

The verifier should not receive unnecessary unrelated sources.

------------------------------------------------------------------------

## 11.3 Contradiction Detector

Detect:

-   Conflicting auth methods
-   Conflicting access requirements
-   Old versus current docs
-   Official versus community MCP confusion
-   Public documentation versus restricted credential access

Output:

``` json
{
  "has_conflict": true,
  "fields": ["access_model"],
  "details": ["Source A indicates self-serve; Source B requires approval."]
}
```

------------------------------------------------------------------------

## 11.4 Retry Planner

The retry planner converts verification failures into narrow research
tasks.

Example:

``` json
{
  "field": "access_model",
  "reason": "Insufficient evidence",
  "queries": [
    "ExampleApp create developer API credentials official",
    "ExampleApp API access approval partner official"
  ]
}
```

Requirements:

-   Retry only affected fields.
-   Maximum default retries per app: 2.
-   Preserve first-pass values for comparison.
-   Do not overwrite history silently.

------------------------------------------------------------------------

## 11.5 Confidence Calculator

Confidence must be deterministic or mostly deterministic.

Suggested weighted dimensions:

  Dimension                           Weight
  --------------------------------- --------
  Official source coverage                20
  Authentication verified                 15
  Access verified                         20
  API surface verified                    15
  MCP check completed                     10
  No unresolved contradictions            10
  Deterministic validation passed         10

Total:

``` text
0–100
```

Suggested mapping:

``` text
85–100 → High
60–84  → Medium
0–59   → Low
```

Weights may be adjusted before the full run but should not be changed
afterward merely to improve reported results.

------------------------------------------------------------------------

# 12. Buildability Classification Engine

The classifier consumes verified facts.

Conceptual logic:

``` python
def classify(record: VerifiedFacts) -> BuildabilityResult:
    if record.api_available is False:
        return Blocked("No meaningful public API")

    if record.access_model in {
        "Partner-gated",
        "Contact sales"
    }:
        return Blocked("Access requires outreach or partnership")

    if record.api_breadth in {"None"}:
        return Blocked("No meaningful API surface")

    if record.access_model in {
        "Paid plan required",
        "Admin approval required",
        "Application/approval required"
    }:
        return BuildWithConstraints(...)

    if (
        record.api_available is True
        and record.api_breadth in {"Broad", "Moderate"}
        and record.access_model == "Self-serve"
    ):
        return BuildNow()

    return Unclear(...)
```

Rules must be documented and tested.

The exact verdict may still require a narrow exception mechanism for
genuine edge cases. Any exception must be recorded with a reason.

------------------------------------------------------------------------

# 13. Pipeline Orchestrator

## 13.1 App State Machine

``` text
PENDING
   ↓
RESEARCHING
   ↓
RAW_COMPLETE
   ↓
VERIFYING
   ├──→ RETRY_REQUIRED
   │          ↓
   │      RESEARCHING
   │
   ├──→ HUMAN_REVIEW
   │
   ├──→ VERIFIED
   │
   └──→ FAILED
```

## 13.2 Execution Modes

Required:

``` text
single app
limited batch
all apps
resume incomplete
force rerun selected app
verification-only
analysis-only
```

Example CLI:

``` bash
python -m src.pipeline.run --app-id 21
python -m src.pipeline.run --limit 5
python -m src.pipeline.run --all
python -m src.pipeline.run --resume
python -m src.pipeline.run --verify-only
```

## 13.3 Concurrency

Initial implementation should use conservative bounded concurrency.

Requirements:

-   Respect provider rate limits.
-   Avoid launching all 100 apps simultaneously.
-   Make concurrency configurable.
-   Default to a small worker count.
-   Save each completed result immediately.

------------------------------------------------------------------------

# 14. File Persistence

Use atomic writes where practical:

``` text
write temporary file
   ↓
validate serialized content
   ↓
rename to final path
```

Do not leave partially written JSON as valid results.

Suggested naming:

``` text
001_salesforce.json
002_hubspot.json
...
100_grain.json
```

------------------------------------------------------------------------

# 15. Caching

Cache expensive retrieval results where useful.

Cache key may include:

``` text
normalized URL
retrieval method
```

Cache should store:

``` text
URL
retrieved timestamp
content
status
```

A force-refresh option should exist for stale or incorrect sources.

Do not let cache silently override explicit rerun behavior.

------------------------------------------------------------------------

# 16. Logging

Use structured logs.

Required fields:

``` text
timestamp
app_id
app_name
stage
status
duration
retry_count
source_count
error_type
error_message
```

Do not log:

-   API keys
-   Access tokens
-   Full environment variables
-   Sensitive authorization headers

Suggested log levels:

``` text
INFO    normal pipeline progress
WARNING recoverable issue
ERROR   failed operation
DEBUG   local development details
```

------------------------------------------------------------------------

# 17. Error Handling

## Search Failure

-   Retry with bounded exponential backoff.
-   Try alternate query.
-   Mark research incomplete if unresolved.

## Retrieval Failure

-   Try browser fallback where appropriate.
-   Continue with other sources.
-   Record inaccessible URL.

## LLM Schema Failure

-   Attempt structured repair once.
-   If still invalid, mark stage failed/retryable.

## Verification Failure

-   Generate targeted retry.
-   After retry limit, flag human review.

## Single-App Failure

-   Record failure.
-   Continue batch.
-   Do not terminate all 100 apps.

------------------------------------------------------------------------

# 18. Human Review Workflow

## Queue Record

``` json
{
  "app_id": 90,
  "app_name": "Example",
  "fields": ["access_model", "mcp_status"],
  "reasons": [
    "Conflicting official sources",
    "No authoritative MCP evidence"
  ],
  "suggested_sources": [],
  "current_values": {}
}
```

## Human Review Output

``` text
app_id
field
first_pass_value
pipeline_final_value
human_value
first_pass_correct
pipeline_final_correct
notes
evidence_url
```

Human corrections must be auditable and must not erase the original
agent output.

------------------------------------------------------------------------

# 19. Final Dataset Builder

The builder:

1.  Loads verified records.
2.  Applies approved human corrections.
3.  Re-runs buildability classification if corrected fields affect
    verdict.
4.  Validates all records.
5.  Sorts by assignment ID.
6.  Writes JSON and CSV.

Requirements:

-   Exactly one canonical record per app.
-   Duplicate app IDs are fatal.
-   Missing apps are reported.
-   Failed/unresolved apps remain visible rather than disappearing.

------------------------------------------------------------------------

# 20. Analysis Engine

Use Pandas or standard Python.

## Required Metrics

``` text
Total apps
Buildability distribution
Access distribution
Authentication distribution
API breadth distribution
MCP distribution
Confidence distribution
Category-level buildability
Category-level self-serve rate
Top blockers
Quick-win apps
Outreach opportunities
```

## Data Integrity

All chart values must be generated from the canonical final dataset.

Do not manually type metric values into the dashboard.

## Analytics Output

Example:

``` json
{
  "generated_at": "2026-07-13T00:00:00Z",
  "summary": {
    "total_apps": 100,
    "build_now": 0,
    "build_with_constraints": 0,
    "blocked": 0,
    "unclear": 0
  },
  "auth_distribution": [],
  "access_distribution": [],
  "category_analysis": [],
  "blockers": [],
  "opportunity_segments": []
}
```

Numbers above are placeholders until the real pipeline runs.

------------------------------------------------------------------------

# 21. Insight Generation

An optional LLM step may turn calculated analytics into concise
findings.

Input:

``` text
Verified aggregate metrics only
+
Instructions not to invent numbers
```

Output:

``` json
[
  {
    "headline": "...",
    "explanation": "...",
    "supporting_metric_keys": [
      "category_analysis.developer_infra.build_now_rate"
    ]
  }
]
```

Every insight must reference underlying metric keys.

------------------------------------------------------------------------

# 22. Dashboard Architecture

``` text
dashboard/
│
├── src/
│   ├── components/
│   ├── sections/
│   ├── charts/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   └── App.jsx
│
└── public/
    └── data/
        ├── final_dataset.json
        ├── analytics.json
        └── verification_summary.json
```

The dashboard should use static generated data for the main case study.

Benefits:

-   Fast
-   Cheap
-   Reproducible
-   No database dependency
-   No risk of rerunning expensive research on page load

------------------------------------------------------------------------

# 23. Dashboard Data Contracts

## `final_dataset.json`

Used by:

-   100-app explorer
-   App detail drawer
-   Filters
-   Evidence views

## `analytics.json`

Used by:

-   Hero metrics
-   Charts
-   Category comparisons
-   Opportunity matrix

## `verification_summary.json`

Used by:

-   Accuracy section
-   First-pass versus final comparison
-   Failure modes
-   Human review statistics

The frontend must not independently recalculate critical metrics
differently from the analysis engine.

------------------------------------------------------------------------

# 24. Dashboard Functional Requirements

## Executive Summary

Must show:

-   Total apps
-   Buildability summary
-   Verified sample accuracy
-   Main headline finding

## Opportunity Section

Must show:

-   Quick Wins
-   Build with Constraints
-   Outreach Opportunities
-   Blocked / Low Priority

## Pattern Analysis

Must include useful views for:

-   Category buildability
-   Auth distribution
-   Access distribution
-   Common blockers
-   MCP availability

## App Explorer

Must support:

-   Search
-   Category filter
-   Auth filter
-   Access filter
-   Buildability filter
-   MCP filter
-   Confidence filter

## App Detail

Must show:

-   One-line description
-   Auth
-   Access
-   API surface
-   MCP
-   Verdict
-   Blocker
-   Confidence
-   Verification status
-   Evidence links

## Workflow Section

Must explain:

``` text
Input → Research → Verification → Retry → Human Check → Analysis
```

## Verification Section

Must show:

-   Sampling method
-   Sample size
-   First-pass accuracy
-   Final accuracy
-   Corrections
-   Failure modes

------------------------------------------------------------------------

# 25. Optional Live Demo Architecture

The live demo is separate from the static dashboard dataset.

``` text
Dashboard
   ↓
POST /api/research
   ↓
Validate requested app/input
   ↓
Run bounded single-app research
   ↓
Return progress/result
```

Requirements:

-   Rate limit the endpoint.
-   Do not expose provider API keys.
-   Limit runtime and retries.
-   Do not permit arbitrary internal URL fetching.
-   Do not allow the public user to trigger the full batch.
-   If deployment limits make live execution unreliable, provide a
    clearly runnable local trigger instead.

------------------------------------------------------------------------

# 26. API Contract for Optional Live Demo

## Request

``` json
{
  "app_name": "Slack",
  "website_hint": "slack.com"
}
```

## Response

``` json
{
  "status": "completed",
  "result": {
    "app_name": "Slack",
    "auth_methods": [],
    "access_model": "",
    "api_breadth": "",
    "mcp_status": "",
    "buildability": "",
    "confidence_score": 0,
    "evidence": []
  }
}
```

Do not return internal prompts, secrets, raw provider payloads, or
sensitive logs.

------------------------------------------------------------------------

# 27. Environment Configuration

Expected variables may include:

``` text
LLM_API_KEY=
SEARCH_API_KEY=
COMPOSIO_API_KEY=
LLM_MODEL=
SEARCH_PROVIDER=
MAX_CONCURRENCY=
MAX_RETRIES=
```

Rules:

-   Real `.env` files must not be committed.
-   `.env.example` contains names only, never real secrets.
-   Application code reads secrets through environment variables.
-   Required configuration must be documented in README.

------------------------------------------------------------------------

# 28. Security Requirements

Detailed rules belong in `GUARDRAILS.md`, but the implementation must
enforce:

-   No committed secrets.
-   No secrets in frontend bundles.
-   No authentication bypass.
-   No scraping of private or gated content.
-   No arbitrary command execution from LLM output.
-   No arbitrary filesystem writes from model-generated paths.
-   No unvalidated arbitrary URL fetching in a public endpoint.
-   Bounded retries and execution.
-   Safe logging.

------------------------------------------------------------------------

# 29. Prompt Architecture

Keep prompts versioned in code or dedicated prompt files.

Suggested prompts:

``` text
research_extraction
claim_verification
contradiction_analysis
retry_query_generation
insight_generation
```

Each prompt should define:

-   Role
-   Input
-   Allowed evidence
-   Output schema
-   Uncertainty behavior
-   Prohibited assumptions

Prompt changes after the first full run should be documented if they
materially affect results.

------------------------------------------------------------------------

# 30. Testing Requirements

## Unit Tests

Required for:

-   Enum normalization
-   Pydantic models
-   Buildability classification
-   Confidence calculation
-   Dataset merging
-   Analytics calculations

## Integration Tests

Test at least:

-   Search → retrieval
-   Retrieval → extraction
-   Raw result → verification
-   Verification failure → retry
-   Verified records → final dataset

## End-to-End Smoke Test

Run on three representative apps:

``` text
one clearly self-serve
one clearly gated
one ambiguous
```

Expected:

``` text
3 input records
→ 3 raw records
→ verification
→ retry where required
→ 3 final statuses
→ analytics output
```

------------------------------------------------------------------------

# 31. Performance Requirements

This is a take-home research pipeline, not a low-latency production
service.

Priorities:

1.  Correctness
2.  Recoverability
3.  Cost control
4.  Runtime

Requirements:

-   Per-app checkpointing
-   Configurable concurrency
-   Bounded retries
-   Request timeouts
-   Retrieval caching
-   No all-or-nothing batch transaction

------------------------------------------------------------------------

# 32. Observability Metrics

Track:

``` text
apps attempted
apps completed
apps failed
average sources per app
official source coverage
first-pass verification failures
retry count
human-review count
average confidence
pipeline duration
```

These metrics can also strengthen the case-study workflow section.

------------------------------------------------------------------------

# 33. Implementation Milestones

## M1: Foundation

Deliver:

``` text
repository scaffold
apps.json
models
enums
classification rules
configuration
```

## M2: Research MVP

Deliver:

``` text
query builder
search adapter
retriever
content processor
structured extractor
3 raw app results
```

## M3: Verification MVP

Deliver:

``` text
deterministic validator
claim verifier
retry planner
confidence scoring
3 verified results
```

## M4: Stable Small Batch

Deliver:

``` text
5–10 diverse apps
failure analysis
prompt refinements
locked pipeline
```

## M5: Full Batch

Deliver:

``` text
100 processed apps
review queue
verified records
```

## M6: Human Evaluation

Deliver:

``` text
manual sample
first-pass accuracy
final accuracy
correction examples
```

## M7: Analysis

Deliver:

``` text
final_dataset.json
final_dataset.csv
analytics.json
opportunity segments
headline insights
```

## M8: Dashboard

Deliver:

``` text
executive summary
opportunity view
charts
app explorer
workflow
verification
limitations
proof
```

## M9: Deployment

Deliver:

``` text
live case study
source repository
README
final integrity audit
```

------------------------------------------------------------------------

# 34. Acceptance Criteria

## Research

-   [ ] Each app can be processed independently.
-   [ ] Research output conforms to schema.
-   [ ] Important claims contain evidence.
-   [ ] Official sources are prioritized.
-   [ ] Uncertainty is preserved.

## Verification

-   [ ] Raw results never directly become final records.
-   [ ] Deterministic checks run on every record.
-   [ ] Major claims are verified.
-   [ ] Targeted retries are bounded.
-   [ ] Human-review cases are explicit.
-   [ ] First-pass changes are preserved.

## Analysis

-   [ ] Only final verified data is analyzed.
-   [ ] Metrics are generated programmatically.
-   [ ] Opportunity segments follow documented rules.
-   [ ] Headline findings map to real metrics.

## Dashboard

-   [ ] Reviewer understands the main result quickly.
-   [ ] All 100 apps are inspectable.
-   [ ] Evidence is accessible.
-   [ ] Verification methodology is visible.
-   [ ] Failures and limitations are disclosed.
-   [ ] No secrets or private configuration reach the client.

------------------------------------------------------------------------

# 35. Technical Decisions Summary

  Decision              Choice
  --------------------- -------------------------------------------------
  Primary runtime       Python
  Pipeline style        Modular staged pipeline
  Agent framework       Plain orchestration first
  Data validation       Pydantic
  Persistence           JSON/CSV files
  Research retrieval    Search + HTTP + browser fallback
  Verification          Deterministic + LLM claim checks + human sample
  Verdict generation    Rule-based after verified facts
  Analysis              Pandas
  Main dashboard data   Precomputed static JSON
  Frontend              React + Vite
  Deployment            Vercel
  Composio role         Tool/integration layer and optional live proof
  Database              Not required initially
  Vector database       Not required initially

------------------------------------------------------------------------

# 36. Final End-to-End Data Flow

``` text
1. apps.json
      │
      ▼
2. InputApp
      │
      ▼
3. Query Builder
      │
      ▼
4. Search Results
      │
      ▼
5. Ranked Candidate Sources
      │
      ▼
6. Retrieved + Cleaned Evidence
      │
      ▼
7. LLM Structured Extraction
      │
      ▼
8. RawResearchRecord
      │
      ▼
9. Deterministic Validation
      │
      ▼
10. Claim-Evidence Verification
      │
      ▼
11. Contradiction Detection
      │
      ├── insufficient → targeted retry → step 3/4
      │
      ├── unresolved → human review
      │
      ▼
12. Verified Facts
      │
      ▼
13. Rule-Based Buildability Classification
      │
      ▼
14. VerifiedAppRecord
      │
      ▼
15. Human Sample Evaluation / Corrections
      │
      ▼
16. final_dataset.json
      │
      ▼
17. Pandas Analysis
      │
      ├── analytics.json
      ├── opportunity_segments.json
      └── verification_summary.json
      │
      ▼
18. React Case Study
      │
      ▼
19. Vercel Deployment
```

------------------------------------------------------------------------

# 37. Next Document

Create `GUARDRAILS.md` next.

It should define:

-   Agent permissions and prohibited actions
-   Secret and `.env` handling
-   Evidence quality requirements
-   Source hierarchy
-   Anti-hallucination rules
-   Browser and scraping boundaries
-   Data integrity constraints
-   Human-review requirements
-   LLM output restrictions
-   Repository and deployment safety
