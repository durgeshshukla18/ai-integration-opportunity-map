# AI Integration Opportunity Map
### An Autonomous Research & Verification System for Composio

An AI-driven personal agent system that researches SaaS application APIs, programmatically verifies integration feasibility, identifies cross-app design patterns, and generates an interactive, offline-first dashboard prioritizing integrations.

---

## 2. Project Overview

At Composio, prioritization of integration toolkit development has historically been a manual, error-prone task. Evaluating whether an integration can be built requires investigating developer docs for authentication methods, developer access tiers, API coverage, and existing Model Context Protocol (MCP) server support.

This project solves this bottleneck by building an **autonomous research and verification pipeline** that:
- Automates developer document searches and web scraping for any list of applications.
- Extracts structured API capabilities using LLMs and strict schema validation.
- Programmatically audits facts for contradictions and logic inconsistencies.
- Computes confidence scores, triggers targeted retries, and handles human review escalations.
- Yields a verified dataset, analytics metrics, and an offline interactive dashboard to support product decisions.

---

## 3. Features

### Research
* **Query Builder:** Generates targeted search strings incorporating domain and application contexts.
* **Smart Retriever:** Crawls search engine results, filters non-official noise, and scrapes pages asynchronously.
* **Content Processor:** Strips HTML layouts, navigation trees, and scripts to isolate raw text.

### Verification
* **Cross-Field Auditing:** Runs logical consistency audits (e.g. asserting that a "No public API" verdict is inconsistent with a "REST" surface description).
* **Source Cross-Check:** Corroborates claims across multiple crawled pages.

### Confidence
* **10-Point Confidence Verifier:** Evaluates research reliability based on source counts, evidence quotes, and schema compliance.
* **Targeted Retries:** Reruns extractions specifically for low-confidence fields without executing full scraping cycles.
* **Human-in-the-Loop:** Escalates low-confidence findings (< 5.0) to a dedicated human review queue.

### Analytics
* **Category Aggregations:** Compares categories on Build Now percentages, average confidence levels, and blockers.
* **Opportunity Map:** Categorizes apps into Quick Wins, Constraints, Outreach, or Blocked segments.

### Dashboard
* **Storytelling Layout:** Guides users through insights, charts, comparative tables, and app-level breakdowns.
* **Live Sandbox:** Simulated live audit visualization stepping through search, verification, and scoring.
* **Offline Compatibility:** Consolidated database allows complete dashboard runs bypassing browser CORS limits.

### Developer Experience
* **Calibration Seeding:** Seed verified records instantly for sandboxed runs.
* **Full CLI runner:** CLI parameters support concurrency bounds, retry limits, and single-app runs.

---

## 4. System Architecture

```mermaid
graph TD
    Apps[100 Apps input] --> RA[Research Agent]
    RA --> SE[Structured Extraction]
    SE --> CV[Claim Verification]
    CV --> C_Verifier{Confidence Verifier}
    C_Verifier -- Score < 5.0 --> HR[Human Review Queue]
    C_Verifier -- Score 5.0 - 7.49 --> Retry[Targeted Retry]
    Retry --> SE
    C_Verifier -- Score >= 7.5 --> VD[Verified Dataset]
    HR --> VD
    VD --> Analytics[Analytics Engine]
    Analytics --> Dashboard[Interactive Dashboard]
```

### Stage Explanations
1. **Research Agent:** Performs multi-source searches using Tavily or Serper, fetches HTML documentation, and purges layout noise.
2. **Structured Extraction:** Executes LLM structured parses to generate raw capability records matching strict schemas.
3. **Claim Verification:** Audits extracted attributes against source links to check logic alignments and inconsistencies.
4. **Confidence Verifier:** Calculates a 0–10 score. Values $\ge 7.5$ are approved directly, while values below triggers retries or human reviews.
5. **Targeted Retry:** Isolates weak capability claims and runs focused extraction iterations to avoid full reprocessing.
6. **Human Review Queue:** Holds failed checks in an escalation queue for human verification.
7. **Verified Dataset:** Aggregates and stores JSON records inside the local data directories.
8. **Analytics Engine:** Generates monthly worksheet files, comparative category matrices, and summary stats.
9. **Dashboard:** Displays visual metrics, blocker analytics, comparison lists, and recommendations.

