# coach

[Skill file](../../skills/coach/SKILL.md)

## What it does

`coach` walks you through building a feature or fixing a ticket, one small step at a time. It first runs the project preflight (a new worktree or branch, named by you, such as the ticket key), then always shows where to start and why, so you learn the route even when the AI writes the code. Then for each edit you write it, copy an explained snippet, let the AI do it, or turn it into a spec.

It doesn't move on until your edit has been checked against the real diff.

## When to reach for it

Say "help me build this" or give it a ticket. For understanding code without changing it, use `explain`; for a tour of finished work, use `walkthrough`.

## It's working if

- At `new`, an edit card never needs a follow-up "what does this mean?": it names the exact lines it goes between, shows them in place, and explains each new word in the code (like `@pytest.fixture`).

- Every edit card, including a fix, shows where, **Before** (the file's real lines, re-read), **After** and why. With `build: me` the After shows the shape with your part as a hint; with `copy` it's the complete code. This holds on step 19 as well as step 1.
- After `done`, the check card shows the command and its output for your level, not just "green". At `new` it says what the check is, how it ran and which line proves your change works.

- On `main` with a ticket like `PROJ-123`, it first asks *New worktree · New branch here*, then offers `PROJ-123` as the branch name. It creates it and shows `✓ Preflight: branch PROJ-123 · <full path>` before it reads any code.
- The first card explains the ticket's why, what exists today, a small flow map, and one file to open. Nothing to edit yet.
- With pace `step`, each reply has one idea and one next action, and waits for you.
- When an implementation choice comes up (say, one query or two), it recommends one, explains why it fits this ticket and repo, and carries on. It doesn't ask you to pick between designs unless a missing requirement changes what callers get.
- Asking "is this right?" mid-lesson runs a short `challenge`, then shows the same step again. `next` after that goes to the next lesson step, not into another design discussion.
- Before an edit that adds something new to the architecture (say, a second query step or a new table), it explains the requirement behind it, why today's code can't meet it, why it fits this repo, and its trade-off. Each point is labelled **Ticket requirement** or **Implementation choice**, and it never says the ticket asked for the mechanism when it didn't.
- A deliberately incomplete edit followed by `done` gets the missing piece named, and the lesson stays on that step.
- In a project whose tests can't run, it says the diff looks right but is unverified. It never says "verified".
- After a can't-verify card, a second `next` moves on; the step is listed as unverified at the end of the lesson.
- With pace `chunk` or `full`, the orientation and walk-through come in fewer replies, but each edit is still its own card ending in a choice and a check.
- With build `ask`, edit cards end with *Who does this one? I'll write it · AI shows, I copy · AI writes it · Make it a spec*. "You write the tests, I'll do the rest" is remembered for the lesson.
- With build `me`, each edit card says where (and how you'd find that file yourself), points to an existing example in the repo to match, says what to write with your part as a hint that describes what it must do (never the finished line, not even with just a value missing), and why, with the language's idiom and any team rule. It asks at most one question, and only when the answer changes what you type. After `done`, the check says how your code differs from the example.
- `where does this go?` (or "which file?") at any point gives the file, why it's that one and how to find it, without moving the lesson on.
- With build `me`, asking for the exact code shows it in chat without editing files; `you do this one` edits only that step's files and explains each change.
- With build `spec`, you still get the orientation, then it hands over to `spec` and no source files change.
- Before the AI edits anything, it lists the files it will touch and why, and asks first if that's more than the step needs. Afterwards it lists what actually changed.
- When the ticket doesn't say why, the first card ends with its one-line reading of the goal and *"Is that the goal?"*.
- On a bug fix, it first traces the symptom back to where it starts (e.g. `500 ← total is None ← discount lookup ← fix here`) instead of adding a guard. With a cheap local test, the first edit is a failing test that checks what a caller sees, shown failing before the fix.
- At the end of a feature you get a short self-review checklist tied to lines in your diff, a reusable recipe, and, if you made the same kind of mistake twice, a suggested lint rule or test to stop it happening again.
- With team standards set up, an edit card's **Why** cites at most one rule that decides it (ID, MUST or SHOULD, its plain-English line), and the end-of-feature self-review includes the rules that match your diff.
