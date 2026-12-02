#!/usr/bin/env node
// One source, three apps. The skills under plugins/cabdesign/skills are the source of truth. This script:
//   1. checks every CabDesign tool a skill or one of its references names against the server's real tool list
//      (evals/cabdesign/mocks/cabdesign/_tools.json, the saved ?tools=all answer, and scripts/front-door.json, the front door), so no file names a tool that
//      does not exist;
//   2. writes, in each SKILL.md and each reference, the "| Tool | How to call it |" table: every tool the file names and how to reach it through the
//      front door (card P4548): directly when the default address lists it, otherwise find_tools with its name and then the run tool of its tier;
//   3. checks every SKILL.md carries the house rules (scripts/house-rules.md) and the front door rule (scripts/front-door-rule.md) word for word;
//   4. writes the Gemini CLI extension's commands/<skill>.toml and GEMINI.md from the skills.
// Run `node scripts/build.mjs` after changing a skill, and `node scripts/build.mjs --check` to fail on any drift.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PLUGIN = join(ROOT, 'plugins', 'cabdesign');
const SKILLS = join(PLUGIN, 'skills');
const CHECK = process.argv.includes('--check');

const toolList = JSON.parse(readFileSync(join(ROOT, 'evals', 'cabdesign', 'mocks', 'cabdesign', '_tools.json'), 'utf8')).tools;
const front = JSON.parse(readFileSync(join(ROOT, 'scripts', 'front-door.json'), 'utf8'));
const TOOLS = new Map(toolList.map((t) => [t.name, t]));
const FRONT = new Set(front.tools.map((t) => t.name));
const CORE = new Set(front.core);
// card P4552: until the connector's lane 10 lands, the saved lists hold the names production serves, and the front door's pending_lane_10 note says
// which new names the skills use: a renamed tool takes its old name's tier and place on the list, an added one the tier the note gives, and a leaving
// name is refused. refresh-tools.mjs drops the note once it reads lane 10's list.
const PENDING = front.pending_lane_10 || {};
Object.entries(PENDING.renamed || {}).forEach(([now, was]) => {
  if (TOOLS.has(now) || !TOOLS.has(was)) return;
  TOOLS.set(now, { ...TOOLS.get(was), name: now });
  if (CORE.has(was)) CORE.add(now);
});
Object.entries(PENDING.added || {}).forEach(([now, tier]) => {
  if (!TOOLS.has(now)) TOOLS.set(now, { name: now, annotations: { readOnlyHint: tier === 'read', destructiveHint: tier === 'change' } });
});
const LEAVING = new Set(PENDING.leaving || []);
const OLD_NAMES = new Set(Object.values(PENDING.renamed || {}));
const RUN = { read: 'run_read', add: 'run_add', change: 'run_change' };
// a backticked word is a tool when the server serves it, or when it is written like one (an area's prefix), which then has to be served
const TOOL_LIKE = /^(?:(?:designer|cutlist|materials|hardware|outputs|shop|stack|cabdesign|catalog|quotes|feedback|account)_[a-z0-9_]+|list_projects|get_project|find_tools|run_read|run_add|run_change)$/;
const TABLE_HEAD = '| Tool | How to call it |\n| --- | --- |';
const TABLE = /\| Tool \| How to call it \|\n\| --- \| --- \|\n(?:\|[^\n]*\|\n)*/;
const houseRules = readFileSync(join(ROOT, 'scripts', 'house-rules.md'), 'utf8').trim();
const frontRule = readFileSync(join(ROOT, 'scripts', 'front-door-rule.md'), 'utf8').trim();

