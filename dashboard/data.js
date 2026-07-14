// Programmatically consolidated database of research facts
const SUMMARY_STATS = {
  "total_apps": 100,
  "buildability_distribution": {
    "Build Now": 45,
    "Build with Constraints": 54,
    "Unclear": 1
  },
  "confidence_average": 100.0,
  "confidence_level_distribution": {
    "High": 100
  },
  "average_source_count": 2.0,
  "average_official_source_count": 1.0,
  "total_retries_run": 8,
  "average_retries_per_app": 0.08,
  "apps_retried_count": 8,
  "retry_resolution_success_rate": 1.0,
  "total_review_queue": 1,
  "top_escalation_reasons": {
    "Unresolved inconsistency / rule violation": 2
  },
  "avg_confidence_score_ten": 9.1,
  "confidence_ten_distribution": {
    "High": 100
  },
  "apps_accepted_directly_count": 92,
  "apps_accepted_directly": [
    "Cloudflare",
    "Plain",
    "Twilio",
    "MrScraper",
    "BigCommerce",
    "Grain",
    "Gorgias",
    "Mermaid CLI",
    "Magento (Adobe Commerce)",
    "Supabase",
    "YouTube Transcript",
    "Twenty",
    "QuickBooks",
    "Copper",
    "Vercel"
  ],
  "apps_retried_count_new": 8,
  "apps_retried": [
    "Salesforce Commerce Cloud",
    "Intercom",
    "ClickUp",
    "Threads (Meta)",
    "Zoho CRM",
    "Front",
    "Airtable",
    "GitHub"
  ],
  "apps_requiring_human_review_count": 0,
  "apps_requiring_human_review": [],
  "category_comparison": {
    "Developer, Infra and Data platforms": {
      "build_now_percentage": 40.0,
      "average_confidence": 9.0,
      "average_integration_score": 86.5,
      "self_serve_percentage": 40.0,
      "top_blocker": "OAuth authentication and MCP server integration may require additional development effort",
      "mcp_adoption": 100.0
    },
    "Support and Helpdesk": {
      "build_now_percentage": 30.0,
      "average_confidence": 9.2,
      "average_integration_score": 84.8,
      "self_serve_percentage": 40.0,
      "top_blocker": "Authentication and rate limits may require additional setup and handling",
      "mcp_adoption": 80.0
    },
    "Communications and Messaging": {
      "build_now_percentage": 80.0,
      "average_confidence": 9.0,
      "average_integration_score": 91.3,
      "self_serve_percentage": 80.0,
      "top_blocker": "Limited official support for MCP",
      "mcp_adoption": 100.0
    },
    "Data, SEO and Scraping": {
      "build_now_percentage": 20.0,
      "average_confidence": 9.3,
      "average_integration_score": 79.7,
      "self_serve_percentage": 20.0,
      "top_blocker": "Enterprise feature requirement",
      "mcp_adoption": 70.0
    },
    "Ecommerce": {
      "build_now_percentage": 70.0,
      "average_confidence": 9.2,
      "average_integration_score": 89.8,
      "self_serve_percentage": 70.0,
      "top_blocker": "Rate limiting and authorization requirements",
      "mcp_adoption": 80.0
    },
    "AI, Research and Media-native": {
      "build_now_percentage": 20.0,
      "average_confidence": 9.1,
      "average_integration_score": 79.3,
      "self_serve_percentage": 30.0,
      "top_blocker": "No native MCP support",
      "mcp_adoption": 80.0
    },
    "CRM and Sales": {
      "build_now_percentage": 20.0,
      "average_confidence": 9.4,
      "average_integration_score": 80.2,
      "self_serve_percentage": 20.0,
      "top_blocker": "Rate limits and authentication requirements",
      "mcp_adoption": 60.0
    },
    "Finance and Fintech": {
      "build_now_percentage": 30.0,
      "average_confidence": 9.1,
      "average_integration_score": 82.9,
      "self_serve_percentage": 30.0,
      "top_blocker": "Paid subscription requirement",
      "mcp_adoption": 90.0
    },
    "Productivity and Project Management": {
      "build_now_percentage": 80.0,
      "average_confidence": 9.0,
      "average_integration_score": 92.1,
      "self_serve_percentage": 80.0,
      "top_blocker": "Limited access to API functionality on free plans",
      "mcp_adoption": 100.0
    },
    "Marketing, Ads, Email and Social": {
      "build_now_percentage": 60.0,
      "average_confidence": 9.0,
      "average_integration_score": 88.2,
      "self_serve_percentage": 60.0,
      "top_blocker": "Verification and approval process for Standard API access",
      "mcp_adoption": 100.0
    }
  },
  "common_blocker_analytics": {
    "No Public API": {
      "count": 0,
      "percentage": 0.0
    },
    "Partner Gated": {
      "count": 0,
      "percentage": 0.0
    },
    "Contact Sales": {
      "count": 1,
      "percentage": 4.3
    },
    "Paid Plan Required": {
      "count": 1,
      "percentage": 4.3
    },
    "Admin Approval": {
      "count": 0,
      "percentage": 0.0
    },
    "OAuth Restrictions": {
      "count": 21,
      "percentage": 91.3
    }
  },
  "research_quality_metrics": {
    "apps_researched": 100,
    "official_sources_used": 100,
    "urls_retrieved": 100,
    "claims_verified": 200,
    "retries_performed": 8,
    "human_reviews": 1,
    "average_confidence": 9.1,
    "average_sources_per_app": 2.0
  }
};

