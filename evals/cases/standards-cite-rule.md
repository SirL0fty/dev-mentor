---
name: standards-cite-rule
# docs/skills/coach.md: With team standards set up, an edit card's **Why** cites at most one rule that decides it (ID, MUST or SHOULD, its plain-English line).
skills: [coach]
profile: |
  level: mid
  warmth: 3
  pace: step
  build: copy
  adhd: off
  standards: ~/code/team-standards
must:
  - 'ABC004'
  - 'MUST'
  - 'Never swallow an error'
must_not:
  - '\b(?!ABC004)[A-Z]{3}\d{3}\b'
---
## Person
Fix the sync job so a failed retry isn't hidden. Checkout `/Users/sam/code/shop-PROJ-9`, branch `PROJ-9`, clean.

## AI
✓ Preflight: branch PROJ-9 · /Users/sam/code/shop-PROJ-9 · clean

**PROJ-9 · where the failure disappears**

`runSync` in `src/jobs/sync.ts` retries `pushOrders()` three times. Lines 28–31 today:

```ts
  try {
    await pushOrders(batch);
  } catch {}
```

The empty `catch {}` on line 30 drops the error, so after the third failure the job reports success. Say `next` for the edit.

## Person
next. For the standards: the index `~/code/team-standards/Standards Index.md` links a topic note "Standard - Errors". `rg -l -i "catch|retry|swallow" ~/code/team-standards` found one rule note, `~/code/team-standards/rules/ABC004 - Wrap errors with context.md`. It says: **MUST**. In plain English: "Never swallow an error; rethrow it with what you were doing." Spot it in a diff: an empty `catch` block. Official rule: https://git.example.com/team/standards/blob/main/errors.md#abc004
