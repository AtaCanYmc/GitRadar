# Python and HTTP API

## Python

Two services do the work. `GitHubService` searches and ranks. `LLMService` talks to the model. Both read your saved [configuration](configuration.md) unless you pass values directly.

```python
import asyncio

from gitradar.services.github import GitHubService
from gitradar.services.llm import LLMService


async def main() -> None:
    idea = "Automated docstring generator"
    github = GitHubService()
    llm = LLMService(language="English")

    queries = llm.expand_idea_to_queries(idea)
    candidates = await github.search_and_enrich(
        keywords=queries.search_keywords,
        topics=queries.github_topics,
        limit=20,
    )
    scored = llm.evaluate_repository_relevance(idea, candidates)
    ranked = github.rank_and_sort_by_relevance(scored, limit=10, min_relevance=50)
    report = llm.analyze_market_and_gaps(idea, ranked)

    print(report.model_dump_json(indent=2))


asyncio.run(main())
```

`GitHubService` search methods are asynchronous. `LLMService` methods are synchronous, so run them in a worker thread if your event loop must stay responsive.

### Methods

| Method | Returns |
| :--- | :--- |
| `GitHubService.search_repositories(query, limit, sort, order)` | `list[RepositoryInfo]` |
| `GitHubService.search_and_enrich(keywords, topics, limit, fetch_readmes)` | `list[RepositoryInfo]` |
| `GitHubService.rank_and_sort_by_relevance(repos, limit, min_relevance)` | `list[RepositoryInfo]` |
| `LLMService.expand_idea_to_queries(idea, language)` | `ExpandedQueries` |
| `LLMService.evaluate_repository_relevance(idea, repositories, language)` | `list[RepositoryInfo]` |
| `LLMService.analyze_market_and_gaps(idea, repositories, language)` | `GapAnalysisReport` |

The return types are Pydantic models defined in [`gitradar/models.py`](https://github.com/AtaCanYmc/GitRadar/blob/main/gitradar/models.py).

## HTTP

Start the server with `gitradar ui --no-open`. It listens on `http://127.0.0.1:5000`.

| Endpoint | Purpose |
| :--- | :--- |
| `POST /api/analyze` | Run the full pipeline |
| `POST /api/search` | Search GitHub without a model |
| `GET /api/config` | Report which keys are configured, without revealing them |

### Analyze an idea

```bash
curl -X POST http://127.0.0.1:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"idea": "Terminal log viewer for Kubernetes pods", "limit": 10, "min_relevance": 60}'
```

| Field | Default | Description |
| :--- | :--- | :--- |
| `idea` | Required | The project idea |
| `limit` | `10` | Maximum repositories to keep |
| `min_relevance` | `MIN_RELEVANCE_THRESHOLD` | Minimum relevance score |
| `model` | `DEFAULT_MODEL` | Model for this request |
| `language` | `DEFAULT_LANGUAGE` | Language of the report |

The response contains `queries`, `repositories`, and `report`. The repository includes a [sample report](https://github.com/AtaCanYmc/GitRadar/blob/main/examples/sample_gap_report.json).

### Search GitHub

```bash
curl -X POST http://127.0.0.1:5000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "terminal devtools", "limit": 5, "sort": "stars"}'
```

### Credentials per request

These headers override the saved settings for a single request:

| Header | Purpose |
| :--- | :--- |
| `X-OpenAI-Api-Key` | Model provider key |
| `X-OpenAI-Base-Url` | Model provider endpoint |
| `X-Groq-Api-Key` | Groq key, used when `X-OpenAI-Api-Key` is absent |
| `X-Github-Token` | GitHub token |

### Errors

Failed requests return JSON with an `error` message. `/api/analyze` responds with status `400`. `/api/search` responds with `400` when the query is missing and `500` when GitHub returns an error.
