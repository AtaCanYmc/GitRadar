# Configuration

Save settings with `gitradar config`, or set them as environment variables.

## Precedence

When a setting is defined in more than one place, the first match in this list wins:

1. A command-line option, such as `--model`
2. An environment variable
3. A `.env` file in the current directory
4. `~/.config/gitradar/config.env`, written by `gitradar config`
5. The built-in default

## Settings

| Variable | Default | Description |
| :--- | :--- | :--- |
| `OPENAI_API_KEY` | None | Key for OpenAI or a compatible provider. Not needed for a local endpoint, or when `GROQ_API_KEY` is set. |
| `OPENAI_BASE_URL` | OpenAI | Endpoint of a compatible provider. |
| `GROQ_API_KEY` | None | Groq key, used when `OPENAI_API_KEY` is not set. |
| `GITHUB_TOKEN` | None | Raises GitHub [rate limits](getting-started.md#add-a-github-token). |
| `DEFAULT_MODEL` | `gpt-4o-mini` | Model used when no `--model` option is given. |
| `DEFAULT_LANGUAGE` | `English` | Language of the report. |
| `MIN_RELEVANCE_THRESHOLD` | `50` | Minimum relevance for the web dashboard and HTTP API when a request does not set one. The CLI uses `--min-relevance` instead. |
| `MAX_REPOS_TO_ANALYZE` | `50` | Shown by `gitradar config --show`, but does not limit an analysis yet. Use `--limit`. |

The repository includes an [`.env.example`](https://github.com/AtaCanYmc/GitRadar/blob/main/.env.example) to copy from. Never commit your own `.env` file.

## Provider examples

Each command saves the endpoint, key, and model together. Model names change, so check your provider's current list.

**Groq**

```bash
gitradar config --openai-api-key "gsk_your_key" --base-url "https://api.groq.com/openai/v1" --model "llama-3.3-70b-versatile"
```

**DeepSeek**

```bash
gitradar config --openai-api-key "sk-your_key" --base-url "https://api.deepseek.com" --model "deepseek-chat"
```

**OpenRouter**

```bash
gitradar config --openai-api-key "sk-or-your_key" --base-url "https://openrouter.ai/api/v1" --model "openai/gpt-4o-mini"
```

**Ollama**

```bash
gitradar config --base-url "http://localhost:11434/v1" --model "llama3.2"
```

## Automatic behavior

- A key that starts with `gsk_` is sent to Groq when no endpoint is set.
- On Groq, `gpt-4o-mini` and `gpt-4o` are replaced with `llama-3.3-70b-versatile`.
- An endpoint on `localhost`, `127.0.0.1`, or `0.0.0.0` works without a key.
- If the chosen model fails, GitRadar tries other models at the same endpoint. On Groq these are Groq-hosted models. Elsewhere they are `gpt-4o-mini`, `gpt-4o`, and `gpt-3.5-turbo`. A fallback can cost more than the model you chose.
- An authentication error stops the run without trying another model.
