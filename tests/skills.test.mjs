#!/usr/bin/env node
// The skills test (card P4548, his FD1300 A: "The small front door: about 14 everyday tools, a finder for everything else, and about 10 skills").
// Plain node, no runner: node tests/skills.test.mjs
//
// It holds:
//   1. every skill's frontmatter parses: name (the folder's), description, nothing else;
//   2. each description is 400 characters or fewer, and all of them together 4,500 or fewer (about 1,500 tokens at session start;
//      scripts/count-skill-tokens.mjs counts the real tokens), and Codex reads the same skills folder; one SKILL.md body, GEMINI.md and one Gemini
//      command stay under ceilings that only move down (card P4915, Stage 1 step 6, P4);
//   3. every tool a skill or a reference names is served by the CabDesign connector, read from the CabDesign source itself (api/v1-mcp.js, the list
//      ?tools=all serves, and the front door's four), and each one that is not a connection tool is a tool of shared/ai-tool-definitions.json; every
//      "| Tool | How to call it |" table names each tool its file names, with the right route: directly for a tool the default address lists, otherwise
//      find_tools and then the run tool of the tool's own tier; and the saved lists scripts/build.mjs checks against match the source;
//   4. every one of the 37 skills of the base commit survives as references/<old>.md: its description word for word, and every word of its body as often
//      as the body had it (the house rules, which every SKILL.md carries, and the words of rule 7 aside), so no content is lost; an old claim a served tool has since made wrong
//      ("No tool reads that list yet") is corrected only through tests/corrections.json, each correction proved real and applied before the count;
//   5. a skill whose description names a job names the tool that does it (the A/B of 12/01: the cut-list skill promised the buy list and sent it round
//      outputs_get_buy_list);
//   6. each smaller edition of scripts/editions.json (card P4530, FD1504 B) is at its size limit or under, and every line it keeps is the full edition's;
//   7. the product's words (0.4.47): the screens say Project, never Job, and Manufacturer, never Maker, so no file a person or an app reads says the retired
//      word, but for a name the server or this repository owns (in backticks, a link or a file's name) and the few phrases SAID lists with their reason.
//      Rule 4 counts neither retired word, and reads an old description with today's words.
// The CabDesign source is the cabinet-designer checkout beside this repository, read by its absolute path, or CABDESIGN_SOURCE.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS = join(ROOT, 'plugins', 'cabdesign', 'skills');
// the cabinet-designer checkout beside this repository (found from git's common directory, so it works from a worktree too), or CABDESIGN_SOURCE
const SOURCE = process.env.CABDESIGN_SOURCE || resolve(dirname(resolve(ROOT, execFileSync('git', ['-C', ROOT, 'rev-parse', '--git-common-dir'], { encoding: 'utf8' }).trim())), '..', 'cabinet-designer');
const BASE = 'd7730af';   // lane/p4530-account, the last commit with the 37 skills
const MAX_ONE = 400;
const MAX_ALL = 4500;

let failed = 0;
let passed = 0;
function check(ok, what, detail) {
  if (ok) { passed++; console.log('ok - ' + what); return; }
  failed++;
  console.log('not ok - ' + what + (detail ? '\n    ' + [].concat(detail).slice(0, 12).join('\n    ') : ''));
}

