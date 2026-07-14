from pydantic import BaseModel, Field

class ReviewQueueRecord(BaseModel):
    app_id: int = Field(description="The unique identifier of the app in the assignment dataset.")
    app_name: str = Field(description="The canonical name of the application.")
    fields: list[str] = Field(default_factory=list, description="List of fields requiring manual human verification.")
    reasons: list[str] = Field(default_factory=list, description="Detailed list of why the app escalated to review queue.")
    current_values: dict[str, str | None] = Field(default_factory=dict, description="Current pipeline values for the flagged fields.")
    suggested_sources: list[str] = Field(default_factory=list, description="Urls retrieved during research to aid the human reviewer.")
