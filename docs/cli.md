# CLI reference

Run `gitradar --help` or `gitradar <command> --help` to see this information in the terminal.

| Command | Purpose | Uses a model |
| :--- | :--- | :---: |
| [`analyze`](#analyze) | Search, rank, and write a gap report for an idea | Yes |
| [`search`](#search) | Search GitHub directly | No |
| [`ui`](#ui) | Start the local web dashboard | For analysis only |
| [`config`](#config) | Save or show settings | No |
| [`version`](#version) | Print the installed version | No |

`analyze` and `search` exit with status `1` when they fail.

## analyze

```bash
gitradar analyze "Terminal log viewer for Kubernetes pods" --limit 10 --min-relevance 60 --lang English
```

| Option | Short | Default | Description |
| :--- | :---: | :--- | :--- |
| `--limit` | `-l` | `10` | Maximum repositories to keep after ranking |
| `--min-relevance` | `-r` | `50` | Minimum relevance score, from 0 to 100 |
| `--model` | `-m` | Saved setting | Model to use for this run |
| `--api-key` | `-k` | Saved setting | API key to use for this run |
| `--base-url` | `-u` | Saved setting | API endpoint to use for this run |
| `--lang`, `--language` | | Saved setting | Language of the report |

If no repository reaches `--min-relevance`, GitRadar lowers the limit by 20 points, but not below 30. If that also finds nothing, it ranks every candidate so that you still get a report.

A key passed with `--api-key` can end up in your shell history. Prefer `gitradar config` or an environment variable.

## search

```bash
gitradar search "terminal devtools" --limit 5 --sort stars
```

| Option | Short | Default | Description |
| :--- | :---: | :--- | :--- |
| `--limit` | `-l` | `10` | Maximum repositories to return, up to 100 |
| `--sort` | `-s` | `stars` | `stars`, `forks`, or `updated` |

The query accepts [GitHub search qualifiers](https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories), for example `"log viewer language:go"`.

## ui

```bash
gitradar ui --port 8080 --no-open
```

| Option | Short | Default | Description |
| :--- | :---: | :--- | :--- |
| `--port` | `-p` | `5000` | Port for the local server |
| `--host` | `-h` | `127.0.0.1` | Address to bind |
| `--open`, `--no-open` | | `--open` | Open the dashboard in your browser |

The dashboard has no login. Keep the default host unless you trust everyone on the network, because anyone who can reach it can run analyses with your saved keys.

## config

```bash
gitradar config --show
```

| Option | Short | Saves |
| :--- | :---: | :--- |
| `--openai-api-key` | `-k` | `OPENAI_API_KEY` |
| `--base-url` | `-u` | `OPENAI_BASE_URL` |
| `--groq-api-key` | | `GROQ_API_KEY` |
| `--github-token` | | `GITHUB_TOKEN` |
| `--model` | | `DEFAULT_MODEL` |
| `--lang`, `--language` | | `DEFAULT_LANGUAGE` |
| `--show` | | Nothing. Prints current settings with keys masked. |

## version

```bash
gitradar version
```
