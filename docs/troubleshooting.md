# Troubleshooting

## "Missing AI API Key"

No key is saved, and the endpoint is not local. Save one, then check the result:

```bash
gitradar config --openai-api-key "sk-your_api_key_here"
gitradar config --show
```

To run without a key, [use Ollama](configuration.md#provider-examples).

## "Authentication Failed with AI Provider"

The provider rejected the key. Confirm that the key and `OPENAI_BASE_URL` belong to the same provider. An environment variable or a local `.env` file [takes precedence](configuration.md#precedence) over saved settings, so an old key there can hide the new one.

## "GitHub API Rate Limit Exceeded"

GitHub is limiting your requests. Wait a minute and try again, or [add a GitHub token](getting-started.md#add-a-github-token) to raise the limit. If only some searches are limited, GitRadar continues with the results it has, so the report may cover fewer repositories.

## "No relevant repositories found"

The searches worked but matched nothing. Describe the problem in fewer, more common words.

## Every repository has a relevance of 50

The relevance step failed, and GitRadar fell back to a neutral score. This is most common with small local models that do not return valid JSON. Try a larger model with `--model`.

## The report is in the wrong language

Set the language for one run with `--lang German`, or save it with `gitradar config --lang German`. Small models may ignore the setting.

## Port 5000 is already in use

On macOS, AirPlay Receiver often uses this port. Choose another one:

```bash
gitradar ui --port 8080
```

## Something else

Search the [existing issues](https://github.com/AtaCanYmc/GitRadar/issues) or open a new one. Include the output of `gitradar version`, the command you ran, and the full error. Remove any keys first. Report security problems [privately](https://github.com/AtaCanYmc/GitRadar/blob/main/SECURITY.md).
