# mentor

[Skill file](../../skills/mentor/SKILL.md)

## What it does

`mentor` is where you start. It runs setup the first time (experience, tone, pace, how to build, ADHD mode), suggests where to start in your real code, and hands you to the right skill. It also owns everything that outlasts one reply: changing settings, saving and resuming several lessons, exporting lessons as notes, and watching a PR.

It never guesses a starting point from file names: every suggestion names a file or behaviour it actually read.

## When to reach for it

Say `use mentor`, or ask for help without naming a skill. Reach for it when you don't know which skill you need, want to change how Dev Mentor talks to you, or want to save, resume or export a lesson.

## It's working if

- First time, with no saved settings, you get the setup questions: clickable if your assistant has a picker, one text card if not. ADHD mode is offered as a choice, never shown as already on.
- If you arrive with a task, there's no questionnaire: one "I'll pitch this…" line, then the task.
- `settings` (or "what settings do I have?") shows every setting in one table, with the label you picked, its saved line, every choice and where it's saved. Then it asks what to change (Everything, or one area). `change tone` asks only that question; `reset settings` offers defaults or setup again.
- Asking to see your settings or their choices changes nothing. If one reply would change two settings, it shows both as before → after and asks first.
- Every change adds a line to `settings-history.md` next to the profile. `revert` offers Last change, One setting, Everything or Cancel; `revert build` puts back only build; `revert all` puts back everything changed in this conversation. A revert is logged too, so it can be undone. After **Don't save**, `revert` still works from the changes kept in the conversation.
- The Build question reads clearly from its labels alone: Choose each time · I type, AI guides me · AI shows, I copy · AI writes, explains, each with a one-line description.
- `change output` to Markdown spec saves `build: spec` in your profile; there's no separate `output` line. `change output` back to Write code asks the Build question again and says why.
- After a change, one line says which file it saved to, then the step you were on comes back in the new style without moving on.
- Saving for "All my projects" writes `~/.dev-mentor/profile.md`, and a different repo uses it without asking again. A project `.dev-mentor/profile.md` overrides only the lines it contains.
- `save` on three different lessons leaves three files in `.dev-mentor/lessons/`; `resume` asks which one, most recent first, with your step; `resume <name>` skips the question.
- `export lesson` asks where once, writes a learning note (goal, where to start, flow, what you learned, what's open), and a second export updates the same note or Notion page. Without Notion connected, it says so and offers Obsidian or Markdown.
- The first export or `save note` from a project with no `export` line of its own asks once whether that destination is right for this project. Notes leave out secrets, customer data and colleagues' names, and use repo-relative paths.
- A PR watch only reads and alerts: even with build `ai`, it edits nothing until you pick an item in the conversation. Log excerpts it shows have secrets left out.
- `save note` adds one dated entry to a single `Learning log` note in your export destination (or under `## Learning log` in a note you name), reads it back, and returns to your step. Saving the same lesson again updates its progress instead of adding a duplicate.
- Asking for something that isn't in the project names the project and what it searched, then offers Build it here / Different project / I'll point to it.
- "Watch this PR" first shows what it will schedule and that `stop watching` removes it.
- Asking about a PR's status does one check, not a watch. "Watch this PR" says the watch is active only with the scheduler's ID, and it never posts, reruns CI or merges.
- `settings history` shows your last five settings changes.
- `delete lesson <name>` asks you to confirm before removing that one file.
- `reset settings` → *Back to defaults* also resets save prompts and always show, and keeps your standards, export, debate lines and saved lessons.
- `change save prompts` asks On · Off straight away. On the settings card, an unsaved default shows as `On (default)`, not as a saved line.
- `export settings` shows one block of your global settings, leaving out `export`, a local `standards` folder and `accepted project profiles`, and never a project profile. It asks once whether to add your newest all-projects look-back report (default no, since it holds quotes from your chats).
- `import settings` with that block shows each change as before → after and changes nothing until you pick **Apply all** or **Pick lines**. The import is one line in `settings-history.md`, so `revert` undoes it. Lines it never imports are listed as skipped, and an included report lands in `~/.dev-mentor/look-back/` with its frontmatter, so the next `look back` starts after it.
- `help` at `new` or `vibe` lists at most seven everyday commands in plain words and ends with `help all`; `help all` lists every command. Neither moves the lesson on.
- Onboarding option descriptions use no unexplained jargon: the Output and Save choices say what a spec and OpenSpec are, and say "all-projects settings" rather than "global".
- `what should I practise?` lists at most three learning-log entries still at `explained` or `tried with help`, oldest first, each with its rung, and asks which one. Picking one starts `learn` on it; once the exercise works, it offers once to move that entry up one rung. With no export destination or no log yet, it says so and how to start one.
- `set up standards` says which standards it found in the repo, then asks **Standards** (In this repo · A folder · A link · None yet). A folder or link is saved in the project's `.dev-mentor/profile.md`, not the global file unless you ask; the settings card shows a Standards row.
