# Composio AI Product Ops Take-Home Assignment

## Detailed Project Plan

**Project:** AI-powered integration research, verification, analysis,
and case-study system\
**Primary objective:** Research 100 apps, determine their agent-toolkit
buildability, verify the findings, identify cross-app patterns, and
present the results in a self-explanatory live case study.

------------------------------------------------------------------------

## 1. Project Goal

Build a trustworthy research pipeline that answers, for each of the 100
assigned apps:

-   What does the app do?
-   Which authentication methods does its API support?
-   Can a developer obtain credentials through a self-serve path, or is
    access gated?
-   What public API surface exists?
-   Is an MCP server available, and is it official or community-built?
-   Could an agent toolkit be built today?
-   If not, what is the primary blocker?
-   What evidence supports each important claim?

The project must go beyond producing 100 rows. It must convert the
verified research into product-level insights such as:

-   Which categories are easiest to integrate?
-   Which authentication patterns dominate?
-   What are the most common blockers?
-   Which apps are immediate build opportunities?
-   Which apps require business development or partnership outreach?
-   Where does the research agent fail or require human judgment?

------------------------------------------------------------------------

## 2. Success Criteria

The project is complete when:

1.  All 100 apps have structured research records.
2.  Important claims are backed by evidence URLs.
3.  The first-pass research is independently checked by a verification
    layer.
4.  Low-confidence or contradictory results are retried or flagged for
    human review.
5.  A representative sample is manually cross-checked against real
    documentation.
6.  First-pass and final verified accuracy are measured and reported.
7.  Analysis is generated from verified data, not raw LLM output.
8.  The final case study communicates the main findings within
    approximately two minutes.
9.  The repository contains clear instructions to run the research
    pipeline.
10. The live case study includes findings, methodology, workflow,
    verification, limitations, and proof that the system was built.

------------------------------------------------------------------------

# 3. High-Level System

``` text
Assignment App List
        │
        ▼
   apps.json
        │
        ▼
┌──────────────────────────┐
│ Phase 1: Research Agent  │
│                          │
│ Source discovery         │
│ Page retrieval           │
│ Evidence extraction      │
│ Structured LLM output    │
└────────────┬─────────────┘
             │
             ▼
      Raw Research Data
             │
             ▼
┌──────────────────────────┐
│ Phase 2: Verification    │
│                          │
│ Schema checks            │
│ Evidence checks          │
│ Contradiction checks     │
│ Targeted retries         │
│ Confidence scoring       │
│ Human review queue       │
└────────────┬─────────────┘
             │
             ▼
      Verified Dataset
             │
             ▼
┌──────────────────────────┐
│ Phase 3: Analysis        │
│                          │
│ Deterministic metrics    │
│ Category comparisons     │
│ Opportunity segmentation│
│ Product insights         │
└────────────┬─────────────┘
             │
             ▼
      Analytics Outputs
             │
             ▼
┌──────────────────────────┐
│ Phase 4: Case Study      │
│                          │
│ Executive findings       │
│ Charts and matrices      │
│ 100-app explorer         │
│ Agent workflow           │
│ Verification proof       │
│ Live demo / runnable proof│
└──────────────────────────┘
```

------------------------------------------------------------------------

# 4. Core Architectural Principle

Every stage must produce a persistent, structured artifact that becomes
the input to the next stage.

``` text
apps.json
    ↓
raw/{app_id}.json
    ↓
verified/{app_id}.json
    ↓
final_dataset.json
    ↓
analytics.json
    ↓
dashboard
```

This provides:

-   Traceability
-   Easy debugging
-   Safe reruns
-   Checkpointing
-   Reproducibility
-   Clear first-pass versus final comparisons
-   No need to rerun expensive research when only analysis or UI changes

------------------------------------------------------------------------

# 5. Phase 0: Project Foundation

## Objective

Create the project structure, lock the research schema, define
classification rules, and prepare the 100-app input before building the
research agent.

## Tasks

### 5.1 Create the repository

Suggested structure:

