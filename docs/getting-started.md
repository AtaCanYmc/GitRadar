# Getting started

GitRadar needs Python 3.10 or newer and access to a language model. The model can be a hosted, OpenAI-compatible API or one running on your own machine.

## Install

```bash
pip install gitradar
```

To work from source instead, follow the setup in the [contributing guide](https://github.com/AtaCanYmc/GitRadar/blob/main/CONTRIBUTING.md).

## Connect a model

Pick one option. The settings are saved to `~/.config/gitradar/config.env`.

**OpenAI**

```bash
gitradar config --openai-api-key "sk-your_api_key_here"
```

**Ollama, with no API key**

```bash
ollama pull llama3.2
gitradar config --base-url "http://localhost:11434/v1" --model "llama3.2"
```

Groq, DeepSeek, OpenRouter, and vLLM also work. See [provider examples](configuration.md#provider-examples).

## Add a GitHub token

This step is optional, but one analysis can send several searches at once, and GitHub limits anonymous use tightly. A token raises the limits:

| GitHub limit | Without a token | With a token |
| :--- | :--- | :--- |
| Search requests | 10 per minute | 30 per minute |
| Other REST requests, such as README excerpts | 60 per hour | 5,000 per hour |

GitRadar only reads public data, so a token without any extra scopes is enough.

```bash
gitradar config --github-token "ghp_your_github_token_here"
```

## Run your first analysis

```bash
gitradar analyze "AI code review tool for git hooks"
```

GitRadar prints the search strategy, a ranked table of repositories, and then the report.

## Read the report

| Section | What it tells you |
| :--- | :--- |
| Saturation score | How crowded the space is, out of 100. Higher means more competition. |
| Opportunity score | How much room the model sees for a new project, out of 100. |
| Top competitors | What each close repository does well and where it falls short. |
| Unmet needs | Gaps that the ranked repositories leave open. |
| Differentiators | Ways your project could stand apart. |
| Recommendations | Suggested next steps. |
| Implementation guide | A suggested stack and open-source building blocks, when the model supplies them. |

The scores are a model's judgment of the repositories it was shown, not a measurement. Open the top results yourself before you decide.

## Next steps

- [CLI reference](cli.md): every command and option.
- [Configuration](configuration.md): settings, precedence, and providers.
- [Python and HTTP API](api.md): use GitRadar from code.
- [Troubleshooting](troubleshooting.md): common errors and fixes.
