# Contributing to GitRadar

This document defines the development environment setup, validation requirements, and commit conventions for contributing to GitRadar.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Development Setup](#development-setup)
- [Test and Verification Suite](#test-and-verification-suite)
- [Subsystem Extension Guides](#subsystem-extension-guides)
- [Documentation and Website](#documentation-and-website)
- [Conventional Commits](#conventional-commits)
- [Pull Request Checklist](#pull-request-checklist)

## Code of Conduct

All contributors must adhere to the [Code of Conduct](./CODE_OF_CONDUCT.md).

## Development Setup

### 1. Fork and Clone

```bash
git clone https://github.com/AtaCanYmc/GitRadar.git
cd GitRadar
```

### 2. Virtual Environment and Dependencies

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
```

Or use the `Makefile` target:

```bash
make venv
make install
```

## Test and Verification Suite

Run the unit and integration test suite before opening a pull request:

```bash
pytest -v
```

If you modify files under `gitradar/` or `gitradar/web/`, synchronize the Vercel serverless bundle in `demo/`:

```bash
make sync-demo
```

## Subsystem Extension Guides

### Prompt Templates (`gitradar/prompts/`)

Prompt logic is decoupled from Python orchestration using Jinja2 templates:

1. Create or update `.j2` template files in `gitradar/prompts/`.
2. Verify prompt interpolation and schema output in `tests/test_prompts.py`.

### Web Dashboard (`gitradar/web/` and `demo/`)

The local web interface and Vercel demo share core Flask endpoints and frontend assets:

1. Edit backend routes in `gitradar/web/app.py`.
2. Edit HTML templates in `gitradar/web/templates/index.html` and static assets in `gitradar/web/static/`.
3. Run `make sync-demo` to propagate changes into `demo/`.
4. Add or update route tests in `tests/test_web.py`.

## Documentation and Website

The Markdown files in `docs/` are the source for both the GitHub documentation and the [project website](https://atacanymc.com.tr/GitRadar/). GitHub Pages builds them with Jekyll from the `docs/` folder on `main`.

1. Edit or add a page in `docs/`. New pages also need an entry under `nav` in `docs/_config.yml`.
2. Link between pages with relative `.md` paths. Use full GitHub URLs for files outside `docs/`, because the website does not include them.
3. Edit the landing page in `docs/index.html` and its styles in `docs/assets/site.css`.
4. If you change the ranking formula in `gitradar/services/github.py`, update `docs/assets/scope.js` to match.

## Conventional Commits

GitRadar uses Release Please for automated semantic versioning and PyPI publishing. Commit messages must follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

| Prefix | Version Impact | Purpose |
| :--- | :--- | :--- |
| `feat(scope):` | Patch before `1.0.0` (`0.1.5` -> `0.1.6`), minor after | New CLI command, API endpoint, or prompt pipeline stage |
| `fix(scope):` | Patch (`0.1.5` -> `0.1.6`) | Bug fix, error handling refinement, or schema correction |
| `docs(scope):` | None | Documentation and governance updates |
| `refactor(scope):` | None | Internal code restructuring with no behavior change |
| `test(scope):` | None | Test suite additions or fixture updates |
| `chore(scope):` | None | Build scripts, CI workflows, or dependency updates |

## Pull Request Checklist

1. Create a topic branch from `main` (`git checkout -b feat/short-description`).
2. Keep commits atomic and formatted according to Conventional Commits.
3. Run `pytest` and verify all test modules pass.
4. Run `make sync-demo` if core package or web assets changed.
5. Open a pull request against `main` with verification output attached.

### Automatic Merging

The `auto-merge` job in `.github/workflows/ci.yml` squash-merges a pull request into `main` after the tests and documentation checks pass.

| Pull request | Merged automatically |
| :--- | :--- |
| From the repository owner, on a branch in this repository | Yes, unless it is a draft |
| Dependabot minor and patch updates for Python packages | Yes |
| Dependabot major updates and GitHub Actions updates | No |
| Release Please release | No, because merging it publishes to PyPI |
| From any other contributor | No |

GitHub may refuse to let the job merge changes to files in `.github/workflows/`. Merge those pull requests manually. Keep a pull request in draft to stop it from merging.
