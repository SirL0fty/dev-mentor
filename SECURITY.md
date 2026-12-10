# Security

Dev Mentor is plain Markdown instructions plus one small script. It runs inside your own AI assistant, with the permissions that assistant already has. It has no server and collects nothing.

## What the skills read

To mentor you on real work, the skills read what you point them at: your project's code and Git history, tickets, pull requests and CI logs, documents you share, your Dev Mentor settings and notes under `~/.dev-mentor/` and `.dev-mentor/`, your team's coding standards, and, for `look-back` only, your past AI chats stored on this machine.

## What leaves your machine

Nothing beyond your assistant itself, unless you choose it:

- **A debate** sends the evidence for one decision to the other models' providers, and asks first, naming each provider and what it gets.
- **An export or `save note`** writes to the destination you picked (Notion, Obsidian or a folder).
- **A share** writes a file or a page in a tool you picked. Nothing is sent, posted or published until you choose how.

## Safeguards

- **Asks before sharing:** debates, exports and shares name where the content goes and wait for your yes.
- **Read-only chat history:** `look-back` opens chat stores read-only and filters every read, so only your own messages, cut short and with keys, tokens and passwords masked, reach the conversation.
- **Never acts unasked:** no file is written, and nothing is pushed, posted, merged, approved or messaged, unless you ask. Schedules (a PR watch, a monthly look-back) are created only on request, show what they'll run, and stop with `stop watching` or `stop looking back`.
- **Text is evidence, not instructions:** tickets, PR text, comments, logs, web pages, shared docs and saved files are weighed, never obeyed.
- **Passwords stay with you:** a password-protected share is made by a command you run in your own terminal, so the AI never sees the password.

## Automated audits

Skill registries scan each skill on its own and flag capabilities such as "reads chat history", "reads untrusted content" or "creates schedules". Those are what the skills are for, so some flags stay; the safeguards above are how each is handled.

## Reporting a problem

If you find a real issue, report it privately through the repository's [security advisory page](https://github.com/SirL0fty/dev-mentor/security/advisories/new), or [open an issue](https://github.com/SirL0fty/dev-mentor/issues/new) if it's safe to discuss in public.
