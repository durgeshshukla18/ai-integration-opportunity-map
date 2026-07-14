import httpx
from config.settings import settings

class SearchIntegration:
    def __init__(self):
        self.api_key = settings.SEARCH_API_KEY
        self.provider = settings.SEARCH_PROVIDER.lower()

    async def search_tavily(self, query: str, limit: int = 5) -> list[dict]:
        if not self.api_key:
            raise ValueError("SEARCH_API_KEY is not configured in settings/environment.")
        
        async with httpx.AsyncClient() as client:
            response = await client.post(
                "https://api.tavily.com/search",
                json={
                    "api_key": self.api_key,
                    "query": query,
                    "max_results": limit,
                    "search_depth": "advanced"
                },
                timeout=10.0
            )
            response.raise_for_status()
            data = response.json()
            
            results = []
            for r in data.get("results", []):
                results.append({
                    "title": r.get("title", ""),
                    "url": r.get("url", ""),
                    "snippet": r.get("content", "")
                })
            return results

    async def search_serper(self, query: str, limit: int = 5) -> list[dict]:
        if not self.api_key:
            raise ValueError("SEARCH_API_KEY is not configured in settings/environment.")
        
        async with httpx.AsyncClient() as client:
            response = await client.post(
                "https://google.serper.dev/search",
                headers={
                    "X-API-KEY": self.api_key,
                    "Content-Type": "application/json"
                },
                json={
                    "q": query,
                    "num": limit
                },
                timeout=10.0
            )
            response.raise_for_status()
            data = response.json()
            
            results = []
            for r in data.get("organic", []):
                results.append({
                    "title": r.get("title", ""),
                    "url": r.get("link", ""),
                    "snippet": r.get("snippet", "")
                })
            return results

    async def search(self, query: str, limit: int = 5) -> list[dict]:
        """
        Search using the configured provider and return normalized results.
        """
        if self.provider == "tavily":
            return await self.search_tavily(query, limit)
        elif self.provider == "serper":
            return await self.search_serper(query, limit)
        else:
            raise ValueError(f"Unsupported search provider: {self.provider}")

search_integration = SearchIntegration()
