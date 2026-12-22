#!/usr/bin/env node
// One source, three apps. The skills under plugins/cabdesign/skills are the source of truth. This script:
//   1. checks every CabDesign tool a skill or one of its references names against the server's real tool list
//      (evals/cabdesign/mocks/cabdesign/_tools.json, the saved ?tools=all answer, and scripts/front-door.json, the front door), so no file names a tool that
//      does not exist;
//   2. writes, in each SKILL.md and each reference, the "| Tool | How to call it |" table: every tool the file names and how to reach it through the
//      front door (card P4548): directly when the default address lists it, otherwise find_tools with its name and then the run tool of its tier;
//   3. checks every SKILL.md carries the house rules (scripts/house-rules.md) and the front door rule (scripts/front-door-rule.md) word for word;
//   4. writes the Gemini CLI extension's commands/<skill>.toml and GEMINI.md from the skills;
//   5. writes each smaller edition of scripts/editions.json (plugins/cabdesign-essentials, card P4530, his FD1504 B) from the full edition: its
//      skills, manifests, connector, README, LICENSE and logo, and fails when its non-image files pass the edition's size limit.
// Run `node scripts/build.mjs` after changing a skill, and `node scripts/build.mjs --check` to fail on any drift.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync } from 'node:fs';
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
  const parts = ['You are running the CabDesign "' + s.name + '" task through the cabdesign MCP server.', '', forGemini(s.body.trim())];
  s.refs.forEach((r) => parts.push('', '# ' + r.file, '', forGemini(r.text)));
  parts.push('', "The person's request: {{args}}");
  outputs.set(join(ROOT, 'commands', s.name + '.toml'),
    '# Generated by scripts/build.mjs from plugins/cabdesign/skills/' + s.name + '/SKILL.md and its references. Edit the skill, not this file.\n'
    + 'description = "' + firstSentence(s.meta.description || s.name) + '"\n'
    + 'prompt = ' + tomlLiteral(parts.join('\n')) + '\n');
});

const gemini = [
  '<!-- Generated by scripts/build.mjs from the skills in plugins/cabdesign/skills. Edit those, not this file. -->',
  '# CabDesign',
  '',
  'The cabdesign MCP server connects you to the CabDesign account of the person who signed in: their cabinet designs, their material library, their cut lists and their StackDesign Systainer projects.',
  '',
  'A tool that changes something makes the change in the person\'s CabDesign account in the same call and answers what it made, with a `change_id`: there is no request and no Yes to wait for. `cabdesign_undo_change` puts a change back, and `cabdesign_list_changes` lists what you changed.',
  '',
  frontRule,
  '',
  houseRules,
  '',
  '## Tasks',
  '',
  'Each task is a command. Start with `/get-started`.',
  '',
  ...parsed.map((s) => '- `/' + s.name + '`: ' + firstSentence(s.meta.description || '').replace(/\\"/g, '"')),
  '',
  // GEMINI.md loads at every session start, so it carries no reference (card P4915, Stage 1 step 6, P5): the Designer's sizes and terms
  // (references/designer-facts.md) come with /design-room, whose command carries every reference of its skill
  "The Designer's own sizes and terms come with `/design-room`.",
  ''
].join('\n');
outputs.set(join(ROOT, 'GEMINI.md'), gemini);

// ---- the smaller editions (card P4530, his FD1504 B of 12/15/2026), written from the full edition and scripts/editions.json ----
// An edition keeps the skills editions.json names and writes each of their files from the full edition's text as built above: it leaves out the
// references in leaveOut (and the SKILL.md lines that link them), removes each cut (exact words, found exactly once), drops the lines that only map
// the 37 old skills to the new ones ("Formerly the ... skill; its command ... is now ...", "Other tasks this file names ..."), names the edition's own
// tools in the front door rule's Claude Code example, adds one note to each SKILL.md, and writes the tool tables short: the front door rule already
// says to call find_tools with the tool's exact name, so a row gives only the run tool. No kept line gains a word.
const EDITIONS = JSON.parse(readFileSync(join(ROOT, 'scripts', 'editions.json'), 'utf8')).editions;
const FULL_PREFIX = 'mcp__plugin_cabdesign_';   // how Claude Code names the full plugin's connector tools (plugin, then the .mcp.json server)
const OLD_MAP = /^Other tasks this file names, and where each one is now: [^\n]*\n\n/gm;
const FORMERLY = /Formerly the `[a-z0-9-]+` skill; its command \/cabdesign:[a-z0-9-]+ is now \/cabdesign:[a-z0-9-]+\. /g;
const IS_IMAGE = /\.(png|jpe?g|gif|webp|ico|svg)$/i;
const fullClaude = JSON.parse(readFileSync(join(PLUGIN, '.claude-plugin', 'plugin.json'), 'utf8'));
const fullCodex = JSON.parse(readFileSync(join(PLUGIN, '.codex-plugin', 'plugin.json'), 'utf8'));
const claudeMarket = JSON.parse(readFileSync(join(ROOT, '.claude-plugin', 'marketplace.json'), 'utf8'));
const codexMarket = JSON.parse(readFileSync(join(ROOT, '.agents', 'plugins', 'marketplace.json'), 'utf8'));
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const andList = (a) =>(a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
const shortRoute = (name) => (CORE.has(name) ? 'directly (on your list)' : '`find_tools`, then `' + RUN[tierOf(TOOLS.get(name))] + '`');
function walkFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkFiles(join(dir, e.name)) : [join(dir, e.name)]));
}

