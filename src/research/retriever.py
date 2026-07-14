import logging
import httpx

logger = logging.getLogger("research.retriever")

class Retriever:
    def __init__(self, timeout: float = 5.0, max_size_bytes: int = 2 * 1024 * 1024):
        self.timeout = timeout
        self.max_size_bytes = max_size_bytes
        self.headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
        }

    async def fetch_page(self, url: str) -> dict | None:
        """
        Fetches page content asynchronously, enforcing timeouts, redirect limits, 
        content-type validation, and payload size constraints.
        """
        try:
            async with httpx.AsyncClient(follow_redirects=True, max_redirects=5) as client:
                # Use a streaming request to inspect headers before pulling the whole body
                async with client.stream("GET", url, headers=self.headers, timeout=self.timeout) as response:
                    if response.status_code != 200:
                        logger.warning(f"Failed to fetch {url}, status code: {response.status_code}")
                        return None
                    
                    # 1. Content Type Check
                    content_type = response.headers.get("content-type", "").lower()
                    if "text/html" not in content_type and "text/plain" not in content_type and "application/json" not in content_type:
                        logger.warning(f"Skipping url {url} due to unsupported content-type: {content_type}")
                        return None

                    # 2. Content Length Check (if provided in header)
                    try:
                        content_length = int(response.headers.get("content-length", 0))
                        if content_length > self.max_size_bytes:
                            logger.warning(f"Skipping url {url} due to size limit in headers: {content_length} bytes")
                            return None
                    except ValueError:
                        pass

                    # 3. Stream content safely up to max size
                    chunks = []
                    bytes_downloaded = 0
                    async for chunk in response.aiter_text():
                        bytes_downloaded += len(chunk.encode("utf-8"))
                        if bytes_downloaded > self.max_size_bytes:
                            logger.warning(f"Aborting fetch for url {url} due to download exceeding size limit")
                            return None
                        chunks.append(chunk)

                    body = "".join(chunks)
                    return {
                        "url": url,
                        "status": response.status_code,
                        "content": body
                    }
        except Exception as e:
            logger.warning(f"Error fetching url {url}: {str(e)}")
            return None

retriever = Retriever()
