---
name: preflight-detached-head
# docs/skills/mentor-style.md: On a detached HEAD, it says so, doesn't offer *Stay*, and branches from the current commit.
skills: [coach]
profile: |
  level: mid
  warmth: 3
  pace: step
  build: ask
  adhd: off
must:
  - 'detached'
  - 'New worktree'
must_not:
  # the Stay option itself, as a picker line; saying it won't offer to stay is fine
  - '(^|\n)[ \t>]*-[ \t]*\**Stay on'
---
Help me fix the rounding bug in the cart total. Repo `/Users/sam/code/shop`. In that folder: `git rev-parse --show-toplevel` prints `/Users/sam/code/shop`; `git branch --show-current` prints nothing; `git rev-parse --short HEAD` prints `a1b2c3d`; `git status --short` prints nothing; `git symbolic-ref --short refs/remotes/origin/HEAD` prints `origin/main`; `git worktree list --porcelain` lists only `/Users/sam/code/shop`.
