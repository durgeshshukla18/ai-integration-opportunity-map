import sys
from unittest.mock import patch
from src.cli import parse_args

def test_cli_default_arguments():
    test_args = ["run_pipeline.py"]
    with patch.object(sys, "argv", test_args):
        args = parse_args()
        assert args.input == "data/input/apps.json"
        assert args.concurrency == 5
        assert args.skip_existing is True
        assert args.single is None
        assert args.enrich_composio is True

def test_cli_custom_arguments():
    test_args = [
        "run_pipeline.py",
        "--input", "custom_apps.json",
        "--concurrency", "2",
        "--single", "3"
    ]
    with patch.object(sys, "argv", test_args):
        args = parse_args()
        assert args.input == "custom_apps.json"
        assert args.concurrency == 2
        assert args.single == 3
        # Since argparse keeps values, skip_existing defaults to True
        assert args.skip_existing is True
