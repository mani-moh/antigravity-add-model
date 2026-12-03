---
name: antigravity-add-model
description: Manage, deploy, restore, and configure Antigravity Add Model for Antigravity Desktop (70+ AI providers, 3-level in-chat model and thinking-level picker, live OpenRouter pricing, Artificial Analysis benchmarks, and floating usage dashboards).
---

# Antigravity Add Model Skill

Use this skill when helping a user install, verify, patch, restore, configure, or extend `antigravity-add-model` for Antigravity Desktop (`2.34.0`).

## Capabilities Overview

- **70+ Cloud, Free-Tier & Router Providers**: Alphabetically sorted catalog with provider pricing and Artificial Analysis links.
- **Hierarchical In-Chat Picker**: 3-level hover cascade (**Other Models › Provider › Model › Thinking Level**) with dynamic viewport clamping and native dark Radix styling.
- **Live Pricing & Benchmarks**: Real-time OpenRouter pricing (`Free` / `$in/$out`) and Artificial Analysis benchmarks (`IQ`, `tok/s`, `TTFT latency`) with 5-mode sorting (`Name`, `AA Intelligence`, `Speed`, `Latency`, `Price`).
- **Floating Usage Launcher (`Usage ↗`)**: Corner Electron `BrowserWindow` for 61+ provider billing/quota dashboards plus per-provider daily request and monthly budget limits.
- **All 7 Native Thinking Levels**: `Off`, `Minimal`, `Low`, `Medium`, `High`, `XHigh`, and `Max` enabled by default via the native `groupedModels` protocol.
- **Inference Provider Prefixes**: Prefixes such as `OpenRouter/...` and `NVIDIA/...` prevent model ID collisions across endpoints.

## 1. Check Installation & Patch Health

Before making changes or deploying, inspect the current workspace and desktop patch state:

```bash
npm run patch:check
# equivalent to:
node scripts/deploy.mjs --check
```

If dependencies are not installed or compiled yet, run:

```bash
npm install
npm run build
```

## 2. Build, Install Plugin, and Deploy Safely

### Install or update the Antigravity plugin bundle

```bash
node scripts/install-plugin.mjs
```

- Installs `plugin.json`, `assets/logo.svg`, `skills/`, and `README.md` into `~/.gemini/config/plugins/antigravity-add-model`.
- Runs `npm run build` and `node scripts/deploy.mjs --check` by default (pass `--no-check` to skip, or `--uninstall` to remove the plugin bundle).

### Patch Antigravity Desktop (`app.asar`)

1. Run `npm run build` (and `npm test` if you modified source files).
2. **Always instruct the user to completely close Antigravity Desktop first** (including system tray / background Electron processes). Running `deploy.mjs` while Antigravity Desktop is open can fail with `EBUSY` because Electron holds an exclusive lock on `app.asar`.
3. Apply the patch:

```bash
node scripts/deploy.mjs
```

4. Reopen Antigravity Desktop and verify the **Other Models › Provider › Model › Thinking Level** menu and `Usage ↗` launcher.

### Safe Restore (Revert Patch)

To restore the original Antigravity Desktop `app.asar` backup (again, with Antigravity Desktop closed):

```bash
node scripts/deploy.mjs --restore
# or:
npm run patch:restore
```

## 3. Manage Custom Models, Provider Prefixes & Thinking Levels

User model configurations are stored outside the repository at:

```text
~/.gemini/antigravity/custom_models.json
```

When helping a user configure custom models:

- **Never** hardcode or commit real API keys into the git repository, and never copy `custom_models.json` into the repo directory.
- **Use inference provider prefixes** (for example `OpenRouter/...`, `NVIDIA/...`) whenever the same underlying model is served through multiple routers/endpoints to avoid model ID collisions.
- **Thinking levels**: All 7 levels (`Off`, `Minimal`, `Low`, `Medium`, `High`, `XHigh`, `Max`) are enabled by default through the native `groupedModels` protocol; only narrow them if a specific endpoint rejects reasoning parameters.
- **Usage & budget limits**: Guide users to the `Usage ↗` button to open the corner `BrowserWindow` for 61+ provider billing/quota dashboards and to set per-provider daily request caps or monthly budget alerts.
- After editing `~/.gemini/antigravity/custom_models.json`, validate JSON syntax before asking the user to reload or reopen Antigravity Desktop.

## 4. Repository Guardrails (When Modifying Source Code)

Always enforce these invariants when editing code in this repository:

1. **`src/customPreload.ts` is sandboxed**: It runs in Electron's sandboxed preload environment and may **only** `require('electron')`. Never import Node built-ins (`fs`, `path`, `os`, `http`, etc.) or external packages in `src/customPreload.ts`.
2. **Register new build outputs in `scripts/deploy.mjs`**: Any newly added `dist/*.js` file MUST be added to `REQUIRED_BUILD_FILES` in `scripts/deploy.mjs`, otherwise it will not be verified or packed into `app.asar`.
3. **Keep `PROVIDERS` synchronized**: The `PROVIDERS` registry in `src/providers.ts` and `src/customPreload.ts` must remain strictly in sync (and sorted alphabetically).
4. **Verify before deploying**: Run `npm run build`, `npm test`, and `node scripts/deploy.mjs --check` before patching Antigravity Desktop.
5. **Protect privacy**: Never include local machine paths, usernames, personal credentials, or `.aistudio-*.md` handoff files in commits.