// ---- the source: what the connector serves ----
const mcp = createRequire(import.meta.url)(join(SOURCE, 'api', 'v1-mcp.js'))._internals;
const CATALOG = mcp.FRONT_DOOR.catalog;                                     // every tool ?tools=all serves, with its tier
const FRONT = new Set(mcp.FRONT_DOOR.TOOLS.map((t) => t.name));             // find_tools, run_read, run_add, run_change
const CORE = new Set(mcp.FRONT_DOOR.CORE);                                  // the everyday tools the default address lists
const RUN = mcp.FRONT_DOOR.runOfTier;
const defs = JSON.parse(readFileSync(join(SOURCE, 'shared', 'ai-tool-definitions.json'), 'utf8'));
const DEFINED = new Set();
defs.surfaces.forEach((s) => (s.tools || []).forEach((t) => DEFINED.add(s.surface.replace(/-/g, '_') + '_' + t.name)));
// the connection's own tools, which no page's registry defines: the socket's (list_projects, get_project) and the runner's own (the requests, the batch, the parts)
const OWN = new Set(mcp.TOOLS.map((t) => t.name).concat(mcp.RUNNER_TOOLS.map((t) => t.name).filter((n) => !DEFINED.has(n))));
const TOOL_LIKE = /^(?:(?:designer|cutlist|materials|hardware|outputs|shop|stack|cabdesign|catalog|quotes|feedback|account)_[a-z0-9_]+|list_projects|get_project|find_tools|run_read|run_add|run_change)$/;

check(CATALOG.size === mcp.ALL_LISTED.length && mcp.ALL_LISTED.length > 200, 'the source (' + SOURCE + ') serves ' + mcp.ALL_LISTED.length + ' tools at ?tools=all and '
  + mcp.DEFAULT_LISTED.length + ' by default (' + CORE.size + ' everyday tools and the front door\'s ' + FRONT.size + ')');

// ---- the saved lists build.mjs checks against ----
const saved = JSON.parse(readFileSync(join(ROOT, 'evals', 'cabdesign', 'mocks', 'cabdesign', '_tools.json'), 'utf8')).tools;
const savedFront = JSON.parse(readFileSync(join(ROOT, 'scripts', 'front-door.json'), 'utf8'));
check(JSON.stringify(saved.map((t) => t.name)) === JSON.stringify(mcp.ALL_LISTED.map((t) => t.name)), 'the saved _tools.json lists the source\'s tools in served order',
  'run: node scripts/refresh-tools.mjs ' + SOURCE);
check(JSON.stringify(savedFront.core) === JSON.stringify(mcp.DEFAULT_LISTED.map((t) => t.name).filter((n) => !FRONT.has(n)))
  && JSON.stringify(savedFront.tools.map((t) => t.name)) === JSON.stringify([...FRONT]), 'the saved scripts/front-door.json is the source\'s front door');

// ---- the skills ----
const skillNames = readdirSync(SKILLS, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
check(skillNames.length >= 8 && skillNames.length <= 12, 'about 10 skills: ' + skillNames.length + ' (' + skillNames.join(', ') + ')');

function frontmatter(text) {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!m) return null;
  const meta = {};
  for (const line of m[1].split('\n')) {
    const k = /^([a-z][a-z-]*): (.*)$/.exec(line);
    if (!k) return null;
    let v = k[2];
    if (v.startsWith('"')) { try { v = JSON.parse(v); } catch { return null; } }
    meta[k[1]] = v;
  }
  return { meta, body: text.slice(m[0].length) };
}

const files = [];   // every SKILL.md and reference, for the tool checks
let total = 0;
const lengths = [];
for (const name of skillNames) {
  const text = readFileSync(join(SKILLS, name, 'SKILL.md'), 'utf8');
  const fm = frontmatter(text);
  const keys = fm ? Object.keys(fm.meta).sort().join(',') : '';
  check(fm && keys === 'description,name' && fm.meta.name === name && typeof fm.meta.description === 'string' && fm.meta.description.length > 0,
    name + ': the frontmatter parses (name ' + (fm && fm.meta.name) + ', a description, nothing else)');
  const d = fm ? fm.meta.description : '';
  lengths.push(name + ' ' + d.length);
  total += d.length;
  check(d.length <= MAX_ONE, name + ': the description is ' + d.length + ' characters (at most ' + MAX_ONE + ')');
  files.push({ file: name + '/SKILL.md', text });
  const dir = join(SKILLS, name, 'references');
  if (existsSync(dir)) readdirSync(dir).filter((f) => f.endsWith('.md')).sort().forEach((f) => files.push({ file: name + '/references/' + f, text: readFileSync(join(dir, f), 'utf8') }));
}
check(total <= MAX_ALL, 'all descriptions together are ' + total + ' characters (at most ' + MAX_ALL + ')');

