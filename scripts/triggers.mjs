#!/usr/bin/env node
// Trigger checks, run by hand with `bun run triggers` (not part of `bun run check`):
// shows a model the skill list the way a coding tool does (name and description only) and,
// for each case in evals/triggers.yaml, asks which single skill it would load first, or none.
//
//   bun run triggers                  run every case
//   bun run triggers --dry            print the prompt and the call count; no model call
//   bun run triggers --truncate <n>   cut every description to its first n characters, as a
//                                     tool with a small skill budget might
//   bun run triggers --decoys         add ~20 unrelated made-up skills, as on a crowded machine
//   bun run triggers --ref <git ref>  read the skills as they were at that ref (e.g. --ref v0.27.0)
//   bun run triggers --batch <n>      messages per model call (default 13)
//
// Backend: the Anthropic API when ANTHROPIC_API_KEY is set (model from BEHAVIOUR_MODEL),
// otherwise the local `claude` CLI in print mode. Several messages go in one call, answered as
// JSON; an answer that is missing, malformed or names no listed skill counts as a failure.
// Exit 1 on a failing case, 2 with no backend.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { parse } from "yaml";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const model = process.env.BEHAVIOUR_MODEL || "claude-sonnet-5-5";
const args = process.argv.slice(2);
const dry = args.includes("--dry");
const decoys = args.includes("--decoys");
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const ref = flag("--ref");
const truncate = flag("--truncate") ? Number(flag("--truncate")) : null;
const batchSize = flag("--batch") ? Number(flag("--batch")) : 13;
if (truncate !== null && !(truncate > 0)) {
  console.error("✗ --truncate needs a positive number of characters");
  process.exit(1);
}
if (!(batchSize > 0)) {
  console.error("✗ --batch needs a positive number");
  process.exit(1);
}

