# Contributing

Thanks for helping. The rules for changing skills are in [AGENTS.md](AGENTS.md), which AI assistants read automatically. The skills are just Markdown; the only tooling is a check script and changesets for releases, run with [Bun](https://bun.sh).

## Layout

```text
skills/<name>/SKILL.md          one skill, self-contained
skills/<name>/references/       only for long, rarely needed detail
skills/<name>/agents/openai.yaml  display name for Codex / ChatGPT
docs/skills/<name>.md           guide per skill, ending in "It's working if"
scripts/check.mjs               repo checks (CI runs this)
scripts/behaviour.mjs           behaviour checks against a model (run by hand)
evals/cases/<name>.md           one behaviour case each
scripts/triggers.mjs            trigger checks: which skill a description picks (run by hand)
evals/triggers.yaml             trigger cases
scripts/sync-version.mjs        copies the version into the plugin manifests
scripts/link-skills.sh          live-test your checkout in your assistant
scripts/install-check.sh        link and unlink every skill in a throwaway HOME (CI runs this)
.changeset/                     pending release notes
```

Settings and ground rules live only in `skills/mentor-style/SKILL.md`. Every other skill ends with a short **Style and ground rules** section that calls the Skill tool with "mentor-style". Change the rules there, never by copying them into another skill.

## Writing style for skills

- Keep it short. If a rule doesn't change behaviour, cut it.
- Say what to do, not only what not to do.
- Show an example rather than describing one.
- Each rule lives in one place.

## Testing your changes live

```bash
scripts/link-skills.sh
```

This symlinks every skill in your checkout into `~/.agents/skills` and `~/.claude/skills`, backing up any installed copies. Edits are live in your next assistant session, with no reinstall. When you're done:

```bash
scripts/link-skills.sh --unlink
```

That removes the links and restores the installed copies. Don't run `npx skills update` while linked: it would write through the links into your checkout.

`bun run install-check` runs the same script in a throwaway `HOME`: every skill must be readable under both targets after linking, and nothing may be left after `--unlink`. CI runs it after `bun run check`.

## Behaviour checks

`bun run check` checks the files' shape. `bun run behaviour` checks what a model does with them: each case in `evals/cases/` loads mentor-style and the skills it names, sends the person's message to a model, and checks the reply against patterns.

```bash
bun run behaviour --dry               # prompt size per case; no model call
bun run behaviour --case coach-no-git # one case
bun run behaviour                     # every case
bun run behaviour --case coach-no-git --show  # also print the full reply
bun run behaviour --ref v0.25.0       # read the skills as they were at a tag or commit
```

Use `--show` when writing a case, to read what the model actually said: a pass only means the patterns matched.

It uses the Anthropic API when `ANTHROPIC_API_KEY` is set (model from `BEHAVIOUR_MODEL`, default `claude-sonnet-5-5`), otherwise the `claude` CLI if it's installed. Cases with the same skills run back to back, and on the API the skills are sent with prompt caching, so a group pays for them once. For a cheap smoke run, use `BEHAVIOUR_MODEL=claude-haiku-5-5 bun run behaviour`; use the default model before trusting a result. Every run costs model usage, and a model can word things differently from run to run, so it's manual: run it when you change how a skill behaves, not on every push. Maintainers can also run it from the **Behaviour** workflow in GitHub Actions.

**Adding a case.** Take one **It's working if** bullet from a guide and write `evals/cases/<name>.md`:

```markdown
---
name: coach-no-git
# the guide bullet this checks
skills: [coach]
profile: |
  level: vibe
must:
  - 'No Git yet'
must_not:
  - 'git worktree add'
---
Help me add a dark mode toggle. It's in /Users/sam/code/recipes, which has no Git.
```

`skills` are loaded after mentor-style, with the `references/` files they link. `profile` is shown as the person's saved settings. Patterns are case-insensitive regular expressions: match a key phrase the skill gives word for word, not a whole sentence. For an earlier exchange, write turns under `## Person` and `## AI` headings, ending with `## Person`. If a case fails, read the reply before changing the pattern: a skill whose text a model misreads is the finding.

**Prove it can fail.** A new case should fail on the release before its rule existed. Run it with `--ref <that tag> --case <name> --show`, which reads the skills with `git show` from that ref instead of from disk (a reference file missing there is skipped). If it passes there too, its patterns are too loose: tighten them until it fails on the old text and still passes on yours.

## Trigger checks

A tool picks which skill to load from its one-line `description` alone. `bun run triggers` checks that the descriptions still pick the right skill: it shows a model every skill's name and description, the way a tool's skill list does, and for each case in `evals/triggers.yaml` asks which one skill it would load first, or none. Run it whenever you change a description, and add a case when you add a phrase people say.

```bash
bun run triggers --dry                  # print the prompt and the number of calls; no model call
bun run triggers                        # every case, full descriptions
bun run triggers --truncate 140         # every description cut to 140 characters, as a tool with a small skill budget might
bun run triggers --truncate 140 --decoys  # also 20 unrelated made-up skills competing, as on a crowded machine
bun run triggers --ref v0.27.0          # the descriptions as they were at a tag or commit
```

A case is `{ say: "what the person types", expect: <skill> }`; `expect` can list more than one skill where both are reasonable, or be `none` (decoy names are allowed too, for phrases that must not pick a Dev Mentor skill). About 13 messages go in each call, answered as JSON; a missing or malformed answer counts as a failure. It uses the same backends, model and `BEHAVIOUR_MODEL` override as `bun run behaviour`. All three of the full, `--truncate 140` and `--truncate 140 --decoys` runs should pass before you push a description change.

## Before opening a PR

1. Try the **It's working if** items in the [skill guide](docs/skills/README.md) for what you changed, in a fresh session. If you change how a skill behaves, update its guide too.
2. Run `bun install` once (with the Bun version in `package.json`'s `packageManager`: an older Bun can't read `bun.lock`), then `bun run check`. It fails on a skill folder without a SKILL.md, a broken skill header (for example a `: ` in a description, or one not ending in `(Dev Mentor)`), a SKILL.md over 500 lines, a missing or malformed `agents/openai.yaml`, a "Style and ground rules" section that is missing from mentor or differs from the others, a picker with more than 4 options or a header over 12 characters, a guide missing **What it does**, **When to reach for it** or **It's working if**, a plugin manifest that isn't valid JSON, mismatched versions, broken links, or a skill missing from the README, the guide index or mentor's routing table. CI runs the same check on pushes to `main` and on pull requests. When it passes it also prints mentor-style's size in estimated tokens, since it loads in every conversation, and the total length of the skill descriptions, since every installed skill's description loads in every session. It warns with `!` past 12k tokens for mentor-style, past 3,200 characters for the descriptions in total or 400 for any one, or for a SKILL.md past 400 lines; `bun scripts/check.mjs --sizes` lists every skill and reference file, largest first.
3. Run `bunx changeset` and describe the change in one line. Don't edit version numbers or `CHANGELOG.md` by hand: when your PR merges, the Release workflow bumps the version, updates the changelog, tags it and creates the GitHub release.