// ---- what an app loads past the descriptions (CabDesign card P4915, Stage 1 step 6, P4): ceilings that only move down ----
// Each is set at its size in 0.4.32, rounded up to the next hundred. Codex loads the same skills folder as Claude (.codex-plugin/plugin.json
// "skills": "./skills/"), so the description budgets above are Codex's too. The guidance for one skill body is 5,000 tokens, about 15,800 characters.
const MAX_BODY = 15100;       // one SKILL.md body, characters; the largest is design-room (15,009 in 0.4.32, about 5,400 tokens, over the 5,000-token guidance in 0.4.31 too)
const MAX_GEMINI_MD = 9100;   // GEMINI.md, characters, loaded at every Gemini CLI session start (20,723 in 0.4.31, before it stopped carrying designer-facts)
const MAX_COMMAND = 207500;   // one commands/<skill>.toml, characters: each still carries every reference of its skill (P6 waits for a check of Gemini's skills folder)
const codex = JSON.parse(readFileSync(join(ROOT, 'plugins', 'cabdesign', '.codex-plugin', 'plugin.json'), 'utf8'));
check(codex.skills === './skills/', 'Codex loads the same skills folder as Claude (' + codex.skills + '), so the description budgets hold for Codex too');
const bodies = skillNames.map((name) => { const fm = frontmatter(readFileSync(join(SKILLS, name, 'SKILL.md'), 'utf8')); return { name, n: fm ? fm.body.length : Infinity }; });
const biggest = bodies.reduce((a, b) => (b.n > a.n ? b : a));
check(bodies.every((b) => b.n <= MAX_BODY), 'every SKILL.md body is ' + MAX_BODY + ' characters or fewer (the largest, ' + biggest.name + ', is ' + biggest.n + ')', bodies.filter((b) => b.n > MAX_BODY).map((b) => b.name + ' ' + b.n));
const geminiMd = readFileSync(join(ROOT, 'GEMINI.md'), 'utf8').length;
check(geminiMd <= MAX_GEMINI_MD, 'GEMINI.md is ' + geminiMd + ' characters (at most ' + MAX_GEMINI_MD + ')');
const commands = readdirSync(join(ROOT, 'commands')).filter((f) => f.endsWith('.toml')).map((f) => ({ f, n: readFileSync(join(ROOT, 'commands', f), 'utf8').length }));
const longestCommand = commands.reduce((a, b) => (b.n > a.n ? b : a));
check(commands.every((c) => c.n <= MAX_COMMAND), 'every Gemini command is ' + MAX_COMMAND + ' characters or fewer (the largest, ' + longestCommand.f + ', is ' + longestCommand.n + ')', commands.filter((c) => c.n > MAX_COMMAND).map((c) => c.f + ' ' + c.n));