const problems = [];
const skills = readdirSync(SKILLS, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();

function tierOf(t) {
  return t.annotations.readOnlyHint === true ? 'read' : (t.annotations.destructiveHint === true ? 'change' : 'add');
}
function routeOf(name) {
  if (FRONT.has(name)) return 'directly (the front door)';
  if (CORE.has(name)) return 'directly (on your list)';
  return '`find_tools` with `' + name + '`, then `' + RUN[tierOf(TOOLS.get(name))] + '`';
}

// every tool a text names, in the order it first names them; a name that looks like a tool and is not served is a problem
function toolsNamed(text, file) {
  const seen = [];
  for (const m of text.matchAll(/`([a-z]+_[a-z0-9_]+)`/g)) {
    const n = m[1];
    if (LEAVING.has(n) || OLD_NAMES.has(n)) { problems.push(file + ': names `' + n + '`, which ' + (LEAVING.has(n) ? 'leaves the connector' : 'is renamed') + ' with CabDesign card P4552 (lane 10)'); continue; }
    if (!TOOLS.has(n) && !FRONT.has(n)) {
      if (TOOL_LIKE.test(n)) problems.push(file + ': names `' + n + '`, which the CabDesign server does not offer');
      continue;
    }
    if (!seen.includes(n)) seen.push(n);
  }
  return seen;
}

// a file's text with its tool table written from what the rest of the file names
function withRoutes(text, file, required) {
  const without = text.replace(TABLE, '');
  const named = toolsNamed(without, file);
  // an inline route must name the run tool of the tool's own tier
  for (const m of without.matchAll(/`find_tools` with `([a-z0-9_]+)`, then `(run_[a-z]+)`/g)) {
    if (TOOLS.has(m[1]) && RUN[tierOf(TOOLS.get(m[1]))] !== m[2]) problems.push(file + ': routes `' + m[1] + '` through `' + m[2] + '`, but it is a tool of tier ' + tierOf(TOOLS.get(m[1])));
  }
  if (!TABLE.test(text)) {
    if (required || named.some((n) => !FRONT.has(n))) problems.push(file + ': no "| Tool | How to call it |" table');
    return text;
  }
  // the front door's own four are explained by the front door rule, so a row names only the tools reached through them
  const rows = named.filter((n) => !FRONT.has(n)).map((n) => '| `' + n + '` | ' + routeOf(n) + ' |');
  return text.replace(TABLE, TABLE_HEAD + '\n' + rows.join('\n') + (rows.length ? '\n' : ''));
}

function frontmatter(text, file) {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!m) { problems.push(file + ': no frontmatter'); return { meta: {}, body: text }; }
  const meta = {};
  m[1].split('\n').forEach((line) => {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, '$1');
  });
  return { meta, body: text.slice(m[0].length) };
}

const outputs = new Map();
const summary = [];
const parsed = skills.map((name) => {
  const file = 'plugins/cabdesign/skills/' + name + '/SKILL.md';
  const path = join(SKILLS, name, 'SKILL.md');
  const text = withRoutes(readFileSync(path, 'utf8'), file, true);
  outputs.set(path, text);
  const { meta, body } = frontmatter(text, file);
  if (meta.name !== name) problems.push(file + ': frontmatter name "' + meta.name + '" is not the folder name');
  if (!meta.description) problems.push(file + ': no description');
  if (!body.includes(houseRules)) problems.push(file + ': the house rules are not word for word scripts/house-rules.md');
  if (!body.includes(frontRule)) problems.push(file + ': the front door rule is not word for word scripts/front-door-rule.md');
  const dir = join(SKILLS, name, 'references');
  const refs = (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).sort() : []).map((f) => {
    const refPath = join(dir, f);
    const refText = withRoutes(readFileSync(refPath, 'utf8'), 'plugins/cabdesign/skills/' + name + '/references/' + f, false);
    outputs.set(refPath, refText);
    return { file: 'references/' + f, text: refText.trim() };
  });
  refs.forEach((r) => { if (!body.includes('(' + r.file + ')')) problems.push(file + ': does not link ' + r.file); });
  summary.push(name + ': ' + toolsNamed(body.replace(TABLE, ''), file).length + ' tools named, ' + refs.length + ' references');
  return { name, meta, body, refs };
});

