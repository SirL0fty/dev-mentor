#!/usr/bin/env node
// Repo checks run in CI and by `bun run check`:
// skill headers parse, names match folders, descriptions follow AGENTS.md,
// SKILL.md stays under 500 lines, metadata parses, manifests share one version,
// relative links resolve, README, guide index and mentor routing list every skill,
// every skill has a guide and loads mentor-style with an identical section,
// pickers keep to 4 options and short headers, guides have their three headings,
// and the plugin manifests parse as JSON. When it passes, it prints mentor-style's size and the
// total length of the skill descriptions, and warns (without failing) when mentor-style, the
// descriptions (in total or any one) or a SKILL.md are getting large.
// `--sizes` prints every SKILL.md and reference file, largest first, and runs no checks.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { parse } from "yaml";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const descriptionChars = [];
const longDescriptions = [];
const fail = (msg) => errors.push(msg);

// Sizes: tokens are estimated as characters ÷ 4.
const lineCount = (text) => text.split("\n").length - (text.endsWith("\n") ? 1 : 0);
const tokens = (text) => Math.round(text.length / 4);
const kTokens = (text) => `~${(tokens(text) / 1000).toFixed(1)}k tokens`;

if (process.argv.includes("--sizes")) {
  const rows = readdirSync(join(repo, "skills"), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .flatMap((d) => {
      const refs = join(repo, "skills", d.name, "references");
      return [
        `skills/${d.name}/SKILL.md`,
        ...(existsSync(refs) ? readdirSync(refs).filter((f) => f.endsWith(".md")).map((f) => `skills/${d.name}/references/${f}`) : []),
      ];
    })
    .filter((file) => existsSync(join(repo, file)))
    .map((file) => {
      const text = readFileSync(join(repo, file), "utf8");
      return { file, lines: lineCount(text), tokens: tokens(text) };
    })
    .sort((a, b) => b.tokens - a.tokens);
  const width = Math.max(...rows.map((r) => r.file.length));
  const row = (file, lines, toks) => `${file.padEnd(width)}  ${String(lines).padStart(5)}  ${toks.padStart(6)}`;
  console.log(row("File", "Lines", "Tokens"));
  for (const r of rows) console.log(row(r.file, r.lines, `~${r.tokens}`));
  console.log(row("Total", rows.reduce((n, r) => n + r.lines, 0), `~${rows.reduce((n, r) => n + r.tokens, 0)}`));
  process.exit(0);
}

// Skills
const skills = readdirSync(join(repo, "skills"), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .filter((name) => {
    if (existsSync(join(repo, `skills/${name}/SKILL.md`))) return true;
    fail(`skills/${name}: no SKILL.md`);
    return false;
  });

for (const name of skills) {
  const file = `skills/${name}/SKILL.md`;
  const text = readFileSync(join(repo, file), "utf8");
  const header = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!header) {
    fail(`${file}: missing --- header`);
    continue;
  }
  let meta;
  try {
    meta = parse(header[1]);
  } catch (e) {
    fail(`${file}: header is not valid YAML (a ": " in the description?) ${e.message.split("\n")[0]}`);
    continue;
  }
  if (meta?.name !== name) fail(`${file}: name is "${meta?.name}", folder is "${name}"`);
  if (typeof meta?.description !== "string" || !meta.description.trim()) fail(`${file}: missing description`);
  else {
    const d = meta.description;
    descriptionChars.push(d.length);
    if (d.length > 400) longDescriptions.push(`${file}: ${d.length}`);
    if (d.length > 1024) fail(`${file}: description is ${d.length} characters (max 1024)`);
    if (d.includes("\n")) fail(`${file}: description must be one line`);
    if (!d.trimEnd().endsWith("(Dev Mentor)")) fail(`${file}: description must end with "(Dev Mentor)"`);
  }

  const lines = text.split("\n").length;
  if (lines > 500) fail(`${file}: ${lines} lines; keep SKILL.md under 500 and move detail to references/`);
  if (/\]\(\.\.\/[^)]*SKILL\.md/.test(text) || /\.\.\/(?!assets|scripts|references)[a-z-]+\//.test(text.replace(/```[\s\S]*?```/g, "")))
    fail(`${file}: links to another skill's folder; write call the Skill tool with "name" instead`);

  const yamlFile = `skills/${name}/agents/openai.yaml`;
  if (!existsSync(join(repo, yamlFile))) fail(`${yamlFile}: missing`);
  else {
    try {
      const y = parse(readFileSync(join(repo, yamlFile), "utf8"));
      if (!y?.interface?.display_name?.startsWith("Dev Mentor: ")) fail(`${yamlFile}: display_name should start with "Dev Mentor: "`);
      if (!y?.interface?.short_description) fail(`${yamlFile}: missing short_description`);
    } catch (e) {
      fail(`${yamlFile}: not valid YAML ${e.message.split("\n")[0]}`);
    }
  }
}

// Versions
try {
  execFileSync(process.execPath, [join(repo, "scripts/sync-version.mjs"), "--check"], { stdio: "pipe" });
} catch (e) {
  fail(String(e.stderr).trim());
}

// Every skill has a guide and an index entry; every skill except mentor-style loads it
// with the same "Style and ground rules" section, so the fallback defaults can't drift.
const guideIndex = readFileSync(join(repo, "docs/skills/README.md"), "utf8");
const styleSection = (text) => text.split(/^## Style and ground rules$/m)[1]?.trim();
const mentorText = readFileSync(join(repo, "skills/mentor/SKILL.md"), "utf8");
const canonical = styleSection(mentorText);
if (!canonical) fail(`skills/mentor/SKILL.md: missing "## Style and ground rules" section`);
for (const name of skills) {
  if (!existsSync(join(repo, `docs/skills/${name}.md`))) fail(`docs/skills/${name}.md: missing guide`);
  else {
    const guide = readFileSync(join(repo, `docs/skills/${name}.md`), "utf8");
    for (const heading of ["## What it does", "## When to reach for it", "## It's working if"])
      if (!new RegExp(`^${heading}$`, "m").test(guide)) fail(`docs/skills/${name}.md: missing "${heading}"`);
  }
  if (!guideIndex.includes(`(${name}.md)`)) fail(`docs/skills/README.md: no link to ${name}.md`);
  if (name === "mentor-style") continue;
  const text = readFileSync(join(repo, `skills/${name}/SKILL.md`), "utf8");
  if (!text.includes('call the Skill tool with "mentor-style"')) fail(`skills/${name}/SKILL.md: doesn't load mentor-style`);
  if (text.includes("## Ground rules")) fail(`skills/${name}/SKILL.md: has its own Ground rules; they belong in mentor-style`);
  if (styleSection(text) !== canonical) fail(`skills/${name}/SKILL.md: "Style and ground rules" section differs from mentor's; keep them identical`);
  if (name !== "mentor" && !mentorText.includes(`| \`${name}\` |`)) fail(`skills/mentor/SKILL.md: routing table has no row for ${name}`);
}

// README lists every skill
const readme = readFileSync(join(repo, "README.md"), "utf8");
for (const name of skills) {
  if (!readme.includes(`(skills/${name}/SKILL.md)`)) fail(`README.md: no link to skills/${name}/SKILL.md`);
}

// Plugin manifests parse
for (const file of ["plugin.json", ".claude-plugin/plugin.json", ".claude-plugin/marketplace.json", ".cursor-plugin/plugin.json", ".cursor-plugin/marketplace.json", ".agents/plugins/marketplace.json"]) {
  try {
    JSON.parse(readFileSync(join(repo, file), "utf8"));
  } catch (e) {
    fail(`${file}: not valid JSON ${e.message.split("\n")[0]}`);
  }
}

// Relative links in Markdown resolve
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    if (["node_modules", ".git"].includes(d.name)) return [];
    const p = join(dir, d.name);
    return d.isDirectory() ? walk(p) : p.endsWith(".md") ? [p] : [];
  });