// ---- every tool named is served, and every route is right ----
const TABLE = /\| Tool \| How to call it \|\n\| --- \| --- \|\n((?:\|[^\n]*\|\n)*)/;
const unknown = [];
const notDefined = [];
const routeProblems = [];
let named = 0;
const used = new Set();
for (const f of files) {
  const t = TABLE.exec(f.text);
  const rest = t ? f.text.replace(t[0], '') : f.text;
  const names = [];
  for (const m of rest.matchAll(/`([a-z]+_[a-z0-9_]+)`/g)) {
    const n = m[1];
    if (!CATALOG.has(n) && !FRONT.has(n)) { if (TOOL_LIKE.test(n)) unknown.push(f.file + ': `' + n + '`'); continue; }
    if (!names.includes(n)) names.push(n);
  }
  named += names.length;
  names.forEach((n) => used.add(n));
  names.filter((n) => CATALOG.has(n) && !OWN.has(n) && !DEFINED.has(n)).forEach((n) => notDefined.push(f.file + ': `' + n + '`'));
  const want = names.filter((n) => !FRONT.has(n));
  if (want.length && !t) { routeProblems.push(f.file + ': names ' + want.length + ' tools and has no "| Tool | How to call it |" table'); continue; }
  const rows = t ? t[1].trim().split('\n').filter(Boolean) : [];
  const got = new Map(rows.map((r) => { const x = /^\| `([a-z0-9_]+)` \| (.*) \|$/.exec(r); return x ? [x[1], x[2]] : [r, null]; }));
  for (const n of want) {
    const route = got.get(n);
    const right = CORE.has(n) ? /^directly \(on your list\)$/.test(route || '') : route === '`find_tools` with `' + n + '`, then `' + RUN[CATALOG.get(n).tier] + '`';
    if (!right) routeProblems.push(f.file + ': `' + n + '` (tier ' + CATALOG.get(n).tier + (CORE.has(n) ? ', listed by default' : '') + ') has the route ' + JSON.stringify(route));
  }
  for (const k of got.keys()) if (!want.includes(k)) routeProblems.push(f.file + ': the table has a row for ' + k + ', which the file does not name');
  // a route written in the text, outside the table, must name the run tool of the tool's tier too
  for (const m of rest.matchAll(/`find_tools` with `([a-z0-9_]+)`, then `(run_[a-z]+)`/g)) {
    if (!CATALOG.has(m[1]) || RUN[CATALOG.get(m[1]).tier] !== m[2]) routeProblems.push(f.file + ': the text routes `' + m[1] + '` through `' + m[2] + '`');
  }
}
check(unknown.length === 0, 'every tool the ' + files.length + ' files name is served by the connector (' + used.size + ' tools, ' + named + ' file-and-tool pairs)', unknown);
check(notDefined.length === 0, 'every tool named is a tool of shared/ai-tool-definitions.json or one of the connection\'s own ' + OWN.size + ' ([' + [...OWN].join(', ') + '])', notDefined);
check(routeProblems.length === 0, 'every file\'s tool table names each tool it names, with the right route (directly when listed by default, else find_tools and the run tool of its tier)', routeProblems);

