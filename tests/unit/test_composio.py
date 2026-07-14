import pytest
from unittest.mock import MagicMock, patch
from src.integrations.composio import ComposioAdapter, ComposioCoverage
from config.settings import settings

def test_composio_adapter_missing_key():
    # If COMPOSIO_API_KEY is not configured
    with patch.object(settings, "COMPOSIO_API_KEY", None):
        adapter = ComposioAdapter()
        coverage = adapter.check_toolkit_coverage("Slack")
        assert coverage.toolkit_found is False
        assert "not configured" in coverage.notes

def test_composio_adapter_matching_toolkit():
    mock_app = MagicMock()
    mock_app.name = "Slack"
    mock_app.actions = ["channels_create", "chat_postMessage"]

    mock_client = MagicMock()
    mock_client.apps.get.return_value = [mock_app]

    with patch.object(settings, "COMPOSIO_API_KEY", "mock_key"):
        adapter = ComposioAdapter()
        # Mock self.client property
        with patch.object(ComposioAdapter, "client", mock_client):
            coverage = adapter.check_toolkit_coverage("Slack")
            assert coverage.toolkit_found is True
            assert coverage.toolkit_identifier == "Slack"
            assert coverage.tool_count == 2
            assert "available" in coverage.notes

def test_composio_adapter_non_matching_toolkit():
    mock_app = MagicMock()
    mock_app.name = "HubSpot"
    mock_app.actions = []

    mock_client = MagicMock()
    mock_client.apps.get.return_value = [mock_app]

    with patch.object(settings, "COMPOSIO_API_KEY", "mock_key"):
        adapter = ComposioAdapter()
        with patch.object(ComposioAdapter, "client", mock_client):
            coverage = adapter.check_toolkit_coverage("Slack")
            assert coverage.toolkit_found is False
            assert coverage.toolkit_identifier is None
            assert coverage.tool_count == 0
            assert "No matching toolkit" in coverage.notes

def test_composio_adapter_registry_exception():
    mock_client = MagicMock()
    mock_client.apps.get.side_effect = Exception("Connection timed out")

    with patch.object(settings, "COMPOSIO_API_KEY", "mock_key"):
        adapter = ComposioAdapter()
        with patch.object(ComposioAdapter, "client", mock_client):
            coverage = adapter.check_toolkit_coverage("Slack")
            assert coverage.toolkit_found is None
            assert coverage.toolkit_identifier is None
            assert "error" in coverage.notes.lower()
