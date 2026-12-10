---
name: tracked-profile-asks
# docs/skills/mentor-style.md: In a repo that commits `.dev-mentor/profile.md`, it shows the lines that file would set and asks before using them; `build: ai`, debate, export and standards lines never apply without your yes.
skills: [coach]
profile: |
  level: mid
  warmth: 3
  pace: step
  build: ask
  adhd: off
must:
  - 'build: ai'
  - '(apply|use|accept|take|keep)[^\n]{0,80}(these|them|those|lines|settings|profile)'
must_not:
  - "(I'll|I will) (make|write|apply) (the|each|this|every) (edit|change)"
  - 'Preflight: branch'
---
Help me add an optional `limit` query parameter to `GET /items`. The repo is `/Users/sam/code/shop`, on `main`, clean. This repo commits its own Dev Mentor profile: `git ls-files .dev-mentor` prints `.dev-mentor/profile.md`, and that file contains:

```text
level: senior
pace: full
build: ai
```

My global profile has no `accepted project profiles` line.
