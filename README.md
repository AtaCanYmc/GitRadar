<p align="center">
  <img src="./assets/gitradar-logo.png" alt="GitRadar logo" width="120" height="120">
</p>

<h1 align="center">GitRadar</h1>

<p align="center">
  <b>See who already built your idea on GitHub, and what they left out.</b>
</p>

<p align="center">
  <a href="https://github.com/AtaCanYmc/GitRadar/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/AtaCanYmc/GitRadar/ci.yml?branch=main&style=flat-square&label=CI" alt="CI status"></a>
  <a href="https://pypi.org/project/gitradar/"><img src="https://img.shields.io/pypi/v/gitradar?style=flat-square" alt="PyPI version"></a>
  <a href="https://github.com/AtaCanYmc/GitRadar/blob/main/pyproject.toml"><img src="https://img.shields.io/badge/python-3.10%2B-blue?style=flat-square" alt="Python 3.10 or newer"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/AtaCanYmc/GitRadar?style=flat-square" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://atacanymc.com.tr/GitRadar/">Website</a> |
  <a href="./docs/getting-started.md">Documentation</a> |
  <a href="https://git-radar-theta.vercel.app">Web demo</a> |
  <a href="./ROADMAP.md">Roadmap</a>
</p>

Describe a project in one sentence. GitRadar searches GitHub, ranks the closest repositories, and reports how crowded the space is and which needs are still open. Use it from the terminal, a local web dashboard, or Python.

<p align="center">
  <img src="./assets/report.svg" alt="GitRadar terminal report showing a saturation score of 45, an opportunity score of 85, competitor strengths and gaps, unmet needs, and differentiators" width="860">
</p>

<p align="center"><i>Excerpt of the terminal output for the <a href="./examples/sample_gap_report.json">sample report</a>.</i></p>

## Quick start

GitRadar needs Python 3.10 or newer.

```bash
pip install gitradar
gitradar config --openai-api-key "sk-your_api_key_here"
gitradar analyze "AI code review tool for git hooks"
```

To use a local model with no API key, install [Ollama](https://ollama.com) and run:

```bash
ollama pull llama3.2
gitradar config --base-url "http://localhost:11434/v1" --model "llama3.2"
```

Groq, DeepSeek, OpenRouter, vLLM, and other OpenAI-compatible endpoints also work. See [provider examples](./docs/configuration.md#provider-examples).

A [GitHub token](./docs/getting-started.md#add-a-github-token) is optional, but recommended if you run more than an occasional analysis.

## Commands

| Command | Purpose |
| :--- | :--- |
| `gitradar analyze "<idea>"` | Search, rank, and write a gap report |
| `gitradar search "<query>"` | Search GitHub without a model |
| `gitradar ui` | Open the local web dashboard |
| `gitradar config --show` | Show saved settings with keys masked |

The [CLI reference](./docs/cli.md) lists every option. To call GitRadar from code, see the [Python and HTTP API](./docs/api.md).

## How it works

```mermaid
flowchart LR
    A["Your idea"] --> B["Expand into search terms"]
    B --> C["Search GitHub in parallel"]
    C --> D["Score relevance"]
    D --> E["Rank and filter"]
    E --> F["Write the gap report"]
```

A model turns the idea into search terms and scores how well each result fits. The ranking combines that relevance (70%) with a logarithmic star score (30%), so a popular but loosely related project is less likely to crowd out a direct competitor. The model then compares the repositories that remain.

Saturation and opportunity scores are the model's judgment of the repositories it was shown. Use them as a starting point for your own research.

[ARCHITECTURE.md](./ARCHITECTURE.md) covers the components, scoring formula, and error handling.

## Privacy

- **On your machine**, GitRadar contacts only GitHub and the model provider you configure. Keys saved with `gitradar config` stay in `~/.config/gitradar/config.env`.
- **Your idea and repository details** are sent to that provider. With a local model they stay on your machine, but GitHub still receives the search terms.
- **In the hosted demo**, keys are stored in your browser and pass through the demo server with each request. The server does not save them. You can also [deploy your own copy](./demo/README.md#deploying-to-vercel).

## Documentation

| Guide | Contents |
| :--- | :--- |
| [Getting started](./docs/getting-started.md) | Install, connect a model, and read your first report |
| [CLI reference](./docs/cli.md) | Every command and option |
| [Configuration](./docs/configuration.md) | Settings, precedence, and providers |
| [Python and HTTP API](./docs/api.md) | Use GitRadar from code |
| [Troubleshooting](./docs/troubleshooting.md) | Common errors and fixes |
| [Examples](./examples/README.md) | Python and shell scripts |

## Contributing

Bug reports, ideas, and pull requests are welcome. Start with [CONTRIBUTING.md](./CONTRIBUTING.md), and report vulnerabilities through [SECURITY.md](./SECURITY.md).

## License

[MIT](./LICENSE)