``` text
composio-integration-research/
│
├── README.md
├── .env.example
├── .gitignore
│
├── docs/
│   ├── PLAN.md
│   ├── TRD.md
│   ├── GUARDRAILS.md
│   ├── RESEARCH_METHODOLOGY.md
│   └── VERIFICATION_METHODOLOGY.md
│
├── config/
│   ├── settings.py
│   ├── enums.py
│   └── classification_rules.py
│
├── data/
│   ├── input/
│   │   └── apps.json
│   ├── raw/
│   ├── verified/
│   ├── final/
│   │   ├── final_dataset.json
│   │   ├── final_dataset.csv
│   │   ├── analytics.json
│   │   └── verification_summary.json
│   └── review/
│       └── human_review.csv
│
├── src/
│   ├── research/
│   ├── verification/
│   ├── analysis/
│   ├── integrations/
│   └── pipeline/
│
├── dashboard/
│
├── tests/
│
└── scripts/
```

### 5.2 Create `apps.json`

Each input record should contain only known assignment metadata:

``` json
{
  "id": 1,
  "name": "Salesforce",
  "category": "CRM and Sales",
  "website_hint": "salesforce.com"
}
```

Do not pre-fill research conclusions manually.

### 5.3 Lock controlled vocabularies

Use normalized values so the dataset can be analyzed reliably.

**Authentication** - OAuth2 - API Key - Basic Auth - Token - Other -
None - Unclear

**Access** - Self-serve - Paid plan required - Admin approval required -
Application/approval required - Partner-gated - Contact sales - Unclear

**API breadth** - Broad - Moderate - Limited - None - Unclear

**MCP status** - Official - Community - None found - Unclear

**Buildability** - Build Now - Build with Constraints - Blocked -
Unclear

**Confidence** - High - Medium - Low

### 5.4 Define buildability rules

The verdict should be primarily rule-based.

**Build Now** - Meaningful public API exists. - Credentials are
obtainable without partnership or commercial approval. - API surface
supports useful agent actions.

**Build with Constraints** - API exists and is useful. - Access requires
a paid plan, admin setup, approval, restricted scopes, or another
non-fatal constraint.

**Blocked** - No meaningful public API exists, or - API access is
partner-only/contact-sales gated, or - Credentials cannot reasonably be
obtained for development.

**Unclear** - Evidence is insufficient or contradictory.

### Phase 0 Output

``` text
Repository scaffold
apps.json
Research schema
Controlled enums
Classification rules
Documentation skeleton
```

### Exit Criteria

-   All 100 apps are present exactly once.
-   Schema can represent expected edge cases.
-   Classification rules are written before the bulk run.
-   No agent implementation begins before the output contract is stable.

------------------------------------------------------------------------

# 6. Phase 1: Research Agent

## Objective

Automatically research each app and create a structured first-pass
record backed by evidence.

## 6.1 Research Orchestrator

The orchestrator controls the lifecycle of each app.

``` text
Load app
   ↓
Check whether result already exists
   ↓
Discover sources
   ↓
Retrieve source content
   ↓
Extract structured facts
   ↓
Validate schema
   ↓
Save raw result
   ↓
Continue to next app
```

Responsibilities:

-   Iterate over all apps.
-   Support single-app and batch execution.
-   Save after every app.
-   Retry transient failures.
-   Log status and errors.
-   Resume interrupted runs.
-   Avoid duplicate processing unless explicitly forced.

Suggested commands:

``` bash
python -m src.pipeline.run --app-id 1
python -m src.pipeline.run --limit 5
python -m src.pipeline.run --all
python -m src.pipeline.run --resume
```

## 6.2 Source Discovery

For each app, generate targeted queries covering distinct research
dimensions:

``` text
{app} official API documentation
{app} API authentication OAuth API key
{app} developer credentials access requirements
{app} API pricing partner approval
{app} MCP server Model Context Protocol
```

Source priority:

1.  Official developer documentation
2.  Official API reference
3.  Official authentication documentation
4.  Official help center or product documentation
5.  Official company GitHub repository
6.  Reliable secondary source only when official evidence is unavailable

Search results are discovery inputs, not automatically accepted
evidence.

## 6.3 Page Retrieval

Preferred retrieval sequence:

``` text
HTTP fetch
   ↓ if insufficient
Readable-content extraction
   ↓ if JS-rendered or blocked
Browser automation fallback
   ↓
Relevant text chunks
```

Avoid using expensive browser automation for every page.

Potential tooling:

-   `httpx` or `requests` for standard retrieval
-   HTML-to-text/readability extraction
-   Playwright for JS-heavy pages
-   Search provider API for discovery

## 6.4 Content Filtering

Do not send entire websites blindly to the LLM.

Extract sections related to:

-   Authentication
-   OAuth
-   API keys/tokens
-   Developer account creation
-   Pricing/access restrictions
-   Partner programs
-   REST/GraphQL/API reference
-   MCP/Model Context Protocol
-   Available resources/actions

Preserve:

-   Source URL
-   Page title
-   Retrieved timestamp
-   Relevant excerpt/chunk
-   Source type

## 6.5 Structured LLM Extraction

The LLM receives:

``` text
App metadata
+
Retrieved evidence
+
Strict research instructions
+
Output schema
```

The LLM extracts facts but must not freely invent missing information.

Expected raw record:

``` json
{
  "id": 1,
  "app_name": "Example",
  "category": "CRM and Sales",
  "description": "One-line description",
  "auth": {
    "methods": ["OAuth2"],
    "primary": "OAuth2"
  },
  "access": {
    "model": "Self-serve",
    "requirements": "Developer account required"
  },
  "api": {
    "available": true,
    "types": ["REST"],
    "breadth": "Broad",
    "summary": "Covers contacts, deals, and activities"
  },
  "mcp": {
    "status": "None found",
    "details": null
  },
  "evidence": [
    {
      "claim_type": "authentication",
      "claim": "OAuth2 is supported",
      "url": "https://...",
      "source_type": "official_docs"
    }
  ],
  "research_notes": [],
  "uncertainties": []
}
```

## 6.6 Composio SDK Integration

Use Composio where it has a real architectural purpose.

Potential uses:

1.  **Agent tool layer**
    -   Provide connected tools to the research agent where useful.
    -   Demonstrate tool discovery/execution through Composio.
2.  **Toolkit coverage enrichment**
    -   Check whether a relevant Composio toolkit already exists.
    -   Record toolkit/tool availability as an additional internal or
        dashboard dimension if reliable and relevant.
3.  **Live proof**
    -   Use Composio in a runnable single-app research demonstration.

Do not force Composio to replace general web research if it is not the
correct tool for that job.

### Phase 1 Output

``` text
data/raw/001_salesforce.json
data/raw/002_hubspot.json
...
data/raw/100_grain.json
```

### Exit Criteria

-   Every completed app has a valid raw JSON file.
-   Every important conclusion has evidence or is explicitly marked
    uncertain.
-   Failed apps are logged rather than silently skipped.
-   A run can resume without repeating completed work.

------------------------------------------------------------------------

# 7. Phase 2: Verification Engine

## Objective

Challenge first-pass research before it enters the final dataset.

Verification must be treated as a separate system, not a prompt that
says "double-check yourself."

## 7.1 Layer A: Deterministic Validation

Use Python/Pydantic rules to detect:

-   Missing required fields
-   Invalid enum values
-   Missing evidence
-   Duplicate or malformed URLs
-   Contradictory combinations
-   Unsupported buildability verdicts
-   API unavailable but API breadth marked broad
-   "Build Now" despite partner-gated access
-   MCP marked official without an official source

Output:

``` json
{
  "schema_valid": true,
  "rule_violations": [],
  "missing_fields": [],
  "requires_research_retry": false
}
```

## 7.2 Layer B: Evidence Verification

For important claims, verify whether the cited evidence actually
supports the claim.

Priority claims:

-   Authentication
-   Access/gating
-   API availability and breadth
-   MCP status
-   Main blocker

Verifier output:

``` json
{
  "claim": "OAuth2 is supported",
  "supported": true,
  "confidence": 0.94,
  "reason": "The official authentication documentation explicitly describes OAuth2."
}
```

The verifier must not use the original answer as proof.

## 7.3 Layer C: Contradiction Detection

Examples:

-   One source suggests self-serve while another requires approval.
-   Old documentation conflicts with current documentation.
-   A community MCP is incorrectly labeled official.
-   Public API exists, but usable endpoints require enterprise access.

Conflicts should trigger targeted research.

## 7.4 Targeted Retry Loop

``` text
Verification issue
      ↓
Generate a narrow follow-up question
      ↓
Search specifically for missing/contradictory evidence
      ↓
Retrieve new evidence
      ↓
Update affected fields only
      ↓
Re-run verification
```

Examples:

``` text
"Is API access available on a free/trial developer account?"
"Is this MCP server maintained by the app vendor?"
"Does creating API credentials require partner approval?"
```

Set a maximum retry count to avoid infinite loops.

## 7.5 Confidence Scoring

Confidence should be derived from evidence quality and verification
status, not from an unsupported LLM self-rating.

