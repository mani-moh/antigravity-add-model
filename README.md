# Antigravity Add Model

An enhanced, installable plugin and desktop patch for **Antigravity Desktop (`2.34.0`)** that unlocks 70+ cloud, free-tier, and router AI providers with an in-chat hierarchical model picker, live pricing and benchmarks, floating provider usage dashboards, and all 7 native thinking levels.

> Forked and expanded from [`vahapogut/antigravity-add-model`](https://github.com/vahapogut/antigravity-add-model) under the **Apache-2.0** license.

---

## Key Features

- **70+ Cloud, Free-Tier & Router Providers** — Alphabetically sorted provider catalog with direct pricing and Artificial Analysis reference links.
- **Hierarchical In-Chat Model Picker** — 3-level hover cascade (**Other Models › Provider › Model › Thinking Level**) with dynamic viewport clamping and native dark Radix styling.
- **Live Pricing & Benchmarks** — Real-time OpenRouter pricing (`Free` / `$in/$out`) and Artificial Analysis benchmarks (`IQ`, `tok/s`, `TTFT latency`) with 5-mode sorting (`Name`, `AA Intelligence`, `Speed`, `Latency`, `Price`).
- **Floating Usage Dashboard Launcher (`Usage ↗`)** — Corner Electron `BrowserWindow` for 61+ provider billing and quota dashboards, plus per-provider daily request and monthly budget limits.
- **All 7 Native Thinking Levels** — `Off`, `Minimal`, `Low`, `Medium`, `High`, `XHigh`, and `Max` enabled by default via the native `groupedModels` protocol.
- **Inference Provider Prefixes** — Prefix models by endpoint (`OpenRouter/...`, `NVIDIA/...`, etc.) to prevent model collisions across providers.
- **Safe Backup & Restore Patching** — Non-destructive patching with built-in health checks (`--check`) and one-command rollback (`--restore`).
- **Installable Antigravity Plugin Bundle** — Includes `plugin.json`, vector logo (`assets/logo.svg`), and an agent skill (`skills/antigravity-add-model/SKILL.md`).

---

## Prerequisites

- **Node.js** `>= 22.12.0`
- **Antigravity Desktop** (`2.34.0`)

---

## Quick Install

1. Clone the repository, install dependencies, build, and install the plugin bundle:

   ```bash
   git clone https://github.com/mani-moh/antigravity-add-model.git
   cd antigravity-add-model
   npm install && npm run build && node scripts/install-plugin.mjs
   ```

   This copies the plugin bundle into `~/.gemini/config/plugins/antigravity-add-model` and runs a build + patch check. Pass `--no-check` if you want to install only the plugin bundle without running build/patch checks.

2. **Close Antigravity Desktop completely** (quit from the tray/dock so `app.asar` is not locked with `EBUSY`).

3. Apply the desktop patch:

   ```bash
   node scripts/deploy.mjs
   ```

4. Reopen Antigravity Desktop.

---

## Configuration

Custom models, provider prefixes, and thinking-level overrides are stored locally in:

```text
~/.gemini/antigravity/custom_models.json
```

Keep API keys and `custom_models.json` strictly outside this git repository.

---

## Safe Restore & Uninstall

To revert the Antigravity Desktop patch back to the original backup (close Antigravity Desktop first):

```bash
node scripts/deploy.mjs --restore
# or
npm run patch:restore
```

To remove the installed Antigravity plugin bundle:

```bash
node scripts/install-plugin.mjs --uninstall
```

---

## Development & Testing

```bash
# Compile TypeScript to dist/
npm run build

# Run unit tests (Vitest)
npm test

# Verify build artifacts and Antigravity Desktop patch health
node scripts/deploy.mjs --check
# or
npm run patch:check
```

### Architecture Guardrails

- `src/customPreload.ts` runs in Electron's sandboxed preload context and may **only** `require('electron')`.
- Any new compiled `dist/*.js` file must be added to `REQUIRED_BUILD_FILES` in `scripts/deploy.mjs`.
- Keep the `PROVIDERS` catalog synchronized between `src/providers.ts` and `src/customPreload.ts`.

---

## Attribution & License

- Upstream project: [`vahapogut/antigravity-add-model`](https://github.com/vahapogut/antigravity-add-model)
- License: [Apache-2.0](LICENSE)
