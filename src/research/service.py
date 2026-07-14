import os
import json
import logging
import re
from datetime import datetime, timezone
from src.models import InputApp
from src.models.research import RawResearchRecord
from src.research.query_builder import build_queries
from src.research.search_client import search_client
from src.research.source_ranker import rank_sources
from src.research.retriever import retriever
from src.research.browser import fetch_with_browser
from src.research.content_processor import clean_html_content
from src.research.extractor import extract_research_data

logger = logging.getLogger("research.service")

def slugify(name: str) -> str:
    """
    Transforms app name to lowercase slug suitable for stable filenames.
    """
    return re.sub(r"[^a-z0-9_]+", "_", name.lower()).strip("_")

class ResearchService:
    def __init__(self, raw_dir: str = "data/raw"):
        self.raw_dir = raw_dir
        os.makedirs(self.raw_dir, exist_ok=True)

    async def research_app(self, app: InputApp, limit_sources: int = 5) -> RawResearchRecord:
        """
        Orchestrates full research pipeline for a single InputApp.
        """
        logger.info(f"Starting automated research for App {app.id}: {app.name}")

        # 1. Build Queries
        queries = build_queries(app)
        all_results = []

        # 2. Search discovery
        for q in queries:
            results = await search_client.execute_search(q["query"], limit=3)
            all_results.extend(results)

        # 3. Source Ranking & Deduplication
        ranked_results = rank_sources(all_results, website_hint=app.website_hint)
        selected_sources = ranked_results[:limit_sources]

        # 4. Retrieval & Page Fetching
        retrieved_sources = []
        official_count = 0

        for source in selected_sources:
            url = source.get("url")
            title = source.get("title", "")
            
            # Fetch using standard retriever
            page_data = await retriever.fetch_page(url)
            
            # Fallback to browser rendering if page body is missing or tiny
            if not page_data or len(page_data.get("content", "")) < 200:
                page_data = await fetch_with_browser(url)

            if page_data:
                # 5. Content Cleaning
                clean_text = clean_html_content(page_data["content"])
                
                # Check official status
                is_official = False
                if app.website_hint and app.website_hint.lower().replace("www.", "") in url.lower():
                    is_official = True
                    official_count += 1

                retrieved_sources.append({
                    "url": url,
                    "title": title,
                    "content": clean_text,
                    "is_official": is_official
                })

        # 6. Structured Extraction
        if not retrieved_sources:
            logger.warning(f"No pages could be retrieved for {app.name}. Performing fallback empty extraction.")
            # Create a mock empty set to allow the LLM to yield default or unclear fields
            retrieved_sources = [{"url": app.website_hint or "https://google.com", "title": "Fallback", "content": "No content retrieved."}]

        extracted = await extract_research_data(app, retrieved_sources)

        # 7. Construct Final RawResearchRecord
        raw_record = RawResearchRecord(
            id=app.id,
            app_name=app.name,
            category=app.category,
            description=extracted.description,
            auth_methods=extracted.auth_methods,
            primary_auth=extracted.primary_auth,
            access_model=extracted.access_model,
            access_requirements=extracted.access_requirements,
            api_available=extracted.api_available,
            api_types=extracted.api_types,
            api_breadth=extracted.api_breadth,
            api_summary=extracted.api_summary,
            mcp_status=extracted.mcp_status,
            mcp_details=extracted.mcp_details,
            proposed_blocker=extracted.proposed_blocker,
            evidence=extracted.evidence,
            uncertainties=extracted.uncertainties,
            research_notes=extracted.research_notes,
            source_count=len(retrieved_sources),
            official_source_count=official_count,
            research_timestamp=datetime.now(timezone.utc)
        )

        # 8. Persistent Atomic Write
        self.save_raw_record(raw_record)
        
        return raw_record

    def save_raw_record(self, record: RawResearchRecord):
        """
        Saves RawResearchRecord using atomic writes to prevent partial file writes.
        """
        filename = f"{record.id:03d}_{slugify(record.app_name)}.json"
        final_path = os.path.join(self.raw_dir, filename)
        temp_path = final_path + ".tmp"

        # Write to temp file
        with open(temp_path, "w") as f:
            f.write(record.model_dump_json(indent=2))

        # Validate that the temp file contains parsable JSON before renaming
        try:
            with open(temp_path, "r") as f:
                json.load(f)
        except Exception as e:
            if os.path.exists(temp_path):
                os.remove(temp_path)
            raise ValueError(f"Failed to validate serialized RawResearchRecord JSON: {str(e)}")

        # Atomically replace final file
        os.replace(temp_path, final_path)
        logger.info(f"Atomically saved raw research output to: {final_path}")

research_service = ResearchService()