---

## 5. Repository Structure

```text
Composio/
├── config/                            # Global enums, classification schemas and rules
├── src/                               # System source code
│   ├── research/                      # Query builders, web scrapers and extraction
│   ├── verification/                  # Contradiction checkers and retry workers
│   ├── review/                        # Escalation queues and evaluator worksheets
│   ├── analytics/                     # Metric calculators and Markdown report compilers
│   ├── models/                        # Pydantic schemas (Data Contracts)
│   └── integrations/                  # LLM clients, Composio adapters, and search engines
├── scripts/                           # Database compiles and calibration seeds
├── dashboard/                         # Visual layout and app logic files
├── data/                              # Cache, input parameters, and generated records
├── tests/                             # Quality assurance suite
├── run_pipeline.py                    # Pipeline orchestrator entrypoint
└── docs/                              # Project design methodology documents
```

---

## 6. Documentation

| Document | Purpose |
| --- | --- |
| [PLAN.md](docs/PLAN.md) | Multi-phase development roadmap. |
| [TRD.md](docs/TRD.md) | Technical requirements and design constraints. |
| [GUARDRAILS.md](docs/GUARDRAILS.md) | Rate limiting, formatting, and reliability policies. |
| [RESEARCH_METHODOLOGY.md](docs/RESEARCH_METHODOLOGY.md) | Official documentation retrieval and extraction criteria. |
| [VERIFICATION_METHODOLOGY.md](docs/VERIFICATION_METHODOLOGY.md) | Logical inconsistency check formulations. |
| [DASHBOARD_SPEC.md](docs/DASHBOARD_SPEC.md) | Visualization layouts and story progression structures. |
| [IMPLEMENTATION_CHECKLIST.md](docs/IMPLEMENTATION_CHECKLIST.md) | Production feature checks and checklist logs. |
| [assignment.md](docs/assignment.md) | Original assignment objectives. |

---

## 7. Technology Stack

* **Backend:** Python 3.11+, Pydantic v2
* **Frontend:** Vanilla HTML5, CSS3, JavaScript (Chart.js for visualizations)
* **LLMs:** OpenAI GPT-4o (structured output mode)
* **Search:** Tavily API / Serper API
* **Verification:** Deterministic logic validator
* **Analytics:** Python aggregates and counter scripts
* **Testing:** Pytest framework
* **Deployment:** Independent static HTML deployment for frontend; local Python execution for backend.

---

## 8. Core Components

### Research Agent
- **Purpose:** Locate and scrape official documentation pages.
- **Input:** `InputApp` containing app name, category, and website hint.
- **Output:** Raw documentation text files paired with page source metadata.
- **Responsibility:** Search engines interface, scraping concurrency, and layout cleaning.

### Verification Engine
- **Purpose:** Audit research extractions for contradictions.
- **Input:** `RawResearchRecord` from structured extraction.
- **Output:** Logical audit results and verification flags.
- **Responsibility:** Evaluate enums, cross-reference source URLs, and log discrepancies.

### Confidence Verifier
- **Purpose:** Compute confidence level and determine pipeline execution actions.
- **Input:** Verified claims and sources.
- **Output:** 0-10 confidence score, confidence level, and reasons list.
- **Responsibility:** Enforce acceptance, targeted retry, and review queue boundaries.

### Review Queue
- **Purpose:** Manage human evaluation escalations.
- **Input:** Low-confidence records.
- **Output:** Review queue JSON files and `evaluation.csv` entries.
- **Responsibility:** Underwrite failed verifications.

### Analytics Engine
- **Purpose:** Generate executive datasets.
- **Input:** Directory of verified JSON files.
- **Output:** `summary_stats.json`, `analytics_report.md`, and consolidated `data.js`.
- **Responsibility:** Compile distributions, average scores, and category comparison grids.

### Dashboard
- **Purpose:** Present findings to engineers and managers.
- **Input:** `data.js`.
- **Output:** Interactive browser panels.
- **Responsibility:** Multi-card navigation, charts render, CSV download, and sandbox simulation.

---

## 9. Data Flow

