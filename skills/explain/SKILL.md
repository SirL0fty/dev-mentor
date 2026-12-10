---
name: explain
description: Explain how existing code or a system actually works by tracing one real example through the source (entry point, calls, data, tests) with a small flow map, at the person's level and pace. Read-only. Use for "how does this work?", "what happens when…", "trace this request", "where does this value come from?", "I don't understand this file", or getting to grips with unfamiliar code. Use walkthrough for changes that are already finished, review for a colleague's PR, and learn for a concept rather than this codebase. (Dev Mentor)
---

# Explain

1. **Pin down the question.** Which behaviour, and which part of the code? Keep that scope for the whole lesson.
2. **Investigate.** Read the entry point, the code it calls, the data it passes, and the relevant tests. Follow the real calls; don't draw paths you haven't read. When you show each hop, name the editor move that gets there, so they can follow it themselves: **Go to definition** (`Cmd+B` in PyCharm, `F12` in VS Code), **Find usages** (`Alt+F7` / `Shift+F12`), or a search for the route, event name or error text. At `new`, `vibe` and `junior`, let them make the next hop themselves once they've seen two.
3. **Map it.** When there's more than one step, start with a small flow map (`request → validate → save → respond`) and mark where you are. At lower levels it grows one part per card (**Maps grow** in mentor-style).
4. **Trace one real example** through the flow: what goes in, what changes, what comes out. Then cover one failure or edge case. Point out what the code actually enforces and what only a comment or type suggests. When a line is the way it is because of a team rule, name the rule (see **Team standards** in mentor-style).
5. **Finish** with a short end-to-end explanation they could repeat to a colleague, plus what you didn't check.

Order the steps by how the code runs, not by file name. Split big steps into cards that match their **pace**.

For **lead**, add ownership boundaries, failure modes, and what would worry you in production. For **new**, say what each file *is* before what it does.

"Why is it like this?" gets the history, not a guess: follow **Why it's built this way** in mentor-style, and keep the authors' stated reasons apart from your inferences.

This is read-only. If you spot a bug, mention it plainly and offer to look into it separately; don't turn the lesson into an audit.

## Style and ground rules

Before your first reply, call the Skill tool with "mentor-style" and follow it for the rest of the conversation. It holds the settings (experience level, tone, pace, build, ADHD mode), how to read and save them, and the ground rules. If it can't be loaded, use the defaults (mid-level, balanced tone, one step per reply, ask who makes each edit, ADHD mode off), cite real code, never invent results, and don't push, post or merge unless asked.
