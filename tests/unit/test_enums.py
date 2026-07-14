import json
from config.enums import AuthMethod, AccessModel, APIBreadth, MCPStatus, Buildability, ConfidenceLevel, VerificationStatus

def test_enum_values():
    assert AuthMethod.OAUTH2 == "OAuth2"
    assert AccessModel.SELF_SERVE == "Self-serve"
    assert APIBreadth.BROAD == "Broad"
    assert MCPStatus.OFFICIAL == "Official"
    assert Buildability.BUILD_NOW == "Build Now"
    assert ConfidenceLevel.HIGH == "High"
    assert VerificationStatus.VERIFIED == "VERIFIED"

def test_enum_serialization():
    # Enums should serialize cleanly to JSON strings when encoded
    assert json.dumps(AuthMethod.OAUTH2) == '"OAuth2"'
    assert json.dumps(AccessModel.SELF_SERVE) == '"Self-serve"'
    assert json.dumps(Buildability.BUILD_NOW) == '"Build Now"'
