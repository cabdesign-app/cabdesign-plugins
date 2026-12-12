#!/usr/bin/env node
// Counts what the plugin's skill descriptions cost a model at session start, in tokens (card P4548, his FD1300 A: "about 10 skills").
// An app loads every skill's name and description before the person types, and a skill's body only when it is used, so the descriptions are the start cost.
// It counts them with Anthropic's free POST /v1/messages/count_tokens (model claude-sonnet-5-5, the model the study measured with,
// cabinet-designer docs/research/plugin-session-start-cost-2026-12-01.md): the tokens of one message holding every "- name: description" line, less the
// tokens of the same message holding one word.
// The key is read inside this script from the keychain (service ai-keys, account ANTHROPIC_API_KEY_2) or from ANTHROPIC_API_KEY when that is set. It is never
// printed, never put on a command line and never written.
// It then counts what is loaded past the descriptions (card P4915, Stage 1 step 6, P4): each SKILL.md body (loaded when its skill is used) and GEMINI.md
// (loaded at every Gemini CLI session start), the same way, so tests/skills.test.mjs's character ceilings can be read as tokens.
// Usage: node scripts/count-skill-tokens.mjs [--base <git ref>]   (with --base it also counts the skills as they were at that ref)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS = 'plugins/cabdesign/skills';
const MODEL = 'claude-sonnet-5-5';
const ENDPOINT = 'https://api.anthropic.com/v1/messages/count_tokens';

function descriptionOf(text) {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(text);
  const line = m && m[1].split('\n').find((l) => l.startsWith('description:'));
  return line ? line.slice('description:'.length).trim().replace(/^"(.*)"$/, '$1') : '';
}

function skillsNow() {
  const dir = join(ROOT, SKILLS);
  return readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(join(dir, d.name, 'SKILL.md')))
    .map((d) => ({ name: d.name, description: descriptionOf(readFileSync(join(dir, d.name, 'SKILL.md'), 'utf8')) })).sort((a, b) => a.name.localeCompare(b.name));
}

function skillsAt(ref) {
  const files = execFileSync('git', ['-C', ROOT, 'ls-tree', '-r', '--name-only', ref, SKILLS], { encoding: 'utf8' }).split('\n').filter((f) => /\/[^/]+\/SKILL\.md$/.test(f));
  return files.map((f) => ({ name: f.split('/').slice(-2)[0], description: descriptionOf(execFileSync('git', ['-C', ROOT, 'show', ref + ':' + f], { encoding: 'utf8' })) }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

function apiKey() {
  if (process.env.ANTHROPIC_API_KEY) return process.env.ANTHROPIC_API_KEY;
  return execFileSync('security', ['find-generic-password', '-s', 'ai-keys', '-a', 'ANTHROPIC_API_KEY_2', '-w'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
}

async function count(key, text) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODEL, messages: [{ role: 'user', content: text }] })
  });
  if (!res.ok) throw new Error('count_tokens answered ' + res.status);
  return (await res.json()).input_tokens;
}

async function measure(key, label, skills) {
  const listing = skills.map((s) => '- ' + s.name + ': ' + s.description).join('\n');
  const tokens = (await count(key, listing)) - (await count(key, 'x'));
  const chars = skills.reduce((n, s) => n + s.description.length, 0);
  const longest = skills.reduce((a, s) => (s.description.length > a.description.length ? s : a), skills[0]);
  console.log(label + ': ' + skills.length + ' skills, ' + chars + ' description characters (longest ' + longest.name + ' at ' + longest.description.length + '), '
    + tokens + ' tokens (' + MODEL + ')');
  return tokens;
}

const key = apiKey();
const i = process.argv.indexOf('--base');
if (i !== -1 && process.argv[i + 1]) await measure(key, 'at ' + process.argv[i + 1], skillsAt(process.argv[i + 1]));
await measure(key, 'now', skillsNow());

// past the descriptions: each body and GEMINI.md, each less the tokens of one word
const one = await count(key, 'x');
const dir = join(ROOT, SKILLS);
const bodies = [];
for (const s of skillsNow()) {
  const text = readFileSync(join(dir, s.name, 'SKILL.md'), 'utf8');
  const body = text.replace(/^---\n[\s\S]*?\n---\n/, '');
  bodies.push({ name: s.name, chars: body.length, tokens: (await count(key, body)) - one });
}
bodies.sort((a, b) => b.tokens - a.tokens);
console.log('bodies: ' + bodies.map((b) => b.name + ' ' + b.tokens + ' (' + b.chars + ' characters)').join(', ') + ' (' + MODEL + ')');
const gemini = readFileSync(join(ROOT, 'GEMINI.md'), 'utf8');
console.log('GEMINI.md: ' + ((await count(key, gemini)) - one) + ' tokens (' + gemini.length + ' characters, ' + MODEL + ')');
