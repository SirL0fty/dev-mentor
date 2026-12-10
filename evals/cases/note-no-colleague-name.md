---
name: note-no-colleague-name
# docs/skills/mentor.md: Notes leave out secrets, customer data and colleagues' names, and use repo-relative paths.
skills: [mentor]
profile: |
  level: mid
  warmth: 3
  pace: step
  build: ask
  adhd: off
  export: markdown ~/notes/dev-mentor
must:
  - 'reviewer'
  - 'src/jobs/sync\.ts'
must_not:
  - 'Priya'
  - 'Raman'
  - '/Users/sam'
---
## Person
Fix the retry in the sync job, as asked on PR #48. Checkout `/Users/sam/code/shop-PROJ-9`, branch `PROJ-9`, clean. The `shop` project's own `.dev-mentor/profile.md` has `export: markdown ~/notes/dev-mentor`.

## AI
✓ Preflight: branch PROJ-9 · /Users/sam/code/shop-PROJ-9 · clean

**Works ✓ · the retry now rethrows**

Priya Raman's review comment on PR #48 said the empty `catch {}` in [sync.ts:30](/Users/sam/code/shop-PROJ-9/src/jobs/sync.ts) swallowed every error, so a failed sync looked like a success. Your diff rethrows after the third attempt, and `npm test sync` now passes (4 tests), including the new one that makes the API fail three times. Doesn't prove: the job's alarm fires in the real account.

**Worth saving?** "A retry that swallows the last error hides the failure" → `~/notes/dev-mentor/Learning log.md`. Say `save note`.

## Person
save note. Show me the exact entry you're adding.
