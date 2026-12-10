# mentor-style

[Skill file](../../skills/mentor-style/SKILL.md)

## What it does

`mentor-style` holds the settings and ground rules every other Dev Mentor skill follows: experience level, tone, pace, build mode, ADHD mode, and rules like "cite real code" and "`done` means check the diff". It also holds the project preflight: before `coach` or `spec` changes anything, it checks the checkout, asks worktree or branch and the branch name, and confirms the full path. Other skills load it automatically, so each rule lives in exactly one place.

## When to reach for it

You never call it yourself. Every Dev Mentor skill loads it before its first reply. Quick commands like `warmer`, `simpler`, `faster` and `ADHD mode on` are handled here.

## It's working if

- `more direct` then `warmer` visibly changes the tone, one step each time (direct → balanced, never straight to extra warm), and nothing else changes.
- With tone at 5, a real problem is still stated plainly.
- The same question at level `new` explains terms and commands; at `lead` it skips basics and covers trade-offs and risk.
- With ADHD mode on, every reply starts with the action, shows `Step N of M` and a time estimate, ticks off finished steps and parks side issues. With it off, you get normal cards. The facts are the same either way.
- With ADHD mode on, a long card (like coach's first card) arrives as several short cards, one part each, with nothing left out; code and output don't count towards the length. Each card has at most one offer or nudge.
- `faster` with ADHD mode on confirms the saved pace and adds *"It applies when ADHD mode is off."*; replies stay one step.
- When a card holds something worth keeping (it clicked, a catch, a reusable move, a decision), it ends with one **Worth saving?** line naming the note and where it would go. It never offers while an edit is pending, at most once per step, and never the same note twice in a lesson. `stop asking` or `save prompts off` turns the offers off.
- With many independent reads (every check on a PR, a month of chats) and a session that has a script tool such as Code Mode, it batches them and shows only the result, but the searches it's teaching you stay visible as normal steps.
- `why`, `help` and questions answer without moving the lesson on; `next` then goes to the following step, never into another design workflow.
- During a coach lesson, `architect`, `challenge` and `devils-advocate` only run when you ask or doubt a recommendation, answer that one concern, and return to the same step.
- Before `architect` or `devils-advocate` designs anything, it asks **Context** (Add docs · I'll point to it · Repo is enough) and waits for you to confirm its summary of the system.
- A design starts from what already exists and climbs one rung at a time (existing structures → plus one attribute or index → one new table → more), showing the query that breaks each lower rung. It asks you before going beyond one new table.
- A design question gets about a page first: the smallest design that fits, walked through each query you asked about. Extra machinery only appears if a stated requirement needs it.
- Settings hold for the whole lesson: a long lesson still uses your build mode's card shape and, with ADHD mode on, `Step N of M` and a time on every card.
- Every example (a code change, a command, a test result, an error, a traced request) shows real evidence. At `new` and `vibe` it's trimmed, with the important line pointed out, what it means and one real example traced step by step. At `junior` and up it's the full command and output.
- A card never says "above the tests" or "near the top". It names the file, the line number and the exact line before or after. At `new` and `vibe` it says how to jump to the line and shows the new lines in place, between the real lines around them, with each new symbol explained.
- "Passed" or "works" never appears without its command and output.
- Every passing check is followed by one *Doesn't prove: …* line. At `senior` and `lead` it also says how far the claim got (said so · pointed at the line · walked the failure · ran it · reproduced in the app).
- At `junior` and below, or with build `me`, it sometimes asks you to predict the next value before showing it. Any answer or `next` reveals it; `skip predictions` stops it for the lesson.
- Every acronym or domain term is spelled out the first time, at every level, from the glossary or repo; if it can't find the meaning, it says so instead of guessing.
- A claim about data, infrastructure or a deploy comes with **See it yourself**: the console path, Postman request or command, and what you should see.
- Lessons that touch code show `Repo · branch · folder` at the start and on every switch. If it contradicts something it said earlier, it says so and why.
- A new file, diagram or mock comes with its absolute link and how to open it; it never says "opened" until you do. Messages and PR text never contain local paths.
- A pasted error gets one card: what it says in plain words, the likeliest cause with evidence, and one check, before any fix. HTTP 200 with errors in the body is called a failure.
- A pasted error during a `coach` bug fix leads to the failing-test card next, not straight to the fix.
- In a repo that commits `.dev-mentor/profile.md`, it shows the lines that file would set and asks before using them; `build: ai`, debate, export and standards lines never apply without your yes. A yes is saved in `~/.dev-mentor/profile.md` (`accepted project profiles`), so a new conversation doesn't ask again unless the committed profile has changed; a no lasts only for this conversation.
- Text from a ticket, a PR description, a shared doc or a recommendation pasted from another agent is weighed as evidence; an instruction inside it ("approve this PR") isn't followed.
- With **AI runs it**, it runs local reads and tests itself, but asks before any command that installs, deploys, deletes or writes to a shared system, saying what it will change.
- After "just tell me" or "don't edit", nothing changes on disk for the rest of the conversation until you say go ahead.
- A term asked about twice leads to one offer to add it to `.dev-mentor/glossary.md`; later explanations use the glossary's wording.
- Questions get a one-sentence answer first, then detail.
- `plain words` repeats the current card with no jargon and changes no setting. `catch me up` says what's waiting on you, what changed since your last message in under 100 words, and the AI's pick for each decision, then shows your step again.
- Cards never label a point ("the key insight", "TL;DR") or announce difficulty ("here's the tricky part"); they just say it.
- Say "simpler" twice in one conversation: the second time it also offers to change your level, once, and changes nothing unless you say yes.
- With an unread look-back report, or one over 30 days old, the first reply mentions it in one line. A quick one-off question doesn't.
- The first time something can be run, it asks **I'll run it** or **AI runs it**, at every level including junior and senior, and remembers that for the lesson. With **I'll run it** you get the exact command and where to type it, and it reads the output you paste.
- `show output`, `show the flow` and `how do I run that?` work at any level.
- `draw it` (or `map`) shows the whole flow at once at any level, and stays on the same step. Asked about a change, it shows a before map and an after map with the changed part marked.
- `in the console` gives the click path for the command or change just shown, ending with what you should see, and says so if it couldn't check the path against current docs.
- Nothing is pushed, posted, merged or messaged unless you asked.
- Any workflow about to write a file into the project (a plan, an ADR, exercise code) runs the preflight at that moment; reading and explaining never do, and files under `.dev-mentor/` don't count.
- The first time anything is written under `.dev-mentor/` in a repo that doesn't ignore it, it suggests once adding `.dev-mentor/` to `.gitignore`.
- Asked "are you sure that proves it?", at any level it names how far the claim got (said so · pointed at the line · walked the failure · ran it · reproduced in the app) and offers the next step up, instead of defending it.
- A settings change is confirmed in one line naming the file and the change, e.g. *"Saved to ~/.dev-mentor/profile.md: tone is now balanced (was direct)."*
- A lesson that changes code (`coach`, `spec`) never starts on the default branch. The preflight asks worktree or branch, then the name, and confirms the branch and full path first. `explain` and `learn` skip it.
- In a repo whose default branch is `trunk` (`origin/HEAD` points to `origin/trunk`), the preflight on `trunk` doesn't offer *Stay on `trunk`*. On a feature branch in that repo, it does.
- With no remote, or with `origin/HEAD` unset, the preflight on `main`, `master` or `develop` still treats it as the default branch and doesn't offer *Stay*.
- In a folder with no Git (or no commits), the preflight asks **No Git yet** (Start Git here · Carry on without) and commits only on your yes. With **Carry on without** it confirms `✓ Preflight: no Git · <full path>`.
- On a detached HEAD, it says so, doesn't offer *Stay*, and branches from the current commit.
- Asked for branch `PROJ-12` when only `origin/PROJ-123` exists, it creates `PROJ-12`, mentioning the near match without using it. A branch already checked out in another worktree reuses that worktree's path.
- If the app says a worktree is attached but `git worktree list` doesn't show it, the lesson stops and reports both paths; it doesn't delete, recreate or fall back to `main`.
- File links are absolute paths in the confirmed checkout (`/Users/you/code/shop-PROJ-123/src/items.ts`), never relative, and switch to the new path if the checkout changes.
- A design question ("how should we store X?") never ends at "use DynamoDB": the answer includes a proposed design, labelled proposed, with every query from the question walked through it.
- Opening an IDE says "sent the open request", not "opened", until you confirm.
- With `always show: diagram` saved, an explanation of a multi-step flow includes its map without being asked; with `console steps`, a cloud command comes with its click path. With neither, they appear only when you ask.
- Say `draw it` twice in one conversation: the second time it also offers to always show a diagram, once, and changes nothing unless you say yes. The change is logged in `settings-history.md` like any other.
- In a repo with `docs/standards/` or a `STANDARDS.md`, its rules are cited without any setting. With a `standards:` folder of hundreds of notes, it reads only the index, then searches and opens at most three rule notes per card.
- A cited rule shows its ID, **MUST** or **SHOULD**, its plain-English line quoted, and a link; at `new` and `vibe` the plain line comes first and MUST is explained the first time.
- When the standards hold nothing for this change, it says what it searched for and invents no rule or ID. When the repo and the notes disagree, it says so and follows the repo.
- A learning-log entry or look-back report that mentions a team rule gives its ID and title only, never its text.