```mermaid
flowchart TD
    In[data/input/apps.json] --> Research[Research Agent]
    Research --> Extract[Structured Extraction]
    Extract --> Verify[Verification Engine]
    Verify --> Conf{Confidence Check}
    Conf -- Fail/Retry --> RetryJob[Retry Worker]
    RetryJob --> Extract
    Conf -- Accepted --> Verified[data/verified/*.json]
    Verified --> Compile[compile_dashboard_data.py]
    Compile --> DB[dashboard/data.js]
    DB --> View[dashboard/index.html]
```

### Flow Stages
* **Raw Research:** Loaded from search providers, parsed to extract text blocks, and structured into intermediate records.
* **Verified Records:** Programmatic contradictions check validates records, writing results to `data/verified/{id}_{slug}.json`.
* **Analytics:** Scans verified records to generate markdown reports and summary KPI structures.
* **Dashboard:** Unified database feed `data.js` imports facts into browsers offline.

---

## 10. Data Contracts

Schemas are implemented as Pydantic models in `src/models/`:

* **`InputApp` (app.py):** Contains raw input parameters (`id`, `name`, `category`, `website_hint`).
* **`RawResearchRecord` (research.py):** Extracted capabilities (`auth_methods`, `access_model`, `api_available`, `mcp_status`, `evidence`, etc.).
* **`VerifiedAppRecord` (verification.py):** Extends `RawResearchRecord` with verification states (`buildability`, `confidence_score_ten`, `decision_explanation`, `integration_score`, `correction_history`).
* **`EvidenceRecord` (source.py):** Claim-evidence mappings (`claim_type`, `url`, `source_type`, `excerpt`).
* **`ReviewQueueEntry` (review.py):** Struct for human escalations (`app_id`, `app_name`, `fields`, `reasons`).

---

## 11. Confidence Framework

Confidence is evaluated on a deterministic **0 to 10 scale**:
- **Official Sources (Max 2.0 pts):** $+2.0$ points if $\ge 2$ official documentations are used.
- **Evidence Quality (Max 2.0 pts):** $+2.0$ points if all excerpts come from primary source URLs.
- **Agreement (Max 1.5 pts):** $+1.5$ points if source assertions align without contradictions.
- **Completeness (Max 1.5 pts):** $+1.5$ points if no schema variables are marked "Unclear".
- **Verification (Max 2.0 pts):** $+2.0$ points if claim validations succeed.
- **Schema (Max 1.0 pt):** $+1.0$ point if Pydantic model instantiates successfully.

### Threshold Rules
* **Score $\ge 7.5$:** Accept directly.
* **Score $5.0 - 7.49$:** Trigger targeted retry worker for weak/unclear fields.
* **Score $< 5.0$:** Escalate to human review queue.

---

## 12. Buildability Classification

Determined by deterministic criteria:

* **Build Now:** API available is `True`, breadth is `Broad` or `Moderate`, and access model is `Self-serve`.
* **Build with Constraints:** API is `Self-serve` but breadth is `Limited`; OR access is gated behind `Paid plan required`, `Admin approval required`, or `Application/approval required`.
* **Blocked:** API available is `False`, breadth is `None`, or access requires enterprise outreach (`Partner-gated` or `Contact sales`).
* **Unclear:** Default classification fallback when evidence is insufficient or contradictory.

---

## 13. Dashboard

The frontend dashboard layout contains:
- **Executive Summary:** Overall researched count, buildable counts, average confidence metrics.
- **Executive Insights:** Key takeaways highlighting ease of builds, auth types, and MCP adoptions.
- **Opportunity Map:** Category segmentation showing immediate quick wins versus blocked items.
- **Patterns & Blockers:** Graphical distribution charts showing authentication types and access models.
- **Category Matrix:** Comparative grid of category-level percentages.
- **Recommendations:** Technical prioritization guide.
- **100-App Explorer:** Searchable table listing all 100 apps with detailed view drilldowns.
- **Trust & Verification:** Vertical accuracy funnel showing verification progress.
- **AI Corrections:** Detailed view of first-pass vs final verdict changes.
- **Live Research Sandbox:** Simulated playground demo.

*Note: All data in the dashboard is generated automatically from compiled verified records, keeping it 100% offline and CORS-safe.*

---

## 14. Offline Pipeline Execution

Follow these steps to run the pipeline locally.

### Environment Setup
Ensure Python 3.11+ is installed. Clone the repository and initialize the virtual environment:

```bash
# Initialize and activate virtual environment
python3 -m venv venv
source venv/bin/activate

# Install package dependencies
pip install -r requirements.txt
```

### Environment Variables
Configure your environment keys:

```bash
cp .env.example .env
# Edit .env and enter your API keys: LLM_API_KEY, SEARCH_API_KEY
```

### Running Tests
Verify installation and rules logic by executing the test suite:

```bash
python3 -m pytest tests/
```

### Seed Pre-Calibrated Mock Data
To test dashboard operations quickly without setting up live API keys:

```bash
# Seed records and run post-execution compiles
PYTHONPATH=. python3 scripts/deploy_calibration_to_data.py
PYTHONPATH=. python3 scripts/compile_dashboard_data.py
```

### Reconstruct 100 Apps Verified Dataset
To populate the verified records for all 100 canonical apps using the pre-compiled audit database downloaded from the Hugging Face Space repository asset:

```bash
# 1. Reconstruct all 100 verified records with advanced metrics
PYTHONPATH=. python3 scripts/reconstruct_verified_records.py

# 2. Run reaggregation script to rebuild analytics and dashboard database
PYTHONPATH=. python3 scripts/reaggregate_data.py
```

### Run Live Research CLI
To execute live research audits using active search engines and OpenAI APIs:

```bash
# Run batch runner on all apps in data/input/apps.json
python3 run_pipeline.py --concurrency 5 --skip-existing True
```

### Launching the Dashboard
Open the dashboard directly in your browser:

```bash
# Double click or open in browser
open dashboard/index.html
```

---

## 15. Configuration

Configured variables in `.env`:

* `LLM_API_KEY`: API token for OpenAI.
* `SEARCH_API_KEY`: API token for search providers (Tavily or Serper).
* `COMPOSIO_API_KEY`: Optional token for Composio registry searches.
* `LLM_MODEL`: Target model (default: `gpt-4o`).
* `SEARCH_PROVIDER`: Engine selector (default: `tavily`).
* `MAX_CONCURRENCY`: Concurrency boundary for workers (default: `5`).
* `MAX_RETRIES`: Number of allowable retry tasks (default: `2`).

---

## 16. Deployment

The project is structured into two logical parts:

```mermaid
graph LR
    subgraph Local Environment [Backend]
        CLI[run_pipeline.py] --> Verified[data/verified/*.json]
        Script[reaggregate_data.py] --> DataJS[dashboard/data.js]
    end
    subgraph Web Server [Frontend]
        DataJS --> HTML[dashboard/index.html]
    end
```

- **Backend:** Executes pipeline runs locally and compiles results.
- **Frontend:** Consists of static HTML, CSS, and JS. Reads data files offline and can be deployed to Vercel, Netlify, or Hugging Face.

---

## 17. Testing

The test suite covers:
- **Unit Tests:** Validates model schemas, enums, classification rules, confidence algorithms, and analytics writers.
- **Integration Tests:** Verifies search query generators, scraping cleaners, multi-threaded pipelines, and re-aggregation metrics compiles.

Run tests using:
```bash
python3 -m pytest tests/
```

---

## 18. Limitations

* **Documentation Caching:** If developer portals alter layout tags, scrapers might crawl incomplete text.
* **Rate Limits:** Concurrent scraping runs can cause rate limit warnings on official docs.
* **Live API Evolution:** Verified status represents a point-in-time audit and requires updates as API terms shift.

---

## 19. Future Improvements

* **Continuous Monitoring:** Schedule cron tasks to audit documentation for changes.
* **Multi-LLM redundancy:** Support fallback options (e.g. Anthropic, Google Gemini).
* **Incremental updates:** Rerun audits exclusively for outdated apps.

---

## 20. Security

* **Secrets Management:** Secrets are stored in `.env` which is ignored in Git.
* **Local Sandboxing:** All scraped facts are stored in local folders.
* **Least Privilege:** API keys require read-only web search and LLM completion permissions.

---

## 21. Contributing

1. Create a feature branch.
2. Ensure changes pass Pydantic schema validation.
3. Verify test suite: `python3 -m pytest tests/`.
4. Submit your pull request.

---

## 22. License

This project is licensed under the MIT License.

---

## 23. Contact

For technical questions or integration queries, contact the Composio Product Operations Engineering team.
