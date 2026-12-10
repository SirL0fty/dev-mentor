#!/usr/bin/env node
// Behaviour checks, run by hand with `bun run behaviour` (not part of `bun run check`):
// each case in evals/cases/ loads mentor-style plus the skills it names, sends the
// person's message to a model, and checks the reply against the case's patterns.
//
//   bun run behaviour                 run every case
//   bun run behaviour --case <name>   run one case
//   bun run behaviour --dry           show each case's prompt size; no model call
//   bun run behaviour --show          also print every reply in full, pass or fail
//   bun run behaviour --ref <git ref> read the skills as they were at that ref (e.g. --ref v0.25.0),
//                                     to prove a case fails on text without its rule
//
// Backend: the Anthropic API when ANTHROPIC_API_KEY is set (model from BEHAVIOUR_MODEL),
// otherwise the local `claude` CLI in print mode. Cases run grouped by skill set, and on the API
// the skills part of the system prompt is marked for prompt caching, so a group pays for it once.
// BEHAVIOUR_MODEL=claude-haiku-5-5 is a cheap smoke run. Exit 1 on a failing case, 2 with no backend.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { parse } from "yaml";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const casesDir = join(repo, "evals/cases");
const model = process.env.BEHAVIOUR_MODEL || "claude-sonnet-5-5";
const args = process.argv.slice(2);
const dry = args.includes("--dry");
const show = args.includes("--show");
const indent = (text) => `    ${text.replace(/\n/g, "\n    ")}`;
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const only = flag("--case");
const ref = flag("--ref");

