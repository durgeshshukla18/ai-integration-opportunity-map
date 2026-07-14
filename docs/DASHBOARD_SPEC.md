# Dashboard Specification

## Composio AI Product Ops Integration Research Case Study

**Version:** 1.0\
**Related documents:** `PLAN.md`, `TRD.md`, `GUARDRAILS.md`,
`RESEARCH_METHODOLOGY.md`, `VERIFICATION_METHODOLOGY.md`

------------------------------------------------------------------------

# 1. Purpose

The dashboard is the final case-study interface for the assignment.

Its primary job is to help a reviewer understand, in approximately two
minutes:

1.  What was discovered?
2.  What should Composio do with the findings?
3.  Can the findings be trusted?
4.  How did the research agent work?
5.  Where did automation fail or require human intervention?

The dashboard is not merely a data table. It is a product decision
narrative backed by inspectable evidence.

------------------------------------------------------------------------

# 2. Target Audience

Primary:

-   Senior Product Manager
-   Product Operations lead
-   Integration/platform team
-   Hiring evaluator

Secondary:

-   Engineer reviewing the implementation
-   Researcher checking evidence
-   Agent inspecting structured outputs

------------------------------------------------------------------------

# 3. Core Reviewer Journey

``` text
10 seconds
Understand the headline finding

30 seconds
Understand the opportunity and major patterns

60 seconds
Inspect category differences and recommendations

90 seconds
Understand how the agent worked

120 seconds
Understand verification, accuracy, and proof
```

Detailed app exploration is available after the core story.

------------------------------------------------------------------------

# 4. Information Architecture

``` text
1. Hero / Executive Summary
2. Recommended Action / Opportunity Segmentation
3. Cross-App Patterns
4. Category Analysis
5. 100-App Explorer
6. How the Agent Works
7. Verification and Accuracy
8. Failure Modes and Human Intervention
9. Methodology and Limitations
10. Proof: Live Demo / GitHub
```

------------------------------------------------------------------------

# 5. Section 1: Hero / Executive Summary

## Objective

Answer:

> What did you find?

## Required Content

-   Project title
-   One-sentence project description
-   One strong headline insight
-   Four key metrics

Suggested metrics:

``` text
100 Apps Researched
X Build Now
Y% Self-Serve
Z% Final Sample Accuracy
```

Alternative fourth metric:

``` text
Apps Requiring Outreach
```

## Rules

-   Metrics must come from generated analytics.
-   Accuracy must include sample context.
-   Do not lead with methodology.
-   Do not use placeholder numbers in the final deployment.

## Example Layout

``` text
---------------------------------------------------------
AI Integration Opportunity Map

I built an AI research system to evaluate 100 requested
apps across 10 categories.

[Headline insight based on actual findings]

100 Apps     62 Build Now     54% Self-Serve     95%*
                                              sample accuracy
---------------------------------------------------------
```

------------------------------------------------------------------------

# 6. Section 2: What Should Composio Do?

## Objective

Convert research into prioritization.

## Recommended Segments

### Quick Wins

Criteria:

``` text
Useful API
+
Self-serve access
+
Broad/moderate action surface
```

### Build with Constraints

Examples:

``` text
Paid plan
Admin setup
Approval process
Restricted scopes
```

### Outreach Opportunities

Criteria:

``` text
Technically attractive
+
Blocked by partnership/contact-sales access
```

### Blocked / Low Priority

Examples:

``` text
No meaningful public API
Very limited surface
No credible integration path
```

## UI

Use cards or a 2×2 opportunity matrix.

Each segment should show:

-   Count
-   Definition
-   Representative apps
-   Recommended next action

------------------------------------------------------------------------

# 7. Section 3: Cross-App Patterns

## Objective

Answer:

> What patterns exist across the 100 apps?

## Required Views

### Authentication Distribution

Recommended:

-   Horizontal bar chart
-   Count and percentage

Question answered:

> Which auth patterns dominate?

### Access Distribution

Recommended:

-   Stacked bar or simple distribution

Question answered:

> How much of the opportunity is genuinely self-serve?

### Buildability Distribution

Recommended:

-   Three/four-category bar or donut if readable

Question answered:

> How many apps can be built now versus constrained or blocked?

### Common Blockers

Recommended:

-   Ranked horizontal bar chart

Question answered:

> What most often prevents integration?

### MCP Availability

Recommended:

-   Official / Community / None found / Unclear

Question answered:

> How mature is MCP adoption across this set?

## Rules

-   Every chart must answer a product question.
-   Avoid decorative charts.
-   Counts must reconcile with the final dataset.
-   Tooltips should explain definitions where necessary.

------------------------------------------------------------------------

# 8. Section 4: Category Analysis

## Objective

Compare the 10 assigned categories.

## Recommended Primary Visualization

Horizontal bar chart:

``` text
Build Now rate by category
```

or a matrix showing:

