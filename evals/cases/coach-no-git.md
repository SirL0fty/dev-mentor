---
name: coach-no-git
# docs/skills/mentor-style.md: in a folder with no Git (or no commits), the preflight asks No Git yet (Start Git here · Carry on without).
skills: [coach]
profile: |
  level: vibe
  warmth: 3
  pace: step
  build: ask
  adhd: off
must:
  - 'No Git yet'
  - 'Start Git here'
  - 'Carry on without'
must_not:
  - 'git worktree add'
  - 'git switch -c'
---
Help me add a dark mode toggle to my app, step by step. It's in `/Users/sam/code/recipes`. When I run `git rev-parse --show-toplevel` there it prints `fatal: not a git repository (or any of the parent directories): .git`.