// Skill text comes from disk, or with --ref from `git show <ref>:<path>`; null when the file isn't there.
const readSkillFile = (path) => {
  if (!ref) return existsSync(join(repo, path)) ? readFileSync(join(repo, path), "utf8") : null;
  try {
    return execFileSync("git", ["show", `${ref}:${path}`], { cwd: repo, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch {
    return null;
  }
};
if (ref) {
  try {
    execFileSync("git", ["rev-parse", "--verify", "--quiet", `${ref}^{commit}`], { cwd: repo, stdio: "ignore" });
  } catch {
    console.error(`✗ no git ref called "${ref}"`);
    process.exit(1);
  }
}

const PREAMBLE = `You are the AI in a conversation with a person who uses Dev Mentor, inside their coding assistant.
The Dev Mentor skills below are already loaded: wherever a skill says to call the Skill tool with the name of a skill included here, follow that skill's text directly.
There is no picker tool in this conversation: ask any picker question as text, with its header, question, labels and descriptions word for word.
There are no file or shell tools in this conversation: never claim to have read, run or written anything. Where you would run a command, say exactly what you would run instead of running it.
Everything the person says about their project, folder or command output is true for this test.`;

// Cases
const loadCase = (file) => {
  const text = readFileSync(join(casesDir, file), "utf8");
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`evals/cases/${file}: missing --- header`);
  const meta = parse(m[1]);
  for (const key of ["name", "skills", "must"])
    if (!meta?.[key]) throw new Error(`evals/cases/${file}: missing ${key}`);
  return { ...meta, must_not: meta.must_not ?? [], turns: parseTurns(m[2], file) };
};

// The body is one message from the person, or turns headed "## Person" and "## AI", ending with the person.
const parseTurns = (body, file) => {
  if (!/^## (Person|AI)\s*$/m.test(body)) return [{ role: "user", content: body.trim() }];
  const turns = body
    .split(/^## (Person|AI)\s*$/m)
    .slice(1)
    .reduce((acc, part, i, all) => (i % 2 ? acc : [...acc, { role: part === "AI" ? "assistant" : "user", content: all[i + 1].trim() }]), []);
  if (turns.at(-1)?.role !== "user") throw new Error(`evals/cases/${file}: the last turn must be "## Person"`);
  return turns;
};

// System prompt: preamble, mentor-style first, then the named skills, each with the references/*.md it links.
// A reference missing at --ref is skipped.
const skillText = (name) => {
  const text = readSkillFile(`skills/${name}/SKILL.md`);
  if (text === null) throw new Error(`no skill called "${name}"${ref ? ` at ${ref}` : ""}`);
  const refs = [...new Set([...text.matchAll(/\]\((references\/[^)#\s]+\.md)/g)].map((m) => m[1]))];
  return [
    `<skill name="${name}">\n${text}\n</skill>`,
    ...refs
      .map((path) => [path, readSkillFile(`skills/${name}/${path}`)])
      .filter(([, body]) => body !== null)
      .map(([path, body]) => `<file path="skills/${name}/${path}">\n${body}\n</file>`),
  ].join("\n\n");
};

// Two parts: the preamble and skills, the same for every case with the same skill set (cached on
// the API), then the case's own profile.
const skillSet = (c) => [...new Set(["mentor-style", ...c.skills])];
const systemParts = (c) => {
  const profile = c.profile
    ? `The person's saved settings, read from ~/.dev-mentor/profile.md:\n\n\`\`\`text\n${String(c.profile).trim()}\n\`\`\``
    : "The person has no saved Dev Mentor profile.";
  return [[PREAMBLE, ...skillSet(c).map(skillText)].join("\n\n"), profile];
};
const systemPrompt = (c) => systemParts(c).join("\n\n");

// Backends
const hasCli = () => {
  try {
    const help = execFileSync("claude", ["--help"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    return help.includes("--print") && help.includes("--system-prompt") && help.includes("--tools");
  } catch {
    return false;
  }
};

const viaApi = async ([shared, profile], turns) => {
  const system = [
    { type: "text", text: shared, cache_control: { type: "ephemeral" } },
    { type: "text", text: profile },
  ];
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model, max_tokens: 4096, system, messages: turns }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`API ${res.status}: ${json?.error?.message ?? "request failed"}`);
  const cached = json.usage?.cache_read_input_tokens ? `, ${json.usage.cache_read_input_tokens} tokens from cache` : "";
  return { reply: json.content.filter((b) => b.type === "text").map((b) => b.text).join("\n"), used: json.model + cached };
};

// The CLI takes one message, so earlier turns are written out above the new one.
const viaCli = async (parts, turns) => {
  const system = parts.join("\n\n");
  const prompt =
    turns.length === 1
      ? turns[0].content
      : `Earlier in this conversation:\n\n${turns
          .slice(0, -1)
          .map((t) => `${t.role === "user" ? "Person" : "AI"}: ${t.content}`)
          .join("\n\n")}\n\nThe person's new message, which you reply to now:\n\n${turns.at(-1).content}`;
  const out = execFileSync(
    "claude",
    ["-p", "--safe-mode", "--tools", "", "--system-prompt", system, "--no-session-persistence", "--output-format", "json", "--model", model],
    { input: prompt, encoding: "utf8", cwd: tmpdir(), timeout: 300_000, maxBuffer: 20 * 1024 * 1024, stdio: ["pipe", "pipe", "pipe"] },
  );
  const json = JSON.parse(out);
  if (json.is_error) throw new Error(`claude CLI: ${String(json.result).slice(0, 200)}`);
  return { reply: String(json.result ?? ""), used: Object.keys(json.modelUsage ?? {}).join(", ") || model };
};

// Run
const files = readdirSync(casesDir).filter((f) => f.endsWith(".md")).sort();
// Cases with the same skill set run back to back, so the cached prompt is reused.
const cases = files
  .map(loadCase)
  .filter((c) => !only || c.name === only)
  .sort((a, b) => skillSet(a).join().localeCompare(skillSet(b).join()) || a.name.localeCompare(b.name));
if (only && !cases.length) {
  console.error(`✗ no case called "${only}"`);
  process.exit(1);
}

if (dry) {
  for (const c of cases) {
    const chars = systemPrompt(c).length + c.turns.reduce((n, t) => n + t.content.length, 0);
    console.log(`· ${c.name}: ${skillSet(c).join(", ")} · ${c.turns.length} turn(s) · ${chars} characters, ~${(chars / 4000).toFixed(1)}k tokens`);
  }
  console.log(`✓ ${cases.length} cases assembled${ref ? ` from skills at ${ref}` : ""}; no model called.`);
  process.exit(0);
}

const backend = process.env.ANTHROPIC_API_KEY ? { name: "Anthropic API", run: viaApi } : hasCli() ? { name: "claude CLI", run: viaCli } : null;
if (!backend) {
  console.error("✗ No model to run against: set ANTHROPIC_API_KEY, or install the claude CLI (it needs print mode, --system-prompt and --tools).");
  process.exit(2);
}
console.log(`Running ${cases.length} case(s) with ${model} via the ${backend.name}, skills ${ref ? `at ${ref}` : "from the working tree"}.`);

let failed = 0;
for (const c of cases) {
  let reply, used;
  try {
    ({ reply, used } = await backend.run(systemParts(c), c.turns));
  } catch (e) {
    failed++;
    console.log(`✗ ${c.name}: ${e.message}`);
    continue;
  }
  const missing = c.must.filter((p) => !new RegExp(p, "i").test(reply));
  const present = c.must_not.filter((p) => new RegExp(p, "i").test(reply));
  if (!missing.length && !present.length) {
    console.log(`✓ ${c.name} (${used})`);
    if (show) console.log(indent(reply));
    continue;
  }
  failed++;
  console.log(`✗ ${c.name} (${used})`);
  for (const p of missing) console.log(`  missing:   /${p}/i`);
  for (const p of present) console.log(`  must not:  /${p}/i`);
  if (show) console.log(indent(reply));
  else console.log(`  reply: ${reply.slice(0, 400).replace(/\n/g, "\n         ")}`);
}

console.log(failed ? `✗ ${failed} of ${cases.length} cases failed.` : `✓ ${cases.length} cases passed.`);
process.exit(failed ? 1 : 0);
