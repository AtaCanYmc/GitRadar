# Changelog

All notable changes to the **GitRadar** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.1.6](https://github.com/AtaCanYmc/GitRadar/compare/v0.1.5...v0.1.6) (2026-12-24)


### Bug Fixes

* **cli:** report GitHub search failures and number recommendations once ([21a1aab](https://github.com/AtaCanYmc/GitRadar/commit/21a1aabecf04b8452edfe58f7fd51fb758f4854e))
* **cli:** report GitHub search failures and number recommendations once ([b4e0428](https://github.com/AtaCanYmc/GitRadar/commit/b4e04284008b5a27807cb39dd6797b1fe793c410))


### Documentation

* apply well-document governance, anti-slop rewrite, and CI gates ([f64cd3d](https://github.com/AtaCanYmc/GitRadar/commit/f64cd3d552aa27a4021dc7d27bf6169687fbe613))
* describe rate-limit errors after the search fix ([7c519d9](https://github.com/AtaCanYmc/GitRadar/commit/7c519d9919a00786811eefa990f9d77912178487))
* **readme:** replace wide banner with square app icon logo ([b33e7fa](https://github.com/AtaCanYmc/GitRadar/commit/b33e7fa4f48a49d180a32822796113c7a8bd8445))
* rewrite README and add guides and project website ([f1e8819](https://github.com/AtaCanYmc/GitRadar/commit/f1e881993cf6e26286adfad88fa3ebbc8fa48dff))
* rewrite README and add guides and project website ([0b995cf](https://github.com/AtaCanYmc/GitRadar/commit/0b995cfa8e81dc3b0d0d1964dc69368a862b57a1))

## [0.1.5](https://github.com/AtaCanYmc/GitRadar/compare/v0.1.4...v0.1.5) (2026-09-06)


### Features

* add sorting and limit options for repository search with custom dropdowns ([8121211](https://github.com/AtaCanYmc/GitRadar/commit/8121211234294f64a058007b5ebe7ccb0540f80b))
* enhance theme controls with improved synchronization and toggle functionality ([d68cf0d](https://github.com/AtaCanYmc/GitRadar/commit/d68cf0d9ae82d5ff2ba2dccc46eed3cd83350f83))
* implement theme and language settings with UI synchronization ([a53e0e5](https://github.com/AtaCanYmc/GitRadar/commit/a53e0e5e9692ab8dc4a963bc88094ff16880d99a))
* upgrade to version 0.2.0 and transition to OpenAI-compatible API integration ([29aaacd](https://github.com/AtaCanYmc/GitRadar/commit/29aaacdaeb2745192f2ec63355e1c3ce2b64dc9a))

## [0.2.0] (2026-09-06)

### Features

* **Direct OpenAI-Format AI Connection**: Migrated from LiteLLM directly to the universal OpenAI connection schema (`openai.OpenAI`), providing native support for OpenAI, Groq, DeepSeek, OpenRouter, and local models (Ollama, vLLM, LM Studio).
* **Comprehensive Connection Schema**: Added support for custom `--base-url` / `OPENAI_BASE_URL` alongside API keys and model overrides in both CLI and Web Dashboard.
* **Intelligent Auto-Routing & Backward Compatibility**: Automatically detects Groq keys (`gsk_...` or legacy `GROQ_API_KEY`) and routes to Groq's OpenAI-compatible endpoint with zero breaking changes for existing users.
* **Custom Model Input**: Added customizable model selection in Web UI settings and CLI.
* **Improved Test Suite**: Added 14 new unit tests covering OpenAI format initialization, local endpoints, auto-routing, and mock completions.
* **Faster Startup**: Removed LiteLLM import overhead, speeding up CLI command response and test execution.

## [0.1.4](https://github.com/AtaCanYmc/GitRadar/compare/v0.1.3...v0.1.4) (2026-08-26)


### Features

* add minimum relevance threshold input and filtering for repository evaluation ([bfc56cb](https://github.com/AtaCanYmc/GitRadar/commit/bfc56cb49da96ea86961db98f669b90a2cad3820))
* add relevance scoring and display for discovered repositories ([e330512](https://github.com/AtaCanYmc/GitRadar/commit/e33051297b7c138a01135e530edd90bb1b79f0cc))
* implement relevance evaluation system for GitHub repositories ([70c0ffd](https://github.com/AtaCanYmc/GitRadar/commit/70c0ffdad09dcf4b54eab78f1e433277262b6414))
* increase maximum repositories to analyze and adjust sorting criteria for improved relevance evaluation ([adcd024](https://github.com/AtaCanYmc/GitRadar/commit/adcd0247139c0023ee7e9a90e6f941621709b282))
* synchronize AI response language with active UI language and update report generation instructions ([fa27a96](https://github.com/AtaCanYmc/GitRadar/commit/fa27a96cee35ae728577d575ee5933d902fca7f1))
* update input fields to textareas for improved user experience and add Enter key functionality ([8cef591](https://github.com/AtaCanYmc/GitRadar/commit/8cef5919f1494bdd9a6431fbce06fe19befa4cdf))
* update version to 0.1.3 and enhance mobile responsiveness with comprehensive media queries ([df97d6b](https://github.com/AtaCanYmc/GitRadar/commit/df97d6b40e40aef63d012fca3db8e353f9aec951))

## [0.1.3](https://github.com/AtaCanYmc/GitRadar/compare/v0.1.2...v0.1.3) (2026-08-24)


### Features

* add field validators for configuration settings to ensure defaults and handle empty values ([86debf6](https://github.com/AtaCanYmc/GitRadar/commit/86debf69d53ea62cc08e798d68f7df6efcfa69df))
* add sanitizeHeaderValue function to clean API keys and improve security ([6ed25f6](https://github.com/AtaCanYmc/GitRadar/commit/6ed25f6c5d6fbcc3d1994417ad64abaae73ec4d6))
* enhance JSON handling and default values in models for improved data integrity ([c6367f0](https://github.com/AtaCanYmc/GitRadar/commit/c6367f0336d6e2edfc6312cf4ab2bd929e81fe26))
* implement GitRadar web dashboard module with async GitHub API integration and market analysis features ([cf3bce3](https://github.com/AtaCanYmc/GitRadar/commit/cf3bce391c73ae58e53d1cb941a88d01726fc928))
* improve error handling for invalid Groq API keys and sync custom settings on load ([8104a7d](https://github.com/AtaCanYmc/GitRadar/commit/8104a7de64683c9c9bab3e107cf5b270964d0792))
* update page title for clarity in Vercel web demo ([1ee6c6a](https://github.com/AtaCanYmc/GitRadar/commit/1ee6c6aeb785e1dead560963b0edfdce69ef0ff2))

## [0.1.2](https://github.com/AtaCanYmc/GitRadar/compare/v0.1.1...v0.1.2) (2026-08-24)


### Features

* add export functionality for reports in Markdown and JSON formats with language selection support ([e870300](https://github.com/AtaCanYmc/GitRadar/commit/e87030028e5fc7b8ab2bbcca97a2cfd4fad9f917))
* add settings modal for user configuration with local storage support ([62a564c](https://github.com/AtaCanYmc/GitRadar/commit/62a564c05a015760483ee6b0e2d2d9e6dee75854))
* add static file serving and web app manifest for improved user experience ([1ef419b](https://github.com/AtaCanYmc/GitRadar/commit/1ef419ba6aac7cdc4ab46e0dd071b5fd587d5063))
* add Vercel deployment configuration and enhance web demo with language selection and report export features ([c17d9ed](https://github.com/AtaCanYmc/GitRadar/commit/c17d9edbf6fc7482eb7f7e7079fa5641b881cd35))
* enhance compatibility and add theme toggle with internationalization support ([b4f8695](https://github.com/AtaCanYmc/GitRadar/commit/b4f869595d4714b52339f28c849183e824070bc2))

## [0.1.2] - 2026-08-24

### Added
- 🛠️ **Technical Implementation & Open-Source Roadmap**:
  - Introduced `ImplementationGuide` and `OpenSourceTool` Pydantic schemas.
  - Recommends architecture overviews, tech stacks, and relevant open-source libraries (`Typer`, `LiteLLM`, `Qdrant`, etc.) for every analyzed idea.
- 🌐 **AI Prompt Response Language Selection**:
  - Added `--lang` / `--language` CLI flag and `default_language` configuration setting.
  - Injects target response language (`English`, `Turkish`, `Spanish`, `German`, `French`, etc.) into Jinja2 prompt engine.
- 📥 **Web UI Report Export**:
  - Added Export Toolbar supporting **Markdown (`.md`)**, **JSON (`.json`)**, and **Copy to Clipboard**.
- 🚀 **Vercel Web Demo (`demo/`)**:
  - Added standalone `demo/` folder with 1-Click Vercel Deployment button (`vercel.json`, `api/index.py`, `public/`).
  - Supports client-side custom Groq API Key & GitHub Access Token authorization via `X-Groq-Api-Key` and `X-Github-Token` HTTP headers.
- ⚙️ **Web UI Configuration Modal**:
  - Added Settings Modal (⚙️) to configure LLM model, analysis limit, response language, custom Groq Key & GitHub Token directly in browser.
- 🎨 **Theme & Multi-Language Enhancements**:
  - Integrated Light / Dark mode theme toggle.
  - Added English & Turkish (EN / TR) client-side i18n translation switcher.
  - Installed RealFaviconGenerator cross-platform web favicons.
- 🐍 **Python < 3.11 Compatibility**:
  - Backported `NotRequired` and typing extensions to support Python 3.10 and earlier seamlessly.

---

## [0.1.1] - 2026-08-19

### Documentation
- Update architecture and contributing documentation for clarity and detail ([594974f](https://github.com/AtaCanYmc/GitRadar/commit/594974fe99ededbede3d1b06f4a18afc8456f9cb)).

---

## [0.1.0] - 2026-08-10

### Added
- 🚀 Initial release of **GitRadar CLI**.
- 💡 `gitradar analyze`: LLM-driven query expansion and semantic market/gap analysis workflow.
- 🔍 `gitradar search`: Fast standalone repository search via GitHub REST API (`httpx`).
- ⚙️ `gitradar config`: Persistent settings manager storing API keys (`GROQ_API_KEY`, `GITHUB_TOKEN`) in `~/.config/gitradar/config.env`.
- 🎨 Rich UI integration: Animated spinners, formatted repository tables, and markdown report panels.
- 🧪 Pytest test suite covering models and CLI interface commands.
- 📖 Complete developer documentation suite (`README.md`, `ARCHITECTURE.md`, `CONTRIBUTING.md`, `SECURITY.md`).