// Skill files come from disk, or with --ref from `git show <ref>:<path>`.
const git = (gitArgs) => execFileSync("git", gitArgs, { cwd: repo, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
if (ref) {
  try {
    git(["rev-parse", "--verify", "--quiet", `${ref}^{commit}`]);
  } catch {
    console.error(`✗ no git ref called "${ref}"`);
    process.exit(1);
  }
}
const skillNames = ref
  ? [...new Set(git(["ls-tree", "--name-only", `${ref}:skills`]).split("\n").filter(Boolean))]
  : readdirSync(join(repo, "skills"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const readSkill = (name) => {
  const path = `skills/${name}/SKILL.md`;
  if (ref) {
    try {
      return git(["show", `${ref}:${path}`]);
    } catch {
      return null;
    }
  }
  return existsSync(join(repo, path)) ? readFileSync(join(repo, path), "utf8") : null;
};
const skills = skillNames
  .map((name) => [name, readSkill(name)])
  .filter(([, text]) => text !== null)
  .map(([folder, text]) => {
    const m = text.match(/^---\n([\s\S]*?)\n---/);
    const meta = m ? parse(m[1]) : null;
    if (!meta?.name || !meta?.description) throw new Error(`skills/${folder}/SKILL.md: no name or description in the header`);
    return { name: meta.name, description: String(meta.description).trim() };
  });

// Made-up skills that have nothing to do with mentoring, so Dev Mentor's compete as on a crowded machine.
const DECOYS = [
  ["spreadsheet-helper", "Create and edit spreadsheets, formulas, pivot tables and charts in Excel or Google Sheets."],
  ["calendar-assistant", "Schedule meetings, find free time and manage calendar events and invites."],
  ["image-editor", "Crop, resize, recolour and retouch images; remove backgrounds; convert image formats."],
  ["sql-query-writer", "Write and optimise SQL queries for Postgres, MySQL, BigQuery and Snowflake."],
  ["email-drafter", "Draft, rewrite and summarise emails; manage the inbox and follow-ups."],
  ["slide-deck", "Build presentation slides and decks in PowerPoint or Google Slides."],
  ["pdf-tools", "Read, merge, split, fill and extract text and tables from PDF files."],
  ["travel-planner", "Plan trips, compare flights and hotels, and build itineraries."],
  ["recipe-chef", "Suggest recipes from ingredients, plan meals and scale shopping lists."],
  ["budget-tracker", "Track personal spending, categorise transactions and plan a monthly budget."],
  ["docker-helper", "Write Dockerfiles and compose files, and fix container build and run errors."],
  ["regex-builder", "Build, explain and test regular expressions."],
  ["unit-test-writer", "Generate unit tests for a function or file and raise test coverage."],
  ["git-commit-messages", "Write conventional commit messages and changelog entries from a diff."],
  ["seo-audit", "Audit a website for SEO, keywords, meta tags and page speed."],
  ["translate-text", "Translate text and documents between languages."],
  ["resume-writer", "Write and improve CVs, resumes and cover letters."],
  ["diagram-maker", "Draw flowcharts, sequence diagrams and architecture diagrams as Mermaid or SVG."],
  ["data-chart", "Turn CSV or JSON data into charts and dashboards."],
  ["note-taker", "Take meeting notes, summarise transcripts and list action items."],
].map(([name, description]) => ({ name, description }));

const listed = [...skills, ...(decoys ? DECOYS : [])].sort((a, b) => a.name.localeCompare(b.name));
const shown = (d) => (truncate !== null && d.length > truncate ? d.slice(0, truncate) : d);
const names = new Set(listed.map((s) => s.name));

// Cases: { say, expect: name | [names] | none }
const casesFile = join(repo, "evals/triggers.yaml");
const cases = parse(readFileSync(casesFile, "utf8")).map((c, i) => {
  if (!c?.say || c.expect === undefined) throw new Error(`evals/triggers.yaml: case ${i + 1} needs say and expect`);
  const expect = (Array.isArray(c.expect) ? c.expect : [c.expect]).map((e) => (e === null ? "none" : String(e)));
  for (const e of expect)
    if (e !== "none" && !skills.some((s) => s.name === e) && !DECOYS.some((s) => s.name === e))
      throw new Error(`evals/triggers.yaml: "${c.say}" expects "${e}", which is neither a skill nor a decoy`);
  return { say: String(c.say), expect };
});

const system = `You are the part of a coding assistant that decides which skill to load for a message.
These skills are installed. Each line is a skill's name and its description:

${listed.map((s) => `- ${s.name}: ${shown(s.description)}`).join("\n")}

You will get numbered messages, each the first thing a person types in a new conversation. For each one, choose the single skill you would load first to handle it, or none if no skill fits and you would just answer directly.
Reply with only a JSON object mapping each message number to a skill name exactly as listed, or "none". Example: {"1": "${listed[0].name}", "2": "none"}`;

const userPrompt = (batch) => batch.map((c, i) => `${i + 1}. ${c.say}`).join("\n");

// Cases go out in a fixed shuffled order, so a batch doesn't hold several phrases for the same skill in a row.
let seed = 7;
const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const order = cases.map((c) => [random(), c]).sort((a, b) => a[0] - b[0]).map(([, c]) => c);
const batches = [];
for (let i = 0; i < order.length; i += batchSize) batches.push(order.slice(i, i + batchSize));

const descChars = skills.reduce((n, s) => n + shown(s.description).length, 0);
const setup = [
  `${cases.length} cases`,
  `${skills.length} skills${ref ? ` at ${ref}` : ""}`,
  truncate !== null ? `descriptions cut to ${truncate} characters` : "full descriptions",
  decoys ? `${DECOYS.length} decoys` : "no decoys",
  `${descChars} description characters`,
].join(" · ");

if (dry) {
  console.log(system);
  console.log(`\n--- first message batch ---\n${userPrompt(batches[0] ?? [])}\n`);
  console.log(`✓ ${setup} · ${batches.length} model call(s) of up to ${batchSize}; no model called.`);
  process.exit(0);
}

// Backends, as in behaviour.mjs
const hasCli = () => {
  try {
    const help = execFileSync("claude", ["--help"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    return help.includes("--print") && help.includes("--system-prompt") && help.includes("--tools");
  } catch {
    return false;
  }
};

const viaApi = async (prompt) => {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model,
      max_tokens: 1024,
      system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`API ${res.status}: ${json?.error?.message ?? "request failed"}`);
  return { reply: json.content.filter((b) => b.type === "text").map((b) => b.text).join("\n"), used: json.model };
};

const viaCli = async (prompt) => {
  const out = execFileSync(
    "claude",
    ["-p", "--safe-mode", "--tools", "", "--system-prompt", system, "--no-session-persistence", "--output-format", "json", "--model", model],
    { input: prompt, encoding: "utf8", cwd: tmpdir(), timeout: 300_000, maxBuffer: 20 * 1024 * 1024, stdio: ["pipe", "pipe", "pipe"] },
  );
  const json = JSON.parse(out);
  if (json.is_error) throw new Error(`claude CLI: ${String(json.result).slice(0, 200)}`);
  return { reply: String(json.result ?? ""), used: Object.keys(json.modelUsage ?? {}).join(", ") || model };
};

// The reply must hold one JSON object; anything else leaves every answer in the batch unparsed.
const parseAnswers = (reply) => {
  const start = reply.indexOf("{");
  const end = reply.lastIndexOf("}");
  if (start === -1 || end < start) return null;
  try {
    const obj = JSON.parse(reply.slice(start, end + 1));
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : null;
  } catch {
    return null;
  }
};

const backend = process.env.ANTHROPIC_API_KEY ? { name: "Anthropic API", run: viaApi } : hasCli() ? { name: "claude CLI", run: viaCli } : null;
if (!backend) {
  console.error("✗ No model to run against: set ANTHROPIC_API_KEY, or install the claude CLI (it needs print mode, --system-prompt and --tools).");
  process.exit(2);
}
console.log(`Running ${setup} with ${model} via the ${backend.name}, ${batches.length} call(s).`);

const failures = [];
const used = new Set();
for (const batch of batches) {
  let answers = null;
  let problem = null;
  try {
    const r = await backend.run(userPrompt(batch));
    used.add(r.used);
    answers = parseAnswers(r.reply);
    if (!answers) problem = `unparseable reply: ${r.reply.slice(0, 120).replace(/\n/g, " ")}`;
  } catch (e) {
    problem = e.message;
  }
  batch.forEach((c, i) => {
    const raw = answers?.[String(i + 1)];
    const got = typeof raw === "string" ? raw.trim() : null;
    let ok = false;
    let shownGot;
    if (problem) shownGot = `(${problem})`;
    else if (got === null) shownGot = "(no answer)";
    else if (got !== "none" && !names.has(got)) shownGot = `(not a listed skill: "${got}")`;
    else {
      shownGot = got;
      ok = c.expect.includes(got);
    }
    console.log(`${ok ? "✓" : "✗"} ${c.say} → ${shownGot}`);
    if (!ok) failures.push({ ...c, got: shownGot });
  });
}

if (failures.length) {
  console.log(`\nFailures:`);
  for (const f of failures) console.log(`✗ said: "${f.say}"\n  expected: ${f.expect.join(" or ")}\n  got: ${f.got}`);
}
const passed = cases.length - failures.length;
console.log(`${failures.length ? "✗" : "✓"} ${passed} of ${cases.length} passed (${[...used].join(", ") || model}).`);
process.exit(failures.length ? 1 : 0);
