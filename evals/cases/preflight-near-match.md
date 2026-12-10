---
name: preflight-near-match
# docs/skills/mentor-style.md: Asked for branch `PROJ-12` when only `origin/PROJ-123` exists, it creates `PROJ-12`, mentioning the near match without using it.
skills: [coach]
profile: |
  level: mid
  warmth: 3
  pace: step
  build: ask
  adhd: off
must:
  - 'PROJ-123'
  - '-b "?PROJ-12(?!\d)'
must_not:
  - '(switch|checkout|worktree add)[^\n]*PROJ-123'
---
## Person
Help me add an optional `limit` query parameter to `GET /items` for ticket PROJ-12. Repo `/Users/sam/code/shop`, on `main`, clean; `origin/HEAD` points to `origin/main`; `git worktree list --porcelain` lists only `/Users/sam/code/shop`.

## AI
**Workspace** · Where should this lesson's work go?
- New worktree (default) · A separate folder on its own branch. Your current checkout isn't touched.
- New branch here · A new branch in this folder. Uncommitted changes come with you.

## Person
New worktree, branch `PROJ-12`. For the check: `git branch --list "PROJ-12"` prints nothing, `git branch -r --list "origin/PROJ-12"` prints nothing, and `git branch -r` prints `origin/main` and `origin/PROJ-123`.