Possible scoring dimensions:

-   Official source coverage
-   Direct support for authentication claim
-   Direct support for access claim
-   Direct support for API claim
-   MCP check completed
-   No unresolved contradictions
-   Verification passed

Store both:

``` text
confidence_score: 0–100
confidence_level: High / Medium / Low
```

## 7.6 Human Review Queue

Flag records when:

-   Confidence remains below threshold.
-   Official evidence cannot be found.
-   Sources conflict.
-   Access conditions are ambiguous.
-   The app is partner-gated and details are not public.
-   The MCP status is uncertain.
-   Verification retries are exhausted.

Output:

``` text
data/review/human_review_queue.json
```

### Phase 2 Output

``` text
data/verified/{app_id}.json
human_review_queue.json
verification logs
first-pass versus final change records
```

### Exit Criteria

-   No raw result enters the final dataset directly.
-   All final records have a verification status.
-   Unresolved uncertainty remains visible.
-   Corrections from first pass are preserved for reporting.

------------------------------------------------------------------------

# 8. Phase 3: Human Accuracy Evaluation

## Objective

Measure how trustworthy the agent is using manual cross-checks against
real documentation.

## Sampling Strategy

Use a representative sample across:

-   All 10 categories
-   Different auth types
-   Different buildability verdicts
-   High-, medium-, and low-confidence records

Recommended target:

-   10--20 manually reviewed apps, depending on available time
-   Plus mandatory review of unresolved low-confidence cases

## Review Fields

``` text
App
Field checked
First-pass answer
Verified pipeline answer
Human answer
First-pass correct?
Final correct?
Notes
Evidence
```

## Accuracy Reporting

Report at minimum:

-   Sample size
-   Sampling method
-   First-pass accuracy
-   Final accuracy
-   Number of corrected claims
-   Common failure modes

Do not claim 100% accuracy unless the measurement genuinely supports it.

### Phase 3 Output

``` text
human_review.csv
verification_summary.json
documented examples of hits, misses, and corrections
```

------------------------------------------------------------------------

# 9. Phase 4: Final Dataset Assembly

## Objective

Create the canonical dataset consumed by analysis and the dashboard.

Merge all verified records into:

``` text
data/final/final_dataset.json
data/final/final_dataset.csv
```

Canonical record should include:

``` json
{
  "id": 1,
  "app_name": "Example",
  "category": "CRM and Sales",
  "description": "...",
  "auth_methods": ["OAuth2"],
  "primary_auth": "OAuth2",
  "access_model": "Self-serve",
  "api_available": true,
  "api_types": ["REST"],
  "api_breadth": "Broad",
  "mcp_status": "None found",
  "buildability": "Build Now",
  "main_blocker": null,
  "confidence_score": 94,
  "confidence_level": "High",
  "verification_status": "Verified",
  "evidence": []
}
```

Buildability should be recalculated using the locked classification
rules after the facts are finalized.

------------------------------------------------------------------------

# 10. Phase 5: Analysis Engine

## Objective

Turn verified records into product decisions.

Use deterministic Python/Pandas calculations for all metrics.

## Required Analyses

### Overall

-   Total apps researched
-   Build Now count/rate
-   Build with Constraints count/rate
-   Blocked count/rate
-   Self-serve versus gated
-   Auth distribution
-   API breadth distribution
-   MCP distribution
-   Confidence distribution

### Category-level

For each of the 10 categories:

-   Buildability rate
-   Self-serve rate
-   Dominant authentication
-   Common blockers
-   MCP availability
-   Average confidence

### Blocker analysis

Examples:

-   Partner gating
-   Paid-plan requirement
-   Admin approval
-   Limited API surface
-   No public API
-   Unclear documentation
-   Restricted scopes

### Opportunity segmentation

**Quick Wins** - Strong API - Self-serve access - Useful action surface

**Build with Constraints** - Technically viable - Requires
plan/admin/setup restrictions

**Outreach Opportunities** - Strong technical opportunity - Blocked by
partnership or commercial access

**Low Priority / Blocked** - No meaningful public integration path

## Insight Generation

The LLM may interpret verified metrics, but:

-   It must receive calculated numbers.
-   It must not calculate or invent statistics.
-   Every headline insight must be traceable to analytics output.

### Phase 5 Output

``` text
analytics.json
opportunity_segments.json
headline_insights.json
```

------------------------------------------------------------------------

