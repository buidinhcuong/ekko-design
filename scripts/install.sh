#!/usr/bin/env bash
# Install (or update) the Ekko design skills for AI coding agents other than Claude Code's plugin system.
#
#   curl -fsSL https://raw.githubusercontent.com/buidinhcuong/ekko-design/main/scripts/install.sh | bash -s -- codex
#   ./scripts/install.sh gemini cursor          # from a checkout of this repo
#   ./scripts/install.sh --uninstall codex
#
# Agents (one or more):
#   codex      OpenAI Codex (CLI, IDE extension, app)       → ~/.agents/skills
#   gemini     Gemini CLI                                   → ~/.gemini/skills
#   cursor     Cursor                                       → ~/.cursor/skills
#   copilot    GitHub Copilot (VS Code, CLI, coding agent)  → ~/.copilot/skills
#   claude     Claude Code without the plugin               → ~/.claude/skills
#   project    Current folder only (read by Codex and Gemini CLI) → ./.agents/skills
#   all        codex + gemini + cursor + copilot
#
# Running it again updates the skills to the latest version. Only the ekko-* skill folders are replaced.
set -euo pipefail

REPO="buidinhcuong/ekko-design"
REF="${EKKO_REF:-main}"
SKILLS_SUBDIR="plugins/ekko-design/skills"

usage() { sed -n '2,19p' "${BASH_SOURCE[0]:-/dev/null}" 2>/dev/null | sed 's/^# \{0,1\}//' || true
  echo "Usage: install.sh [--uninstall] <codex|gemini|cursor|copilot|claude|project|all> ..."; }

uninstall=0; agents=()
for a in "$@"; do
  case "$a" in
    -h|--help) usage; exit 0 ;;
    --uninstall) uninstall=1 ;;
    all) agents+=(codex gemini cursor copilot) ;;
    codex|gemini|cursor|copilot|claude|project) agents+=("$a") ;;
    *) echo "Unknown agent: $a" >&2; usage >&2; exit 1 ;;
  esac
done
[ ${#agents[@]} -gt 0 ] || { usage >&2; exit 1; }

target_dir() {
  case "$1" in
    codex)   echo "$HOME/.agents/skills" ;;
    gemini)  echo "$HOME/.gemini/skills" ;;
    cursor)  echo "$HOME/.cursor/skills" ;;
    copilot) echo "$HOME/.copilot/skills" ;;
    claude)  echo "$HOME/.claude/skills" ;;
    project) echo "$PWD/.agents/skills" ;;
  esac
}

# Where do the skills come from? A local checkout if this script sits in one, otherwise a fresh download.
src=""
here="$(cd "$(dirname "${BASH_SOURCE[0]:-.}")" 2>/dev/null && pwd || true)"
if [ -n "$here" ] && [ -d "$here/../$SKILLS_SUBDIR/ekko-design-system" ]; then
  src="$(cd "$here/../$SKILLS_SUBDIR" && pwd)"
elif [ $uninstall -eq 0 ]; then
  command -v curl >/dev/null || { echo "curl is required." >&2; exit 1; }
  tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
  echo "Downloading $REPO ($REF)…"
  curl -fsSL "https://codeload.github.com/$REPO/tar.gz/$REF" | tar -xz -C "$tmp"
  src="$(echo "$tmp"/*/"$SKILLS_SUBDIR")"
  [ -d "$src/ekko-design-system" ] || { echo "Could not find the skills in the download." >&2; exit 1; }
fi

for agent in "${agents[@]}"; do
  dest="$(target_dir "$agent")"
  if [ $uninstall -eq 1 ]; then
    rm -rf "$dest"/ekko-design "$dest"/ekko-design-system "$dest"/ekko-slide "$dest"/ekko-social-post \
           "$dest"/ekko-app-mockup "$dest"/ekko-motion "$dest"/ekko-ux-writing
    echo "✔ Removed Ekko skills from $dest"
    continue
  fi
  mkdir -p "$dest"
  for skill in "$src"/*/; do
    name="$(basename "$skill")"
    [ -f "$skill/SKILL.md" ] || continue
    rm -rf "${dest:?}/$name"
    cp -R "$skill" "$dest/$name"
    find "$dest/$name" \( -name .DS_Store -o -name __pycache__ -o -name node_modules \) -prune -exec rm -rf {} + 2>/dev/null || true
  done
  echo "✔ $agent: Ekko skills installed in $dest"
done

[ $uninstall -eq 1 ] && exit 0
cat <<'EOF'

Done. Next:
  • Restart the agent (or start a new chat) so it picks up the skills.
  • Codex: type $ekko-design followed by your request, or just ask ("Làm pitch deck 10 slide cho Ekko").
  • Gemini CLI: run /skills list to check, then ask normally; approve the skill when Gemini asks.
  • Cursor / Copilot: ask normally in Agent mode; the agent loads the skill when the task matches.
  • To update later, run the same command again.
EOF
