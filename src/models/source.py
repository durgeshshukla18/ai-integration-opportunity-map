from datetime import datetime
from pydantic import BaseModel, Field

class SourceRecord(BaseModel):
    url: str
    title: str | None = None
    source_type: str = Field(description="Type of source e.g. official_developer_docs, official_api_reference, secondary_source")
    domain: str
    is_official: bool
    retrieved_at: datetime
    relevant_text: str
    retrieval_method: str
