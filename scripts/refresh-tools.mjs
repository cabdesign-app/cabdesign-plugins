#!/usr/bin/env node
// Writes evals/cabdesign/mocks/cabdesign/_tools.json, the saved tools/list answer that scripts/build.mjs checks every skill's tool names against.
// It reads the tools out of the CabDesign source, the same list api/v1-mcp.js serves: its 2 socket tools, then the runner's, in served order.
// Usage: node scripts/refresh-tools.mjs <path to a cabinet-designer checkout at origin/main> [--check]
// With --check it writes nothing and exits 1 when the saved list differs from the source's.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'evals', 'cabdesign', 'mocks', 'cabdesign', '_tools.json');
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!args[0]) { console.error('Usage: node scripts/refresh-tools.mjs <path to a cabinet-designer checkout> [--check]'); process.exit(2); }

const m = createRequire(import.meta.url)(join(resolve(args[0]), 'api', 'v1-mcp.js'))._internals;
const tools = m.TOOLS.map((t) => ({ name: t.name, title: t.title, description: t.description, inputSchema: t.inputSchema, annotations: m.TABLE_HINTS }))
  .concat(m.RUNNER_TOOLS.map((t) => ({ name: t.name, title: m.RUNNER_TITLES.get(t.name), description: t.description, inputSchema: t.inputSchema, annotations: t.annotations })));
const text = JSON.stringify({ tools });

if (process.argv.includes('--check')) {
  const same = readFileSync(OUT, 'utf8') === text;
  console.log((same ? 'saved tool list matches the source: ' : 'saved tool list differs from the source: ') + tools.length + ' tools in the source');
  process.exit(same ? 0 : 1);
}
writeFileSync(OUT, text);
console.log('wrote ' + tools.length + ' tools (' + m.TOOLS.length + ' socket, ' + m.RUNNER_TOOLS.length + ' runner) to evals/cabdesign/mocks/cabdesign/_tools.json');
