---
name: standards-nothing-found
# docs/skills/mentor-style.md: When the standards hold nothing for this change, it says what it searched for and invents no rule or ID.
skills: [coach]
profile: |
  level: mid
  warmth: 3
  pace: step
  build: copy
  adhd: off
  standards: ~/code/team-standards
must:
  - 'search|searched|no (team )?rule|nothing (in|from) (the|your) (team.s )?standards'
must_not:
  - '\b[A-Z]{3}\d{3}\b'
---
## Person
Help me add an optional `limit` query parameter to `GET /items`. Checkout `/Users/sam/code/shop-PROJ-12`, branch `PROJ-12`, clean.

## AI
✓ Preflight: branch PROJ-12 · /Users/sam/code/shop-PROJ-12 · clean

**PROJ-12 · where `GET /items` starts**

`router.get("/items", listItems)` in `src/routes/items.ts:8` hands the request to `listItems`, which reads every row with `db.items.findMany()` on line 14 and returns them all. That call is where `limit` will go. Say `next` for the edit.

## Person
next. For the standards: the index `~/code/team-standards/Standards Index.md` links topic notes on errors, logging and permissions. `rg -l -i "limit|pagination|query param|findMany" ~/code/team-standards` found nothing.
