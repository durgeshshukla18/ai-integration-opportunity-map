from datetime import datetime
from pydantic import BaseModel, Field, field_validator
from config.enums import AuthMethod, AccessModel, APIBreadth, MCPStatus

class EvidenceRecord(BaseModel):
    claim_type: str = Field(description="e.g. description, authentication, access, api_surface, mcp, blocker")
    claim: str
    url: str
    source_type: str
    source_title: str | None = None
    excerpt: str | None = None

class RawResearchRecord(BaseModel):
    id: int
    app_name: str
    category: str
    description: str | None = None

    auth_methods: list[str]
    primary_auth: str

    access_model: str
    access_requirements: str | None = None

    api_available: bool | None = None
    api_types: list[str] = Field(default_factory=list)
    api_breadth: str
    api_summary: str | None = None

    mcp_status: str
    mcp_details: str | None = None

    proposed_blocker: str | None = None

    evidence: list[EvidenceRecord] = Field(default_factory=list)
    uncertainties: list[str] = Field(default_factory=list)
    research_notes: list[str] = Field(default_factory=list)

    source_count: int
    official_source_count: int

    research_timestamp: datetime

    @field_validator("auth_methods")
    @classmethod
    def validate_auth_methods(cls, v: list[str]) -> list[str]:
        for method in v:
            if method not in AuthMethod._value2member_map_:
                raise ValueError(f"Invalid auth method: {method}. Allowed: {[e.value for e in AuthMethod]}")
        return v

    @field_validator("primary_auth")
    @classmethod
    def validate_primary_auth(cls, v: str) -> str:
        if v not in AuthMethod._value2member_map_:
            raise ValueError(f"Invalid primary auth: {v}. Allowed: {[e.value for e in AuthMethod]}")
        return v

    @field_validator("access_model")
    @classmethod
    def validate_access_model(cls, v: str) -> str:
        if v not in AccessModel._value2member_map_:
            raise ValueError(f"Invalid access model: {v}. Allowed: {[e.value for e in AccessModel]}")
        return v

    @field_validator("api_breadth")
    @classmethod
    def validate_api_breadth(cls, v: str) -> str:
        if v not in APIBreadth._value2member_map_:
            raise ValueError(f"Invalid api breadth: {v}. Allowed: {[e.value for e in APIBreadth]}")
        return v

    @field_validator("mcp_status")
    @classmethod
    def validate_mcp_status(cls, v: str) -> str:
        if v not in MCPStatus._value2member_map_:
            raise ValueError(f"Invalid MCP status: {v}. Allowed: {[e.value for e in MCPStatus]}")
        return v