// ---- the Gemini CLI extension, generated ----
function forGemini(s) {
  return s.replace(/\/cabdesign:/g, '/').replace(/\[(references\/[a-z0-9-]+\.md)\]\(references\/[a-z0-9-]+\.md\)/g, '$1 (below)');
}
function tomlLiteral(s) {
  if (s.includes("'''")) throw new Error("a skill holds ''' and cannot go into a TOML literal string");
  return "'''\n" + s + "\n'''";
}
function firstSentence(d) {
  const m = /^(.*?\.)(\s|$)/.exec(d);
  return (m ? m[1] : d).replace(/"/g, '\\"');
}
parsed.forEach((s) => {
  const parts = ['You are running the CabDesign "' + s.name + '" job through the cabdesign MCP server.', '', forGemini(s.body.trim())];
  s.refs.forEach((r) => parts.push('', '# ' + r.file, '', forGemini(r.text)));
  parts.push('', "The person's request: {{args}}");
  outputs.set(join(ROOT, 'commands', s.name + '.toml'),
    '# Generated by scripts/build.mjs from plugins/cabdesign/skills/' + s.name + '/SKILL.md and its references. Edit the skill, not this file.\n'
    + 'description = "' + firstSentence(s.meta.description || s.name) + '"\n'
    + 'prompt = ' + tomlLiteral(parts.join('\n')) + '\n');
});

const facts = parsed.find((s) => s.name === 'design-room').refs.find((r) => r.file === 'references/designer-facts.md');
if (!facts) problems.push('plugins/cabdesign/skills/design-room/references/designer-facts.md: missing (GEMINI.md carries it)');
const gemini = [
  '<!-- Generated by scripts/build.mjs from the skills in plugins/cabdesign/skills. Edit those, not this file. -->',
  '# CabDesign',
  '',
  'The cabdesign MCP server connects you to the CabDesign account of the person who signed in: their cabinet designs, their material library, their cut lists and their StackDesign Systainer jobs.',
  '',
  'A tool that changes something makes the change in the person\'s CabDesign account in the same call and answers what it made, with a `change_id`: there is no request and no Yes to wait for. `cabdesign_undo_change` puts a change back, and `cabdesign_list_changes` lists what you changed.',
  '',
  frontRule,
  '',
  houseRules,
  '',
  '## Jobs',
  '',
  'Each job is a command. Start with `/get-started`.',
  '',
  ...parsed.map((s) => '- `/' + s.name + '`: ' + firstSentence(s.meta.description || '').replace(/\\"/g, '"')),
  '',
  // GEMINI.md loads at every session start: the facts go in without their tool table (the commands carry it, and find_tools reaches every tool)
  facts ? facts.text.replace(/\nHow to call each tool this file names[^\n]*\n\n/, '\n').replace(TABLE, '').replace(/^## /gm, '### ').replace(/^# /m, '## ') : '',
  ''
].join('\n');
outputs.set(join(ROOT, 'GEMINI.md'), gemini);

for (const [path, content] of outputs) {
  const now = existsSync(path) ? readFileSync(path, 'utf8') : null;
  if (now === content) continue;
  if (CHECK) { problems.push(path.slice(ROOT.length + 1) + ': out of date; run node scripts/build.mjs'); continue; }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}
const expected = new Set(parsed.map((s) => s.name + '.toml'));
if (existsSync(join(ROOT, 'commands'))) readdirSync(join(ROOT, 'commands')).forEach((f) => { if (!expected.has(f)) problems.push('commands/' + f + ': no skill of that name'); });

console.log(summary.join('\n'));
console.log('server tools known: ' + TOOLS.size + ' (' + CORE.size + ' listed by default, and the front door\'s ' + FRONT.size + ')');
if (problems.length) { console.error([...new Set(problems)].join('\n')); process.exit(1); }
console.log(CHECK ? 'check: everything matches' : 'built: the tool tables, commands/*.toml and GEMINI.md');
