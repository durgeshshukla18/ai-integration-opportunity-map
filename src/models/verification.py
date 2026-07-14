from datetime import datetime
from pydantic import Field, field_validator
from src.models.research import RawResearchRecord
from src.models.research import EvidenceRecord # exposed if needed
from pydantic import BaseModel
from config.enums import Buildability, ConfidenceLevel, VerificationStatus

class ClaimVerification(BaseModel):
    claim_type: str
    claim: str
    supported: bool | None = None
    confidence: float
    reason: str
    evidence_urls: list[str] = Field(default_factory=list)

class VerifiedAppRecord(RawResearchRecord):
    buildability: str
    main_blocker: str | None = None

    claim_verifications: list[ClaimVerification] = Field(default_factory=list)

    confidence_score: int
    confidence_level: str

    verification_status: str
    retry_count: int = 0

    first_pass_changes: list[str] = Field(default_factory=list)
    unresolved_issues: list[str] = Field(default_factory=list)

    confidence_score_ten: float | None = None
    confidence_reasons: list[str] = Field(default_factory=list)
    decision_explanation: str | None = None
    integration_score: int | None = None
    integration_explanation: str | None = None
    first_pass_decision: str | None = None
    correction_history: list[str] = Field(default_factory=list)

    verified_at: datetime

    @field_validator("buildability")
    @classmethod
    def validate_buildability(cls, v: str) -> str:
        if v not in Buildability._value2member_map_:
            raise ValueError(f"Invalid buildability: {v}. Allowed: {[e.value for e in Buildability]}")
        return v

    @field_validator("confidence_level")
    @classmethod
    def validate_confidence_level(cls, v: str) -> str:
        if v not in ConfidenceLevel._value2member_map_:
            raise ValueError(f"Invalid confidence level: {v}. Allowed: {[e.value for e in ConfidenceLevel]}")
        return v

    @field_validator("verification_status")
    @classmethod
    def validate_verification_status(cls, v: str) -> str:
        if v not in VerificationStatus._value2member_map_:
            raise ValueError(f"Invalid verification status: {v}. Allowed: {[e.value for e in VerificationStatus]}")
        return v
