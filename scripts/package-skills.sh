#!/usr/bin/env bash
# Build the downloadable files in dist/ (attached to each GitHub Release by .github/workflows/release.yml):
#   dist/<skill>.zip                  one zip per skill, for claude.ai (Customize → Skills → Upload skill)
#   dist/ekko-design-all-in-one.zip   every skill in one zip, for ChatGPT Skills (and claude.ai)
#   dist/ekko-design-knowledge.zip    Markdown knowledge + instructions, for Gemini Gems, ChatGPT Projects/GPTs…
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIST="$ROOT/dist"
rm -rf "$DIST"
mkdir -p "$DIST"

for skill_dir in "$ROOT"/plugins/*/skills/*/; do
  name="$(basename "$skill_dir")"
  [ -f "$skill_dir/SKILL.md" ] || continue
  (cd "$(dirname "$skill_dir")" && zip -qr "$DIST/$name.zip" "$name" -x '*.DS_Store' -x '*/__pycache__/*' -x '*/node_modules/*')
  echo "dist/$name.zip  ($(du -h "$DIST/$name.zip" | cut -f1))"
done

python3 "$ROOT/scripts/build_bundles.py"