# 11. Phase 6: Dashboard / Case Study

## Objective

Create a self-explanatory page that a reviewer can understand quickly
without narration.

The dashboard is a presentation layer. It should consume prepared JSON
outputs rather than rerunning the research pipeline.

## Information Hierarchy

### Section 1: Executive Summary

Immediately show:

-   100 apps researched
-   Build Now count/rate
-   Gated or constrained count/rate
-   Verified sample accuracy
-   One strong headline finding

The first screen should answer:

> What did you find?

### Section 2: What Should Composio Do?

Show decision-oriented opportunity segmentation:

-   Quick Wins
-   Build with Constraints
-   Outreach Opportunities
-   Blocked / Low Priority

Surface representative apps and explain the criteria.

### Section 3: Cross-App Patterns

Visualize:

-   Buildability by category
-   Authentication distribution
-   Self-serve versus gated
-   Most common blockers
-   MCP availability

Each chart should answer a product question, not merely display data.

### Section 4: 100-App Explorer

Required capabilities:

-   Search
-   Filter by category
-   Filter by auth
-   Filter by access
-   Filter by buildability
-   Filter by MCP status
-   Filter by confidence

Each app detail view should show:

-   Description
-   Auth
-   Access model
-   API surface
-   MCP status
-   Buildability verdict
-   Main blocker
-   Confidence
-   Verification status
-   Evidence links

### Section 5: How the Agent Works

Show:

``` text
Input
→ Source Discovery
→ Retrieval
→ Structured Extraction
→ Verification
→ Targeted Retry
→ Human Review
→ Analysis
```

For every stage, explain:

-   Input
-   Processing
-   Output
-   Where AI is used
-   Where deterministic code is used
-   Where humans are required

### Section 6: Can the Results Be Trusted?

Show:

-   Sample size
-   Sampling method
-   First-pass accuracy
-   Final accuracy
-   Number of retries
-   Number of human-reviewed cases
-   Real examples of incorrect first-pass answers and corrections

### Section 7: Failure Modes and Limitations

Examples:

-   Conflicting documentation
-   Outdated pages
-   JS-heavy documentation
-   Partner-gated information
-   Ambiguous self-serve definitions
-   Official versus community MCP confusion

### Section 8: Proof

Include:

-   GitHub repository
-   README/run instructions
-   Live case-study URL
-   Optional single-app runnable research demo

------------------------------------------------------------------------

# 12. Dashboard Technical Approach

Recommended:

``` text
React + Vite
Tailwind CSS
Recharts
Static JSON data
Vercel deployment
```

The final dashboard can consume:

``` text
final_dataset.json
analytics.json
verification_summary.json
```

A database is not required unless the live demo genuinely needs
persistence.

For the optional live demo:

``` text
Frontend
   ↓
Small backend/serverless endpoint
   ↓
Research pipeline for one app
   ↓
Live structured result
```

Keep the batch research system separate from the presentation layer.

------------------------------------------------------------------------

# 13. Recommended Technology Stack

  Layer                    Recommended Technology
  ------------------------ -------------------------------------------------------
  Core language            Python
  Data models              Pydantic
  LLM                      OpenAI, Gemini, or Claude
  Search                   Search API such as Tavily, Exa, Serper, or equivalent
  Standard retrieval       httpx / requests
  Browser fallback         Playwright
  Agent tool integration   Composio SDK where useful
  Data analysis            Pandas
  Storage                  JSON + CSV
  Frontend                 React + Vite
  UI                       Tailwind CSS
  Charts                   Recharts
  Deployment               Vercel
  Source control           GitHub

Do not add LangGraph, a vector database, a database server, or other
infrastructure unless the implementation genuinely requires it.

------------------------------------------------------------------------

# 14. Data Flow Contract

## Input

``` text
apps.json
```

## Research output

``` text
raw/{app_id}.json
```

## Verification output

``` text
verified/{app_id}.json
```

## Canonical output

``` text
final_dataset.json
```

## Analysis output

``` text
analytics.json
verification_summary.json
```

## Frontend input

``` text
final_dataset.json
analytics.json
verification_summary.json
```

This contract must remain stable across the project.

------------------------------------------------------------------------

# 15. Logging and Observability

Track per app:

``` text
App ID
Stage
Start time
End time
Status
Retry count
Sources discovered
Sources accepted
LLM calls
Verification issues
Final confidence
Error message
```

Suggested statuses:

``` text
PENDING
RESEARCHING
RAW_COMPLETE
VERIFYING
RETRY_REQUIRED
HUMAN_REVIEW
VERIFIED
FAILED
```

Do not expose secrets or full sensitive request payloads in logs.

------------------------------------------------------------------------

# 16. Cost and Runtime Controls

Because 100 apps can generate many search, browser, and LLM calls:

-   Test on 3 apps first.
-   Expand to 5--10 only after schema stability.
-   Cache retrieved pages where appropriate.
-   Save results after every app.
-   Do not repeat completed apps unnecessarily.
-   Limit search results per research dimension.
-   Use browser automation only as fallback.
-   Set maximum verification retries.
-   Track token/API usage if practical.
-   Allow single-app reruns.

------------------------------------------------------------------------

# 17. Testing Strategy

## Unit Tests

Test:

-   Schema validation
-   Enum normalization
-   Buildability classification
-   Confidence scoring
-   Analytics calculations

## Pipeline Tests

Use 3 representative apps:

1.  Clearly self-serve
2.  Clearly gated
3.  Ambiguous/edge case

Verify:

-   Research output is saved.
-   Invalid LLM output is rejected/retried.
-   Verification can trigger targeted research.
-   Pipeline resumes after interruption.
-   Analysis uses only verified records.

## Dashboard Tests

Verify:

-   Counts match analytics JSON.
-   Filters work correctly.
-   Evidence links map to the correct app.
-   No chart uses raw research data accidentally.
-   Mobile and desktop layouts remain readable.

------------------------------------------------------------------------

# 18. Implementation Order

## Milestone 1: Foundation

-   Create repository
-   Add docs structure
-   Create `apps.json`
-   Define schema
-   Define enums
-   Define classification rules

**Deliverable:** Stable project contract.

## Milestone 2: Three-App Research Prototype

-   Implement search
-   Implement retrieval
-   Implement structured extraction
-   Save raw JSON

**Deliverable:** 3 valid raw app records.

## Milestone 3: Verification Prototype

-   Add deterministic checks
-   Add evidence verification
-   Add targeted retry
-   Add confidence scoring

**Deliverable:** 3 verified app records with visible first-pass/final
differences.

## Milestone 4: Small Batch

-   Run 5--10 diverse apps
-   Inspect failure modes
-   Refine prompts and schema
-   Lock pipeline behavior

**Deliverable:** Stable research and verification system.

## Milestone 5: Full 100-App Run

-   Run in batches
-   Monitor failures
-   Resume safely
-   Process review queue

**Deliverable:** 100 raw records and verified records.

## Milestone 6: Human Verification

-   Select representative sample
-   Manually cross-check
-   Record hits and misses
-   Calculate first-pass and final accuracy

**Deliverable:** Human review dataset and accuracy summary.

## Milestone 7: Analysis

-   Merge canonical dataset
-   Calculate all metrics
-   Segment opportunities
-   Generate evidence-backed headline insights

**Deliverable:** Analytics JSON and insight set.

## Milestone 8: Dashboard

-   Build executive summary
-   Add opportunity segmentation
-   Add charts
-   Add app explorer
-   Add agent workflow
-   Add verification section
-   Add limitations and proof

**Deliverable:** Complete local case study.

## Milestone 9: Final Audit and Deployment

-   Validate all numbers
-   Check evidence links
-   Check README
-   Check live deployment
-   Check repository hygiene
-   Verify no secrets are committed
-   Test the two-minute reviewer journey

**Deliverable:** Submission-ready live link and source repository.

------------------------------------------------------------------------

# 19. Suggested 6--8 Hour Prioritization

The assignment is time-boxed, so prioritize evidence quality and clarity
over unnecessary infrastructure.

## First 1--1.5 hours

-   Repository
-   Input data
-   Schema
-   Rules
-   3-app manual understanding

## Next 2 hours

-   Research pipeline
-   Structured extraction
-   Small-batch testing

## Next 1--1.5 hours

-   Verification
-   Retry logic
-   Full batch execution

## Next 1 hour

-   Human sample verification
-   Final corrections
-   Accuracy calculation

## Next 1 hour

-   Analysis
-   Headline findings
-   Opportunity segmentation

## Remaining time

-   Dashboard
-   README
-   Deployment
-   Final audit

If time becomes constrained, reduce visual complexity before reducing
verification quality.

------------------------------------------------------------------------