``` text
Category
Build Now %
Self-Serve %
Dominant Auth
Top Blocker
```

## Interaction

Selecting a category may reveal:

-   10 apps
-   Buildability distribution
-   Self-serve rate
-   Dominant authentication
-   Most common blocker
-   Representative quick wins

## Product Question

> Where should integration effort be focused?

------------------------------------------------------------------------

# 9. Section 5: 100-App Explorer

## Objective

Allow the evaluator to inspect the underlying research.

## Required Controls

``` text
Search
Category filter
Authentication filter
Access filter
Buildability filter
MCP filter
Confidence filter
```

## Table Columns

Recommended:

``` text
App
Category
Primary Auth
Access
API Breadth
MCP
Buildability
Confidence
```

Avoid overloading the table with all evidence.

## Sorting

Useful sorts:

``` text
Assignment order
Confidence
Buildability
Category
```

------------------------------------------------------------------------

# 10. App Detail Drawer / Modal

Clicking an app should show:

## Overview

``` text
App name
Category
One-line description
```

## Integration Profile

``` text
Authentication
Access model
Access requirements
API types
API breadth
MCP status
```

## Decision

``` text
Buildability verdict
Main blocker
Why this verdict was assigned
```

## Trust Layer

``` text
Confidence score
Verification status
Retry count
Unresolved issues
```

## Evidence

Grouped links:

``` text
Authentication evidence
Access evidence
API evidence
MCP evidence
```

Use clear labels rather than raw URL strings.

------------------------------------------------------------------------

# 11. Section 6: How the Agent Works

## Objective

Show the system as a product, not a black box.

## Workflow

``` text
100 Apps
   ↓
Source Discovery
   ↓
Web Retrieval
   ↓
Structured Extraction
   ↓
Evidence Verification
   ↓
Targeted Retry
   ↓
Human Review
   ↓
Verified Dataset
   ↓
Analysis
```

For each stage show:

``` text
Input
What happens
Technology
Output
```

Example:

### Source Discovery

``` text
Input: App name + website hint
Process: Purpose-specific searches for API, auth, access, MCP
Output: Ranked candidate sources
```

### Structured Extraction

``` text
Input: Source-labeled relevant content
Process: LLM extracts into strict schema
Output: Raw app research JSON
```

### Verification

``` text
Input: Claims + evidence
Process: Rules, claim checks, contradiction detection
Output: Verified record or targeted retry
```

------------------------------------------------------------------------

# 12. Section 7: Verification and Accuracy

## Objective

Answer:

> Can I trust the findings?

This section is mandatory and visually prominent.

## Required Metrics

``` text
Manual sample size
Fields checked
First-pass accuracy
Final pipeline accuracy
Apps requiring retry
Apps requiring human review
```

## Accuracy Improvement Visual

``` text
FIRST PASS
X%
   ↓
Evidence checks
Targeted retries
Human escalation
   ↓
FINAL
Y%
```

## Correction Examples

Show 3--5 real examples:

  ----------------------------------------------------------------------------
  App               First Pass        Problem           Final
  ----------------- ----------------- ----------------- ----------------------
  Example           Self-serve        Approval required Application/approval
                                                        required

  ----------------------------------------------------------------------------

Do not invent correction examples.

------------------------------------------------------------------------

# 13. Section 8: Failure Modes and Human Intervention

## Objective

Demonstrate mature AI product thinking.

Show:

``` text
Apps passed automatically
Apps requiring retry
Apps requiring human review
Unresolved cases
```

Common failure modes may include:

-   Outdated documentation
-   Conflicting sources
-   Gated access information
-   Auth misclassification
-   API breadth overestimation
-   Official/community MCP confusion
-   Retrieval failures

Explain where human judgment was required.

------------------------------------------------------------------------

# 14. Section 9: Methodology and Limitations

## Methodology Summary

Keep concise:

``` text
Official-source-first research
Structured extraction
Independent evidence verification
Targeted retries
Stratified human sample
Deterministic analytics
```

## Limitations

Examples:

-   Access requirements may vary by plan or region.
-   Some partner documentation is not public.
-   MCP availability changes rapidly.
-   Public documentation may become outdated.
-   Human accuracy is measured on a sample, not all 100 apps.

Do not hide limitations in tiny footer text.

------------------------------------------------------------------------

# 15. Section 10: Proof

Required:

``` text
GitHub repository
README / run instructions
Live case-study URL
```

Optional high-value addition:

``` text
Single-app live research demo
```

If implemented, show bounded progress stages such as:

``` text
Finding sources
Extracting facts
Verifying evidence
Classifying buildability
```

Do not expose internal chain-of-thought, secrets, or raw provider
payloads.

------------------------------------------------------------------------

# 16. Navigation

Recommended sticky navigation:

``` text
Overview
Opportunities
Patterns
Apps
Agent
Verification
```

