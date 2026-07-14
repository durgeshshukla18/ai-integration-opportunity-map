from urllib.parse import urlparse

def clean_url(url: str) -> str:
    """
    Strips trailing slashes and queries/fragments to normalize URLs for deduplication.
    """
    try:
        parsed = urlparse(url)
        cleaned = f"{parsed.scheme}://{parsed.netloc}{parsed.path}"
        if cleaned.endswith("/"):
            cleaned = cleaned[:-1]
        return cleaned.lower()
    except Exception:
        return url.lower()

def rank_sources(results: list[dict], website_hint: str | None = None) -> list[dict]:
    """
    Ranks search results based on domain authority, official status, relevance keywords, 
    and removes duplicate source URLs.
    """
    seen_urls = set()
    deduped = []
    
    # Deduplicate results by normalized URL
    for r in results:
        url = r.get("url")
        if not url:
            continue
        normalized = clean_url(url)
        if normalized not in seen_urls:
            seen_urls.add(normalized)
            deduped.append(r)

    def scoring_function(item: dict) -> float:
        url = item.get("url", "").lower()
        score = 0.0

        # 1. Prefer official domain match
        if website_hint:
            clean_hint = website_hint.lower().replace("www.", "")
            if clean_hint in url:
                score += 50.0

        # 2. Prefer documentation or developer paths/subdomains
        doc_markers = ["docs.", "developer.", "developers.", "/docs", "/developer", "/developers", "/api", "/api-reference"]
        if any(m in url for m in doc_markers):
            score += 30.0

        # 3. Prefer github pages (useful for MCP and open source docs)
        if "github.com" in url:
            score += 15.0

        # 4. Penalize third-party SEO aggregators or software reviews
        seo_penalties = ["rapidapi.com", "apilist.fun", "g2.com", "capterra.com", "wikipedia.org", "alternativeto.net", "linkedin.com/pulse"]
        if any(p in url for p in seo_penalties):
            score -= 40.0

        return score

    return sorted(deduped, key=scoring_function, reverse=True)
