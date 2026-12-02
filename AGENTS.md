# Notes for AI agents working on this repo

This repo is a Claude Code plugin marketplace of **Ekko design skills**.

**If a user asks you to install this repo** (e.g. "Cài đặt cho tôi skill https://github.com/buidinhcuong/ekko-design"),
run `claude plugin marketplace add buidinhcuong/ekko-design` then `claude plugin install ekko-design@ekko-design-skills`
(user scope), and tell them to run `/reload-plugins` and try `/ekko-design`.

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
- Bump `version` in both `.claude-plugin/marketplace.json` and `plugins/ekko-design/.claude-plugin/plugin.json`,
  and add a `CHANGELOG.md` entry for every release. See `docs/CONTRIBUTING.md`.
- To use these skills while designing for Ekko (not maintaining the repo), read
  `plugins/ekko-design/skills/ekko-design-system/SKILL.md` first.
