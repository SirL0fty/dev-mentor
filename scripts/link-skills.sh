#!/usr/bin/env bash
# Symlink this repo's skills into ~/.agents/skills and ~/.claude/skills,
# so edits here are live in your assistant without `npx skills update`.
#
#   scripts/link-skills.sh           link every skill (backs up installed copies)
#   scripts/link-skills.sh --unlink  remove the links and restore the backups
#   Backups live in ~/.agents/.dev-mentor-backup and are only removed once restored.
#
# While linked, don't run `npx skills update`: it would write through the
# links into this repo. Unlink first, or reinstall with `npx skills add`.

set -euo pipefail

repo="$(cd "$(dirname "$0")/.." && pwd)"
targets=("$HOME/.agents/skills" "$HOME/.claude/skills")
backup_root="$HOME/.agents/.dev-mentor-backup"

case "${1:-}" in
  "") unlink_mode=false ;;
  --unlink) unlink_mode=true ;;
  *)
    echo "usage: scripts/link-skills.sh [--unlink]" >&2
    exit 2
    ;;
esac

if $unlink_mode; then
  # Pass 1: remove this checkout's links, including skills no longer on this branch.
  for target in "${targets[@]}"; do
    for entry in "$target"/*; do
      [[ -e "$entry" || -L "$entry" ]] || continue
      if [[ -L "$entry" && "$(readlink "$entry")" == "$repo/skills/"* ]]; then
        rm "$entry"
        echo "unlinked $entry"
      fi
    done
  done

  # Pass 2: restore every backup whose place is free.
  for target in "${targets[@]}"; do
    bdir="$backup_root/$(basename "$(dirname "$target")")"
    for entry in "$bdir"/*; do
      [[ -e "$entry" || -L "$entry" ]] || continue
      dest="$target/$(basename "$entry")"
      if [[ ! -e "$dest" && ! -L "$dest" ]]; then
        mkdir -p "$target"
        mv "$entry" "$dest"
        echo "restored $dest"
      else
        echo "kept backup $entry: $dest is in the way (not a link to this checkout)" >&2
      fi
    done
    rmdir "$bdir" 2>/dev/null || true
  done

  rmdir "$backup_root" 2>/dev/null || true
  if [[ -e "$backup_root" ]]; then
    echo "Some backups were kept in $backup_root; see the messages above."
  fi
  echo "Done. Start a new session in your assistant to pick up the changes."
  exit 0
fi

for skill_dir in "$repo"/skills/*/; do
  name="$(basename "$skill_dir")"
  for target in "${targets[@]}"; do
    dest="$target/$name"
    backup="$backup_root/$(basename "$(dirname "$target")")/$name"

    mkdir -p "$target"
    if [[ -L "$dest" && "$(readlink "$dest")" == "$repo/skills/$name" ]]; then
      continue
    fi
    if [[ -L "$dest" ]]; then
      # A link into another dev checkout: replace it, never back it up.
      rm "$dest"
      echo "replaced link $dest"
    elif [[ -e "$dest" ]]; then
      if [[ -e "$backup" || -L "$backup" ]]; then
        echo "skipped $dest: a backup already exists at $backup (restore or remove it first)" >&2
        continue
      fi
      mkdir -p "$(dirname "$backup")"
      mv "$dest" "$backup"
      echo "backed up $dest -> $backup"
    fi
    ln -s "$repo/skills/$name" "$dest"
    echo "linked $dest"
  done
done

echo "Done. Start a new session in your assistant to pick up the changes."