The page should support direct section navigation without feeling like a
multi-page enterprise dashboard.

------------------------------------------------------------------------

# 17. Visual Design Principles

1.  Executive-first hierarchy
2.  High information density without clutter
3.  Clear typography
4.  Limited decorative UI
5.  Consistent status badges
6.  Charts with direct labels where practical
7.  Evidence accessible but not visually dominant
8.  Responsive desktop and mobile behavior
9.  No excessive animation
10. No fake loading or decorative AI effects

------------------------------------------------------------------------

# 18. Status Language

Use consistent labels:

## Buildability

``` text
Build Now
Build with Constraints
Blocked
Unclear
```

## Verification

``` text
Verified
Verified with Limitations
Human Review Required
Failed
```

## Confidence

``` text
High
Medium
Low
```

Do not use multiple synonyms for the same state.

------------------------------------------------------------------------

# 19. Data Sources

The dashboard consumes generated files:

``` text
final_dataset.json
analytics.json
verification_summary.json
opportunity_segments.json
```

The dashboard must not:

-   use raw research files for headline metrics;
-   hard-code final counts;
-   calculate conflicting metric definitions independently.

------------------------------------------------------------------------

# 20. Frontend Component Structure

Suggested:

``` text
App
├── Header / Navigation
├── HeroSection
├── OpportunitySection
├── PatternSection
│   ├── AuthChart
│   ├── AccessChart
│   ├── BuildabilityChart
│   ├── BlockerChart
│   └── MCPChart
├── CategorySection
├── AppExplorer
│   ├── FilterBar
│   ├── AppTable
│   └── AppDetailDrawer
├── AgentWorkflowSection
├── VerificationSection
├── FailureModesSection
├── MethodologySection
└── ProofSection
```

------------------------------------------------------------------------

# 21. Recommended Technology

``` text
React + Vite
Tailwind CSS
Recharts
Static generated JSON
Vercel
```

Optional:

``` text
Serverless endpoint for bounded live demo
```

No database is required for the static case study.

------------------------------------------------------------------------

# 22. Accessibility Requirements

-   Semantic headings
-   Keyboard-accessible controls
-   Sufficient text contrast
-   Charts supplemented by text/labels
-   Filter controls with labels
-   Modal/drawer focus handling
-   Links with meaningful names

Do not rely only on color to communicate status.

------------------------------------------------------------------------

# 23. Responsive Requirements

## Desktop

Primary reviewer experience.

Support:

-   full chart layouts;
-   wide explorer table;
-   detail drawer.

## Mobile

Support:

-   stacked metric cards;
-   scrollable/condensed charts;
-   card-based or horizontally scrollable explorer;
-   readable workflow.

The dashboard need not replicate every desktop interaction identically,
but all core information must remain accessible.

------------------------------------------------------------------------

# 24. Performance Requirements

-   Static data should load quickly.
-   Avoid shipping raw scraped page content.
-   Lazy-load heavy sections if useful.
-   Keep chart count purposeful.
-   Do not run the 100-app research pipeline on page load.

------------------------------------------------------------------------

# 25. Analytics Integrity Requirements

Before deployment:

``` text
Hero totals = analytics totals
Chart totals = dataset totals
Category totals = 10 apps each unless final dataset explicitly records a failure
Accuracy = verification summary
Opportunity counts = opportunity segmentation output
```

Any mismatch blocks submission.

------------------------------------------------------------------------

# 26. Empty and Unclear States

The UI must support:

``` text
Unclear
No MCP found
No public evidence
Human review required
Failed
```

Do not replace missing values with misleading zeros.

------------------------------------------------------------------------

# 27. Dashboard Acceptance Criteria

## Two-Minute Story

-   [ ] Main conclusion is visible immediately.
-   [ ] Key metrics are understandable.
-   [ ] Recommended action is explicit.
-   [ ] Major patterns are visible.
-   [ ] Verification is prominent.
-   [ ] Agent workflow is understandable without narration.

## Data Exploration

-   [ ] All 100 apps are accounted for.
-   [ ] Search works.
-   [ ] Required filters work.
-   [ ] App details expose evidence.
-   [ ] Uncertainty is visible.

## Trust

-   [ ] Sample size is disclosed.
-   [ ] Accuracy methodology is clear.
-   [ ] First-pass and final results are distinguished.
-   [ ] Real correction examples are shown.
-   [ ] Limitations are visible.

## Technical

-   [ ] No secrets are bundled.
-   [ ] No placeholder metrics remain.
-   [ ] Data contracts are respected.
-   [ ] Responsive layout works.
-   [ ] Evidence links are functional where publicly accessible.

------------------------------------------------------------------------

# 28. Final Dashboard Story

The final page should communicate:

> I built a research system, not a spreadsheet. It investigated 100
> integrations, verified its own evidence, escalated uncertainty,
> measured its accuracy, and converted the verified dataset into clear
> product opportunities for Composio.
