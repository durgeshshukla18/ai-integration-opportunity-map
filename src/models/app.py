from pydantic import BaseModel, ConfigDict

class InputApp(BaseModel):
    model_config = ConfigDict(frozen=True)

    id: int
    name: str
    category: str
    website_hint: str | None = None