// ---- the product's words (0.4.47): Project, never Job; Manufacturer, never Maker ----
const RETIRED = { job: 'project', jobs: 'projects', maker: 'manufacturer', makers: 'manufacturers' };
const RETIRED_WORD = /(?<![\w-])(?:jobs?|makers?)(?![\w-])/gi;
const today = (s) => s.replace(RETIRED_WORD, (w) => { const n = RETIRED[w.toLowerCase()]; return /^[A-Z]/.test(w) ? n[0].toUpperCase() + n.slice(1) : n; });
// what may still say one: the names the words rule itself names, and what a person says about their own work
const SAID = ['Project, never Job, and Project Location, never Job Site', '"My last job"', '("like my last job"', '"set it up like my last job"', '("set it up like my last job")', '"we cut the job, update my rack"'];
// a name in backticks, a link's target, an address, a command or a file's name is the server's or this repository's own
const OWN_NAME = /`[^`\n]*`|\]\([^)\n]*\)|https?:\/\/\S+|\/[a-z-]*job[a-z-]*|\bjob-rooms\b/g;
const readBy = files.concat(['README.md', 'GEMINI.md', 'plugins/cabdesign/README.md', 'plugins/cabdesign/SETUP.md', 'plugins/cabdesign/COVERAGE.md', 'scripts/house-rules.md', 'scripts/front-door-rule.md',
  '.claude-plugin/marketplace.json', 'plugins/cabdesign/.claude-plugin/plugin.json', 'plugins/cabdesign/.codex-plugin/plugin.json', 'gemini-extension.json', 'scripts/editions.json']
  .map((f) => ({ file: f, text: readFileSync(join(ROOT, f), 'utf8') })));
const oldWord = [];
readBy.forEach((f) => {
  const said = SAID.reduce((s, x) => s.split(x).join(' '), f.text).replace(OWN_NAME, ' ');
  for (const m of said.matchAll(RETIRED_WORD)) oldWord.push(f.file + ': ...' + said.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, ' ') + '...');
});
check(oldWord.length === 0, 'the ' + readBy.length + ' files a person or an app reads say Project and Manufacturer, never Job or Maker (' + SAID.length + ' phrases aside)', oldWord);

// ---- no content lost: the 37 old skills ----
function words(text) {
  const bag = new Map();
  for (const w of text.toLowerCase().split(/[^a-z0-9]+/)) if (w && !Object.hasOwn(RETIRED, w)) bag.set(w, (bag.get(w) || 0) + 1);
  return bag;
}
function count(bag) { let n = 0; bag.forEach((v) => { n += v; }); return n; }
const git = (args) => execFileSync('git', ['-C', ROOT].concat(args), { encoding: 'utf8' });
// the house rules every old SKILL.md carried, as they read at the base commit (card P4552 rewrote scripts/house-rules.md for building directly)
const HOUSE = git(['show', BASE + ':scripts/house-rules.md']).trim();
const oldFiles = git(['ls-tree', '-r', '--name-only', BASE, 'plugins/cabdesign/skills']).split('\n').filter((f) => /^plugins\/cabdesign\/skills\/[^/]+\/SKILL\.md$/.test(f));
check(oldFiles.length === 37, 'the base commit ' + BASE + ' has ' + oldFiles.length + ' skills');
const refByOld = new Map(files.filter((f) => f.file.includes('/references/')).map((f) => [f.file.split('/references/')[1].replace(/\.md$/, ''), f]));
// a correction: the old skill, its old words (in the old SKILL.md exactly once), the words now (in the reference, the old ones gone from it) and why
const CORRECTIONS = JSON.parse(readFileSync(join(ROOT, 'tests', 'corrections.json'), 'utf8')).corrections;
const oldNames = new Set(oldFiles.map((f) => f.split('/')[3]));
check(CORRECTIONS.every((c) => oldNames.has(c.old) && c.why && c.was && typeof c.now === 'string'), 'every one of the ' + CORRECTIONS.length
  + ' corrections in tests/corrections.json names an old skill, its old words, the words now and why', CORRECTIONS.filter((c) => !oldNames.has(c.old) || !c.why || !c.was).map((c) => c.old));
const lost = [];
let oldWords = 0;
let refWords = 0;
let corrected = 0;
for (const of of oldFiles) {
  const old = of.split('/')[3];
  const ref = refByOld.get(old);
  if (!ref) { lost.push(old + ': no references/' + old + '.md under any skill'); continue; }
  let oldText = git(['show', BASE + ':' + of]);
  for (const c of CORRECTIONS.filter((x) => x.old === old)) {
    const at = oldText.split(c.was).length - 1;
    if (at !== 1) { lost.push(old + ': a correction\'s old words are in the old skill ' + at + ' times, not once: ' + JSON.stringify(c.was.slice(0, 80))); continue; }
    if (!ref.text.includes(c.now)) { lost.push(old + ': ' + ref.file + ' does not hold a correction\'s words now: ' + JSON.stringify(c.now.slice(0, 80))); continue; }
    if (!c.now.includes(c.was) && ref.text.includes(c.was)) { lost.push(old + ': ' + ref.file + ' still holds a correction\'s old words: ' + JSON.stringify(c.was.slice(0, 80))); continue; }
    oldText = oldText.replace(c.was, () => c.now);
    corrected++;
  }
  const fm = frontmatter(oldText);
  if (!fm) { lost.push(old + ': the old frontmatter does not parse'); continue; }
  if (!today(ref.text).includes(today(fm.meta.description))) lost.push(old + ': ' + ref.file + ' does not hold the old description word for word (in today\'s words)');
  const before = words(fm.body.replace(HOUSE, ''));
  const after = words(ref.text);
  const short = [];
  before.forEach((n, w) => { if ((after.get(w) || 0) < n) short.push(w + ' ' + (after.get(w) || 0) + '/' + n); });
  if (short.length) lost.push(old + ': ' + ref.file + ' has fewer of: ' + short.slice(0, 8).join(', '));
  oldWords += count(before);
  refWords += count(after);
}
check(lost.length === 0, 'every old skill\'s body survives in its reference: ' + oldWords + ' words in the 37 old bodies (house rules aside, '
  + corrected + ' recorded corrections applied), ' + refWords + ' in their references, none short', lost);

// ---- a job a description names is reached by the tool that does it ----
// [the words of the job in a description, the tool that does it]. A skill whose description names the job names the tool in its SKILL.md.
const JOB_TOOLS = [
  [/\bbuy list\b|\bwhat to buy\b/i, 'outputs_get_buy_list'],
  [/\bbug report\b/i, 'feedback_submit_bug_report'],
  [/\bfeedback\b/i, 'feedback_submit_feedback'],
  [/\bjoinery\b/i, 'designer_set_cabinet_joinery_type'],
  [/\bversions?\b/i, 'designer_save_version'],
  [/\brename\b[^.]*\bproject\b/i, 'designer_rename_project'],
  [/\breports\b(?! a bug)/i, 'outputs_get_report']
];
const unreached = [];
let pairs = 0;
for (const name of skillNames) {
  const text = readFileSync(join(SKILLS, name, 'SKILL.md'), 'utf8');
  const fm = frontmatter(text);
  for (const [job, tool] of JOB_TOOLS) {
    if (!fm || !job.test(fm.meta.description)) continue;
    pairs++;
    if (!text.includes('`' + tool + '`')) unreached.push(name + ': its description names ' + job + ' and its SKILL.md never names `' + tool + '`');
  }
}
check(unreached.length === 0, 'every job a description names is reached by the tool that does it (' + pairs + ' skill-and-job pairs)', unreached);

// ---- the smaller editions (card P4530, his FD1504 B of 12/15/2026), proved apart from the build that writes them ----
// Each edition of scripts/editions.json stays at its size limit or under, keeps only skills and references of the full edition, and every line
// it keeps is a line of the full edition's same file, with only the edition's own cuts and the old skill's "Formerly ..." sentence taken out;
// the one exception in a SKILL.md is the edition's note, and the front door rule naming the edition's own tools as Claude Code shows them.
const EDITIONS = JSON.parse(readFileSync(join(ROOT, 'scripts', 'editions.json'), 'utf8')).editions;
const FORMERLY = /Formerly the `[a-z0-9-]+` skill; its command \/cabdesign:[a-z0-9-]+ is now \/cabdesign:[a-z0-9-]+\. /g;
const frontRule = readFileSync(join(ROOT, 'scripts', 'front-door-rule.md'), 'utf8').trim();
const fullVersion = JSON.parse(readFileSync(join(ROOT, 'plugins', 'cabdesign', '.claude-plugin', 'plugin.json'), 'utf8')).version;
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
for (const ed of EDITIONS) {
  const EDIR = join(ROOT, ed.folder);
  const all = existsSync(EDIR) ? walk(EDIR) : [];
  const bytes = all.filter((p) => !/\.(png|jpe?g|gif|webp|ico|svg)$/i.test(p)).reduce((n, p) => n + readFileSync(p).length, 0);
  check(all.length > 0 && bytes <= ed.maxBytes, ed.name + ': its non-image files are ' + bytes + ' bytes (' + (bytes / 1024).toFixed(1) + ' KiB), at most ' + ed.maxBytes);
  const manifest = JSON.parse(readFileSync(join(EDIR, '.claude-plugin', 'plugin.json'), 'utf8'));
  check(manifest.name === ed.name && manifest.version === fullVersion && readFileSync(join(EDIR, '.mcp.json'), 'utf8') === readFileSync(join(ROOT, 'plugins', 'cabdesign', '.mcp.json'), 'utf8'),
    ed.name + ': its manifest is named ' + manifest.name + ' at the full edition\'s version ' + manifest.version + ', with the full edition\'s connector');
  const edSkills = readdirSync(join(EDIR, 'skills'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
  check(JSON.stringify(edSkills) === JSON.stringify(Object.keys(ed.skills).sort()) && edSkills.every((s) => skillNames.includes(s)), ed.name + ': it keeps the skills ' + edSkills.join(', ') + ', each a skill of the full edition');
  const added = [];
  const routes = [];
  let lines = 0;
  for (const s of edSkills) {
    const conf = ed.skills[s];
    const dir = join(EDIR, 'skills', s);
    const own = ['SKILL.md'].concat(existsSync(join(dir, 'references')) ? readdirSync(join(dir, 'references')).map((f) => 'references/' + f) : []);
    for (const f of own) {
      const fullPath = join(SKILLS, s, f);
      if (!existsSync(fullPath) || (conf.leaveOut || []).includes(f.replace('references/', ''))) { added.push(s + '/' + f + ': not a kept file of the full edition'); continue; }
      let full = readFileSync(fullPath, 'utf8');
      (conf.cuts || []).filter((c) => c.file === f).forEach((c) => { full = full.replace(c.text, () => ''); });
      const fullLines = new Set(full.replace(FORMERLY, '').split('\n'));
      const text = readFileSync(join(dir, f), 'utf8');
      const t = TABLE.exec(text);
      const rest = t ? text.replace(t[0], '') : text;
      let notes = 0;
      for (const line of rest.split('\n')) {
        lines++;
        if (fullLines.has(line)) continue;
        if (f === 'SKILL.md' && line === frontRule.split('mcp__plugin_cabdesign_').join('mcp__plugin_' + ed.name + '_')) continue;
        if (f === 'SKILL.md' && line.startsWith('This is ' + ed.displayName + ', the smaller edition of the CabDesign plugin') && ++notes === 1) continue;
        added.push(s + '/' + f + ': ' + line.slice(0, 100));
      }
      if (/\/cabdesign:/.test(text)) added.push(s + '/' + f + ': names a command of the full edition (/cabdesign:...)');
      // the short tool table: every tool the file names, directly when listed by default, else find_tools and the run tool of its tier
      const want = [];
      for (const m of rest.matchAll(/`([a-z]+_[a-z0-9_]+)`/g)) if (CATALOG.has(m[1]) && !FRONT.has(m[1]) && !want.includes(m[1])) want.push(m[1]);
      const rows = t ? t[1].trim().split('\n').filter(Boolean) : [];
      const got = new Map(rows.map((r) => { const x = /^\| `([a-z0-9_]+)` \| (.*) \|$/.exec(r); return x ? [x[1], x[2]] : [r, null]; }));
      for (const n of want) {
        const right = CORE.has(n) ? 'directly (on your list)' : '`find_tools`, then `' + RUN[CATALOG.get(n).tier] + '`';
        if (got.get(n) !== right) routes.push(s + '/' + f + ': `' + n + '` has the route ' + JSON.stringify(got.get(n)) + ', not ' + right);
      }
      for (const k of got.keys()) if (!want.includes(k)) routes.push(s + '/' + f + ': the table has a row for ' + k + ', which the file does not name');
    }
  }
  check(added.length === 0, ed.name + ': every one of its ' + lines + ' lines outside the tool tables is the full edition\'s own (its cuts and the old skills\' "Formerly" sentences aside), but its note and the front door rule\'s tool name', added);
  check(routes.length === 0, ed.name + ': every short tool table names each tool its file names, with the run tool of the tool\'s tier', routes);
}

console.log('# descriptions: ' + lengths.join(', '));
console.log('# ' + passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
