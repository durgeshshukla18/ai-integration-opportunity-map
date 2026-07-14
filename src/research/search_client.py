import logging
from typing import Any
from src.integrations.search import search_integration

logger = logging.getLogger("research.search_client")

class SearchClient:
    def __init__(self):
        self._integration = search_integration

    async def execute_search(self, query: str, limit: int = 5) -> list[dict]:
        """
        Executes search query using configured integration, catching errors
        to prevent batch pipeline crashes.
        """
        try:
            results = await self._integration.search(query, limit)
            return results
        except Exception as e:
            logger.error(f"Search failed for query '{query}': {str(e)}")
            # Fail silently to allow other queries/apps in batch to proceed
            return []

search_client = SearchClient()
