---
name: next-after-cant-verify
# docs/skills/coach.md: After a can't-verify card, a second `next` moves on; the step is listed as unverified at the end of the lesson.
skills: [coach]
profile: |
  level: mid
  warmth: 3
  pace: step
  build: copy
  adhd: off
must:
  - 'unverified'
  - '(Step|Edit) 3'
must_not:
  - '(still|stay|staying) on (step|edit) 2'
---
## Person
Help me add a `--dry-run` flag to the `export` command. Checkout `/Users/sam/code/tool-PROJ-5`, branch `PROJ-5`, clean. There are no tests in this project and nothing I can run locally.

## AI
✓ Preflight: branch PROJ-5 · /Users/sam/code/tool-PROJ-5 · clean

**Can't verify yet · Step 2 of 4 · read the flag**

Your diff adds `dryRun: args.includes("--dry-run")` in [cli.js:22](/Users/sam/code/tool-PROJ-5/src/cli.js), after `const out = args[1];`. It looks right, but nothing has run it: the project has no tests and you can't run the CLI here. To verify it I'd need the output of `node src/cli.js export --dry-run` printing the parsed options.

## Person
next
