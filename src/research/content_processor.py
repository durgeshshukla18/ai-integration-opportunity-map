import re
from bs4 import BeautifulSoup

def clean_html_content(html: str) -> str:
    """
    Cleans raw HTML structure using BeautifulSoup, removing styling, script tags, 
    headers, footers, and other navigation noise to isolate developer text.
    """
    if not html:
        return ""
        
    soup = BeautifulSoup(html, "html.parser")

    # Remove non-textual layout and metadata blocks
    for element in soup(["script", "style", "header", "footer", "nav", "aside", "noscript", "svg", "iframe"]):
        element.extract()

    # Format headings and paragraphs explicitly to keep readability structure
    for h in soup(["h1", "h2", "h3", "h4", "h5", "h6"]):
        h.insert_before("\n\n")
        h.insert_after("\n")
        
    for p in soup.find_all("p"):
        p.insert_before("\n")
        p.insert_after("\n")

    # Extract text content
    text = soup.get_text()

    # Collapse multiple whitespaces and excessive linebreaks
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n\s*\n+", "\n\n", text)
    
    return text.strip()