for (const ed of EDITIONS) {
  const EDIR = join(ROOT, ed.folder);
  const files = new Map();
  const tag = ed.name + ': ';
  const kept = Object.keys(ed.skills);
  kept.filter((s) => !skills.includes(s)).forEach((s) => problems.push(tag + 'keeps the skill ' + s + ', which the full edition does not have'));
  const note = 'This is ' + ed.displayName + ', the smaller edition of the CabDesign plugin, with ' + (WORDS[kept.length] || kept.length) + ' skills: ' + andList(kept)
    + '. A skill or a reference this text names that is not here is in the full CabDesign plugin; its tools are still reached as Tools below says.';
  const onlyFull = [];   // [skill, the task it leaves out], from the dropped rows of a SKILL.md's Tasks table, for the README
  const edition = (text, skill, file) => {
    const conf = ed.skills[skill];
    const where = tag + skill + '/' + file;
    let t = text;
    for (const c of (conf.cuts || []).filter((x) => x.file === file)) {
      const n = t.split(c.text).length - 1;
      if (n !== 1) { problems.push(where + ': the cut ' + JSON.stringify(c.text) + ' is there ' + n + ' times, not once'); continue; }
      t = t.replace(c.text, () => '');
    }
    t = t.split('\n').filter((line) => {
      const out = (conf.leaveOut || []).find((r) => line.includes('](references/' + r + ')'));
      if (!out) return true;
      if (!line.startsWith('| ')) problems.push(where + ': a line that is not a Tasks row links the left-out references/' + out + ': ' + line.slice(0, 80));
      else onlyFull.push([skill, line.slice(2).split(' | ')[0]]);
      return false;
    }).join('\n');
    t = t.replace(OLD_MAP, '').replace(FORMERLY, '');
    if (file === 'SKILL.md') {
      if (!t.includes(FULL_PREFIX)) problems.push(where + ': the front door rule no longer names ' + FULL_PREFIX + '..., so the edition\'s own name cannot be put in');
      if (t.split('\n## Tools\n').length !== 2) problems.push(where + ': no single "## Tools" heading to put the edition\'s note before');
      t = t.replace('\n## Tools\n', () => '\n' + note + '\n\n## Tools\n');
    }
    t = t.split(FULL_PREFIX).join('mcp__plugin_' + ed.name + '_');
    if (TABLE.test(t)) {
      const rows = toolsNamed(t.replace(TABLE, ''), where).filter((n) => !FRONT.has(n)).map((n) => '| `' + n + '` | ' + shortRoute(n) + ' |');
      t = t.replace(TABLE, () => TABLE_HEAD + '\n' + rows.join('\n') + (rows.length ? '\n' : ''));
    }
    if (t.includes('/cabdesign:')) problems.push(where + ': still names a command of the full edition (/cabdesign:...)');
    return t;
  };
  for (const s of parsed.filter((p) => kept.includes(p.name))) {
    const conf = ed.skills[s.name];
    (conf.leaveOut || []).filter((r) => !s.refs.some((x) => x.file === 'references/' + r)).forEach((r) => problems.push(tag + s.name + ' leaves out references/' + r + ', which it does not have'));
    files.set(join(EDIR, 'skills', s.name, 'SKILL.md'), edition(outputs.get(join(SKILLS, s.name, 'SKILL.md')), s.name, 'SKILL.md'));
    s.refs.filter((r) => !(conf.leaveOut || []).includes(r.file.slice('references/'.length))).forEach((r) => {
      const f = r.file.slice('references/'.length);
      files.set(join(EDIR, 'skills', s.name, 'references', f), edition(outputs.get(join(SKILLS, s.name, 'references', f)), s.name, 'references/' + f));
    });
  }
  // the manifests: the full edition's, with the edition's own name, title and words; the version is always the full edition's
  const claude = JSON.parse(JSON.stringify(fullClaude));
  Object.assign(claude, { name: ed.name, displayName: ed.displayName, description: ed.description });
  files.set(join(EDIR, '.claude-plugin', 'plugin.json'), JSON.stringify(claude, null, 2) + '\n');
  const codex = JSON.parse(JSON.stringify(fullCodex));
  Object.assign(codex, { name: ed.name, description: ed.description });
  Object.assign(codex.interface, { displayName: ed.displayName }, ed.codex || {});
  files.set(join(EDIR, '.codex-plugin', 'plugin.json'), JSON.stringify(codex, null, 2) + '\n');
  ['.mcp.json', 'LICENSE'].forEach((f) => files.set(join(EDIR, f), readFileSync(join(PLUGIN, f), 'utf8')));
  files.set(join(EDIR, 'assets', 'logo.png'), readFileSync(join(PLUGIN, 'assets', 'logo.png')));
  // the README, from the skills it keeps and what it leaves to the full edition
  const descOf = (name) => frontmatter(files.get(join(EDIR, 'skills', name, 'SKILL.md')), name).meta.description;
  const notKept = skills.filter((s) => !kept.includes(s));
  const repo = fullClaude.repository;
  files.set(join(EDIR, 'README.md'), [
    '<!-- Generated by scripts/build.mjs from plugins/cabdesign and scripts/editions.json. Edit those, not this file. -->',
    '# ' + ed.displayName,
    '',
    'The smaller edition of the CabDesign plugin, version ' + fullClaude.version + '. It teaches an AI app the ' + (WORDS[kept.length] || kept.length) + ' tasks a cabinet shop does most in CabDesign, through the same CabDesign connector as the full plugin: ' + andList(kept.map((k) => '`' + k + '`')) + '. Its files total under ' + (ed.maxBytes / 1024) + ' KiB, so it can be listed where a plugin\'s size is limited. The full plugin, `cabdesign`, holds every skill.',
    '',
    'It is written from the full plugin ' + fullClaude.version + ' by `scripts/build.mjs`, which leaves out what is listed below, drops repeated lines and writes the tool tables shorter. No line it keeps says anything the full plugin does not, so the two editions say the same thing.',
    '',
    '## Skills',
    '',
    '| Skill | What it does |',
    '| --- | --- |',
    ...kept.map((k) => '| `' + k + '` | ' + descOf(k).replace(/\|/g, '\\|') + ' |'),
    '',
    '## Only in the full plugin',
    '',
    '- The skills ' + andList(notKept.map((k) => '`' + k + '`')) + '.',
    ...onlyFull.map(([k, task]) => '- In `' + k + '`: ' + task.replace(/\.$/, '') + '.'),
    '',
    'Every CabDesign tool is still reachable from this edition: its skills reach any tool through `find_tools`.',
    '',
    '## Install',
    '',
    'Install one of the two editions. Each one carries the CabDesign connection, `' + JSON.parse(readFileSync(join(PLUGIN, '.mcp.json'), 'utf8')).mcpServers.cabdesign.url + '`, so with both turned on your app connects to CabDesign twice and lists its tools twice. You need a CabDesign account.',
    '',
    '**Claude Code**',
    '',
    '```',
    '/plugin marketplace add cabdesign-app/cabdesign-plugins',
    '/plugin install ' + ed.name + '@' + claudeMarket.name,
    '```',
    '',
    'Then type `/mcp`, pick the CabDesign server of ' + ed.displayName + ', and choose **Authenticate**.',
    '',
    '**Claude (claude.ai, the desktop app, Cowork):** **Customize > Plugins > Add > Add marketplace**, enter `cabdesign-app/cabdesign-plugins`, and enable **' + ed.displayName + '**.',
    '',
    '**Codex:** open this repository in Codex; it finds `.agents/plugins/marketplace.json`. Choose the **CabDesign** marketplace and install **' + ed.name + '**.',
    '',
    'The Gemini CLI extension is the full plugin. Setup in each app, and what to do when something does not connect: [SETUP.md](' + repo + '/blob/main/plugins/cabdesign/SETUP.md).',
    '',
    '## License',
    '',
    '[MIT](LICENSE)',
    ''
  ].join('\n'));
  // the size the edition exists for
  let bytes = 0;
  for (const [p, c] of files) if (!IS_IMAGE.test(p)) bytes += Buffer.byteLength(c);
  const kib = (n) => (n / 1024).toFixed(1) + ' KiB';
  if (bytes > ed.maxBytes) problems.push(tag + kib(bytes) + ' of non-image files, over its limit of ' + kib(ed.maxBytes) + ': leave out another reference in scripts/editions.json');
  else if (ed.maxBytes - bytes < ed.warnHeadroomBytes) console.error(tag + 'warning: ' + kib(bytes) + ' of non-image files, only ' + kib(ed.maxBytes - bytes) + ' under its limit of ' + kib(ed.maxBytes));
  summary.push(ed.name + ': ' + kept.length + ' skills, ' + [...files.keys()].filter((p) => p.endsWith('.md') && p.includes('/references/')).length + ' references, ' + kib(bytes) + ' of non-image files (limit ' + kib(ed.maxBytes) + ')');
  // both marketplaces list it, at the full edition's version
  const cm = claudeMarket.plugins.find((p) => p.name === ed.name);
  if (!cm || cm.source !== './' + ed.folder || cm.version !== fullClaude.version) problems.push('.claude-plugin/marketplace.json: lists no ' + ed.name + ' with source ./' + ed.folder + ' at version ' + fullClaude.version);
  const xm = codexMarket.plugins.find((p) => p.name === ed.name);
  if (!xm || !xm.source || xm.source.path !== './' + ed.folder) problems.push('.agents/plugins/marketplace.json: lists no ' + ed.name + ' with path ./' + ed.folder);
  // a file in the edition's folder that the build does not write is taken away (reported by --check)
  for (const p of walkFiles(EDIR)) {
    if (files.has(p)) continue;
    if (CHECK) problems.push(p.slice(ROOT.length + 1) + ': not written by the build; run node scripts/build.mjs');
    else { rmSync(p); console.log('removed ' + p.slice(ROOT.length + 1)); }
  }
  files.forEach((c, p) => outputs.set(p, c));
}

for (const [path, content] of outputs) {
  const binary = Buffer.isBuffer(content);
  const now = existsSync(path) ? readFileSync(path, binary ? undefined : 'utf8') : null;
  if (binary ? now !== null && now.equals(content) : now === content) continue;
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
