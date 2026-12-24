import asyncio
import io

from rich.console import Console
from typer.testing import CliRunner

from gitradar.cli import app
from gitradar.models import ExpandedQueries, GapAnalysisReport, RepositoryInfo
from gitradar.services.github import GitHubService
from gitradar.services.llm import LLMService
from gitradar.utils import ui

runner = CliRunner()


def test_cli_version():
    result = runner.invoke(app, ["version"])
    assert result.exit_code == 0
    assert "GitRadar CLI Version" in result.output


def test_cli_config_show():
    result = runner.invoke(app, ["config", "--show"])
    assert result.exit_code == 0
    assert "Current GitRadar Configuration" in result.output
    assert "OPENAI_API_KEY" in result.output
    assert "OPENAI_BASE_URL" in result.output


def test_cli_config_set_openai_options(tmp_path, monkeypatch):
    test_config_file = tmp_path / "config.env"
    monkeypatch.setattr("gitradar.config.CONFIG_FILE", test_config_file)
    monkeypatch.setattr("gitradar.config.CONFIG_DIR", tmp_path)

    result = runner.invoke(app, ["config", "--openai-api-key", "sk-test-12345", "--base-url", "https://api.openai.com/v1"])
    assert result.exit_code == 0
    assert "OPENAI_API_KEY successfully saved" in result.output
    assert "OPENAI_BASE_URL saved" in result.output


def _patch_analyze(monkeypatch, search):
    monkeypatch.setattr(
        LLMService,
        "expand_idea_to_queries",
        lambda self, idea, language=None: ExpandedQueries(search_keywords=["first", "second"]),
    )
    monkeypatch.setattr(GitHubService, "search_repositories", search)


def test_analyze_reports_github_rate_limit(monkeypatch):
    async def rate_limited(self, query, limit=10, **kwargs):
        raise RuntimeError("GitHub API Rate Limit Exceeded.")

    _patch_analyze(monkeypatch, rate_limited)
    result = runner.invoke(app, ["analyze", "some idea"])

    assert result.exit_code == 1
    assert "Rate Limit Exceeded" in result.output
    assert "No relevant repositories found" not in result.output


def test_analyze_without_matches_shows_single_error(monkeypatch):
    async def no_matches(self, query, limit=10, **kwargs):
        return []

    _patch_analyze(monkeypatch, no_matches)
    result = runner.invoke(app, ["analyze", "some idea"])

    assert result.exit_code == 1
    assert "No relevant repositories found" in result.output
    assert "unexpected error" not in result.output


def test_search_and_enrich_keeps_partial_results(monkeypatch):
    repo = RepositoryInfo(full_name="o/r", name="r", owner="o", html_url="https://github.com/o/r")

    async def partly_failing(self, query, limit=10, **kwargs):
        if query == "second":
            raise RuntimeError("GitHub API Rate Limit Exceeded.")
        return [repo]

    monkeypatch.setattr(GitHubService, "search_repositories", partly_failing)
    results = asyncio.run(GitHubService().search_and_enrich(["first", "second"], fetch_readmes=False))

    assert results == [repo]


def test_gap_report_numbers_recommendations_once(monkeypatch):
    console = Console(record=True, width=100, file=io.StringIO())
    monkeypatch.setattr(ui, "console", console)
    ui.display_gap_report(
        GapAnalysisReport(actionable_recommendations=["1. Build an MVP", "2) Add tests", "3.5x faster parsing"])
    )
    lines = [line.strip("│ ") for line in console.export_text().splitlines()]

    assert "1 Build an MVP" in lines
    assert "2 Add tests" in lines
    assert "3 3.5x faster parsing" in lines