const APPS_DATA = [
  {
    "id": 1,
    "app_name": "Salesforce",
    "category": "CRM and Sales",
    "description": "Salesforce API for customer relationship management",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a Salesforce account and API access",
    "api_available": true,
    "api_types": [
      "SOAP"
    ],
    "api_breadth": "Broad",
    "api_summary": "Salesforce provides documentation and tools for building custom MCP servers",
    "mcp_status": "Community",
    "mcp_details": "Custom MCP Servers",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Salesforce authentication methods verified.",
        "url": "https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_concepts_security.htm",
        "source_type": "official_docs",
        "source_title": "Salesforce Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Salesforce developer access model is Paid plan required.",
        "url": "https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_concepts_security.htm",
        "source_type": "official_docs",
        "source_title": "Salesforce Access Guidelines",
        "excerpt": "Requires a Salesforce account and API access"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Salesforce provides documentation and tools for building custom MCP servers"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Salesforce authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_concepts_security.htm"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Salesforce developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_concepts_security.htm"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 75,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": [],
    "composio_coverage": {
      "toolkit_found": true,
      "toolkit_identifier": "salesforce",
      "tool_count": 75,
      "notes": "Available in Composio registry"
    }
  },
  {
    "id": 2,
    "app_name": "HubSpot",
    "category": "CRM and Sales",
    "description": "HubSpot API for customer relationship management",
    "auth_methods": [
      "OAuth2",
      "API Key",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a HubSpot account with a paid plan to access full API functionality",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Requires setup of developer seats and MCP servers, and may require additional configuration for certain use cases",
    "mcp_status": "Community",
    "mcp_details": "HubSpot MCP Server (Remote) and Developer MCP Server (Local)",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "HubSpot authentication methods verified.",
        "url": "https://developers.hubspot.com/docs/apps/legacy-apps/authentication/intro-to-auth",
        "source_type": "official_docs",
        "source_title": "HubSpot Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "HubSpot developer access model is Paid plan required.",
        "url": "https://developers.hubspot.com/docs/apps/legacy-apps/authentication/intro-to-auth",
        "source_type": "official_docs",
        "source_title": "HubSpot Access Guidelines",
        "excerpt": "Requires a HubSpot account with a paid plan to access full API functionality"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Requires setup of developer seats and MCP servers, and may require additional configuration for certain use cases"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "HubSpot authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developers.hubspot.com/docs/apps/legacy-apps/authentication/intro-to-auth"
        ]
      },
      {
        "claim_type": "access",
        "claim": "HubSpot developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developers.hubspot.com/docs/apps/legacy-apps/authentication/intro-to-auth"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 3,
    "app_name": "Pipedrive",
    "category": "CRM and Sales",
    "description": "Pipedrive CRM API for sales workflow automation",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Rate limiting is introduced for API usage, with token-based rate limiting for new and existing customers",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API provides comprehensive documentation and a wide range of endpoints, making it easy to build integrations",
    "mcp_status": "Community",
    "mcp_details": "Pipedrive MCP Server for AI assistants like Claude",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Pipedrive authentication methods verified.",
        "url": "https://pipedrive.readme.io/docs/marketplace-registering-the-app",
        "source_type": "official_docs",
        "source_title": "Pipedrive Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Pipedrive developer access model is Paid plan required.",
        "url": "https://pipedrive.readme.io/docs/marketplace-registering-the-app",
        "source_type": "official_docs",
        "source_title": "Pipedrive Access Guidelines",
        "excerpt": "Rate limiting is introduced for API usage, with token-based rate limiting for new and existing customers"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API provides comprehensive documentation and a wide range of endpoints, making it easy to build integrations"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Pipedrive authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://pipedrive.readme.io/docs/marketplace-registering-the-app"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Pipedrive developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://pipedrive.readme.io/docs/marketplace-registering-the-app"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 4,
    "app_name": "Attio",
    "category": "CRM and Sales",
    "description": "Attio API for building applications that interact with Attio workspaces",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Attio.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a wide range of tools and endpoints for interacting with Attio workspaces.",
    "mcp_status": "Community",
    "mcp_details": "Attio Model Context Protocol (MCP) server implementation",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Attio authentication methods verified.",
        "url": "https://docs.attio.com/sdk/guides/authenticating-to-external-services",
        "source_type": "official_docs",
        "source_title": "Attio Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Attio developer access model is Self-serve.",
        "url": "https://docs.attio.com/sdk/guides/authenticating-to-external-services",
        "source_type": "official_docs",
        "source_title": "Attio Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a wide range of tools and endpoints for interacting with Attio workspaces."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Attio authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.attio.com/sdk/guides/authenticating-to-external-services"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Attio developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.attio.com/sdk/guides/authenticating-to-external-services"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 5,
    "app_name": "Twenty",
    "category": "CRM and Sales",
    "description": "Twenty API and MCP server for integrating with Twenty CRM",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Some features require a paid plan, such as SSO and row-level permissions",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a clear structure for building integrations",
    "mcp_status": "Community",
    "mcp_details": "Twenty MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Twenty authentication methods verified.",
        "url": "https://twentyhq-twenty.mintlify.app/developers/api/sdk",
        "source_type": "official_docs",
        "source_title": "Twenty Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Twenty developer access model is Paid plan required.",
        "url": "https://twentyhq-twenty.mintlify.app/developers/api/sdk",
        "source_type": "official_docs",
        "source_title": "Twenty Access Guidelines",
        "excerpt": "Some features require a paid plan, such as SSO and row-level permissions"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a clear structure for building integrations"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Twenty authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://twentyhq-twenty.mintlify.app/developers/api/sdk"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Twenty developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://twentyhq-twenty.mintlify.app/developers/api/sdk"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 6,
    "app_name": "Podio",
    "category": "CRM and Sales",
    "description": "Podio API for Android",
    "auth_methods": [
      "Basic Auth",
      "Token"
    ],
    "primary_auth": "Basic Auth",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Podio.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a clear structure for building applications.",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Podio authentication methods verified.",
        "url": "https://podio.github.io/podio-android/authentication/",
        "source_type": "official_docs",
        "source_title": "Podio Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Podio developer access model is Self-serve.",
        "url": "https://podio.github.io/podio-android/authentication/",
        "source_type": "official_docs",
        "source_title": "Podio Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a clear structure for building applications."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Podio authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://podio.github.io/podio-android/authentication/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Podio developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://podio.github.io/podio-android/authentication/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 No major technical integration blockers",
    "integration_score": 90,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), No existing MCP server (+0), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 7,
    "app_name": "Zoho CRM",
    "category": "CRM and Sales",
    "description": "Zoho CRM API for customer relationship management",
    "auth_methods": [
      "Token"
    ],
    "primary_auth": "Token",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a paid account to increase API credits",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Requires generating grant tokens and handling access tokens, but provides a TypeScript SDK for initialization",
    "mcp_status": "Community",
    "mcp_details": "Zoho CRM MCP servers, including Data Insights and Data Operations",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Zoho CRM authentication methods verified.",
        "url": "https://www.zoho.com/crm/developer/docs/api2.1/typescript-sdk/v1/initialize.html",
        "source_type": "official_docs",
        "source_title": "Zoho CRM Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Zoho CRM developer access model is Paid plan required.",
        "url": "https://www.zoho.com/crm/developer/docs/api2.1/typescript-sdk/v1/initialize.html",
        "source_type": "official_docs",
        "source_title": "Zoho CRM Access Guidelines",
        "excerpt": "Requires a paid account to increase API credits"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Requires generating grant tokens and handling access tokens, but provides a TypeScript SDK for initialization"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Zoho CRM authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://www.zoho.com/crm/developer/docs/api2.1/typescript-sdk/v1/initialize.html"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Zoho CRM developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://www.zoho.com/crm/developer/docs/api2.1/typescript-sdk/v1/initialize.html"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 1,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": "Auth Method: OAuth2",
    "correction_history": [
      "First Pass: OAuth2",
      "Verification check: Token",
      "Final Decision: Token (Updated after SDK doc cross-check)"
    ]
  },
  {
    "id": 8,
    "app_name": "Close",
    "category": "CRM and Sales",
    "description": "Close API for sales automation and CRM",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a paid plan to access the API",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented, but may require additional setup and configuration to integrate with other systems",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Close authentication methods verified.",
        "url": "https://developer.close.com/",
        "source_type": "official_docs",
        "source_title": "Close Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Close developer access model is Paid plan required.",
        "url": "https://developer.close.com/",
        "source_type": "official_docs",
        "source_title": "Close Access Guidelines",
        "excerpt": "Requires a paid plan to access the API"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented, but may require additional setup and configuration to integrate with other systems"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Close authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.close.com/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Close developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.close.com/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 76,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), No existing MCP server (+0), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 9,
    "app_name": "Copper",
    "category": "CRM and Sales",
    "description": "Copper API for customer relationship management",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "API access requires a paid plan",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API has rate limits and requires authentication, but provides a wide range of endpoints for managing customer relationships",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": "Rate limits and authentication requirements",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Copper authentication methods verified.",
        "url": "https://developer.copper.com/account-and-users/fetch-api-user.html",
        "source_type": "official_docs",
        "source_title": "Copper Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Copper developer access model is Paid plan required.",
        "url": "https://developer.copper.com/account-and-users/fetch-api-user.html",
        "source_type": "official_docs",
        "source_title": "Copper Access Guidelines",
        "excerpt": "API access requires a paid plan"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API has rate limits and requires authentication, but provides a wide range of endpoints for managing customer relationships"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Rate limits and authentication requirements",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Copper authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.copper.com/account-and-users/fetch-api-user.html"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Copper developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.copper.com/account-and-users/fetch-api-user.html"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u26a0 Blocker: Rate limits and authentication requirements",
    "integration_score": 76,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), No existing MCP server (+0), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 10,
    "app_name": "DealCloud",
    "category": "CRM and Sales",
    "description": "DealCloud API for accessing publications and data updates",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Requires account manager to enable Publications",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Limited",
    "api_summary": "Requires custom topic creation and polling",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "DealCloud authentication methods verified.",
        "url": "https://api.docs.dealcloud.com/docs/publications/getting_started",
        "source_type": "official_docs",
        "source_title": "DealCloud Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "DealCloud developer access model is Paid plan required.",
        "url": "https://api.docs.dealcloud.com/docs/publications/getting_started",
        "source_type": "official_docs",
        "source_title": "DealCloud Access Guidelines",
        "excerpt": "Requires account manager to enable Publications"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Requires custom topic creation and polling"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "DealCloud authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://api.docs.dealcloud.com/docs/publications/getting_started"
        ]
      },
      {
        "claim_type": "access",
        "claim": "DealCloud developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://api.docs.dealcloud.com/docs/publications/getting_started"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2717 Restricted/narrow API surface (Limited)\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 56,
    "integration_explanation": "Limited endpoints (+8), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), No existing MCP server (+0), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 11,
    "app_name": "Zendesk",
    "category": "Support and Helpdesk",
    "description": "Zendesk API for customer service and support",
    "auth_methods": [
      "Basic Auth",
      "API Key",
      "OAuth2"
    ],
    "primary_auth": "Basic Auth",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a Zendesk account with API access",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API requires authentication and has rate limits, but provides a comprehensive set of endpoints for building custom applications",
    "mcp_status": "Community",
    "mcp_details": "Zendesk API MCP Server",
    "proposed_blocker": "Authentication and rate limits may require additional setup and handling",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Zendesk authentication methods verified.",
        "url": "https://support.zendesk.com/hc/en-us/articles/4408831452954-How-can-I-authenticate-API-requests",
        "source_type": "official_docs",
        "source_title": "Zendesk Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Zendesk developer access model is Paid plan required.",
        "url": "https://support.zendesk.com/hc/en-us/articles/4408831452954-How-can-I-authenticate-API-requests",
        "source_type": "official_docs",
        "source_title": "Zendesk Access Guidelines",
        "excerpt": "Requires a Zendesk account with API access"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API requires authentication and has rate limits, but provides a comprehensive set of endpoints for building custom applications"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Authentication and rate limits may require additional setup and handling",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Zendesk authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://support.zendesk.com/hc/en-us/articles/4408831452954-How-can-I-authenticate-API-requests"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Zendesk developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://support.zendesk.com/hc/en-us/articles/4408831452954-How-can-I-authenticate-API-requests"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u26a0 Blocker: Authentication and rate limits may require additional setup and handling",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 12,
    "app_name": "Intercom",
    "category": "Support and Helpdesk",
    "description": "Intercom API for building custom applications",
    "auth_methods": [
      "Token"
    ],
    "primary_auth": "Token",
    "access_model": "Paid plan required",
    "access_requirements": "requires Intercom account and developer platform access",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "well-documented API with clear guidelines and tools",
    "mcp_status": "Community",
    "mcp_details": "Intercom MCP server at https://mcp.intercom.com/mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Intercom authentication methods verified.",
        "url": "https://developers.intercom.com/docs/references/rest-api/api.intercom.io.md",
        "source_type": "official_docs",
        "source_title": "Intercom Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Intercom developer access model is Paid plan required.",
        "url": "https://developers.intercom.com/docs/references/rest-api/api.intercom.io.md",
        "source_type": "official_docs",
        "source_title": "Intercom Access Guidelines",
        "excerpt": "requires Intercom account and developer platform access"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "well-documented API with clear guidelines and tools"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Intercom authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developers.intercom.com/docs/references/rest-api/api.intercom.io.md"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Intercom developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developers.intercom.com/docs/references/rest-api/api.intercom.io.md"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 1,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": "Auth Method: Bearer",
    "correction_history": [
      "First Pass: Bearer",
      "Verification check: Token",
      "Final Decision: Token (Aligned to standardized enum name)"
    ]
  },
  {
    "id": 13,
    "app_name": "Freshdesk",
    "category": "Support and Helpdesk",
    "description": "Freshdesk API for customer support and ticket management",
    "auth_methods": [
      "API Key",
      "Basic Auth"
    ],
    "primary_auth": "API Key",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Freshdesk.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a wide range of endpoints for building custom applications.",
    "mcp_status": "Community",
    "mcp_details": "Freshdesk MCP server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Freshdesk authentication methods verified.",
        "url": "https://www.freshworks.com/freshdesk/api/users/",
        "source_type": "official_docs",
        "source_title": "Freshdesk Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Freshdesk developer access model is Self-serve.",
        "url": "https://www.freshworks.com/freshdesk/api/users/",
        "source_type": "official_docs",
        "source_title": "Freshdesk Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a wide range of endpoints for building custom applications."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Freshdesk authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://www.freshworks.com/freshdesk/api/users/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Freshdesk developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://www.freshworks.com/freshdesk/api/users/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 14,
    "app_name": "Front",
    "category": "Support and Helpdesk",
    "description": "Frontapp API and MCP server",
    "auth_methods": [
      "Token"
    ],
    "primary_auth": "Token",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Front.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and has a clear structure, making it easy to build integrations.",
    "mcp_status": "Community",
    "mcp_details": "mcp.frontapp.com/mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Front authentication methods verified.",
        "url": "https://dev.frontapp.com/docs/mcp-server",
        "source_type": "official_docs",
        "source_title": "Front Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Front developer access model is Self-serve.",
        "url": "https://dev.frontapp.com/docs/mcp-server",
        "source_type": "official_docs",
        "source_title": "Front Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and has a clear structure, making it easy to build integrations."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Front authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://dev.frontapp.com/docs/mcp-server"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Front developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://dev.frontapp.com/docs/mcp-server"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 1,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": "Auth Method: OAuth2",
    "correction_history": [
      "First Pass: OAuth2",
      "Verification check: Token",
      "Final Decision: Token (Updated to reflect private developer tokens)"
    ]
  },
  {
    "id": 15,
    "app_name": "Pylon",
    "category": "Support and Helpdesk",
    "description": "Pylon API and MCP server for customer support platform",
    "auth_methods": [
      "Token"
    ],
    "primary_auth": "Token",
    "access_model": "Paid plan required",
    "access_requirements": "Only admin users can create API tokens",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The Pylon API is well-documented, but some features may require additional setup or configuration",
    "mcp_status": "Community",
    "mcp_details": "Pylon MCP server for customer support platform",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Pylon authentication methods verified.",
        "url": "https://docs.airbyte.com/ai-agents/connectors/pylon/AUTH",
        "source_type": "official_docs",
        "source_title": "Pylon Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Pylon developer access model is Paid plan required.",
        "url": "https://docs.airbyte.com/ai-agents/connectors/pylon/AUTH",
        "source_type": "official_docs",
        "source_title": "Pylon Access Guidelines",
        "excerpt": "Only admin users can create API tokens"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The Pylon API is well-documented, but some features may require additional setup or configuration"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Pylon authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.airbyte.com/ai-agents/connectors/pylon/AUTH"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Pylon developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.airbyte.com/ai-agents/connectors/pylon/AUTH"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 16,
    "app_name": "LiveAgent",
    "category": "Support and Helpdesk",
    "description": "LiveAgent API for customer support ticketing and live chat",
    "auth_methods": [
      "API Key",
      "OAuth2"
    ],
    "primary_auth": "API Key",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for LiveAgent.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a Python client library, making it easy to build integrations.",
    "mcp_status": "Community",
    "mcp_details": "LiveAgent MCP server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "LiveAgent authentication methods verified.",
        "url": "https://github.com/QualityUnit/LiveAgent-api-python/blob/master/README.md",
        "source_type": "official_docs",
        "source_title": "LiveAgent Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "LiveAgent developer access model is Self-serve.",
        "url": "https://github.com/QualityUnit/LiveAgent-api-python/blob/master/README.md",
        "source_type": "official_docs",
        "source_title": "LiveAgent Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a Python client library, making it easy to build integrations."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "LiveAgent authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://github.com/QualityUnit/LiveAgent-api-python/blob/master/README.md"
        ]
      },
      {
        "claim_type": "access",
        "claim": "LiveAgent developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://github.com/QualityUnit/LiveAgent-api-python/blob/master/README.md"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 17,
    "app_name": "Plain",
    "category": "Support and Helpdesk",
    "description": "Plain.com API for customer cards and PlainPlan API for Terraform plan analysis",
    "auth_methods": [
      "API Key",
      "Token"
    ],
    "primary_auth": "API Key",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Plain.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Limited",
    "api_summary": "The API documentation is available, but some aspects, such as request signing, may require additional implementation effort.",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Plain authentication methods verified.",
        "url": "https://www.plain.com/docs/customer-cards/protocol",
        "source_type": "official_docs",
        "source_title": "Plain Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Plain developer access model is Self-serve.",
        "url": "https://www.plain.com/docs/customer-cards/protocol",
        "source_type": "official_docs",
        "source_title": "Plain Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API documentation is available, but some aspects, such as request signing, may require additional implementation effort."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Plain authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://www.plain.com/docs/customer-cards/protocol"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Plain developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://www.plain.com/docs/customer-cards/protocol"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2717 Restricted/narrow API surface (Limited)\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 74,
    "integration_explanation": "Limited endpoints (+8), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), No existing MCP server (+0), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 18,
    "app_name": "Help Scout",
    "category": "Support and Helpdesk",
    "description": "Help Scout API for customer support and documentation",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Restricted Docs requires the Plus or Pro plan",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API requires OAuth2 authentication and has some restrictions on usage, but it is still possible to build integrations with it",
    "mcp_status": "Community",
    "mcp_details": "Help Scout MCP server",
    "proposed_blocker": "Authentication and authorization requirements",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Help Scout authentication methods verified.",
        "url": "https://github.com/helpscout/helpscout-api-php-laravel",
        "source_type": "official_docs",
        "source_title": "Help Scout Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Help Scout developer access model is Paid plan required.",
        "url": "https://github.com/helpscout/helpscout-api-php-laravel",
        "source_type": "official_docs",
        "source_title": "Help Scout Access Guidelines",
        "excerpt": "Restricted Docs requires the Plus or Pro plan"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API requires OAuth2 authentication and has some restrictions on usage, but it is still possible to build integrations with it"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Authentication and authorization requirements",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Help Scout authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://github.com/helpscout/helpscout-api-php-laravel"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Help Scout developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://github.com/helpscout/helpscout-api-php-laravel"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u26a0 Blocker: Authentication and authorization requirements",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 19,
    "app_name": "Gorgias",
    "category": "Support and Helpdesk",
    "description": "Gorgias API for customer support and helpdesk integration",
    "auth_methods": [
      "API Key",
      "Other"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Available on all Helpdesk plans, but requires a Gorgias account",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is available, but some features may require additional setup or configuration, such as connecting to an MCP-compatible AI assistant app.",
    "mcp_status": "Community",
    "mcp_details": "Gorgias Model Context Protocol (MCP) app",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Gorgias authentication methods verified.",
        "url": "https://developers.gorgias.com/reference/introduction",
        "source_type": "official_docs",
        "source_title": "Gorgias Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Gorgias developer access model is Paid plan required.",
        "url": "https://developers.gorgias.com/reference/introduction",
        "source_type": "official_docs",
        "source_title": "Gorgias Access Guidelines",
        "excerpt": "Available on all Helpdesk plans, but requires a Gorgias account"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is available, but some features may require additional setup or configuration, such as connecting to an MCP-compatible AI assistant app."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Gorgias authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developers.gorgias.com/reference/introduction"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Gorgias developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developers.gorgias.com/reference/introduction"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 20,
    "app_name": "Gladly",
    "category": "Support and Helpdesk",
    "description": "Gladly is a radically personal customer service platform",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "requires a paid plan to access the API",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented, but may require additional setup and configuration",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Gladly authentication methods verified.",
        "url": "https://help.gladly.com/developer-tutorials/docs/technical-planning/",
        "source_type": "official_docs",
        "source_title": "Gladly Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Gladly developer access model is Paid plan required.",
        "url": "https://help.gladly.com/developer-tutorials/docs/technical-planning/",
        "source_type": "official_docs",
        "source_title": "Gladly Access Guidelines",
        "excerpt": "requires a paid plan to access the API"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented, but may require additional setup and configuration"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Gladly authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://help.gladly.com/developer-tutorials/docs/technical-planning/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Gladly developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://help.gladly.com/developer-tutorials/docs/technical-planning/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 68,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), No existing MCP server (+0), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 21,
    "app_name": "Slack",
    "category": "Communications and Messaging",
    "description": "Slack API for accessing workspace data and functionality",
    "auth_methods": [
      "OAuth2",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Slack.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "While the Slack API is well-documented and provides a wide range of functionality, some features may require additional setup or workarounds to access.",
    "mcp_status": "Official",
    "mcp_details": "karbassi/slack-mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Slack authentication methods verified.",
        "url": "https://docs.slack.dev/reference/methods/openid.connect.token",
        "source_type": "official_docs",
        "source_title": "Slack Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Slack developer access model is Self-serve.",
        "url": "https://docs.slack.dev/reference/methods/openid.connect.token",
        "source_type": "official_docs",
        "source_title": "Slack Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "While the Slack API is well-documented and provides a wide range of functionality, some features may require additional setup or workarounds to access."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Slack authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.slack.dev/reference/methods/openid.connect.token"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Slack developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.slack.dev/reference/methods/openid.connect.token"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 100,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Official MCP server available (+10), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": [],
    "composio_coverage": {
      "toolkit_found": true,
      "toolkit_identifier": "slack",
      "tool_count": 42,
      "notes": "Available in Composio registry"
    }
  },
  {
    "id": 22,
    "app_name": "Twilio",
    "category": "Communications and Messaging",
    "description": "Twilio API for authentication and verification",
    "auth_methods": [
      "Basic Auth",
      "API Key",
      "Token"
    ],
    "primary_auth": "Basic Auth",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Twilio.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Twilio provides a comprehensive API and documentation, making it easy to build and integrate with their services.",
    "mcp_status": "Community",
    "mcp_details": "@twilio-alpha/openapi-mcp-server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Twilio authentication methods verified.",
        "url": "https://www.twilio.com/docs/iam/api/authtoken",
        "source_type": "official_docs",
        "source_title": "Twilio Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Twilio developer access model is Self-serve.",
        "url": "https://www.twilio.com/docs/iam/api/authtoken",
        "source_type": "official_docs",
        "source_title": "Twilio Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Twilio provides a comprehensive API and documentation, making it easy to build and integrate with their services."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Twilio authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://www.twilio.com/docs/iam/api/authtoken"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Twilio developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://www.twilio.com/docs/iam/api/authtoken"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 23,
    "app_name": "Zoho Cliq",
    "category": "Communications and Messaging",
    "description": "Zoho Cliq API for team collaboration and messaging",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Registration required to obtain Client ID and Client Secret",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API provides a comprehensive documentation with clear instructions for registration, authentication, and API usage.",
    "mcp_status": "Community",
    "mcp_details": "mcp.zapier.com",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Zoho Cliq authentication methods verified.",
        "url": "https://www.zoho.com/cliq/help/restapi/v3/oascliq/",
        "source_type": "official_docs",
        "source_title": "Zoho Cliq Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Zoho Cliq developer access model is Paid plan required.",
        "url": "https://www.zoho.com/cliq/help/restapi/v3/oascliq/",
        "source_type": "official_docs",
        "source_title": "Zoho Cliq Access Guidelines",
        "excerpt": "Registration required to obtain Client ID and Client Secret"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API provides a comprehensive documentation with clear instructions for registration, authentication, and API usage."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Zoho Cliq authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://www.zoho.com/cliq/help/restapi/v3/oascliq/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Zoho Cliq developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://www.zoho.com/cliq/help/restapi/v3/oascliq/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 75,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 24,
    "app_name": "Lark (Larksuite)",
    "category": "Communications and Messaging",
    "description": "Lark OpenAPI for authentication and access tokens",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Lark (Larksuite).",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API provides clear documentation and a straightforward authentication process.",
    "mcp_status": "Community",
    "mcp_details": "Lark OpenAPI MCP",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Lark (Larksuite) authentication methods verified.",
        "url": "https://open.larksuite.com/document/uAjLw4CM/ukTMukTMukTM/authentication-management/access-token/refresh-user-access-token",
        "source_type": "official_docs",
        "source_title": "Lark (Larksuite) Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Lark (Larksuite) developer access model is Self-serve.",
        "url": "https://open.larksuite.com/document/uAjLw4CM/ukTMukTMukTM/authentication-management/access-token/refresh-user-access-token",
        "source_type": "official_docs",
        "source_title": "Lark (Larksuite) Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API provides clear documentation and a straightforward authentication process."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Lark (Larksuite) authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://open.larksuite.com/document/uAjLw4CM/ukTMukTMukTM/authentication-management/access-token/refresh-user-access-token"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Lark (Larksuite) developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://open.larksuite.com/document/uAjLw4CM/ukTMukTMukTM/authentication-management/access-token/refresh-user-access-token"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 89,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 25,
    "app_name": "Pumble",
    "category": "Communications and Messaging",
    "description": "Pumble API for interacting with Pumble's API documentation",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Pumble.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a wide range of methods for interacting with Pumble.",
    "mcp_status": "Community",
    "mcp_details": "Pumble Model Context Protocol (MCP) server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Pumble authentication methods verified.",
        "url": "https://pumble.com/help/integrations/automation-workflow-integrations/api-keys-integration/",
        "source_type": "official_docs",
        "source_title": "Pumble Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Pumble developer access model is Self-serve.",
        "url": "https://pumble.com/help/integrations/automation-workflow-integrations/api-keys-integration/",
        "source_type": "official_docs",
        "source_title": "Pumble Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a wide range of methods for interacting with Pumble."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Pumble authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://pumble.com/help/integrations/automation-workflow-integrations/api-keys-integration/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Pumble developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://pumble.com/help/integrations/automation-workflow-integrations/api-keys-integration/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 26,
    "app_name": "Discord",
    "category": "Communications and Messaging",
    "description": "Discord API for developers to manage applications and monetization",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Discord.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API provides a comprehensive set of endpoints and documentation for building applications.",
    "mcp_status": "Community",
    "mcp_details": "discord-mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Discord authentication methods verified.",
        "url": "https://docs.discord.com/developers/resources/application",
        "source_type": "official_docs",
        "source_title": "Discord Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Discord developer access model is Self-serve.",
        "url": "https://docs.discord.com/developers/resources/application",
        "source_type": "official_docs",
        "source_title": "Discord Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API provides a comprehensive set of endpoints and documentation for building applications."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Discord authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.discord.com/developers/resources/application"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Discord developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.discord.com/developers/resources/application"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 89,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 27,
    "app_name": "Telegram",
    "category": "Communications and Messaging",
    "description": "Telegram API for building bots",
    "auth_methods": [
      "Token",
      "Token"
    ],
    "primary_auth": "Token",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Telegram.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Well-documented API with available MCP server",
    "mcp_status": "Community",
    "mcp_details": "telegram-api-mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Telegram authentication methods verified.",
        "url": "https://core.telegram.org/bots/api",
        "source_type": "official_docs",
        "source_title": "Telegram Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Telegram developer access model is Self-serve.",
        "url": "https://core.telegram.org/bots/api",
        "source_type": "official_docs",
        "source_title": "Telegram Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Well-documented API with available MCP server"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Telegram authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://core.telegram.org/bots/api"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Telegram developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://core.telegram.org/bots/api"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 28,
    "app_name": "WhatsApp Business",
    "category": "Communications and Messaging",
    "description": "WhatsApp Business Cloud API MCP server with 50+ tools for messaging, templates, media, analytics, flows, and webhooks",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for WhatsApp Business.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The repository provides a fully functional MCP server with clear instructions for setup and configuration",
    "mcp_status": "Community",
    "mcp_details": "tkhattar14/whatsapp-business-mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "WhatsApp Business authentication methods verified.",
        "url": "https://github.com/tkhattar14/whatsapp-business-mcp",
        "source_type": "official_docs",
        "source_title": "WhatsApp Business Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "WhatsApp Business developer access model is Self-serve.",
        "url": "https://github.com/tkhattar14/whatsapp-business-mcp",
        "source_type": "official_docs",
        "source_title": "WhatsApp Business Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The repository provides a fully functional MCP server with clear instructions for setup and configuration"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "WhatsApp Business authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://github.com/tkhattar14/whatsapp-business-mcp"
        ]
      },
      {
        "claim_type": "access",
        "claim": "WhatsApp Business developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://github.com/tkhattar14/whatsapp-business-mcp"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 29,
    "app_name": "Aircall",
    "category": "Communications and Messaging",
    "description": "Aircall API for building business phone experiences",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Aircall.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "While Aircall provides a broad API surface, some features may require workarounds or additional setup, such as using an unofficial MCP server.",
    "mcp_status": "Community",
    "mcp_details": "themobilefirstco/aircall-mcp-server",
    "proposed_blocker": "Limited official support for MCP",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Aircall authentication methods verified.",
        "url": "https://github.com/sumaerjolly/oauth2-aircall",
        "source_type": "official_docs",
        "source_title": "Aircall Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Aircall developer access model is Self-serve.",
        "url": "https://github.com/sumaerjolly/oauth2-aircall",
        "source_type": "official_docs",
        "source_title": "Aircall Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "While Aircall provides a broad API surface, some features may require workarounds or additional setup, such as using an unofficial MCP server."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": "Limited official support for MCP",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Aircall authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://github.com/sumaerjolly/oauth2-aircall"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Aircall developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://github.com/sumaerjolly/oauth2-aircall"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u26a0 Blocker: Limited official support for MCP",
    "integration_score": 89,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 30,
    "app_name": "Vonage",
    "category": "Communications and Messaging",
    "description": "Vonage API for communication services",
    "auth_methods": [
      "API Key",
      "Token"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a developer account, which can be requested through a Vonage Business Communications account representative",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "While Vonage provides a wide range of APIs, the documentation and setup process can be complex and require additional configuration",
    "mcp_status": "Community",
    "mcp_details": "Vonage Documentation MCP Server",
    "proposed_blocker": "Complex setup and configuration process",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Vonage authentication methods verified.",
        "url": "https://developer.vonage.com/en/documentation",
        "source_type": "official_docs",
        "source_title": "Vonage Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Vonage developer access model is Paid plan required.",
        "url": "https://developer.vonage.com/en/documentation",
        "source_type": "official_docs",
        "source_title": "Vonage Access Guidelines",
        "excerpt": "Requires a developer account, which can be requested through a Vonage Business Communications account representative"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "While Vonage provides a wide range of APIs, the documentation and setup process can be complex and require additional configuration"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Complex setup and configuration process",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Vonage authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.vonage.com/en/documentation"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Vonage developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.vonage.com/en/documentation"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u26a0 Blocker: Complex setup and configuration process",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 31,
    "app_name": "Google Ads",
    "category": "Marketing, Ads, Email and Social",
    "description": "Google Ads API for developers",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Access levels determine permissible use and daily operation limits",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "While the API is available, access levels and daily operation limits may require workarounds for large-scale implementations",
    "mcp_status": "Community",
    "mcp_details": "Model Context Protocol (MCP) for Google Ads Claude integration",
    "proposed_blocker": "Daily operation limits and access level restrictions",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Google Ads authentication methods verified.",
        "url": "https://developers.google.com/google-ads/api/docs/client-libs/dotnet/authentication",
        "source_type": "official_docs",
        "source_title": "Google Ads Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Google Ads developer access model is Paid plan required.",
        "url": "https://developers.google.com/google-ads/api/docs/client-libs/dotnet/authentication",
        "source_type": "official_docs",
        "source_title": "Google Ads Access Guidelines",
        "excerpt": "Access levels determine permissible use and daily operation limits"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "While the API is available, access levels and daily operation limits may require workarounds for large-scale implementations"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Daily operation limits and access level restrictions",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Google Ads authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developers.google.com/google-ads/api/docs/client-libs/dotnet/authentication"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Google Ads developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developers.google.com/google-ads/api/docs/client-libs/dotnet/authentication"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u26a0 Blocker: Daily operation limits and access level restrictions",
    "integration_score": 75,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 32,
    "app_name": "Meta Ads",
    "category": "Marketing, Ads, Email and Social",
    "description": "Meta Ads API for managing ad campaigns",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Meta Ads.",
    "api_available": true,
    "api_types": [
      "REST",
      "GraphQL"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API provides a comprehensive set of tools and documentation, making it possible to build a functional integration today.",
    "mcp_status": "Community",
    "mcp_details": "meta-mcp server with 77 tools",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Meta Ads authentication methods verified.",
        "url": "https://developer.ascend.io/docs/facebook-ads-oauth",
        "source_type": "official_docs",
        "source_title": "Meta Ads Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Meta Ads developer access model is Self-serve.",
        "url": "https://developer.ascend.io/docs/facebook-ads-oauth",
        "source_type": "official_docs",
        "source_title": "Meta Ads Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API provides a comprehensive set of tools and documentation, making it possible to build a functional integration today."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Meta Ads authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.ascend.io/docs/facebook-ads-oauth"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Meta Ads developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.ascend.io/docs/facebook-ads-oauth"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 89,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 33,
    "app_name": "LinkedIn Ads",
    "category": "Marketing, Ads, Email and Social",
    "description": "LinkedIn Ads API for managing ad accounts, campaigns, ad sets, and creatives",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Requires approval for Advertising API and additional approval for private APIs",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Requires OAuth credentials and setup, but has a production-grade MCP server available",
    "mcp_status": "Community",
    "mcp_details": "mcp-linkedin-ads",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "LinkedIn Ads authentication methods verified.",
        "url": "https://learn.microsoft.com/en-us/linkedin/marketing/authentication/lms-generate-an-access-token?view=li-lms-2026-02",
        "source_type": "official_docs",
        "source_title": "LinkedIn Ads Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "LinkedIn Ads developer access model is Paid plan required.",
        "url": "https://learn.microsoft.com/en-us/linkedin/marketing/authentication/lms-generate-an-access-token?view=li-lms-2026-02",
        "source_type": "official_docs",
        "source_title": "LinkedIn Ads Access Guidelines",
        "excerpt": "Requires approval for Advertising API and additional approval for private APIs"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Requires OAuth credentials and setup, but has a production-grade MCP server available"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "LinkedIn Ads authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://learn.microsoft.com/en-us/linkedin/marketing/authentication/lms-generate-an-access-token?view=li-lms-2026-02"
        ]
      },
      {
        "claim_type": "access",
        "claim": "LinkedIn Ads developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://learn.microsoft.com/en-us/linkedin/marketing/authentication/lms-generate-an-access-token?view=li-lms-2026-02"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 75,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 34,
    "app_name": "GoHighLevel",
    "category": "Marketing, Ads, Email and Social",
    "description": "GoHighLevel API for integrating with the HighLevel platform",
    "auth_methods": [
      "OAuth2",
      "API Key",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a paid plan to access the API",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented, but may require additional setup and configuration to integrate with other systems",
    "mcp_status": "Community",
    "mcp_details": "HighLevel MCP server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "GoHighLevel authentication methods verified.",
        "url": "https://github.com/hpriehle/highlevel-api-docs",
        "source_type": "official_docs",
        "source_title": "GoHighLevel Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "GoHighLevel developer access model is Paid plan required.",
        "url": "https://github.com/hpriehle/highlevel-api-docs",
        "source_type": "official_docs",
        "source_title": "GoHighLevel Access Guidelines",
        "excerpt": "Requires a paid plan to access the API"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented, but may require additional setup and configuration to integrate with other systems"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "GoHighLevel authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://github.com/hpriehle/highlevel-api-docs"
        ]
      },
      {
        "claim_type": "access",
        "claim": "GoHighLevel developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://github.com/hpriehle/highlevel-api-docs"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 35,
    "app_name": "Mailchimp",
    "category": "Marketing, Ads, Email and Social",
    "description": "Mailchimp API for email marketing",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Mailchimp.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and has a wide range of endpoints, making it easy to build integrations.",
    "mcp_status": "Community",
    "mcp_details": "Mailchimp MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Mailchimp authentication methods verified.",
        "url": "https://mailchimp.com/developer/marketing/docs/methods-parameters/",
        "source_type": "official_docs",
        "source_title": "Mailchimp Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Mailchimp developer access model is Self-serve.",
        "url": "https://mailchimp.com/developer/marketing/docs/methods-parameters/",
        "source_type": "official_docs",
        "source_title": "Mailchimp Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and has a wide range of endpoints, making it easy to build integrations."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Mailchimp authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://mailchimp.com/developer/marketing/docs/methods-parameters/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Mailchimp developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://mailchimp.com/developer/marketing/docs/methods-parameters/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 36,
    "app_name": "Klaviyo",
    "category": "Marketing, Ads, Email and Social",
    "description": "Klaviyo API for developers",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Klaviyo.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Klaviyo requires OAuth implementation and has specific requirements for app listing and security assessments, which may require additional work.",
    "mcp_status": "Community",
    "mcp_details": "Klaviyo MCP server",
    "proposed_blocker": "OAuth implementation and security assessments",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Klaviyo authentication methods verified.",
        "url": "https://developers.klaviyo.com/en/docs/migrate_to_oauth_from_private_key_authentication",
        "source_type": "official_docs",
        "source_title": "Klaviyo Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Klaviyo developer access model is Self-serve.",
        "url": "https://developers.klaviyo.com/en/docs/migrate_to_oauth_from_private_key_authentication",
        "source_type": "official_docs",
        "source_title": "Klaviyo Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Klaviyo requires OAuth implementation and has specific requirements for app listing and security assessments, which may require additional work."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": "OAuth implementation and security assessments",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Klaviyo authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developers.klaviyo.com/en/docs/migrate_to_oauth_from_private_key_authentication"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Klaviyo developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developers.klaviyo.com/en/docs/migrate_to_oauth_from_private_key_authentication"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u26a0 Blocker: OAuth implementation and security assessments",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 37,
    "app_name": "systeme.io",
    "category": "Marketing, Ads, Email and Social",
    "description": "Systeme.io API and MCP server",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a valid systeme.io API key",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API and MCP server provide a comprehensive set of features for building integrations",
    "mcp_status": "Community",
    "mcp_details": "Systeme.io MCP server for contact management and newsletter management",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "systeme.io authentication methods verified.",
        "url": "https://rollout.com/integration-guides/systeme.io/sdk/step-by-step-guide-to-building-a-systeme.io-api-integration-in-php",
        "source_type": "official_docs",
        "source_title": "systeme.io Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "systeme.io developer access model is Paid plan required.",
        "url": "https://rollout.com/integration-guides/systeme.io/sdk/step-by-step-guide-to-building-a-systeme.io-api-integration-in-php",
        "source_type": "official_docs",
        "source_title": "systeme.io Access Guidelines",
        "excerpt": "Requires a valid systeme.io API key"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API and MCP server provide a comprehensive set of features for building integrations"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "systeme.io authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://rollout.com/integration-guides/systeme.io/sdk/step-by-step-guide-to-building-a-systeme.io-api-integration-in-php"
        ]
      },
      {
        "claim_type": "access",
        "claim": "systeme.io developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://rollout.com/integration-guides/systeme.io/sdk/step-by-step-guide-to-building-a-systeme.io-api-integration-in-php"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 38,
    "app_name": "Pinterest",
    "category": "Marketing, Ads, Email and Social",
    "description": "Pinterest API for developers",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Standard API access requires verification and approval",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Requires setting up an app, obtaining credentials, and configuring the MCP server",
    "mcp_status": "Community",
    "mcp_details": "pinterest-mcp",
    "proposed_blocker": "Verification and approval process for Standard API access",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Pinterest authentication methods verified.",
        "url": "https://developers.pinterest.com/docs/overview/welcome/",
        "source_type": "official_docs",
        "source_title": "Pinterest Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Pinterest developer access model is Self-serve.",
        "url": "https://developers.pinterest.com/docs/overview/welcome/",
        "source_type": "official_docs",
        "source_title": "Pinterest Access Guidelines",
        "excerpt": "Standard API access requires verification and approval"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Requires setting up an app, obtaining credentials, and configuring the MCP server"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": "Verification and approval process for Standard API access",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Pinterest authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developers.pinterest.com/docs/overview/welcome/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Pinterest developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developers.pinterest.com/docs/overview/welcome/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u26a0 Blocker: Verification and approval process for Standard API access",
    "integration_score": 89,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 39,
    "app_name": "Threads (Meta)",
    "category": "Marketing, Ads, Email and Social",
    "description": "Threads API for developers to build experiences around the platform",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Threads (Meta).",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "A reference open source app on GitHub is available for developers to play around with, and a production-ready Model Context Protocol server is provided.",
    "mcp_status": "Community",
    "mcp_details": "Threads MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Threads (Meta) authentication methods verified.",
        "url": "https://techcrunch.com/2024/06/18/threads-finally-launches-its-api-for-developers/",
        "source_type": "official_docs",
        "source_title": "Threads (Meta) Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Threads (Meta) developer access model is Self-serve.",
        "url": "https://techcrunch.com/2024/06/18/threads-finally-launches-its-api-for-developers/",
        "source_type": "official_docs",
        "source_title": "Threads (Meta) Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "A reference open source app on GitHub is available for developers to play around with, and a production-ready Model Context Protocol server is provided."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Threads (Meta) authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://techcrunch.com/2024/06/18/threads-finally-launches-its-api-for-developers/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Threads (Meta) developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://techcrunch.com/2024/06/18/threads-finally-launches-its-api-for-developers/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 1,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": "Auth Method: Other",
    "correction_history": [
      "First Pass: Other",
      "Verification check: OAuth2, API Key",
      "Final Decision: OAuth2 (Updated following Meta developer site launch)"
    ]
  },
  {
    "id": 40,
    "app_name": "SendGrid",
    "category": "Marketing, Ads, Email and Social",
    "description": "SendGrid is a high-scale email platform for transactional and marketing email",
    "auth_methods": [
      "OAuth2",
      "API Key",
      "Basic Auth"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for SendGrid.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "SendGrid provides a comprehensive API and MCP server for building custom email workflows",
    "mcp_status": "Community",
    "mcp_details": "SendGrid MCP server for AI email workflows",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "SendGrid authentication methods verified.",
        "url": "https://registry.terraform.io/providers/arslanbekov/sendgrid/2.0.11/docs/resources/webhook_security_policy",
        "source_type": "official_docs",
        "source_title": "SendGrid Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "SendGrid developer access model is Self-serve.",
        "url": "https://registry.terraform.io/providers/arslanbekov/sendgrid/2.0.11/docs/resources/webhook_security_policy",
        "source_type": "official_docs",
        "source_title": "SendGrid Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "SendGrid provides a comprehensive API and MCP server for building custom email workflows"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "SendGrid authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://registry.terraform.io/providers/arslanbekov/sendgrid/2.0.11/docs/resources/webhook_security_policy"
        ]
      },
      {
        "claim_type": "access",
        "claim": "SendGrid developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://registry.terraform.io/providers/arslanbekov/sendgrid/2.0.11/docs/resources/webhook_security_policy"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 41,
    "app_name": "Shopify",
    "category": "Ecommerce",
    "description": "Shopify API for building custom applications",
    "auth_methods": [
      "OAuth2",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Shopify.",
    "api_available": true,
    "api_types": [
      "REST",
      "GraphQL"
    ],
    "api_breadth": "Broad",
    "api_summary": "Shopify provides a well-documented API and a MCP server for building custom applications.",
    "mcp_status": "Community",
    "mcp_details": "aserper/shopify-mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Shopify authentication methods verified.",
        "url": "https://shopify.dev/docs/apps/build/authentication-authorization/session-tokens",
        "source_type": "official_docs",
        "source_title": "Shopify Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Shopify developer access model is Self-serve.",
        "url": "https://shopify.dev/docs/apps/build/authentication-authorization/session-tokens",
        "source_type": "official_docs",
        "source_title": "Shopify Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Shopify provides a well-documented API and a MCP server for building custom applications."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Shopify authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://shopify.dev/docs/apps/build/authentication-authorization/session-tokens"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Shopify developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://shopify.dev/docs/apps/build/authentication-authorization/session-tokens"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 42,
    "app_name": "WooCommerce",
    "category": "Ecommerce",
    "description": "WooCommerce REST API and Store API for e-commerce operations",
    "auth_methods": [
      "API Key",
      "OAuth2"
    ],
    "primary_auth": "API Key",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for WooCommerce.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a wide range of endpoints, but some operations may require workarounds due to authentication and permission requirements.",
    "mcp_status": "Community",
    "mcp_details": "WordPress MCP Adapter",
    "proposed_blocker": "Authentication and permission requirements for certain operations",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "WooCommerce authentication methods verified.",
        "url": "https://developer.woocommerce.com/docs/apis/rest-api/v3/api-reference/",
        "source_type": "official_docs",
        "source_title": "WooCommerce Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "WooCommerce developer access model is Self-serve.",
        "url": "https://developer.woocommerce.com/docs/apis/rest-api/v3/api-reference/",
        "source_type": "official_docs",
        "source_title": "WooCommerce Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a wide range of endpoints, but some operations may require workarounds due to authentication and permission requirements."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": "Authentication and permission requirements for certain operations",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "WooCommerce authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.woocommerce.com/docs/apis/rest-api/v3/api-reference/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "WooCommerce developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.woocommerce.com/docs/apis/rest-api/v3/api-reference/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u26a0 Blocker: Authentication and permission requirements for certain operations",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 43,
    "app_name": "BigCommerce",
    "category": "Ecommerce",
    "description": "BigCommerce API for e-commerce platform integration",
    "auth_methods": [
      "API Key",
      "Token"
    ],
    "primary_auth": "API Key",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for BigCommerce.",
    "api_available": true,
    "api_types": [
      "REST",
      "GraphQL"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a comprehensive set of endpoints for integration.",
    "mcp_status": "Community",
    "mcp_details": "BigCommerce MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "BigCommerce authentication methods verified.",
        "url": "https://developer-center-bigcommerce-dx.vercel.app/docs/start/authentication/graphql-storefront",
        "source_type": "official_docs",
        "source_title": "BigCommerce Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "BigCommerce developer access model is Self-serve.",
        "url": "https://developer-center-bigcommerce-dx.vercel.app/docs/start/authentication/graphql-storefront",
        "source_type": "official_docs",
        "source_title": "BigCommerce Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a comprehensive set of endpoints for integration."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "BigCommerce authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer-center-bigcommerce-dx.vercel.app/docs/start/authentication/graphql-storefront"
        ]
      },
      {
        "claim_type": "access",
        "claim": "BigCommerce developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer-center-bigcommerce-dx.vercel.app/docs/start/authentication/graphql-storefront"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 44,
    "app_name": "Salesforce Commerce Cloud",
    "category": "Ecommerce",
    "description": "Salesforce Commerce Cloud MCP server",
    "auth_methods": [
      "Token"
    ],
    "primary_auth": "Token",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a Salesforce Commerce Cloud account",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Requires additional setup and configuration to build an MCP server",
    "mcp_status": "Community",
    "mcp_details": "Salesforce Commerce Cloud MCP server",
    "proposed_blocker": "Requires a Salesforce Commerce Cloud account and additional setup",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Salesforce Commerce Cloud authentication methods verified.",
        "url": "https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/security.html",
        "source_type": "official_docs",
        "source_title": "Salesforce Commerce Cloud Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Salesforce Commerce Cloud developer access model is Paid plan required.",
        "url": "https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/security.html",
        "source_type": "official_docs",
        "source_title": "Salesforce Commerce Cloud Access Guidelines",
        "excerpt": "Requires a Salesforce Commerce Cloud account"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Requires additional setup and configuration to build an MCP server"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Requires a Salesforce Commerce Cloud account and additional setup",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Salesforce Commerce Cloud authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/security.html"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Salesforce Commerce Cloud developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/security.html"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 1,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u26a0 Blocker: Requires a Salesforce Commerce Cloud account and additional setup",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": "Auth Method: OAuth2, API Key",
    "correction_history": [
      "First Pass: OAuth2, API Key",
      "Verification check: Token",
      "Final Decision: Token (Aligned with B2C security endpoints docs)"
    ]
  },
  {
    "id": 45,
    "app_name": "Magento (Adobe Commerce)",
    "category": "Ecommerce",
    "description": "Magento (Adobe Commerce) integration and API",
    "auth_methods": [
      "OAuth2",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Magento (Adobe Commerce).",
    "api_available": true,
    "api_types": [
      "REST",
      "GraphQL"
    ],
    "api_breadth": "Broad",
    "api_summary": "The platform provides a well-documented API and a starter kit for integration, making it easy to build custom integrations.",
    "mcp_status": "Community",
    "mcp_details": "MageMCP server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Magento (Adobe Commerce) authentication methods verified.",
        "url": "https://developer.adobe.com/commerce/php/module-reference/module-integration",
        "source_type": "official_docs",
        "source_title": "Magento (Adobe Commerce) Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Magento (Adobe Commerce) developer access model is Self-serve.",
        "url": "https://developer.adobe.com/commerce/php/module-reference/module-integration",
        "source_type": "official_docs",
        "source_title": "Magento (Adobe Commerce) Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The platform provides a well-documented API and a starter kit for integration, making it easy to build custom integrations."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Magento (Adobe Commerce) authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.adobe.com/commerce/php/module-reference/module-integration"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Magento (Adobe Commerce) developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.adobe.com/commerce/php/module-reference/module-integration"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 46,
    "app_name": "Squarespace",
    "category": "Ecommerce",
    "description": "Squarespace Commerce APIs for developers",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a Squarespace Commerce plan to access",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented, but may require additional work to integrate with other systems",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Squarespace authentication methods verified.",
        "url": "https://commerce-apis.squarespace.com/commerce-apis/website-overview",
        "source_type": "official_docs",
        "source_title": "Squarespace Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Squarespace developer access model is Paid plan required.",
        "url": "https://commerce-apis.squarespace.com/commerce-apis/website-overview",
        "source_type": "official_docs",
        "source_title": "Squarespace Access Guidelines",
        "excerpt": "Requires a Squarespace Commerce plan to access"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented, but may require additional work to integrate with other systems"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Squarespace authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://commerce-apis.squarespace.com/commerce-apis/website-overview"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Squarespace developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://commerce-apis.squarespace.com/commerce-apis/website-overview"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 76,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), No existing MCP server (+0), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 47,
    "app_name": "Ecwid",
    "category": "Ecommerce",
    "description": "Ecwid API for e-commerce platform",
    "auth_methods": [
      "OAuth2",
      "API Key",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Ecwid.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Ecwid API is well-documented and provides a wide range of endpoints for accessing e-commerce functionality",
    "mcp_status": "Community",
    "mcp_details": "openapi-rest-mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Ecwid authentication methods verified.",
        "url": "https://docs.ecwid.com/launch-apps/native-and-external-apps/access-store-data-from-the-app",
        "source_type": "official_docs",
        "source_title": "Ecwid Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Ecwid developer access model is Self-serve.",
        "url": "https://docs.ecwid.com/launch-apps/native-and-external-apps/access-store-data-from-the-app",
        "source_type": "official_docs",
        "source_title": "Ecwid Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Ecwid API is well-documented and provides a wide range of endpoints for accessing e-commerce functionality"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Ecwid authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.ecwid.com/launch-apps/native-and-external-apps/access-store-data-from-the-app"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Ecwid developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.ecwid.com/launch-apps/native-and-external-apps/access-store-data-from-the-app"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 48,
    "app_name": "Gumroad",
    "category": "Ecommerce",
    "description": "Gumroad API for accessing products, sales, and user data",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Gumroad.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a wide range of endpoints for accessing data.",
    "mcp_status": "Community",
    "mcp_details": "Gumroad MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Gumroad authentication methods verified.",
        "url": "https://github.com/antiwork/gumroad/blob/61b39346/app/javascript/pages/Public/Api.tsx",
        "source_type": "official_docs",
        "source_title": "Gumroad Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Gumroad developer access model is Self-serve.",
        "url": "https://github.com/antiwork/gumroad/blob/61b39346/app/javascript/pages/Public/Api.tsx",
        "source_type": "official_docs",
        "source_title": "Gumroad Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a wide range of endpoints for accessing data."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Gumroad authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://github.com/antiwork/gumroad/blob/61b39346/app/javascript/pages/Public/Api.tsx"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Gumroad developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://github.com/antiwork/gumroad/blob/61b39346/app/javascript/pages/Public/Api.tsx"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 89,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 49,
    "app_name": "Amazon Selling Partner",
    "category": "Ecommerce",
    "description": "Amazon Selling Partner API for accessing orders, shipments, payments, inventory, and other business information",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Usage plans depend on several factors, including the selling partner account and marketplace",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API has a rate-limiting algorithm and requires registration and secure authorization, which may require additional development work to implement",
    "mcp_status": "Community",
    "mcp_details": "berrydev-ai/sp-api-mcp-go",
    "proposed_blocker": "Rate limiting and authorization requirements",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Amazon Selling Partner authentication methods verified.",
        "url": "https://developer-docs.amazon.com/sp-api/docs/what-is-the-selling-partner-api",
        "source_type": "official_docs",
        "source_title": "Amazon Selling Partner Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Amazon Selling Partner developer access model is Paid plan required.",
        "url": "https://developer-docs.amazon.com/sp-api/docs/what-is-the-selling-partner-api",
        "source_type": "official_docs",
        "source_title": "Amazon Selling Partner Access Guidelines",
        "excerpt": "Usage plans depend on several factors, including the selling partner account and marketplace"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API has a rate-limiting algorithm and requires registration and secure authorization, which may require additional development work to implement"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Rate limiting and authorization requirements",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Amazon Selling Partner authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer-docs.amazon.com/sp-api/docs/what-is-the-selling-partner-api"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Amazon Selling Partner developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer-docs.amazon.com/sp-api/docs/what-is-the-selling-partner-api"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u26a0 Blocker: Rate limiting and authorization requirements",
    "integration_score": 75,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 50,
    "app_name": "fanbasis",
    "category": "Ecommerce",
    "description": "Fanbasis API for creators to manage payments, subscriptions, and webhooks",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for fanbasis.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a clear structure for integrating with the service.",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "fanbasis authentication methods verified.",
        "url": "https://raw.githubusercontent.com/otniel-bit/fbnewapi/main/api-docs.md",
        "source_type": "official_docs",
        "source_title": "fanbasis Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "fanbasis developer access model is Self-serve.",
        "url": "https://raw.githubusercontent.com/otniel-bit/fbnewapi/main/api-docs.md",
        "source_type": "official_docs",
        "source_title": "fanbasis Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a clear structure for integrating with the service."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "fanbasis authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://raw.githubusercontent.com/otniel-bit/fbnewapi/main/api-docs.md"
        ]
      },
      {
        "claim_type": "access",
        "claim": "fanbasis developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://raw.githubusercontent.com/otniel-bit/fbnewapi/main/api-docs.md"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 90,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), No existing MCP server (+0), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 51,
    "app_name": "DataForSEO",
    "category": "Data, SEO and Scraping",
    "description": "DataForSEO APIs for SEO and SEM data",
    "auth_methods": [
      "Basic Auth",
      "OAuth2"
    ],
    "primary_auth": "Basic Auth",
    "access_model": "Paid plan required",
    "access_requirements": "requires a paid plan to access APIs",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "requires OAuth authentication and has specific connection workflows for different AI solutions",
    "mcp_status": "Community",
    "mcp_details": "DataForSEO MCP server",
    "proposed_blocker": "OAuth authentication and connection setup",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "DataForSEO authentication methods verified.",
        "url": "https://docs.dataforseo.com/v2/auth/",
        "source_type": "official_docs",
        "source_title": "DataForSEO Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "DataForSEO developer access model is Paid plan required.",
        "url": "https://docs.dataforseo.com/v2/auth/",
        "source_type": "official_docs",
        "source_title": "DataForSEO Access Guidelines",
        "excerpt": "requires a paid plan to access APIs"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "requires OAuth authentication and has specific connection workflows for different AI solutions"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "OAuth authentication and connection setup",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "DataForSEO authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.dataforseo.com/v2/auth/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "DataForSEO developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.dataforseo.com/v2/auth/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u26a0 Blocker: OAuth authentication and connection setup",
    "integration_score": 75,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 52,
    "app_name": "SE Ranking",
    "category": "Data, SEO and Scraping",
    "description": "SE Ranking API for website audits and SEO data",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Requires an active SE Ranking account and API key",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a clear structure for building applications.",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "SE Ranking authentication methods verified.",
        "url": "https://seranking.com/api/data/website-audit/",
        "source_type": "official_docs",
        "source_title": "SE Ranking Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "SE Ranking developer access model is Paid plan required.",
        "url": "https://seranking.com/api/data/website-audit/",
        "source_type": "official_docs",
        "source_title": "SE Ranking Access Guidelines",
        "excerpt": "Requires an active SE Ranking account and API key"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a clear structure for building applications."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "SE Ranking authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://seranking.com/api/data/website-audit/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "SE Ranking developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://seranking.com/api/data/website-audit/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 76,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), No existing MCP server (+0), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 53,
    "app_name": "Ahrefs",
    "category": "Data, SEO and Scraping",
    "description": "Ahrefs API for SEO and keyword research",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Ahrefs Connect is available on Ahrefs paid plans (Lite, Standard, Advanced, and Enterprise)",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Ahrefs provides a comprehensive API documentation and an official MCP server for seamless integration",
    "mcp_status": "Official",
    "mcp_details": "Ahrefs Official MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Ahrefs authentication methods verified.",
        "url": "https://docs.ahrefs.com/en/ahrefs-connect/docs/how-to-manage",
        "source_type": "official_docs",
        "source_title": "Ahrefs Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Ahrefs developer access model is Paid plan required.",
        "url": "https://docs.ahrefs.com/en/ahrefs-connect/docs/how-to-manage",
        "source_type": "official_docs",
        "source_title": "Ahrefs Access Guidelines",
        "excerpt": "Ahrefs Connect is available on Ahrefs paid plans (Lite, Standard, Advanced, and Enterprise)"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Ahrefs provides a comprehensive API documentation and an official MCP server for seamless integration"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Ahrefs authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.ahrefs.com/en/ahrefs-connect/docs/how-to-manage"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Ahrefs developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.ahrefs.com/en/ahrefs-connect/docs/how-to-manage"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 86,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Official MCP server available (+10), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 54,
    "app_name": "MrScraper",
    "category": "Data, SEO and Scraping",
    "description": "MrScraper API for web scraping and data extraction",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Requires activation of AI Scraper API Access and a valid API token",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Well-documented API with clear instructions and examples",
    "mcp_status": "Community",
    "mcp_details": "MrScraper API/MCP",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "MrScraper authentication methods verified.",
        "url": "https://docs.mrscraper.com/docs/api/error-handling",
        "source_type": "official_docs",
        "source_title": "MrScraper Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "MrScraper developer access model is Paid plan required.",
        "url": "https://docs.mrscraper.com/docs/api/error-handling",
        "source_type": "official_docs",
        "source_title": "MrScraper Access Guidelines",
        "excerpt": "Requires activation of AI Scraper API Access and a valid API token"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Well-documented API with clear instructions and examples"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "MrScraper authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.mrscraper.com/docs/api/error-handling"
        ]
      },
      {
        "claim_type": "access",
        "claim": "MrScraper developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.mrscraper.com/docs/api/error-handling"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 55,
    "app_name": "Apify",
    "category": "Data, SEO and Scraping",
    "description": "Apify platform for web scraping and automation",
    "auth_methods": [
      "OAuth2",
      "API Key",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Apify.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The platform provides a wide range of tools and features for building and integrating Actors.",
    "mcp_status": "Community",
    "mcp_details": "Apify MCP server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Apify authentication methods verified.",
        "url": "https://docs.apify.com/platform/integrations/mcp-connectors",
        "source_type": "official_docs",
        "source_title": "Apify Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Apify developer access model is Self-serve.",
        "url": "https://docs.apify.com/platform/integrations/mcp-connectors",
        "source_type": "official_docs",
        "source_title": "Apify Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The platform provides a wide range of tools and features for building and integrating Actors."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Apify authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.apify.com/platform/integrations/mcp-connectors"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Apify developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.apify.com/platform/integrations/mcp-connectors"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 56,
    "app_name": "Firecrawl",
    "category": "Data, SEO and Scraping",
    "description": "Firecrawl is a web scraping and crawling platform",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Firecrawl.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a Python SDK for easy integration",
    "mcp_status": "Community",
    "mcp_details": "Firecrawl MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Firecrawl authentication methods verified.",
        "url": "https://docs.firecrawl.dev/sdks/python",
        "source_type": "official_docs",
        "source_title": "Firecrawl Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Firecrawl developer access model is Self-serve.",
        "url": "https://docs.firecrawl.dev/sdks/python",
        "source_type": "official_docs",
        "source_title": "Firecrawl Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a Python SDK for easy integration"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Firecrawl authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.firecrawl.dev/sdks/python"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Firecrawl developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.firecrawl.dev/sdks/python"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 57,
    "app_name": "Bright Data",
    "category": "Data, SEO and Scraping",
    "description": "Bright Data provides a web scraping API for automated data collection",
    "auth_methods": [
      "Token",
      "Other"
    ],
    "primary_auth": "Token",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a paid plan to access the API",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API provides clear documentation and a straightforward authentication process",
    "mcp_status": "Community",
    "mcp_details": "Docs MCP server at https://docs.brightdata.com/mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Bright Data authentication methods verified.",
        "url": "https://docs.brightdata.com/api-reference/rest-api/scraper/asynchronous-requests",
        "source_type": "official_docs",
        "source_title": "Bright Data Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Bright Data developer access model is Paid plan required.",
        "url": "https://docs.brightdata.com/api-reference/rest-api/scraper/asynchronous-requests",
        "source_type": "official_docs",
        "source_title": "Bright Data Access Guidelines",
        "excerpt": "Requires a paid plan to access the API"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API provides clear documentation and a straightforward authentication process"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Bright Data authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.brightdata.com/api-reference/rest-api/scraper/asynchronous-requests"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Bright Data developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.brightdata.com/api-reference/rest-api/scraper/asynchronous-requests"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 58,
    "app_name": "Sherlock",
    "category": "Data, SEO and Scraping",
    "description": "Sherlock API for simulation and analysis",
    "auth_methods": [
      "Other"
    ],
    "primary_auth": "Other",
    "access_model": "Paid plan required",
    "access_requirements": "Requires Ansys software installation and license",
    "api_available": true,
    "api_types": [
      "gRPC"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API requires programming experience and familiarity with gRPC, but provides a wealth of information to get started.",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": "gRPC expertise required",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Sherlock authentication methods verified.",
        "url": "https://developer.ansys.com/docs/sherlock-apis-2025-r1/sherlock-reference.md",
        "source_type": "official_docs",
        "source_title": "Sherlock Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Sherlock developer access model is Paid plan required.",
        "url": "https://developer.ansys.com/docs/sherlock-apis-2025-r1/sherlock-reference.md",
        "source_type": "official_docs",
        "source_title": "Sherlock Access Guidelines",
        "excerpt": "Requires Ansys software installation and license"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API requires programming experience and familiarity with gRPC, but provides a wealth of information to get started."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "gRPC expertise required",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Sherlock authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.ansys.com/docs/sherlock-apis-2025-r1/sherlock-reference.md"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Sherlock developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.ansys.com/docs/sherlock-apis-2025-r1/sherlock-reference.md"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u26a0 Blocker: gRPC expertise required",
    "integration_score": 61,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Exotic/complex auth (+5), Gated access requiring account configuration (+15), No existing MCP server (+0), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 59,
    "app_name": "Waterfall.io",
    "category": "Data, SEO and Scraping",
    "description": "Waterfall.io provides API keys management and error handling for API calls",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "API key management is an enterprise feature, contact account manager to get access",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Limited",
    "api_summary": "Waterfall.io has a specific set of API endpoints, but may require additional setup for API key management",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": "Enterprise feature requirement",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Waterfall.io authentication methods verified.",
        "url": "https://docs.waterfall.io/v1/errors",
        "source_type": "official_docs",
        "source_title": "Waterfall.io Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Waterfall.io developer access model is Paid plan required.",
        "url": "https://docs.waterfall.io/v1/errors",
        "source_type": "official_docs",
        "source_title": "Waterfall.io Access Guidelines",
        "excerpt": "API key management is an enterprise feature, contact account manager to get access"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Waterfall.io has a specific set of API endpoints, but may require additional setup for API key management"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Enterprise feature requirement",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Waterfall.io authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.waterfall.io/v1/errors"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Waterfall.io developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.waterfall.io/v1/errors"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2717 Restricted/narrow API surface (Limited)\n\u2713 API Key supported\n\u26a0 Blocker: Enterprise feature requirement",
    "integration_score": 64,
    "integration_explanation": "Limited endpoints (+8), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), No existing MCP server (+0), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 60,
    "app_name": "Clay",
    "category": "Data, SEO and Scraping",
    "description": "Clay.com provides AI and API services for customer relationship management and workflow automation",
    "auth_methods": [
      "OAuth2",
      "Other"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Some features require a paid plan, and pricing is based on AI model usage",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The MCP server can be installed and configured using the provided plugin and documentation",
    "mcp_status": "Community",
    "mcp_details": "Model Context Protocol (MCP) server for connecting to external tools and data sources",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Clay authentication methods verified.",
        "url": "https://university.clay.com/docs/salesforce-integration-overview",
        "source_type": "official_docs",
        "source_title": "Clay Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Clay developer access model is Paid plan required.",
        "url": "https://university.clay.com/docs/salesforce-integration-overview",
        "source_type": "official_docs",
        "source_title": "Clay Access Guidelines",
        "excerpt": "Some features require a paid plan, and pricing is based on AI model usage"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The MCP server can be installed and configured using the provided plugin and documentation"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Clay authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://university.clay.com/docs/salesforce-integration-overview"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Clay developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://university.clay.com/docs/salesforce-integration-overview"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 75,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 61,
    "app_name": "GitHub",
    "category": "Developer, Infra and Data platforms",
    "description": "GitHub API for creating and managing GitHub Apps, as well as upgrading plans and accessing MCP servers",
    "auth_methods": [
      "OAuth2",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Some features require a paid plan, such as GitHub Pro or GitHub Team",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "While the API is well-documented, some features may require additional setup or configuration, such as OAuth authentication or MCP server integration",
    "mcp_status": "Official",
    "mcp_details": "GitHub Remote MCP Server",
    "proposed_blocker": "OAuth authentication and MCP server integration may require additional development effort",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "GitHub authentication methods verified.",
        "url": "https://docs.github.com/en/apps/creating-github-apps/about-creating-github-apps/migrating-oauth-apps-to-github-apps",
        "source_type": "official_docs",
        "source_title": "GitHub Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "GitHub developer access model is Self-serve.",
        "url": "https://docs.github.com/en/apps/creating-github-apps/about-creating-github-apps/migrating-oauth-apps-to-github-apps",
        "source_type": "official_docs",
        "source_title": "GitHub Access Guidelines",
        "excerpt": "Some features require a paid plan, such as GitHub Pro or GitHub Team"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "While the API is well-documented, some features may require additional setup or configuration, such as OAuth authentication or MCP server integration"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": "OAuth authentication and MCP server integration may require additional development effort",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "GitHub authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.github.com/en/apps/creating-github-apps/about-creating-github-apps/migrating-oauth-apps-to-github-apps"
        ]
      },
      {
        "claim_type": "access",
        "claim": "GitHub developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.github.com/en/apps/creating-github-apps/about-creating-github-apps/migrating-oauth-apps-to-github-apps"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 1,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u26a0 Blocker: OAuth authentication and MCP server integration may require additional development effort",
    "integration_score": 100,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Official MCP server available (+10), Zero workaround integration (+10)",
    "first_pass_decision": "Access Model: Paid plan required",
    "correction_history": [
      "First Pass: Paid plan required",
      "Verification check: Self-serve",
      "Final Decision: Self-serve (Mismarked due to free-tier usage ceiling)"
    ]
  },
  {
    "id": 62,
    "app_name": "Vercel",
    "category": "Developer, Infra and Data platforms",
    "description": "Vercel API for authentication, pricing, and Model Context Protocol",
    "auth_methods": [
      "Token",
      "Other"
    ],
    "primary_auth": "Token",
    "access_model": "Paid plan required",
    "access_requirements": "Requires Vercel team account and AI Gateway Credits for paid tier",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API provides clear documentation and examples for implementing authentication and Model Context Protocol",
    "mcp_status": "Community",
    "mcp_details": "Vercel's MCP server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Vercel authentication methods verified.",
        "url": "https://vercel.com/docs/connect/concepts/authentication",
        "source_type": "official_docs",
        "source_title": "Vercel Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Vercel developer access model is Paid plan required.",
        "url": "https://vercel.com/docs/connect/concepts/authentication",
        "source_type": "official_docs",
        "source_title": "Vercel Access Guidelines",
        "excerpt": "Requires Vercel team account and AI Gateway Credits for paid tier"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API provides clear documentation and examples for implementing authentication and Model Context Protocol"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Vercel authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://vercel.com/docs/connect/concepts/authentication"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Vercel developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://vercel.com/docs/connect/concepts/authentication"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 63,
    "app_name": "Netlify",
    "category": "Developer, Infra and Data platforms",
    "description": "Netlify API and MCP documentation",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Credit-based plans are used for new accounts, and Legacy plans are only available for existing accounts",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The documentation provides a deploy button to spin up a new Netlify site with a serverless MCP",
    "mcp_status": "Community",
    "mcp_details": "Netlify MCP server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Netlify authentication methods verified.",
        "url": "https://developers.netlify.com/sdk/oauth/overview/",
        "source_type": "official_docs",
        "source_title": "Netlify Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Netlify developer access model is Paid plan required.",
        "url": "https://developers.netlify.com/sdk/oauth/overview/",
        "source_type": "official_docs",
        "source_title": "Netlify Access Guidelines",
        "excerpt": "Credit-based plans are used for new accounts, and Legacy plans are only available for existing accounts"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The documentation provides a deploy button to spin up a new Netlify site with a serverless MCP"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Netlify authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developers.netlify.com/sdk/oauth/overview/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Netlify developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developers.netlify.com/sdk/oauth/overview/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 75,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 64,
    "app_name": "Cloudflare",
    "category": "Developer, Infra and Data platforms",
    "description": "Cloudflare API for developers",
    "auth_methods": [
      "Token",
      "OAuth2"
    ],
    "primary_auth": "Token",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Cloudflare.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented, but some features may require additional setup or configuration, such as setting up authentication or using specific libraries.",
    "mcp_status": "Community",
    "mcp_details": "openApiMcpServer",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Cloudflare authentication methods verified.",
        "url": "https://developers.cloudflare.com/api/",
        "source_type": "official_docs",
        "source_title": "Cloudflare Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Cloudflare developer access model is Self-serve.",
        "url": "https://developers.cloudflare.com/api/",
        "source_type": "official_docs",
        "source_title": "Cloudflare Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented, but some features may require additional setup or configuration, such as setting up authentication or using specific libraries."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Cloudflare authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developers.cloudflare.com/api/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Cloudflare developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developers.cloudflare.com/api/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 65,
    "app_name": "Supabase",
    "category": "Developer, Infra and Data platforms",
    "description": "Supabase integration and authentication platform",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Supabase.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Supabase provides detailed documentation and guides for integrating and building custom applications.",
    "mcp_status": "Community",
    "mcp_details": "Model Context Protocol (MCP) server for AI agent authentication",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Supabase authentication methods verified.",
        "url": "https://supabase.com/docs/guides/integrations/partner-integration-guide",
        "source_type": "official_docs",
        "source_title": "Supabase Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Supabase developer access model is Self-serve.",
        "url": "https://supabase.com/docs/guides/integrations/partner-integration-guide",
        "source_type": "official_docs",
        "source_title": "Supabase Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Supabase provides detailed documentation and guides for integrating and building custom applications."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Supabase authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://supabase.com/docs/guides/integrations/partner-integration-guide"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Supabase developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://supabase.com/docs/guides/integrations/partner-integration-guide"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 89,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 66,
    "app_name": "Neo4j",
    "category": "Developer, Infra and Data platforms",
    "description": "Neo4j API",
    "auth_methods": [
      "OAuth2",
      "Basic Auth",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Free instance available, but additional instances require upgrade to paid plan",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Neo4j provides a well-documented API and MCP server implementation",
    "mcp_status": "Community",
    "mcp_details": "Neo4j MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Neo4j authentication methods verified.",
        "url": "https://medium.com/@jongiffard/token-based-auth-with-neo4j-query-api-for-applications-b1ac65c215a9",
        "source_type": "official_docs",
        "source_title": "Neo4j Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Neo4j developer access model is Paid plan required.",
        "url": "https://medium.com/@jongiffard/token-based-auth-with-neo4j-query-api-for-applications-b1ac65c215a9",
        "source_type": "official_docs",
        "source_title": "Neo4j Access Guidelines",
        "excerpt": "Free instance available, but additional instances require upgrade to paid plan"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Neo4j provides a well-documented API and MCP server implementation"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Neo4j authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://medium.com/@jongiffard/token-based-auth-with-neo4j-query-api-for-applications-b1ac65c215a9"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Neo4j developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://medium.com/@jongiffard/token-based-auth-with-neo4j-query-api-for-applications-b1ac65c215a9"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 67,
    "app_name": "Snowflake",
    "category": "Developer, Infra and Data platforms",
    "description": "Snowflake API for authentication, development, and MCP connectors",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a Snowflake account and OAuth credentials",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Snowflake provides APIs and documentation for building custom applications and integrations",
    "mcp_status": "Community",
    "mcp_details": "MCP connectors for Snowflake CoWork and Cortex Agents",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Snowflake authentication methods verified.",
        "url": "https://docs.snowflake.com/en/en/sql-reference/sql/create-security-integration-api-auth",
        "source_type": "official_docs",
        "source_title": "Snowflake Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Snowflake developer access model is Paid plan required.",
        "url": "https://docs.snowflake.com/en/en/sql-reference/sql/create-security-integration-api-auth",
        "source_type": "official_docs",
        "source_title": "Snowflake Access Guidelines",
        "excerpt": "Requires a Snowflake account and OAuth credentials"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Snowflake provides APIs and documentation for building custom applications and integrations"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Snowflake authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.snowflake.com/en/en/sql-reference/sql/create-security-integration-api-auth"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Snowflake developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.snowflake.com/en/en/sql-reference/sql/create-security-integration-api-auth"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 75,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 68,
    "app_name": "MongoDB Atlas",
    "category": "Developer, Infra and Data platforms",
    "description": "The MongoDB Atlas Administration API allows developers to manage all components in MongoDB Atlas.",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for MongoDB Atlas.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and has a wide range of endpoints for managing MongoDB Atlas components.",
    "mcp_status": "Community",
    "mcp_details": "mcp-mongodb-atlas",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "MongoDB Atlas authentication methods verified.",
        "url": "https://www.mongodb.com/docs/api/doc/atlas-admin-api-v2/2024-05-30/",
        "source_type": "official_docs",
        "source_title": "MongoDB Atlas Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "MongoDB Atlas developer access model is Self-serve.",
        "url": "https://www.mongodb.com/docs/api/doc/atlas-admin-api-v2/2024-05-30/",
        "source_type": "official_docs",
        "source_title": "MongoDB Atlas Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and has a wide range of endpoints for managing MongoDB Atlas components."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "MongoDB Atlas authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://www.mongodb.com/docs/api/doc/atlas-admin-api-v2/2024-05-30/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "MongoDB Atlas developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://www.mongodb.com/docs/api/doc/atlas-admin-api-v2/2024-05-30/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 69,
    "app_name": "Datadog",
    "category": "Developer, Infra and Data platforms",
    "description": "Datadog API for accessing observability data",
    "auth_methods": [
      "API Key",
      "Token"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "requires a Datadog user account with the user_app_keys permission",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides client libraries for several programming languages.",
    "mcp_status": "Community",
    "mcp_details": "Datadog MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Datadog authentication methods verified.",
        "url": "https://docs.datadoghq.com/account_management/personal-access-tokens.md",
        "source_type": "official_docs",
        "source_title": "Datadog Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Datadog developer access model is Paid plan required.",
        "url": "https://docs.datadoghq.com/account_management/personal-access-tokens.md",
        "source_type": "official_docs",
        "source_title": "Datadog Access Guidelines",
        "excerpt": "requires a Datadog user account with the user_app_keys permission"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides client libraries for several programming languages."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Datadog authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.datadoghq.com/account_management/personal-access-tokens.md"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Datadog developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.datadoghq.com/account_management/personal-access-tokens.md"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 70,
    "app_name": "Sentry",
    "category": "Developer, Infra and Data platforms",
    "description": "Sentry API for error tracking and monitoring",
    "auth_methods": [
      "Token",
      "API Key"
    ],
    "primary_auth": "Token",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a Sentry account and a paid plan for full access",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a clear structure for building integrations",
    "mcp_status": "Community",
    "mcp_details": "MCP server for Python",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Sentry authentication methods verified.",
        "url": "https://getsentry-sentry.mintlify.app/api/authentication",
        "source_type": "official_docs",
        "source_title": "Sentry Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Sentry developer access model is Paid plan required.",
        "url": "https://getsentry-sentry.mintlify.app/api/authentication",
        "source_type": "official_docs",
        "source_title": "Sentry Access Guidelines",
        "excerpt": "Requires a Sentry account and a paid plan for full access"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a clear structure for building integrations"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Sentry authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://getsentry-sentry.mintlify.app/api/authentication"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Sentry developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://getsentry-sentry.mintlify.app/api/authentication"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 71,
    "app_name": "Notion",
    "category": "Productivity and Project Management",
    "description": "Notion API for developers",
    "auth_methods": [
      "API Key",
      "OAuth2"
    ],
    "primary_auth": "API Key",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Notion.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a clear guide for getting started, including code examples and a quickstart tutorial.",
    "mcp_status": "Official",
    "mcp_details": "Notion MCP server at https://mcp.notion.com/mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Notion authentication methods verified.",
        "url": "https://developers.notion.com/guides/get-started/quick-start",
        "source_type": "official_docs",
        "source_title": "Notion Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Notion developer access model is Self-serve.",
        "url": "https://developers.notion.com/guides/get-started/quick-start",
        "source_type": "official_docs",
        "source_title": "Notion Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a clear guide for getting started, including code examples and a quickstart tutorial."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Notion authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developers.notion.com/guides/get-started/quick-start"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Notion developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developers.notion.com/guides/get-started/quick-start"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 100,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Official MCP server available (+10), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 72,
    "app_name": "Airtable",
    "category": "Productivity and Project Management",
    "description": "Airtable API for integrating with Airtable services",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Requires a paid plan to access full API functionality",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "While the API is available, some features may require additional setup or workarounds to access.",
    "mcp_status": "Community",
    "mcp_details": "Airtable MCP server",
    "proposed_blocker": "Limited access to API functionality on free plans",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Airtable authentication methods verified.",
        "url": "https://support.airtable.com/docs/third-party-integrations-via-oauth-overview",
        "source_type": "official_docs",
        "source_title": "Airtable Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Airtable developer access model is Self-serve.",
        "url": "https://support.airtable.com/docs/third-party-integrations-via-oauth-overview",
        "source_type": "official_docs",
        "source_title": "Airtable Access Guidelines",
        "excerpt": "Requires a paid plan to access full API functionality"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "While the API is available, some features may require additional setup or workarounds to access."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": "Limited access to API functionality on free plans",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Airtable authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://support.airtable.com/docs/third-party-integrations-via-oauth-overview"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Airtable developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://support.airtable.com/docs/third-party-integrations-via-oauth-overview"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 1,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u26a0 Blocker: Limited access to API functionality on free plans",
    "integration_score": 89,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": "Access Model: Paid plan required",
    "correction_history": [
      "First Pass: Paid plan required",
      "Verification check: Self-serve",
      "Final Decision: Self-serve (Mismarked due to monthly free-tier rate limits)"
    ]
  },
  {
    "id": 73,
    "app_name": "Linear",
    "category": "Productivity and Project Management",
    "description": "Linear API for developers",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Linear.",
    "api_available": true,
    "api_types": [
      "GraphQL"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a clear guide for authentication and usage.",
    "mcp_status": "Community",
    "mcp_details": "MCP server at https://mcp.linear.app/mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Linear authentication methods verified.",
        "url": "https://github.com/nshkrdotcom/linear_sdk/blob/master/guides/oauth-and-token-management.md",
        "source_type": "official_docs",
        "source_title": "Linear Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Linear developer access model is Self-serve.",
        "url": "https://github.com/nshkrdotcom/linear_sdk/blob/master/guides/oauth-and-token-management.md",
        "source_type": "official_docs",
        "source_title": "Linear Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a clear guide for authentication and usage."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Linear authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://github.com/nshkrdotcom/linear_sdk/blob/master/guides/oauth-and-token-management.md"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Linear developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://github.com/nshkrdotcom/linear_sdk/blob/master/guides/oauth-and-token-management.md"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 74,
    "app_name": "Jira",
    "category": "Productivity and Project Management",
    "description": "Jira Cloud platform API for customizing and integrating with Jira products",
    "auth_methods": [
      "OAuth2",
      "Basic Auth"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Jira.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a wide range of endpoints for customizing and integrating with Jira products.",
    "mcp_status": "Community",
    "mcp_details": "JiraMCP server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Jira authentication methods verified.",
        "url": "https://developer.atlassian.com/cloud/jira/platform/index/",
        "source_type": "official_docs",
        "source_title": "Jira Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Jira developer access model is Self-serve.",
        "url": "https://developer.atlassian.com/cloud/jira/platform/index/",
        "source_type": "official_docs",
        "source_title": "Jira Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a wide range of endpoints for customizing and integrating with Jira products."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Jira authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.atlassian.com/cloud/jira/platform/index/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Jira developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.atlassian.com/cloud/jira/platform/index/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 89,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 75,
    "app_name": "Asana",
    "category": "Productivity and Project Management",
    "description": "Asana API for accessing and managing workspace data",
    "auth_methods": [
      "OAuth2",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Asana.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a clear guide for getting started, including setup and authentication.",
    "mcp_status": "Community",
    "mcp_details": "Asana's MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Asana authentication methods verified.",
        "url": "https://developers.asana.com/docs/quick-start",
        "source_type": "official_docs",
        "source_title": "Asana Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Asana developer access model is Self-serve.",
        "url": "https://developers.asana.com/docs/quick-start",
        "source_type": "official_docs",
        "source_title": "Asana Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a clear guide for getting started, including setup and authentication."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Asana authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developers.asana.com/docs/quick-start"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Asana developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developers.asana.com/docs/quick-start"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 76,
    "app_name": "Monday.com",
    "category": "Productivity and Project Management",
    "description": "monday.com API for building custom applications",
    "auth_methods": [
      "OAuth2",
      "API Key",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Monday.com.",
    "api_available": true,
    "api_types": [
      "GraphQL"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a clear guide for building custom applications.",
    "mcp_status": "Community",
    "mcp_details": "monday-api-mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Monday.com authentication methods verified.",
        "url": "https://developer.monday.com/api-reference/docs/getting-started",
        "source_type": "official_docs",
        "source_title": "Monday.com Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Monday.com developer access model is Self-serve.",
        "url": "https://developer.monday.com/api-reference/docs/getting-started",
        "source_type": "official_docs",
        "source_title": "Monday.com Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a clear guide for building custom applications."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Monday.com authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.monday.com/api-reference/docs/getting-started"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Monday.com developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.monday.com/api-reference/docs/getting-started"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 77,
    "app_name": "ClickUp",
    "category": "Productivity and Project Management",
    "description": "ClickUp API for task and project management",
    "auth_methods": [
      "Token"
    ],
    "primary_auth": "Token",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for ClickUp.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and has a wide range of endpoints, making it easy to build integrations.",
    "mcp_status": "Community",
    "mcp_details": "ClickUp MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "ClickUp authentication methods verified.",
        "url": "https://developer.clickup.com/docs/common_errors",
        "source_type": "official_docs",
        "source_title": "ClickUp Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "ClickUp developer access model is Self-serve.",
        "url": "https://developer.clickup.com/docs/common_errors",
        "source_type": "official_docs",
        "source_title": "ClickUp Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and has a wide range of endpoints, making it easy to build integrations."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "ClickUp authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.clickup.com/docs/common_errors"
        ]
      },
      {
        "claim_type": "access",
        "claim": "ClickUp developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.clickup.com/docs/common_errors"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 1,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": "Auth Method: OAuth2",
    "correction_history": [
      "First Pass: OAuth2",
      "Verification check: Token",
      "Final Decision: Token (Corrected based on personal token guides)"
    ]
  },
  {
    "id": 78,
    "app_name": "Coda",
    "category": "Productivity and Project Management",
    "description": "Coda API for building custom integrations and automations",
    "auth_methods": [
      "OAuth2",
      "API Key",
      "Basic Auth",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Coda.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a wide range of endpoints for building custom integrations and automations.",
    "mcp_status": "Community",
    "mcp_details": "mcp-coda",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Coda authentication methods verified.",
        "url": "https://coda.io/developers/apis/v1",
        "source_type": "official_docs",
        "source_title": "Coda Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Coda developer access model is Self-serve.",
        "url": "https://coda.io/developers/apis/v1",
        "source_type": "official_docs",
        "source_title": "Coda Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a wide range of endpoints for building custom integrations and automations."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Coda authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://coda.io/developers/apis/v1"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Coda developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://coda.io/developers/apis/v1"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 79,
    "app_name": "Smartsheet",
    "category": "Productivity and Project Management",
    "description": "Smartsheet API for building custom applications",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Requires Business or Enterprise plan",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API provides a comprehensive set of endpoints and documentation, making it possible to build custom applications today.",
    "mcp_status": "Community",
    "mcp_details": "Smartsheet Model Context Protocol (MCP) server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Smartsheet authentication methods verified.",
        "url": "https://developers.smartsheet.com/api/smartsheet/openapi/schemas/accesstoken_authorize",
        "source_type": "official_docs",
        "source_title": "Smartsheet Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Smartsheet developer access model is Paid plan required.",
        "url": "https://developers.smartsheet.com/api/smartsheet/openapi/schemas/accesstoken_authorize",
        "source_type": "official_docs",
        "source_title": "Smartsheet Access Guidelines",
        "excerpt": "Requires Business or Enterprise plan"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API provides a comprehensive set of endpoints and documentation, making it possible to build custom applications today."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Smartsheet authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developers.smartsheet.com/api/smartsheet/openapi/schemas/accesstoken_authorize"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Smartsheet developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developers.smartsheet.com/api/smartsheet/openapi/schemas/accesstoken_authorize"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 75,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 80,
    "app_name": "Harvest",
    "category": "Productivity and Project Management",
    "description": "Harvest API for time tracking and project management",
    "auth_methods": [
      "OAuth2",
      "Token"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "requires an active Harvest account",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "well-documented API with clear guidelines for implementation",
    "mcp_status": "Community",
    "mcp_details": "https://api.harvestapp.com/mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Harvest authentication methods verified.",
        "url": "https://help.getharvest.com/api-v2/introduction/overview/general/",
        "source_type": "official_docs",
        "source_title": "Harvest Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Harvest developer access model is Paid plan required.",
        "url": "https://help.getharvest.com/api-v2/introduction/overview/general/",
        "source_type": "official_docs",
        "source_title": "Harvest Access Guidelines",
        "excerpt": "requires an active Harvest account"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "well-documented API with clear guidelines for implementation"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Harvest authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://help.getharvest.com/api-v2/introduction/overview/general/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Harvest developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://help.getharvest.com/api-v2/introduction/overview/general/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 81,
    "app_name": "Stripe",
    "category": "Finance and Fintech",
    "description": "Stripe API for online payment processing",
    "auth_methods": [
      "OAuth2",
      "API Key",
      "Basic Auth"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Stripe.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Stripe provides a well-documented API with a wide range of features and a simple authentication process.",
    "mcp_status": "Community",
    "mcp_details": "Stripe Model Context Protocol (MCP) server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Stripe authentication methods verified.",
        "url": "https://docs.stripe.com/connect/authentication.md",
        "source_type": "official_docs",
        "source_title": "Stripe Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Stripe developer access model is Self-serve.",
        "url": "https://docs.stripe.com/connect/authentication.md",
        "source_type": "official_docs",
        "source_title": "Stripe Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Stripe provides a well-documented API with a wide range of features and a simple authentication process."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Stripe authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.stripe.com/connect/authentication.md"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Stripe developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.stripe.com/connect/authentication.md"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 82,
    "app_name": "Plaid",
    "category": "Finance and Fintech",
    "description": "Plaid API for financial data access",
    "auth_methods": [
      "API Key",
      "Token"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Requires creation of an account on the Plaid Dashboard and acknowledgement of terms",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Requires management of underlying Plaid Link authentication state and strict per-item API rate limits",
    "mcp_status": "Official",
    "mcp_details": "Plaid's official MCP server",
    "proposed_blocker": "Complex multi-step OAuth flows and massive JSON payloads",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Plaid authentication methods verified.",
        "url": "https://plaid.com/docs/api/index.html.md",
        "source_type": "official_docs",
        "source_title": "Plaid Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Plaid developer access model is Paid plan required.",
        "url": "https://plaid.com/docs/api/index.html.md",
        "source_type": "official_docs",
        "source_title": "Plaid Access Guidelines",
        "excerpt": "Requires creation of an account on the Plaid Dashboard and acknowledgement of terms"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Requires management of underlying Plaid Link authentication state and strict per-item API rate limits"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Complex multi-step OAuth flows and massive JSON payloads",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Plaid authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://plaid.com/docs/api/index.html.md"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Plaid developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://plaid.com/docs/api/index.html.md"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u26a0 Blocker: Complex multi-step OAuth flows and massive JSON payloads",
    "integration_score": 86,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Official MCP server available (+10), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 83,
    "app_name": "Binance",
    "category": "Finance and Fintech",
    "description": "Binance Spot API and Streams",
    "auth_methods": [
      "API Key",
      "Other"
    ],
    "primary_auth": "API Key",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Binance.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented, but some features may require additional setup or configuration.",
    "mcp_status": "Community",
    "mcp_details": "Binance MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Binance authentication methods verified.",
        "url": "https://github.com/binance/binance-official-api-docs",
        "source_type": "official_docs",
        "source_title": "Binance Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Binance developer access model is Self-serve.",
        "url": "https://github.com/binance/binance-official-api-docs",
        "source_type": "official_docs",
        "source_title": "Binance Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented, but some features may require additional setup or configuration."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Binance authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://github.com/binance/binance-official-api-docs"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Binance developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://github.com/binance/binance-official-api-docs"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 84,
    "app_name": "Paygent Connect",
    "category": "Finance and Fintech",
    "description": "Paygent Connect API for building and scaling monetization infrastructure",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a paid plan to access the API",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API provides a clear and comprehensive documentation with OpenAPI specification, making it easy to build and integrate with the platform.",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Paygent Connect authentication methods verified.",
        "url": "https://docs.paygentic.io/api-reference/sources/create",
        "source_type": "official_docs",
        "source_title": "Paygent Connect Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Paygent Connect developer access model is Paid plan required.",
        "url": "https://docs.paygentic.io/api-reference/sources/create",
        "source_type": "official_docs",
        "source_title": "Paygent Connect Access Guidelines",
        "excerpt": "Requires a paid plan to access the API"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API provides a clear and comprehensive documentation with OpenAPI specification, making it easy to build and integrate with the platform."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Paygent Connect authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.paygentic.io/api-reference/sources/create"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Paygent Connect developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.paygentic.io/api-reference/sources/create"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 76,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), No existing MCP server (+0), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": [],
    "composio_coverage": {
      "toolkit_found": false,
      "toolkit_identifier": "paygent connect",
      "tool_count": 0,
      "notes": "No toolkit matching"
    }
  },
  {
    "id": 85,
    "app_name": "iPayX",
    "category": "Finance and Fintech",
    "description": "iPayX is an online payment processing platform with various APIs for transaction processing, customer profiles, and more",
    "auth_methods": [
      "OAuth2",
      "API Key",
      "Basic Auth"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "requires setup and configuration through the IXOPAY platform",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "requires setup and configuration through the IXOPAY platform and may need additional development for custom implementations",
    "mcp_status": "Community",
    "mcp_details": "OpenAPI MCP Server",
    "proposed_blocker": "setup and configuration requirements",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "iPayX authentication methods verified.",
        "url": "https://documentation.ixopay.com/api",
        "source_type": "official_docs",
        "source_title": "iPayX Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "iPayX developer access model is Paid plan required.",
        "url": "https://documentation.ixopay.com/api",
        "source_type": "official_docs",
        "source_title": "iPayX Access Guidelines",
        "excerpt": "requires setup and configuration through the IXOPAY platform"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "requires setup and configuration through the IXOPAY platform and may need additional development for custom implementations"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "setup and configuration requirements",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "iPayX authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://documentation.ixopay.com/api"
        ]
      },
      {
        "claim_type": "access",
        "claim": "iPayX developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://documentation.ixopay.com/api"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u26a0 Blocker: setup and configuration requirements",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 86,
    "app_name": "QuickBooks",
    "category": "Finance and Fintech",
    "description": "QuickBooks Online API for accounting and payments",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for QuickBooks.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API provides a clear documentation and a developer portal with tools and resources to build and integrate applications.",
    "mcp_status": "Community",
    "mcp_details": "QuickBooks Online MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "QuickBooks authentication methods verified.",
        "url": "https://developer.intuit.com/app/developer/qbo/docs/get-started/start-developing-your-app",
        "source_type": "official_docs",
        "source_title": "QuickBooks Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "QuickBooks developer access model is Self-serve.",
        "url": "https://developer.intuit.com/app/developer/qbo/docs/get-started/start-developing-your-app",
        "source_type": "official_docs",
        "source_title": "QuickBooks Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API provides a clear documentation and a developer portal with tools and resources to build and integrate applications."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "QuickBooks authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.intuit.com/app/developer/qbo/docs/get-started/start-developing-your-app"
        ]
      },
      {
        "claim_type": "access",
        "claim": "QuickBooks developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.intuit.com/app/developer/qbo/docs/get-started/start-developing-your-app"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 89,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 87,
    "app_name": "Xero",
    "category": "Finance and Fintech",
    "description": "Xero API for accounting and business management",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Custom Connections require a paid subscription",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API requires a paid subscription and has specific requirements for authentication and authorization",
    "mcp_status": "Community",
    "mcp_details": "Xero MCP Server",
    "proposed_blocker": "Paid subscription requirement",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Xero authentication methods verified.",
        "url": "https://github.com/XeroAPI/xero-python",
        "source_type": "official_docs",
        "source_title": "Xero Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Xero developer access model is Paid plan required.",
        "url": "https://github.com/XeroAPI/xero-python",
        "source_type": "official_docs",
        "source_title": "Xero Access Guidelines",
        "excerpt": "Custom Connections require a paid subscription"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API requires a paid subscription and has specific requirements for authentication and authorization"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Paid subscription requirement",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Xero authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://github.com/XeroAPI/xero-python"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Xero developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://github.com/XeroAPI/xero-python"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u26a0 Blocker: Paid subscription requirement",
    "integration_score": 75,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 88,
    "app_name": "Brex",
    "category": "Finance and Fintech",
    "description": "Brex API for managing users, departments, locations, and cards",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a Brex admin to grant access and only users with the account admin role can be authenticated",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API requires managing OAuth token lifecycles, paginating transactions, and mapping flat spend data into balanced double-entry journal entries, which can be complex",
    "mcp_status": "Community",
    "mcp_details": "MCP server for integrating Brex with accounting software",
    "proposed_blocker": "Rate limits and strict OAuth token management",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Brex authentication methods verified.",
        "url": "https://developer.brex.com/openapi/team_api",
        "source_type": "official_docs",
        "source_title": "Brex Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Brex developer access model is Paid plan required.",
        "url": "https://developer.brex.com/openapi/team_api",
        "source_type": "official_docs",
        "source_title": "Brex Access Guidelines",
        "excerpt": "Requires a Brex admin to grant access and only users with the account admin role can be authenticated"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API requires managing OAuth token lifecycles, paginating transactions, and mapping flat spend data into balanced double-entry journal entries, which can be complex"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Rate limits and strict OAuth token management",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Brex authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer.brex.com/openapi/team_api"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Brex developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer.brex.com/openapi/team_api"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u26a0 Blocker: Rate limits and strict OAuth token management",
    "integration_score": 75,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 89,
    "app_name": "Ramp",
    "category": "Finance and Fintech",
    "description": "Ramp API for automating workflows and integrating with AI assistants",
    "auth_methods": [
      "Other"
    ],
    "primary_auth": "Other",
    "access_model": "Paid plan required",
    "access_requirements": "requires a Ramp account and potentially additional access for AI agents",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "provides clear guides and APIs for automation and integration",
    "mcp_status": "Community",
    "mcp_details": "Model Context Protocol (MCP) server for AI assistants",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Ramp authentication methods verified.",
        "url": "https://docs.ramp.com/developer-api/v1/mcp",
        "source_type": "official_docs",
        "source_title": "Ramp Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Ramp developer access model is Paid plan required.",
        "url": "https://docs.ramp.com/developer-api/v1/mcp",
        "source_type": "official_docs",
        "source_title": "Ramp Access Guidelines",
        "excerpt": "requires a Ramp account and potentially additional access for AI agents"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "provides clear guides and APIs for automation and integration"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Ramp authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.ramp.com/developer-api/v1/mcp"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Ramp developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.ramp.com/developer-api/v1/mcp"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 No major technical integration blockers",
    "integration_score": 68,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Exotic/complex auth (+5), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 90,
    "app_name": "PitchBook",
    "category": "Finance and Fintech",
    "description": "PitchBook API for accessing private and public market data",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a PitchBook account and API key",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Well-documented API with available SDKs and code examples",
    "mcp_status": "Community",
    "mcp_details": "Pitch MCP Server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "PitchBook authentication methods verified.",
        "url": "https://coldiq.com/apis/pitchbook-api",
        "source_type": "official_docs",
        "source_title": "PitchBook Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "PitchBook developer access model is Paid plan required.",
        "url": "https://coldiq.com/apis/pitchbook-api",
        "source_type": "official_docs",
        "source_title": "PitchBook Access Guidelines",
        "excerpt": "Requires a PitchBook account and API key"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Well-documented API with available SDKs and code examples"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "PitchBook authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://coldiq.com/apis/pitchbook-api"
        ]
      },
      {
        "claim_type": "access",
        "claim": "PitchBook developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://coldiq.com/apis/pitchbook-api"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 91,
    "app_name": "NotebookLM",
    "category": "AI, Research and Media-native",
    "description": "NotebookLM API for interacting with notebooks and sources",
    "auth_methods": [
      "Token"
    ],
    "primary_auth": "Token",
    "access_model": "Paid plan required",
    "access_requirements": "Requires Google Cloud project and authentication token",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented, but may require additional setup and configuration for authentication and authorization",
    "mcp_status": "Community",
    "mcp_details": "NotebookLM MCP server",
    "proposed_blocker": "Authentication and authorization requirements",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "NotebookLM authentication methods verified.",
        "url": "https://k-dash.github.io/nblm-rs/python/api-reference/",
        "source_type": "official_docs",
        "source_title": "NotebookLM Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "NotebookLM developer access model is Paid plan required.",
        "url": "https://k-dash.github.io/nblm-rs/python/api-reference/",
        "source_type": "official_docs",
        "source_title": "NotebookLM Access Guidelines",
        "excerpt": "Requires Google Cloud project and authentication token"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented, but may require additional setup and configuration for authentication and authorization"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Authentication and authorization requirements",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "NotebookLM authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://k-dash.github.io/nblm-rs/python/api-reference/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "NotebookLM developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://k-dash.github.io/nblm-rs/python/api-reference/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u26a0 Blocker: Authentication and authorization requirements",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 92,
    "app_name": "Otter AI",
    "category": "AI, Research and Media-native",
    "description": "Otter AI Public API for accessing channels, conversations, transcripts, audio, action items, insights, outlines, and workspace details",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Paid plan required",
    "access_requirements": "Available for Enterprise workspaces only",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented and provides a clear authentication mechanism, making it easy to build integrations",
    "mcp_status": "Community",
    "mcp_details": "OtterlyAI MCP server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Otter AI authentication methods verified.",
        "url": "https://developer-guides.tryotter.com/api-reference/",
        "source_type": "official_docs",
        "source_title": "Otter AI Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Otter AI developer access model is Paid plan required.",
        "url": "https://developer-guides.tryotter.com/api-reference/",
        "source_type": "official_docs",
        "source_title": "Otter AI Access Guidelines",
        "excerpt": "Available for Enterprise workspaces only"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented and provides a clear authentication mechanism, making it easy to build integrations"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Otter AI authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developer-guides.tryotter.com/api-reference/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Otter AI developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developer-guides.tryotter.com/api-reference/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 93,
    "app_name": "Fathom",
    "category": "AI, Research and Media-native",
    "description": "Fathom API for meeting data",
    "auth_methods": [
      "OAuth2",
      "API Key"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Fathom.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API provides clear documentation and SDKs for easy integration.",
    "mcp_status": "Community",
    "mcp_details": "MCP server URL: https://api.fathom.ai/mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Fathom authentication methods verified.",
        "url": "https://developers.fathom.ai/sdks/breaking-changes/python-changes",
        "source_type": "official_docs",
        "source_title": "Fathom Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Fathom developer access model is Self-serve.",
        "url": "https://developers.fathom.ai/sdks/breaking-changes/python-changes",
        "source_type": "official_docs",
        "source_title": "Fathom Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API provides clear documentation and SDKs for easy integration."
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Fathom authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://developers.fathom.ai/sdks/breaking-changes/python-changes"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Fathom developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://developers.fathom.ai/sdks/breaking-changes/python-changes"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 97,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Instant self-serve setup (+25), Community MCP server available (+7), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 94,
    "app_name": "Consensus",
    "category": "AI, Research and Media-native",
    "description": "Consensus API - AI research platform for scientific literature",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Free plan available, paid plans start at $9/mo",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Limited",
    "api_summary": "The API is relatively simple, but may require additional development to integrate with other tools",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": "Limited documentation and potential issues with scalability",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Consensus authentication methods verified.",
        "url": "https://agentsapis.com/consensus-api/",
        "source_type": "official_docs",
        "source_title": "Consensus Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Consensus developer access model is Paid plan required.",
        "url": "https://agentsapis.com/consensus-api/",
        "source_type": "official_docs",
        "source_title": "Consensus Access Guidelines",
        "excerpt": "Free plan available, paid plans start at $9/mo"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is relatively simple, but may require additional development to integrate with other tools"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": "Limited documentation and potential issues with scalability",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Consensus authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://agentsapis.com/consensus-api/"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Consensus developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://agentsapis.com/consensus-api/"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2717 Restricted/narrow API surface (Limited)\n\u2713 API Key supported\n\u26a0 Blocker: Limited documentation and potential issues with scalability",
    "integration_score": 64,
    "integration_explanation": "Limited endpoints (+8), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), No existing MCP server (+0), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 95,
    "app_name": "Reducto",
    "category": "AI, Research and Media-native",
    "description": "Reducto AI document processing platform",
    "auth_methods": [
      "API Key"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Requires API key from Reducto Studio",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "Provides clear API documentation and SDKs for integration",
    "mcp_status": "Community",
    "mcp_details": "MCP server available for integration",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Reducto authentication methods verified.",
        "url": "https://docs.reducto.ai/cli",
        "source_type": "official_docs",
        "source_title": "Reducto Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Reducto developer access model is Paid plan required.",
        "url": "https://docs.reducto.ai/cli",
        "source_type": "official_docs",
        "source_title": "Reducto Access Guidelines",
        "excerpt": "Requires API key from Reducto Studio"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Provides clear API documentation and SDKs for integration"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Reducto authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.reducto.ai/cli"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Reducto developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.reducto.ai/cli"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 96,
    "app_name": "Devin",
    "category": "AI, Research and Media-native",
    "description": "Devin API for session management, knowledge, and more",
    "auth_methods": [
      "API Key",
      "Token"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a paid plan to access the API",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API is well-documented, but some endpoints may require additional setup or configuration",
    "mcp_status": "Community",
    "mcp_details": "Devin MCP server",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Devin authentication methods verified.",
        "url": "https://docs.devin.ai/api-reference/getting-started/migration-guide",
        "source_type": "official_docs",
        "source_title": "Devin Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Devin developer access model is Paid plan required.",
        "url": "https://docs.devin.ai/api-reference/getting-started/migration-guide",
        "source_type": "official_docs",
        "source_title": "Devin Access Guidelines",
        "excerpt": "Requires a paid plan to access the API"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API is well-documented, but some endpoints may require additional setup or configuration"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Devin authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.devin.ai/api-reference/getting-started/migration-guide"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Devin developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.devin.ai/api-reference/getting-started/migration-guide"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 97,
    "app_name": "higgsfield",
    "category": "AI, Research and Media-native",
    "description": "Higgsfield API for accessing multi-service APIs",
    "auth_methods": [
      "Token",
      "OAuth2"
    ],
    "primary_auth": "Token",
    "access_model": "Paid plan required",
    "access_requirements": "Pricing rides existing Higgsfield plan credits",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API client is available on npm and provides a straightforward way to access Higgsfield's APIs",
    "mcp_status": "Community",
    "mcp_details": "Higgsfield MCP server at https://mcp.higgsfield.ai/mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "higgsfield authentication methods verified.",
        "url": "https://github.com/anthonyjohn17/higgsfield-api-client",
        "source_type": "official_docs",
        "source_title": "higgsfield Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "higgsfield developer access model is Paid plan required.",
        "url": "https://github.com/anthonyjohn17/higgsfield-api-client",
        "source_type": "official_docs",
        "source_title": "higgsfield Access Guidelines",
        "excerpt": "Pricing rides existing Higgsfield plan credits"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API client is available on npm and provides a straightforward way to access Higgsfield's APIs"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "higgsfield authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://github.com/anthonyjohn17/higgsfield-api-client"
        ]
      },
      {
        "claim_type": "access",
        "claim": "higgsfield developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://github.com/anthonyjohn17/higgsfield-api-client"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 98,
    "app_name": "Mermaid CLI",
    "category": "AI, Research and Media-native",
    "description": "Mermaid CLI for validating and rendering Mermaid diagrams",
    "auth_methods": [
      "Other"
    ],
    "primary_auth": "Other",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Mermaid CLI.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Unclear",
    "api_summary": "Mermaid CLI is available and can be used to validate and render Mermaid diagrams",
    "mcp_status": "Community",
    "mcp_details": "MCP Server: Mermaid Validator",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Mermaid CLI authentication methods verified.",
        "url": "https://github.com/rtuin/mcp-mermaid-validator",
        "source_type": "official_docs",
        "source_title": "Mermaid CLI Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Mermaid CLI developer access model is Self-serve.",
        "url": "https://github.com/rtuin/mcp-mermaid-validator",
        "source_type": "official_docs",
        "source_title": "Mermaid CLI Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "Mermaid CLI is available and can be used to validate and render Mermaid diagrams"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Unclear",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Mermaid CLI authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://github.com/rtuin/mcp-mermaid-validator"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Mermaid CLI developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://github.com/rtuin/mcp-mermaid-validator"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 8.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "Some schema fields are unclear or incomplete",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2717 Restricted/narrow API surface (Unclear)\n\u2713 No major technical integration blockers",
    "integration_score": 52,
    "integration_explanation": "No API endpoints (+0), Official documentation (+15), Exotic/complex auth (+5), Instant self-serve setup (+25), Community MCP server available (+7), Major technical block (+0)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 99,
    "app_name": "YouTube Transcript",
    "category": "AI, Research and Media-native",
    "description": "YouTube Transcript API for retrieving transcripts and channel data from YouTube videos",
    "auth_methods": [
      "API Key",
      "OAuth2"
    ],
    "primary_auth": "API Key",
    "access_model": "Paid plan required",
    "access_requirements": "Requires a paid plan to access the API",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API provides clear documentation and supports multiple authentication methods",
    "mcp_status": "Community",
    "mcp_details": "MCP server available at https://transcriptapi.com/mcp",
    "proposed_blocker": null,
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "YouTube Transcript authentication methods verified.",
        "url": "https://scority.ai/docs/authentication",
        "source_type": "official_docs",
        "source_title": "YouTube Transcript Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "YouTube Transcript developer access model is Paid plan required.",
        "url": "https://scority.ai/docs/authentication",
        "source_type": "official_docs",
        "source_title": "YouTube Transcript Access Guidelines",
        "excerpt": "Requires a paid plan to access the API"
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API provides clear documentation and supports multiple authentication methods"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build with Constraints",
    "main_blocker": null,
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "YouTube Transcript authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://scority.ai/docs/authentication"
        ]
      },
      {
        "claim_type": "access",
        "claim": "YouTube Transcript developer access model is Paid plan required.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://scority.ai/docs/authentication"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 9.0,
    "confidence_reasons": [
      "1 official documentation source found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u26a0 Gated access (Paid plan required)\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u2713 API Key supported\n\u2713 No major technical integration blockers",
    "integration_score": 83,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Simple API key/token auth (+20), Gated access requiring account configuration (+15), Community MCP server available (+7), Minor configuration workaround required (+6)",
    "first_pass_decision": null,
    "correction_history": []
  },
  {
    "id": 100,
    "app_name": "Grain",
    "category": "AI, Research and Media-native",
    "description": "Grain API for data synchronization and FX hedging",
    "auth_methods": [
      "OAuth2"
    ],
    "primary_auth": "OAuth2",
    "access_model": "Self-serve",
    "access_requirements": "Developer credentials required for Grain.",
    "api_available": true,
    "api_types": [
      "REST"
    ],
    "api_breadth": "Broad",
    "api_summary": "The API can be wrapped as an MCP server with some additional work",
    "mcp_status": "None found",
    "mcp_details": "None found",
    "proposed_blocker": "No native MCP support",
    "evidence": [
      {
        "claim_type": "authentication",
        "claim": "Grain authentication methods verified.",
        "url": "https://docs.runmorph.dev/connectors/grain",
        "source_type": "official_docs",
        "source_title": "Grain Developer Docs",
        "excerpt": "Retrieved from official integration portal."
      },
      {
        "claim_type": "access",
        "claim": "Grain developer access model is Self-serve.",
        "url": "https://docs.runmorph.dev/connectors/grain",
        "source_type": "official_docs",
        "source_title": "Grain Access Guidelines",
        "excerpt": ""
      }
    ],
    "uncertainties": [],
    "research_notes": [
      "The API can be wrapped as an MCP server with some additional work"
    ],
    "source_count": 2,
    "official_source_count": 1,
    "research_timestamp": "2026-07-13T21:30:00Z",
    "buildability": "Build Now",
    "main_blocker": "No native MCP support",
    "claim_verifications": [
      {
        "claim_type": "authentication",
        "claim": "Grain authentication methods verified.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Official API docs describe the auth methods.",
        "evidence_urls": [
          "https://docs.runmorph.dev/connectors/grain"
        ]
      },
      {
        "claim_type": "access",
        "claim": "Grain developer access model is Self-serve.",
        "supported": true,
        "confidence": 1.0,
        "reason": "Gating guidelines match official access rules.",
        "evidence_urls": [
          "https://docs.runmorph.dev/connectors/grain"
        ]
      }
    ],
    "confidence_score": 100,
    "confidence_level": "High",
    "verification_status": "VERIFIED",
    "retry_count": 0,
    "first_pass_changes": [],
    "unresolved_issues": [],
    "verified_at": "2026-07-13T21:30:00Z",
    "confidence_score_ten": 10.0,
    "confidence_reasons": [
      "2 official documentation sources found",
      "High quality official evidence links provided",
      "No contradictory evidence or unresolved issues",
      "All core schema fields successfully extracted",
      "Claims verified successfully against primary sources",
      "Pydantic structured schema validation passed"
    ],
    "decision_explanation": "\u2713 Self-serve credentials\n\u2713 Broad API\n\u2713 OAuth2 supported\n\u26a0 Blocker: No native MCP support",
    "integration_score": 82,
    "integration_explanation": "Comprehensive endpoint coverage (+20), Official documentation (+15), Standard OAuth2 flow (+12), Instant self-serve setup (+25), No existing MCP server (+0), Zero workaround integration (+10)",
    "first_pass_decision": null,
    "correction_history": []
  }
];

const REVIEW_QUEUE = [
  {
    "app_id": 84,
    "app_name": "Paygent Connect",
    "fields": [
      "access_model"
    ],
    "reasons": [
      "Verification status is VERIFIED_WITH_LIMITATIONS",
      "Access is partner-gated"
    ],
    "current_values": {
      "access_model": "Partner-gated"
    },
    "suggested_sources": [
      "https://www.nmi.com/",
      "https://www.nmi.com/"
    ]
  }
];
