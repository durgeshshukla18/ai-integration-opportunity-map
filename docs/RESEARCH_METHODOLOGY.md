# Research Methodology

## Composio AI Product Ops Integration Research System

**Version:** 1.0\
**Related documents:** `PLAN.md`, `TRD.md`, `GUARDRAILS.md`

------------------------------------------------------------------------

# 1. Purpose

This document defines how the 100 assigned apps will be researched
consistently, efficiently, and with traceable evidence.

The methodology is designed to answer:

1.  What does the app do?
2.  Which API authentication methods are supported?
3.  Can a developer obtain credentials through a self-serve path?
4.  What public API surface exists and how broad is it?
5.  Does an MCP server exist, and is it official or community-built?
6.  What is the primary integration blocker?
7.  Could an agent toolkit be built today?
8.  What evidence supports each conclusion?

The research stage produces **first-pass structured facts**. It does not
independently establish final truth. All outputs must pass through the
verification methodology.

------------------------------------------------------------------------

# 2. Research Principles

1.  Prefer official and current evidence.
2.  Research distinct questions independently.
3.  Do not infer self-serve access from API documentation alone.
4.  Do not infer authentication from common industry patterns.
5.  Search MCP availability independently.
6.  Preserve multiple auth methods when supported.
7.  Preserve uncertainty instead of guessing.
8.  Store evidence with the claim it supports.
9.  Process every app through the same core methodology.
10. Save each app independently for traceability and recovery.

------------------------------------------------------------------------

# 3. Unit of Research

The primary unit is one app.

Input:

``` json
{
  "id": 21,
  "name": "Slack",
  "category": "Communications and Messaging",
  "website_hint": "slack.com"
}
```

Output:

``` text
data/raw/021_slack.json
```

Each app is researched independently so that:

-   failures are isolated;
-   runs can resume;
-   individual apps can be rerun;
-   first-pass results remain auditable.

------------------------------------------------------------------------

# 4. Research Dimensions

## 4.1 Product Description

Question:

> What does this app do in one clear sentence?

Evidence preference:

1.  Official product page
2.  Official documentation
3.  Official company description

Output:

``` text
One concise, factual sentence
```

Avoid marketing-heavy language.

------------------------------------------------------------------------

## 4.2 Authentication

Questions:

-   Which methods authenticate API requests?
-   Are multiple methods supported?
-   Which method is primary for third-party integrations?

Allowed normalized values:

``` text
OAuth2
API Key
Basic Auth
Token
Other
None
Unclear
```

Research must distinguish:

-   product login authentication;
-   API authentication;
-   OAuth authorization;
-   personal/private tokens;
-   service credentials.

------------------------------------------------------------------------

## 4.3 Access Model

Question:

> Can a developer obtain usable credentials without a commercial
> partnership or special approval?

Allowed values:

``` text
Self-serve
Paid plan required
Admin approval required
Application/approval required
Partner-gated
Contact sales
Unclear
```

Research separately:

-   developer account availability;
-   app creation process;
-   credential creation;
-   pricing restrictions;
-   admin requirements;
-   approval/review;
-   partnership requirements.

A public API reference does not automatically mean self-serve access.

------------------------------------------------------------------------

## 4.4 API Surface

Questions:

-   Is there a documented public API?
-   What protocol or interface is exposed?
-   What major resources/actions are available?
-   How broad is the useful integration surface?

API type examples:

``` text
REST
GraphQL
SDK
CLI
Webhooks
Other
```

Breadth:

### Broad

Multiple major product resources with meaningful read/write operations.

### Moderate

Useful integration capabilities, but incomplete product coverage.

### Limited

Narrow, restricted, mostly read-only, or weak agent-action surface.

### None

No meaningful public API found.

### Unclear

Insufficient evidence.

------------------------------------------------------------------------

## 4.5 MCP Availability

Research independently using:

``` text
{app} MCP server
{app} Model Context Protocol
site:{official-domain} MCP
```

Allowed values:

``` text
Official
Community
None found
Unclear
```

`Official` requires authoritative vendor evidence.

`None found` means the research process did not locate a credible MCP,
not that nonexistence is proven.

------------------------------------------------------------------------

