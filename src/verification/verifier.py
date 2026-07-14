import logging
from pydantic import BaseModel, Field
from src.models.research import RawResearchRecord
from src.models.verification import ClaimVerification
from src.integrations.llm import llm_client

logger = logging.getLogger("verification.verifier")

class ClaimVerificationList(BaseModel):
    verifications: list[ClaimVerification] = Field(
        description="List of verification claims mapping to authentication, access, api_surface, mcp, and blocker."
    )

VERIFIER_SYSTEM_INSTRUCTION = """You are an independent, highly critical verification judge.
Your task is to review an app's extracted research parameters and verify whether the provided evidence excerpts directly support the claims.

For each of the following claim types:
1. 'authentication': Verify if the evidence supports the extracted auth_methods and primary_auth.
2. 'access': Verify if the evidence supports the access_model and access_requirements.
3. 'api_surface': Verify if the evidence supports the api_available, api_types, and api_breadth.
4. 'mcp': Verify if the evidence supports the mcp_status and mcp_details.
5. 'blocker': Verify if the evidence supports the proposed_blocker.

Rules:
- Set 'supported' to true if the excerpt directly validates the claim.
- Set 'supported' to false if the excerpt contradicts the claim, or if no evidence exists for that claim type.
- Evaluate the 'confidence' strictly on a scale of 0.0 to 1.0 based on:
  - Official developer sources: High confidence (0.9 - 1.0)
  - Secondary / Community / GitHub sources: Moderate confidence (0.6 - 0.8)
  - Missing / conflicting / forum-only sources: Low confidence (0.0 - 0.5)
- Provide a clear, factual 'reason' for your verdict. Never hallucinate claims that are not in the excerpts.
"""

def build_verifier_prompt(record: RawResearchRecord) -> str:
    prompt = "Extracted Research Claims:\n"
    prompt += f"- Auth Methods: {record.auth_methods}\n"
    prompt += f"- Primary Auth: {record.primary_auth}\n"
    prompt += f"- Access Model: {record.access_model}\n"
    prompt += f"- Access Requirements: {record.access_requirements or 'None'}\n"
    prompt += f"- API Available: {record.api_available}\n"
    prompt += f"- API Types: {record.api_types}\n"
    prompt += f"- API Breadth: {record.api_breadth}\n"
    prompt += f"- MCP Status: {record.mcp_status}\n"
    prompt += f"- MCP Details: {record.mcp_details or 'None'}\n"
    prompt += f"- Proposed Blocker: {record.proposed_blocker or 'None'}\n\n"
    
    prompt += "Evidence Excerpts:\n"
    for i, ev in enumerate(record.evidence):
        prompt += f"--- Evidence {i+1} ---\n"
        prompt += f"Claim Type: {ev.claim_type}\n"
        prompt += f"Source URL: {ev.url}\n"
        prompt += f"Source Title: {ev.source_title or 'Untitled'}\n"
        prompt += f"Source Type: {ev.source_type}\n"
        prompt += f"Excerpt:\n{ev.excerpt or 'No excerpt'}\n\n"
        
    prompt += "Produce a list of ClaimVerification records matching the claim types: ['authentication', 'access', 'api_surface', 'mcp', 'blocker']."
    return prompt

async def verify_claims(record: RawResearchRecord) -> list[ClaimVerification]:
    """
    Executes independent verification of raw research records using the LLM.
    """
    if not record.evidence:
        # Generate default unsupported verifications if there is no evidence
        claim_types = ["authentication", "access", "api_surface", "mcp", "blocker"]
        return [
            ClaimVerification(
                claim_type=c,
                claim=f"Verification of {c} claim.",
                supported=False,
                confidence=0.0,
                reason="No evidence provided in first-pass raw research.",
                evidence_urls=[]
            ) for c in claim_types
        ]

    prompt = build_verifier_prompt(record)
    try:
        response = await llm_client.get_structured_completion(
            prompt=prompt,
            system_instruction=VERIFIER_SYSTEM_INSTRUCTION,
            response_format=ClaimVerificationList
        )
        return response.verifications
    except Exception as e:
        logger.error(f"Claim verification failed for app '{record.app_name}': {str(e)}")
        # Fallback to default low-confidence claims rather than crashing the execution pipeline
        claim_types = ["authentication", "access", "api_surface", "mcp", "blocker"]
        return [
            ClaimVerification(
                claim_type=c,
                claim=f"Failed validation check for {c} due to LLM error.",
                supported=False,
                confidence=0.0,
                reason=f"LLM verification failed: {str(e)}",
                evidence_urls=[]
            ) for c in claim_types
        ]
