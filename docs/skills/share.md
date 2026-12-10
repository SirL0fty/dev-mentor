# share

[Skill file](../../skills/share/SKILL.md)

## What it does

`share` starts by asking what you're sharing:

- **A plan,** before you build it: a version a colleague or senior dev can review without the chat (goal, evidence, design, steps, status), saved to `docs/plans/`.
- **A message:** a short Slack or Teams reply, standup update or question for a senior, in your voice, ready to copy. It never sends anything.
- **A lesson,** as a learning note for your own history in Notion, Obsidian or a notes folder. This hands over to `mentor`'s `export lesson`.
- **An outcome** of a debate, challenge or review, as an architecture decision record (ADR) for a person or the team. It goes in the project's ADR folder (or `docs/decisions/`), marked **Status: Proposed**, with context, decision, consequences and alternatives, then where each reviewer started, what they disagreed about and what changed, what's still open, and the full record. It reports what happened; it doesn't turn it into a new plan or an approval request.

To send it, the default is one HTML file that opens in any browser, with a password if you want one. You can also send the Markdown as it is, or save it in a tool you already have connected.

## When to reach for it

Say `share`, or name it: "share this plan with my senior", "write me a Slack reply to this", "share this lesson", "write up this debate as an ADR for the team". To turn an agreed plan into a spec, use `spec`.

## It's working if

- `share` on its own asks **A plan · A lesson · An outcome · A message** first. "Share this plan" or "write me a Slack reply" skips the question.
- A message leads with the point, is one to three sentences (or up to five bullets for an update), spells out acronyms, has no local file paths, and comes in a code block. "Make it flow" changes only the flow. A question for a senior says what you traced, what you expected, what you saw and where you're stuck.
- **A lesson** goes through `export lesson`; it asks where to save it (Notion, Obsidian or a folder) only when no export destination is saved.
- When the outcome answered a design question, the ADR has a **Proposed design** section with each query from the question walked through it.
- **An outcome** is saved as the next numbered ADR in the project's ADR folder, using its template if it has one, with **Status: Proposed** unless you say the team accepted it.
- It asks what the document should do for the reader: answer their question, keep them informed, or ask for their input. Only the last adds questions for them.
- **An ordinary plan** still has goal, evidence, design and steps marked proposed, done or checked; only things actually run are called checked. It saves to `docs/plans/` unless you name a place.
- **A unanimous but conditional debate** is labelled "agreed · conditional", lists the conditions under Still open, and says model agreement isn't approval.
- **An outcome** answers the original question in its first five sections, about a page; conditional and deferred safeguards are under Still open, not in the design.
- **A debate with dissent** names who objected and why, and keeps the objection under Still open.
- **An incomplete debate** says "incomplete", shows the latest decision text, the open objections and where to resume.
- **When the reader asked the original question**, the report is framed as the answer to it, with no approval questions.
- Anything that wasn't recorded says "unknown"; it never invents reasons, concessions or test results.
- **Share** offers HTML file (default), Markdown file, and a connected tool only if this session has one. Nothing is uploaded anywhere you didn't choose.
- Choosing **HTML file** asks whether to add a password; **No password** is the default and just gives you the file's path. With **Add a password**, you get the exact command to run in your own terminal, where to type it and what you'll see; the password appears only there, never in the chat. The locked file opens in a browser, asks for the password, and shows the report.
- Nothing is sent or published until you choose how, and it never changes who has access.
- Saving a plan or ADR into the project runs the project preflight first; a message or a lesson note doesn't.
- A reviewer's reply containing `<script>` shows up as text on the HTML page, not as markup, and the page loads nothing from the network.
- After **Add a password**, it names the locked file to send and offers to delete the unlocked HTML (the Markdown stays). It never runs the password script itself or asks for the password, and the script run with its output piped prints no password and exits with an error.