## 4.6 Integration Blocker

Identify the primary reason an agent toolkit may not be immediately
buildable.

Normalized blocker categories should include where applicable:

``` text
None significant
Partner gating
Contact-sales access
Paid-plan requirement
Admin approval
Application approval
Limited API surface
No public API
Restricted scopes
Unclear documentation
Other
```

Store a concise explanation in addition to the normalized category.

------------------------------------------------------------------------

# 5. Source Hierarchy

Use the following priority:

1.  Official developer documentation
2.  Official API reference
3.  Official authentication documentation
4.  Official help center
5.  Official company website
6.  Official GitHub organization/repository
7.  Reliable secondary sources only when official sources are
    insufficient

Search-result snippets are used only to discover sources.

Third-party sources must not silently override current official
documentation.

------------------------------------------------------------------------

# 6. Query Strategy

For each app, generate targeted queries by research purpose.

## API

``` text
{app} official API documentation
{app} developer API reference official
```

## Authentication

``` text
{app} API authentication OAuth API key official
{app} developer authentication official
```

## Access

``` text
{app} create API credentials developer account official
{app} API access pricing approval partner official
```

## MCP

``` text
{app} MCP server Model Context Protocol
{app} official MCP
```

Queries should use the supplied website hint or official domain when
useful.

Do not create an unbounded query set. The default should be a small,
purpose-specific set.

------------------------------------------------------------------------

# 7. Source Discovery Workflow

``` text
Input App
   ↓
Generate purpose-specific queries
   ↓
Search provider
   ↓
Collect candidate URLs
   ↓
Deduplicate
   ↓
Rank by official status + relevance
   ↓
Select bounded source set
```

Suggested source budget per app:

``` text
3–8 useful source pages
```

This is a guideline, not a requirement. Difficult apps may require more
targeted research.

------------------------------------------------------------------------

# 8. Source Ranking

Rank sources using:

1.  Official-domain match
2.  Developer/docs path or subdomain
3.  Match to the research dimension
4.  Current/non-deprecated status
5.  Directness of evidence
6.  Search rank

Examples of strong URLs:

``` text
developers.example.com/auth
docs.example.com/api
example.com/developers
github.com/official-org/...
```

Examples of weaker evidence:

``` text
generic homepage
SEO aggregator
unverified blog
forum answer
search snippet
```

------------------------------------------------------------------------

# 9. Retrieval Method

Preferred sequence:

``` text
HTTP retrieval
   ↓
Readable content extraction
   ↓
Relevant-section selection
   ↓
Browser fallback only if necessary
```

Browser automation may be used for:

-   JavaScript-rendered documentation;
-   client-side docs navigation;
-   pages where standard retrieval produces unusable content.

The system must not bypass authentication, CAPTCHAs, paywalls, or access
controls.

------------------------------------------------------------------------

# 10. Content Processing

For each retrieved page:

1.  Preserve URL and title.
2.  Remove scripts, styles, navigation, and irrelevant boilerplate.
3.  Preserve headings where practical.
4.  Identify sections related to the current research dimension.
5.  Keep a bounded amount of relevant text.
6.  Label each content block with its source.

Relevant terms include:

``` text
authentication
OAuth
API key
token
credentials
developer account
pricing
approval
partner
REST
GraphQL
webhooks
MCP
Model Context Protocol
```

The LLM must receive source-labeled evidence, not an undifferentiated
text dump.

------------------------------------------------------------------------

# 11. Structured Extraction

The extraction model receives:

``` text
App metadata
+
Relevant source content
+
Controlled vocabularies
+
Output schema
+
Rules for uncertainty
```

The extractor must:

-   return structured output;
-   cite evidence for important claims;
-   distinguish facts from uncertainty;
-   avoid unsupported assumptions;
-   preserve multiple auth methods;
-   avoid deciding final buildability independently.

Example:

``` json
{
  "auth_methods": ["OAuth2", "Token"],
  "primary_auth": "OAuth2",
  "access_model": "Self-serve",
  "api_available": true,
  "api_types": ["REST"],
  "api_breadth": "Broad",
  "mcp_status": "None found",
  "proposed_blocker": null,
  "evidence": [],
  "uncertainties": []
}
```

