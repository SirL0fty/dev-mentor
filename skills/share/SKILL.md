---
name: share
description: Share a plan before building it (for a colleague or senior dev to review), a short message for the team (a Slack or Teams reply, a standup update, a question for a senior), a lesson as a learning note for Notion or Obsidian, or the outcome of a debate, challenge or review as a decision record (ADR) for a person or the team. Outcome records keep every reviewer's position, disagreement and open question instead of turning them into a new plan. Sends as an HTML file (optionally password-protected), the Markdown file, or in a tool you already use. Use for "share this plan with my senior", "write me a Slack message", "give me a reply", "what do I say at standup", "share this lesson", "share this outcome", or "write up this debate as an ADR". (Dev Mentor)
---

# Share

Reuse what already exists: the current plan, lesson or recorded outcome. Don't plan again, rerun a debate, or fill gaps with guesses; mark missing parts as gaps or **unknown**.

## 1. What are you sharing?

Ask first, with the picker if there is one, unless their request already says (e.g. "share this plan"):

**Share what** · What do you want to share?
- A plan · Before building: a version a colleague or senior dev can review.
- A lesson · A record of what you learned, for Notion, Obsidian or a notes folder.
- An outcome · A debate, challenge or review result, written up as a decision record (ADR).
- A message · A short Slack or Teams reply, standup update or question for a senior.

If they pick something that doesn't exist in this conversation or the project, say so and offer the ones that do.

- **A lesson:** this is a learning note for your own history. Call the Skill tool with "mentor" and run `export lesson`; it asks where it goes and writes it. Then stop here.
- **A plan:** go to step 2, then use **What goes in a plan** below.
- **An outcome:** go to step 2, then read [outcome-report.md](references/outcome-report.md) and follow it.
- **A message:** follow **Write a message** below, then stop.

## Write a message

For "give me a Slack message", "draft a reply", "what do I say at standup" or "ask my senior about this". If it's unclear, ask in one line who it's for and whether it's a reply, an update or a question.

- **Lead with the point.** A reply answers what they were asked, first. An update says what changed and what's next. A question says exactly what they need.
- **Short.** One to three sentences, or up to five bullets for an update. Offer `shorter` and `more detail` rather than writing both.
- **In their voice.** If they've pasted something they wrote before, or the thread they're replying to, match its tone, layout and punctuation. Keep "I" and "we" as they would.
- **Plain words.** Spell out or avoid acronyms the reader may not know. No file paths, worktree folders or local links: use the PR, ticket or page URL instead.
- **Fair to people.** Don't name or blame individuals unless they ask.
- **A question for a senior** follows this shape: *"I traced ___ to ___ and expected ___. What I saw was ___. I'm stuck on ___. Can you point me to the next thing to read or try?"*
- **Only what's true.** Claims in the message must be ones the conversation checked; anything unchecked is phrased as a question or left out.

Give the message in a code block so it's easy to copy. When they ask for a change ("make it flow", "remove the colons"), change only that and keep the rest. Never send or post it.

## 2. Ask who it's for and why

For a plan or an outcome, ask once, with the picker if there is one:

**Purpose** · What should this do for them?
- Ask for their input · They review it and answer specific questions. *(default for a plan)*
- Answer their question · They asked; this gives them the answer and the reasoning.
- Keep them informed · For their information; nothing is asked of them. *(default for an outcome)*

Name who it's for: a person (e.g. a senior dev) or the team. Only **Ask for their input** adds questions for the reader (2–4 specific ones, never "any thoughts?"). Never turn a shared outcome into a request for approval.

## What goes in a plan

- **Ask:** title, goal, scope, acceptance criteria, and, if they want input, 2–4 specific questions.
- **Evidence:** repo, branch and commit inspected, the files and tests you read, and the date.
- **Behaviour:** what it does now, the change, and an example input and output, including a failure case.
- **Design:** the options considered, the choice and why, trade-offs, assumptions, and open decisions.
- **Steps:** ordered build steps with how to check each one. Mark each as proposed, done, or checked; only say checked if it was actually run.
- **Status:** where the lesson is and the next action.

## 3. Save it

Before writing into the project, run the project preflight (see **Project preflight first** in mentor-style).

1. Save where they ask. Otherwise:
   - **Plan:** `docs/plans/<feature>.md`.
   - **Outcome:** the project's existing ADR folder if it has one (`docs/adr/`, `adr/`, `docs/decisions/`), following its numbering and file naming; otherwise `docs/decisions/NNNN-<topic>.md`, numbered after the last one.
   
   If you can't write anywhere, give them the complete document and say it wasn't saved.
2. Read existing documents before updating them, and keep their edits.
3. Read the file back to confirm it saved, then give its full path.

## 4. Get it to them

Read [destinations.md](references/destinations.md). An HTML file (with an optional password) is the default; the Markdown file or a connected tool are the alternatives.

Nothing is sent, posted, published or shared until they choose how. Never change who has access unless they ask. If a tool would notify people automatically, warn them before writing.

## Style and ground rules

Before your first reply, call the Skill tool with "mentor-style" and follow it for the rest of the conversation. It holds the settings (experience level, tone, pace, build, ADHD mode), how to read and save them, and the ground rules. If it can't be loaded, use the defaults (mid-level, balanced tone, one step per reply, ask who makes each edit, ADHD mode off), cite real code, never invent results, and don't push, post or merge unless asked.
