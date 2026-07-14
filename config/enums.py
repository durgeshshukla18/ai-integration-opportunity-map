from enum import Enum

class AuthMethod(str, Enum):
    OAUTH2 = "OAuth2"
    API_KEY = "API Key"
    BASIC_AUTH = "Basic Auth"
    TOKEN = "Token"
    OTHER = "Other"
    NONE = "None"
    UNCLEAR = "Unclear"

class AccessModel(str, Enum):
    SELF_SERVE = "Self-serve"
    PAID_PLAN_REQUIRED = "Paid plan required"
    ADMIN_APPROVAL_REQUIRED = "Admin approval required"
    APPLICATION_APPROVAL_REQUIRED = "Application/approval required"
    PARTNER_GATED = "Partner-gated"
    CONTACT_SALES = "Contact sales"
    UNCLEAR = "Unclear"

class APIBreadth(str, Enum):
    BROAD = "Broad"
    MODERATE = "Moderate"
    LIMITED = "Limited"
    NONE = "None"
    UNCLEAR = "Unclear"

class MCPStatus(str, Enum):
    OFFICIAL = "Official"
    COMMUNITY = "Community"
    NONE_FOUND = "None found"
    UNCLEAR = "Unclear"

class Buildability(str, Enum):
    BUILD_NOW = "Build Now"
    BUILD_WITH_CONSTRAINTS = "Build with Constraints"
    BLOCKED = "Blocked"
    UNCLEAR = "Unclear"

class ConfidenceLevel(str, Enum):
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"

class VerificationStatus(str, Enum):
    VERIFIED = "VERIFIED"
    VERIFIED_WITH_LIMITATIONS = "VERIFIED_WITH_LIMITATIONS"
    HUMAN_REVIEW_REQUIRED = "HUMAN_REVIEW_REQUIRED"
    FAILED = "FAILED"