------------------------------------------------------------------------

# 12. Evidence Requirements

Major claims should have direct supporting evidence.

Minimum target:

  Claim              Evidence expected
  ------------------ -----------------------------------------------
  Authentication     Official auth/API docs
  Access model       Credential/setup/pricing/partner docs
  API availability   Official API reference
  API breadth        API resource/reference evidence
  MCP status         Official or credible repository/docs evidence
  Blocker            Evidence supporting the restriction

One source may support multiple claims only if it genuinely contains the
relevant information.

------------------------------------------------------------------------

# 13. Research Statuses

During research, an app may be:

``` text
PENDING
RESEARCHING
RAW_COMPLETE
FAILED
```

A raw result may still contain uncertainty. `RAW_COMPLETE` means the
research stage completed, not that the result is verified.

------------------------------------------------------------------------

# 14. First-Pass Research Procedure

For each app:

``` text
1. Load app metadata
2. Generate research queries
3. Search by dimension
4. Rank candidate sources
5. Retrieve selected pages
6. Clean and select relevant content
7. Extract structured facts
8. Validate schema
9. Save raw result
10. Send to verification
```

------------------------------------------------------------------------

# 15. Research Retry Procedure

The initial researcher should not repeatedly search indefinitely.

General first-pass research ends once:

-   required dimensions have evidence, or
-   available evidence is exhausted within configured limits.

Any missing or contradictory field is passed to the verification system,
which may request a **targeted retry**.

Example:

``` text
Initial result:
Access model = Unclear

Verification issue:
No direct evidence on credential obtainability

Targeted retry:
"ExampleApp create developer API credentials official"
```

------------------------------------------------------------------------

# 16. Composio SDK Usage

Composio may be used as:

-   an agent tool layer;
-   a tool discovery/execution mechanism;
-   an optional source of relevant toolkit metadata;
-   part of a bounded live single-app research demo.

Composio should not be forced to replace general public web research
where it is not appropriate.

Any Composio-derived fact used in the final research dataset must follow
the same evidence and verification standards.

------------------------------------------------------------------------

# 17. Manual Calibration Before Full Run

Before processing all 100 apps:

1.  Manually inspect 3 representative apps:
    -   clearly self-serve;
    -   clearly gated;
    -   ambiguous.
2.  Run the automated researcher on the same apps.
3.  Compare outputs.
4.  Refine:
    -   schema;
    -   query strategy;
    -   source ranking;
    -   extraction prompt.
5.  Run a 5--10 app diverse batch.
6.  Lock methodology before the full run.

Do not continuously change the methodology during the full run without
documenting the change.

------------------------------------------------------------------------

# 18. Research Quality Metrics

Track:

``` text
Apps researched
Research failures
Average sources per app
Official source coverage
Fields marked unclear
Apps requiring targeted retry
Average research duration
```

These metrics describe process quality, not final accuracy.

------------------------------------------------------------------------

# 19. Research Failure Modes

Expected failure modes include:

-   outdated documentation;
-   conflicting official pages;
-   inaccessible partner documentation;
-   ambiguous credential requirements;
-   JS-heavy documentation;
-   weak search results;
-   unofficial MCP repositories;
-   product login confused with API auth;
-   public API docs but gated credentials.

Failures should be recorded and passed to verification or human review.

------------------------------------------------------------------------

# 20. Research Completion Criteria

An app is ready for verification when:

-   [ ] Structured output is schema-valid.
-   [ ] All required dimensions have a value or explicit uncertainty.
-   [ ] Important claims include evidence where available.
-   [ ] Sources retain provenance.
-   [ ] MCP was searched independently.
-   [ ] Access was researched separately from API existence.
-   [ ] The raw result is saved without overwriting prior history.

------------------------------------------------------------------------

# 21. Methodology Summary

``` text
Research the app by independent dimensions
        ↓
Prefer official evidence
        ↓
Retrieve and clean relevant source content
        ↓
Extract structured facts with an LLM
        ↓
Preserve evidence and uncertainty
        ↓
Save first-pass result
        ↓
Send to independent verification
```

The research stage is successful when it produces a structured,
evidence-backed, auditable first pass that can be challenged by the
verification system.