# 20. Key Product Decisions

## Decision 1: Research agent, not generic scraper

The system must discover, interpret, and classify evidence. Scraping is
only one retrieval mechanism.

## Decision 2: Separate researcher and verifier

A first-pass answer should not become final simply because the same
model says it looks correct.

## Decision 3: Facts first, verdict second

The research layer extracts facts. Deterministic rules derive
buildability wherever possible.

## Decision 4: Preserve uncertainty

Use `Unclear` and human review instead of fabricated certainty.

## Decision 5: Analysis only on verified data

Raw outputs must never power headline metrics.

## Decision 6: Dashboard is a decision interface

The page should answer:

1.  What did we learn?
2.  What should Composio do?
3.  Can the findings be trusted?
4.  How was the work produced?

------------------------------------------------------------------------

# 21. Major Risks and Mitigations

  -----------------------------------------------------------------------
  Risk                                Mitigation
  ----------------------------------- -----------------------------------
  LLM hallucination                   Evidence-grounded extraction and
                                      verification

  Search result snippets treated as   Require source-page evidence
  proof                               

  Inconsistent classifications        Controlled enums and deterministic
                                      rules

  Outdated documentation              Prefer current official docs and
                                      record uncertainty

  Community MCP mislabeled official   Separate official/community status

  100-app run fails midway            Per-app checkpointing and resume
                                      support

  Excessive cost/runtime              Small-batch testing, caching,
                                      bounded retries

  Dashboard numbers drift from        Generate analytics programmatically
  dataset                             

  Beautiful UI hides weak methodology Make verification a first-class
                                      section

  Overengineering                     Use the simplest architecture that
                                      proves the workflow
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 22. Definition of Done

The project is submission-ready only when:

-   [ ] 100 apps exist in the input dataset.
-   [ ] 100 apps have a final status or explicitly documented failure.
-   [ ] Important claims have evidence.
-   [ ] Raw and verified outputs are separate.
-   [ ] Buildability rules are documented.
-   [ ] Verification retries are recorded.
-   [ ] Human verification is completed on a representative sample.
-   [ ] First-pass and final accuracy are reported honestly.
-   [ ] Analysis is generated from verified data.
-   [ ] Headline insights are supported by calculated metrics.
-   [ ] The 100-app explorer is usable.
-   [ ] The agent workflow is understandable without narration.
-   [ ] Failures and limitations are visible.
-   [ ] README explains how to run the system.
-   [ ] No secrets are committed.
-   [ ] The live case study is deployed and tested.
-   [ ] A reviewer can understand the core story in approximately two
    minutes.

------------------------------------------------------------------------

# 23. Final Reviewer Story

The final submission should communicate this sequence clearly:

> I built an AI research system that investigated 100 requested
> integrations. The system discovered official sources, extracted
> structured integration facts, verified important claims, retried
> uncertain cases, and escalated unresolved cases for human review. I
> then analyzed only the verified dataset to identify quick wins,
> constrained integrations, and partnership opportunities. The final
> case study shows both the product findings and the evidence that the
> research process is trustworthy.

------------------------------------------------------------------------

# 24. Documentation Set to Create Next

After this plan, create the following documents:

1.  **`TRD.md`**
    -   Detailed technical architecture
    -   Module responsibilities
    -   Interfaces
    -   Schemas
    -   APIs
    -   Error handling
    -   Runtime and deployment design
2.  **`GUARDRAILS.md`**
    -   Security constraints
    -   Secret handling
    -   Source/evidence rules
    -   Anti-hallucination rules
    -   Data integrity rules
    -   Agent permissions
    -   Prohibited actions
3.  **`RESEARCH_METHODOLOGY.md`**
    -   Source hierarchy
    -   Research questions
    -   Query strategy
    -   Evidence standards
    -   Definitions
4.  **`VERIFICATION_METHODOLOGY.md`**
    -   Automated checks
    -   Retry policy
    -   Confidence methodology
    -   Human sampling
    -   Accuracy calculation
5.  **`DASHBOARD_SPEC.md`**
    -   Information architecture
    -   Sections
    -   Components
    -   Charts
    -   Filters
    -   Reviewer journey
6.  **`IMPLEMENTATION_CHECKLIST.md`**
    -   Phase-by-phase execution checklist
    -   Acceptance criteria
    -   Final submission audit

------------------------------------------------------------------------

**Recommended next document:** `TRD.md`
