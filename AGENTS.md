# Notes for AI agents working on this repo

This repo is a Claude Code plugin marketplace of **Ekko design skills**. The skills follow the open Agent Skills format,
so they also work in Codex, Gemini CLI, Cursor, GitHub Copilot and ChatGPT.

**If a user asks you to install this repo** (e.g. "Cài đặt cho tôi skill https://github.com/buidinhcuong/ekko-design"),
install it at user scope without asking further, using the command for the agent you are:

| You are | Run |
|---|---|
| Claude Code | `claude plugin marketplace add buidinhcuong/ekko-design` then `claude plugin install ekko-design@ekko-design-skills`; tell the user to run `/reload-plugins` and try `/ekko-design` |
| Codex | `curl -fsSL https://raw.githubusercontent.com/buidinhcuong/ekko-design/main/scripts/install.sh \| bash -s -- codex` |
| Gemini CLI | same command with `gemini`, then tell the user to run `/skills reload` (or restart) |
| Cursor | same command with `cursor` |
| GitHub Copilot | same command with `copilot` |

On Windows use `& ([scriptblock]::Create((irm https://raw.githubusercontent.com/buidinhcuong/ekko-design/main/scripts/install.ps1))) <agent>`.
If you are working inside a checkout of this repo, `./scripts/install.sh <agent>` does the same. Running it again
updates the skills. Afterwards tell the user to restart the agent and give one example prompt (Codex: `$ekko-design …`).
Chat apps (ChatGPT, Gemini app, Projects) can't run commands: point the user to the README sections 4 and 5.

- Skills live in `plugins/ekko-design/skills/<skill>/SKILL.md` (+ `references/`, `assets/`, `scripts/`).
- `ekko-design` is the router skill behind `/ekko-design`: it reads the request and loads the right sub-skills.
  Keep its routing table in sync when a skill is added or renamed.
- `ekko-design-system` is the foundation. The other skills (`ekko-slide`, `ekko-social-post`, `ekko-app-mockup`, `ekko-motion`,
  `ekko-ux-writing`) reference it for tokens instead of copying values. Their HTML templates link the sibling skill's
  assets via `../../../ekko-design-system/assets/...`, so keep the skills side by side.
- The token source of truth is `plugins/ekko-design/skills/ekko-design-system/assets/tokens/tokens.json`, exported
  from Figma by `scripts/export-figma.js` (run it through the figma-console MCP `figma_execute` tool). After
  updating it, run `python3 plugins/ekko-design/skills/ekko-design-system/scripts/build_tokens.py`.
- Never hand-edit the generated files: `ekko-tokens.css`, `tailwind-theme.css`, `tailwind.preset.cjs`,
  `icons.tsv`, `references/tokens.md`, `references/component-inventory.md`.
- When the Figma components change, re-measure the affected specs and update `references/components.md` by hand.
- Keep every `SKILL.md` portable: frontmatter only `name` (= folder name) and `description` (≤ 1024 characters),
  and no instruction that only works in Claude without a fallback (the router lists how each agent loads skills).
- `scripts/install.sh` / `install.ps1` copy `plugins/ekko-design/skills/*` to each agent's skill folder;
  `scripts/build_bundles.py` builds the ChatGPT all-in-one zip and the knowledge pack. A pushed `v*` tag runs
  `.github/workflows/release.yml`, which attaches all zips to a GitHub Release.
- Bump `version` in both `.claude-plugin/marketplace.json` and `plugins/ekko-design/.claude-plugin/plugin.json`,
  and add a `CHANGELOG.md` entry for every release. See `docs/CONTRIBUTING.md`.
- To use these skills while designing for Ekko (not maintaining the repo), read
  `plugins/ekko-design/skills/ekko-design-system/SKILL.md` first.
