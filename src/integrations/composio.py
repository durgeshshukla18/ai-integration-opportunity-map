import sys
import logging
from unittest.mock import MagicMock

# Prevent ModuleNotFoundError for PIL/Pillow in environments running newer Python runtimes 
# where Pillow compiles from source and fails due to missing OS-level jpeg libraries.
sys.modules['PIL'] = MagicMock()
sys.modules['PIL.Image'] = MagicMock()

from pydantic import BaseModel, Field
from config.settings import settings

logger = logging.getLogger("integrations.composio")

class ComposioCoverage(BaseModel):
    toolkit_found: bool | None = Field(default=None, description="Whether a matching toolkit exists in Composio's registry.")
    toolkit_identifier: str | None = Field(default=None, description="The canonical identifier of the toolkit on Composio.")
    tool_count: int | None = Field(default=None, description="The number of actions/tools supported by the toolkit.")
    notes: str | None = Field(default=None, description="Additional context or lookup details.")

class ComposioAdapter:
    def __init__(self):
        self.api_key = settings.COMPOSIO_API_KEY
        self._client = None

    @property
    def client(self):
        """
        Lazily initialize the Composio client using the provided environment key.
        """
        if not self.api_key:
            return None
        if self._client is None:
            try:
                from composio import Composio
                self._client = Composio(api_key=self.api_key)
            except Exception as e:
                logger.error(f"Failed to initialize Composio client: {str(e)}")
                return None
        return self._client

    def check_toolkit_coverage(self, app_name: str) -> ComposioCoverage:
        """
        Inspects Composio's registry for a toolkit matching the given application name.
        """
        if not self.api_key:
            logger.info("Composio API key is not configured. Bypassing remote lookup.")
            return ComposioCoverage(
                toolkit_found=False,
                toolkit_identifier=None,
                tool_count=0,
                notes="Bypassed remote search: COMPOSIO_API_KEY is not configured."
            )

        client = self.client
        if not client:
            return ComposioCoverage(
                toolkit_found=False,
                toolkit_identifier=None,
                tool_count=0,
                notes="Bypassed: Composio client initialization failed."
            )

        try:
            # Query the list of supported integrations from the Composio registry
            apps = client.apps.get()
            matched_app = None
            for app in apps:
                if app.name.lower() == app_name.lower():
                    matched_app = app
                    break

            if matched_app:
                # Expose metadata structure if found
                actions = getattr(matched_app, "actions", [])
                return ComposioCoverage(
                    toolkit_found=True,
                    toolkit_identifier=matched_app.name,
                    tool_count=len(actions),
                    notes=f"Toolkit '{matched_app.name}' is available on Composio with actions."
                )
            else:
                return ComposioCoverage(
                    toolkit_found=False,
                    toolkit_identifier=None,
                    tool_count=0,
                    notes=f"No matching toolkit found for '{app_name}' in registry."
                )
        except Exception as e:
            logger.warning(f"Error inspecting Composio registry for '{app_name}': {str(e)}")
            return ComposioCoverage(
                toolkit_found=None,
                toolkit_identifier=None,
                tool_count=None,
                notes=f"Registry lookup error: {str(e)}"
            )

composio_adapter = ComposioAdapter()
