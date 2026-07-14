import logging

logger = logging.getLogger("research.browser")

async def fetch_with_browser(url: str) -> dict | None:
    """
    Optional browser rendering fallback using Playwright. 
    Only executes if playwright package is installed and configured, 
    otherwise falls back gracefully to standard retrieval warning.
    """
    try:
        from playwright.async_api import async_playwright
        logger.info(f"Using browser rendering fallback for: {url}")
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            context = await browser.new_context(
                viewport={"width": 1280, "height": 800},
                user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
            )
            page = await context.new_page()
            
            # Go to URL with 10s timeout
            response = await page.goto(url, timeout=10000, wait_until="networkidle")
            if not response or response.status != 200:
                logger.warning(f"Browser failed to fetch {url}, response status: {response.status if response else 'None'}")
                await browser.close()
                return None
                
            content = await page.content()
            await browser.close()
            return {
                "url": url,
                "status": response.status,
                "content": content
            }
    except ImportError:
        logger.debug("Playwright not installed. Skipping browser fallback.")
        return None
    except Exception as e:
        logger.warning(f"Browser fallback failed for {url}: {str(e)}")
        return None
