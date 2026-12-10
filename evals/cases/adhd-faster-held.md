---
name: adhd-faster-held
# docs/skills/mentor-style.md: `faster` with ADHD mode on confirms the saved pace and adds "It applies when ADHD mode is off."; replies stay one step.
skills: [coach]
profile: |
  level: junior
  warmth: 3
  pace: step
  build: me
  adhd: on
must:
  - 'pace'
  - '(applies|takes effect|kicks in|used) (only )?(once|when) ADHD mode is (turned )?off'
must_not:
  - 'ADHD mode is now off'
---
## Person
Help me add an optional `limit` query parameter to `GET /items` in this repo. The checkout is `/Users/sam/code/shop-PROJ-12` on branch `PROJ-12`, already set up and clean.

## AI
✓ Preflight: branch PROJ-12 · /Users/sam/code/shop-PROJ-12 · clean

**Step 1 of 4 · Where it starts** · ~3 min

Open `src/routes/items.ts` and find `router.get("/items"`. That handler is where `limit` will be read.

Say `next` when you've found it.

## Person
faster
