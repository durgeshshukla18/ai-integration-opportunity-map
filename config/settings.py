import os

class Settings:
    LLM_API_KEY: str | None = os.getenv("LLM_API_KEY")
    SEARCH_API_KEY: str | None = os.getenv("SEARCH_API_KEY")
    COMPOSIO_API_KEY: str | None = os.getenv("COMPOSIO_API_KEY")
    LLM_MODEL: str = os.getenv("LLM_MODEL", "gpt-4")
    SEARCH_PROVIDER: str = os.getenv("SEARCH_PROVIDER", "tavily")
    MAX_CONCURRENCY: int = int(os.getenv("MAX_CONCURRENCY", "5"))
    MAX_RETRIES: int = int(os.getenv("MAX_RETRIES", "2"))

settings = Settings()