// Pickers: a "**Header** · question" line followed straight away by "- Label · description" options.
for (const file of walk(join(repo, "skills"))) {
  const lines = readFileSync(file, "utf8").split("\n").map((l) => l.trim());
  lines.forEach((line, i) => {
    const head = line.match(/^\*\*([^*]+)\*\* · \S/);
    if (!head || !/^- .+ · /.test(lines[i + 1] ?? "")) return;
    let options = 0;
    while ((lines[i + 1 + options] ?? "").startsWith("- ")) options++;
    const header = head[1].replace(/^\d+[a-z]? · /, "");
    const where = `${relative(repo, file)}:${i + 1}`;
    if (options > 4) fail(`${where}: picker "${header}" has ${options} options (max 4)`);
    if (header.length > 12) fail(`${where}: picker header "${header}" is ${header.length} characters (max 12)`);
  });
}

// Behaviour cases quote chat replies whose links point into made-up checkouts, so they're skipped.
for (const file of walk(repo).filter((f) => !relative(repo, f).startsWith("evals/cases/"))) {
  const text = readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  for (const [, target] of text.matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
    if (/^[a-z]+:/.test(target) || target.includes("<")) continue;
    if (!existsSync(join(dirname(file), target))) fail(`${relative(repo, file)}: broken link ${target}`);
  }
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  process.exit(1);
}
// Sizes: mentor-style loads in every conversation, so show what it costs.
const styleText = readFileSync(join(repo, "skills/mentor-style/SKILL.md"), "utf8");
const descTotal = descriptionChars.reduce((n, c) => n + c, 0);
console.log(`mentor-style: ${lineCount(styleText)} lines, ${kTokens(styleText)} (always loaded) · descriptions: ${descTotal} characters (loaded in every session)`);
if (descTotal > 3200) console.log(`! skill descriptions total ${descTotal} characters, over 3,200: they load in every session of anyone with the pack installed, so trim them to what picks the skill`);
for (const d of longDescriptions) console.log(`! ${d} description characters, over 400: tools with a small skill budget cut it short, so lead with the trigger phrases and trim the rest`);
if (tokens(styleText) > 12000) console.log(`! mentor-style is ${kTokens(styleText)}, over 12k: it loads in every conversation, so move rarely needed detail to references/`);
for (const name of skills) {
  const lines = lineCount(readFileSync(join(repo, `skills/${name}/SKILL.md`), "utf8"));
  if (lines > 400) console.log(`! skills/${name}/SKILL.md: ${lines} lines, over 400 (the limit is 500); move detail to references/`);
}
console.log(`✓ ${skills.length} skills checked, versions in sync, links resolve.`);
