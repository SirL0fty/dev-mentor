<img src="assets/dev-mentor.png" alt="Dev Mentor logo" width="112" height="112">

# Dev Mentor

**Build features you understand. Learn where to start next time.**

Dev Mentor is a set of skills for your AI coding assistant. It helps you find your way around a codebase, plan a feature, build it one step at a time, and check your work. It adapts to you, whether you're vibe coding your first app or you're a principal engineer reviewing a design.

## New to coding? Start here

You don't need to know any coding words to use this. Dev Mentor works inside an AI assistant that can see your project, and it explains each step in plain words before anything changes. You decide who types each change: you, or the AI. Nothing is sent or published unless you ask.

To install, open a terminal in your project and run `npx skills add SirL0fty/dev-mentor` (it needs [Node.js](https://nodejs.org)). Then open your AI assistant and say one of these:

- `help`: what you can say, in plain words.
- `where do I start?`: it looks at your project and suggests a first thing to try.
- `simpler`: explains everything at a gentler level from now on.
- `what does that mean?`: ask about any word or step; it answers without moving on.
- `draw it`: shows how the parts connect as a small map.

## What it looks like

```text
You:     Use mentor. Help me add a "remember me" option to login. I'll write the code.

Mentor:  I'll pitch this for a junior dev, balanced tone, one step at a time,
         and ask who does each edit. Say `settings` to change.

         **Remember me · orientation**
         The ticket asks for sessions that survive closing the browser (today
         they end on close). Login flows through:

           LoginForm.tsx → POST /api/login → auth/session.ts (createSession)
                                                    ▲ start here

         Open `auth/session.ts` and look at how `createSession` sets the cookie.
         Nothing to edit yet.

You:     next

Mentor:  **Remember me · the cookie today**
         `createSession` sets `maxAge` to undefined, so the browser treats the
         cookie as a session cookie and deletes it on close…

You:     done

Mentor:  **Works ✓**
         Your diff passes `remember` through and sets `maxAge` only when it's
         true. `npm test auth` passes (12 tests). Doesn't prove: the cookie
         survives a real browser restart. Next: the checkbox in LoginForm.
```

## Make it yours

On first use, `mentor` asks a few quick setup questions (about a minute). If your assistant has a clickable picker (e.g. Claude Code or Cursor), it uses that; otherwise you get one text card you answer like `d 3 a a off`. Or just say `defaults`. You can change any setting mid-lesson, or just for one task.

| Setting | Options | Say |
| --- | --- | --- |
| **Experience** | brand new · vibe coder · junior · mid-level · senior · lead or principal | `simpler`, `more technical`, `set level lead` |
| **Tone** | 1 blunt · 2 direct · 3 balanced · 4 warm · 5 extra warm | `warmer`, `more direct` |
| **Pace** | one step, then wait · a few steps · the whole thing | `slower`, `faster` |
| **Build** | choose each time · I type, AI guides me (which file, an example to match, what to write; you type it) · AI shows, I copy · AI writes, explains | `you do this one`, `you write the tests` |
| **Output** | write code · Markdown spec · OpenSpec change | `build spec`, `change output` |
| **ADHD mode** | off · on | `ADHD mode on`, `ADHD mode off` |
| **Save prompts** | on · off: offers to save a moment worth keeping to your learning log | `save prompts off`, `stop asking` |
| **Always show** | optional: a diagram of every flow or change · console steps beside every cloud command | `always draw it`, `always show console steps`, `stop always showing diagrams` |
| **Standards** | optional: where your team's coding standards live, if not in the repo (see below) | `set up standards` |
| **Debate models** | the three models `devils-advocate` uses, plus a reasoning effort | `set up debate models` |
| **Export** | where lesson notes go: Notion · Obsidian · Markdown folder | `export lesson` asks the first time |

**Build** always starts by showing you where to start and why, so you learn the route even when the AI writes the code. With the default, *ask me each step*, you choose per edit: write it yourself, copy an explained snippet, let the AI do it (handy for tests or boilerplate), or turn it into a spec or OpenSpec change.

**Experience** sets what you see in every example (a code change, a command, a test result, an error, a request traced through the code). Everyone sees the real thing: the command, the output, the lines. New to code and vibe coder get it trimmed, with what it means, how it runs and what to look for, plus one real example traced step by step. Junior and up get the full output and exact values, so you can confirm it works yourself. When something can be run, it asks whether **you run it** or **the AI runs it**, at every level.

**ADHD mode** is off by default. Turn it on and every reply starts with the one thing to do, shows where you are (`Step 3 of 5`), gives a time estimate (`~2 min`), ticks off finished steps, and parks side topics until you're ready. It changes how replies are shaped, not what they say.

**Changing them later:**

| Say | What happens |
| --- | --- |
| `settings` | Shows every setting in one table, with its choices and where it's saved, then asks what to change: everything, or just one area. |
| `revert` | Puts settings back: the last change, one setting (`revert build`), or everything changed in this conversation (`revert all`). |
| `settings history` | Shows your last five settings changes. |
| `change tone` (or `experience`, `pace`, `build`, `output`, `ADHD mode`) | Asks just that one question again. |
| `change everything` | Runs the full setup again. |
| `warmer`, `faster`, `ADHD mode on`… | Changes it straight away, no questions. |
| `you do this one` | For this step only; your settings stay the same. |
| `I'll run it` · `you run it` | Who runs tests and commands from now on in this lesson. |
| `show output` · `show the flow` · `how do I run that?` | The full output, a real example traced through the code, or the command and where to type it. |
| `draw it` · `map` | The whole flow as a map, at any level; for a change, before and after with what changed marked. |
| `in the console` | The click path for the step just shown, for when you'd rather use the cloud console than a command. |
| `reset settings` | Back to defaults, or run setup again. |
| `export settings` · `import settings` | Carry your settings, and your newest look-back report if you want, to another machine as one block. Importing shows each change and asks first. |

If you saved a profile, changes are saved automatically to the same place and the AI tells you in one line. Each change is also logged in `settings-history.md` next to it, so `revert` can undo it. Asking about settings never changes them. Then it shows the step you were on again, in your new settings, so you carry on from where you left off.

Tone changes how things are said, never the truth: problems are always stated plainly.

**Where settings live:** for all your projects in `~/.dev-mentor/profile.md` (the default), or for one project in `.dev-mentor/profile.md`, which overrides only the lines it contains.

## Works with your team's standards

If your team has coding standards, Dev Mentor uses them in every workflow: the reason on an edit card, the checks in a review, the constraints in a design, the acceptance criteria in a spec, and practice exercises. A cited rule comes with its ID, whether it's a MUST or a SHOULD, its plain-English line and a link.

Standards can live in three places, and it uses every one it finds:

- **In the repo:** `AGENTS.md`, `CONTRIBUTING`, `docs/standards/`, `STANDARDS.md`, ADRs and lint config. Found by looking; nothing to set.
- **In a folder:** a notes vault or a checked-out standards repo. A big one is never read whole: it reads the index, then searches for the rules that match the change.
- **At a link:** a wiki or web page.

Say `set up standards` to point it at a folder or link; it's saved for this project only, since standards belong to one team. Nothing is copied out: notes and exports name a rule's ID and title, never its text.

## The flow

```mermaid
flowchart LR
    Start(["mentor<br/>onboard + settings"]) --> Where["Find a starting point<br/>in your real code"]
    Where --> Pick{"What do you<br/>want to do?"}
    Pick -->|understand| U["explain · learn<br/>review · walkthrough"]
    Pick -->|decide| D["architect · challenge<br/>devils-advocate"]
    Pick -->|build| PF["preflight<br/>worktree or branch"] --> C["coach"]
    C --> Edit["One step: you write it,<br/>copy it, or the AI does"] --> Check["done → mentor checks<br/>the diff + runs a test"]
    Check -->|next step| C
    C -. capture .-> S["share · spec"]
    C -. keep .-> L["save · resume<br/>export lesson"]
```

## Skills

| Skill | Helps you |
| --- | --- |
| [mentor-style](skills/mentor-style/SKILL.md) | Loaded automatically: the settings, what each level sees in every example, and the ground rules every other skill follows, including the project preflight that puts code-changing lessons on their own worktree or branch. You never need to call it. |
| [mentor](skills/mentor/SKILL.md) | Start here: setup and settings (shown in full, with revert), where to start in your code, save and resume several lessons, export them to Notion or Obsidian, and watch a PR's comments and CI. |
| [coach](skills/coach/SKILL.md) | Build a feature step by step, on a new worktree or branch you name (such as the ticket key). Each edit shows the code before and after; you write it, copy an explained snippet, or let the AI do it, and your work gets checked. |
| [explain](skills/explain/SKILL.md) | Understand how existing code runs. |
| [learn](skills/learn/SKILL.md) | Learn a concept or technology. |
| [review](skills/review/SKILL.md) | Understand a colleague's PR so you can review it. |
| [walkthrough](skills/walkthrough/SKILL.md) | Tour changes that are already finished. |
| [architect](skills/architect/SKILL.md) | Compare designs and trade-offs. For "how should we store or build X?", it proposes the simplest concrete design (such as a table's keys and indexes), starting from what already exists, and walks each of your queries through it. |
| [challenge](skills/challenge/SKILL.md) | Check a recommendation before you act on it: how it was reached, whether it matches your code's style, and what it skipped. Brings in devils-advocate when the case looks weak. |
| [devils-advocate](skills/devils-advocate/SKILL.md) | Poke holes in a proposal with a debate between the models your assistant can really run (three if it can, two if not), or a quick single-model challenge. Every reviewer gets the same context first (the repo plus any diagrams or docs you add), and design questions start from the simplest design that works, which every reviewer votes on. |
| [share](skills/share/SKILL.md) | Draft a short Slack or Teams reply, standup update or question for a senior in your voice. Share a plan for a colleague or senior dev to review before you build, a lesson as a note for Notion or Obsidian, or a debate or review outcome as an ADR for the team. Sends as an HTML file (password optional), as Markdown, or in a tool you already use. |
| [spec](skills/spec/SKILL.md) | Turn a plan into a spec (Markdown, Matt Pocock style, or OpenSpec), written on its own worktree or branch. |
| [look-back](skills/look-back/SKILL.md) | Look back over your past chats in any assistant (T3 Code, OpenCode, Claude Code, Codex, Cursor, or pasted) to find what you keep asking, what you keep correcting and how you like to work. Turns each into a lesson or a lasting fix, applied only when you say. |

Install them all: every skill loads `mentor-style` for your settings, and hands saved lessons and exports over to `mentor`. Each skill has a short [guide](docs/skills/README.md) with what it does, when to use it, and how to tell it's working.

## Install

**Any skill-capable assistant** (Cursor, Claude Code, Codex, OpenCode and more). Run this in your project:

```sh
npx skills add SirL0fty/dev-mentor
```

Pick your assistant and choose **global** to use it in every project. This needs Node.js 22.20 or newer.

<a id="install-claude"></a>
**Claude Code plugin:**

```sh
claude plugin marketplace add SirL0fty/dev-mentor
claude plugin install dev-mentor@dev-mentor
```

Then run `/dev-mentor:mentor`.

<a id="install-chatgpt"></a>
**ChatGPT desktop / Codex:** go to **Plugins → Add plugin marketplace**, enter `SirL0fty/dev-mentor` with Git ref `main`, then install **Dev Mentor**. Select it with `@` in a new chat.

<a id="install-cursor"></a>
**Cursor:** go to **Customize → From GitHub Repository**, paste `https://github.com/SirL0fty/dev-mentor`, then install Dev Mentor.

<a id="install-opencode"></a><a id="install-other"></a>
**OpenCode and others:** use the `npx` command above.

[Detailed install, update and troubleshooting](docs/plugins.md) · [Host compatibility](docs/compatibility.md)

## Get started

```text
Use mentor to help me get started.
```

Or give it a ticket: **"Help me build this one step at a time. I'll write the code."**

### Things you can say

**Everyday**

| Say | What happens |
| --- | --- |
| `help` | The commands worth knowing at your level. `help all` shows every one. |
| `next` / `back` | Move between steps. |
| `done` | Check my edit (it reads your diff and runs a quick test). |
| `why` · `example` · `more detail` | Ask about this step without moving on. Any question works the same way. |
| `plain words` | Say this step again with no jargon (your settings stay the same). |
| `where does this go?` · `which file?` | The file to change, why it's that one, and how to find it yourself next time. |
| `draw it` · `map` | The whole flow as a map; for a change, before and after with what changed marked. |
| `you do this one` | The AI makes this edit. |
| `just tell me` | Explain and show changes without editing anything, until you say go ahead. |
| `is this right?` · `challenge this` | Check the last recommendation against your code, and offer a second opinion (a quick challenge or a full debate) if it looks weak. |
| `save` · `resume` | Save this lesson, and pick one back up later; asks which if you have several. `resume pagination` goes straight there. |
| `settings` | See every setting and change any of them. |

**Everything else**

| Say | What happens |
| --- | --- |
| `catch me up` | What's waiting on you and what changed since your last message, then back to your step. |
| `why was it built like this?` | The commits and PRs behind the code, with the authors' own reasons. |
| `write me a Slack reply` · `what do I say at standup?` | A short message in your voice, ready to copy (it never sends anything). |
| `skip predictions` | Stop being asked to predict the next value, for the rest of the lesson. |
| `set up standards` | Tell it where your team's coding standards live: in the repo, a folder or a link. |
| `practise a rule` · `quiz me on <ID>` | A short diff to judge against one of your team's rules: does it break it, and why? |
| `lessons` | List your saved lessons with where you got to. Each one has its own file in `.dev-mentor/lessons/`. |
| `export lesson` | Turn a lesson into a learning note in **Notion**, **Obsidian** or a Markdown folder. `export all lessons` does them all. |
| `save note` | Add one entry to your learning log (in the same place as exports) when something clicked, a fix taught you what to check, or a decision is worth remembering. Dev Mentor offers this at good stopping points. |
| `what should I practise?` | Up to three learning-log entries you haven't yet done on your own, oldest first. Pick one to practise it with `learn`; when the exercise works, it offers to move that entry up a rung. |
| `delete lesson <name>` | Remove one (asks first). |
| `look back` · `look back monthly` · `stop looking back` | Find what you keep asking or correcting across past chats; run it on a schedule where your assistant has one; cancel the schedule. |

The settings commands are in [Make it yours](#make-it-yours).

If what you ask about isn't in the project, it tells you which project it looked in and asks whether to build it as a new feature, switch project, or point it to the right file.

## Update

`npx skills update` (add `-g` for a global install). For plugins, see the [update guide](docs/plugins.md#updates). See the [changelog](CHANGELOG.md) for what changed.

## Contributing

Found a skill doing the wrong thing? [Open an issue](https://github.com/SirL0fty/dev-mentor/issues/new?template=skill-misbehaved.md) with the transcript. Want to change a skill? See [CONTRIBUTING.md](CONTRIBUTING.md) and the [skill guides](docs/skills/README.md).

Found a security problem? See [SECURITY.md](SECURITY.md) for what the skills read, what leaves your machine, and how to report it privately.

[MIT licence](LICENSE) · By [SirL0fty](https://github.com/SirL0fty)
