#!/usr/bin/env bash
# Clean-machine install check: in a throwaway HOME, link every skill with
# scripts/link-skills.sh, check each one is readable under both targets, then
# unlink and check nothing is left. Never touches your real HOME.
#
#   scripts/install-check.sh   (or: bun run install-check)

set -euo pipefail

repo="$(cd "$(dirname "$0")/.." && pwd)"
home="$(mktemp -d)"
trap 'rm -rf "$home"' EXIT
targets=("$home/.agents/skills" "$home/.claude/skills")
failed=0
fail() { echo "✗ $1"; failed=1; }

skills=()
for dir in "$repo"/skills/*/; do skills+=("$(basename "$dir")"); done

HOME="$home" "$repo/scripts/link-skills.sh" >/dev/null

for target in "${targets[@]}"; do
  for name in "${skills[@]}"; do
    file="$target/$name/SKILL.md"
    if [[ ! -r "$file" ]]; then
      fail "$file: missing or unreadable after linking"
    elif ! head -1 "$file" | grep -q '^---$'; then
      fail "$file: doesn't start with a --- header"
    fi
  done
done
[[ $failed == 0 ]] && echo "✓ linked: ${#skills[@]} skills, each with a readable SKILL.md in ~/.agents/skills and ~/.claude/skills"

HOME="$home" "$repo/scripts/link-skills.sh" --unlink >/dev/null

for target in "${targets[@]}"; do
  left="$(find "$target" -mindepth 1 2>/dev/null | head -5)"
  [[ -z "$left" ]] || fail "after --unlink, still in $target: $left"
done
[[ ! -e "$home/.agents/.dev-mentor-backup" ]] || fail "after --unlink, a backup folder is left in ~/.agents/.dev-mentor-backup"
[[ $failed == 0 ]] && echo "✓ unlinked: nothing left in either target"

exit $failed
