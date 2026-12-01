# CabDesign plugins

The official CabDesign plugin for AI apps. It teaches Claude, Codex and the Gemini CLI how to use CabDesign through its MCP connector: design cabinets from pictures and words, set materials, build the cut list and the CNC shop pack, read the parts list, the cut list totals and the Designer's estimate, and set your shop rates and company details. Every change the AI asks for waits for your **Yes** in CabDesign.

The connector is one hosted address, `https://studio.cabdesign.app/v1`. The plugin's skills point at the same address, so a person who has both sees one set of tools.

## Plugins

| Plugin | What it does |
| --- | --- |
| [**cabdesign**](plugins/cabdesign) | Ten guided jobs over the CabDesign connector: onboard, design-room, set-materials, import-supplier-pricing, cut-list, cnc-pack, quote, stack-cabinet, check-approvals and feedback |

See [plugins/cabdesign/README.md](plugins/cabdesign/README.md) for the jobs and [plugins/cabdesign/SETUP.md](plugins/cabdesign/SETUP.md) for setup in each app.

## Install

**Claude Code**

```
/plugin marketplace add BespokeWoodcraftStudio/cabdesign-plugins
/plugin install cabdesign@cabdesign
```

**Claude (claude.ai, the desktop app, Cowork):** **Customize > Plugins > Add > Add marketplace**, enter `BespokeWoodcraftStudio/cabdesign-plugins`, and enable **CabDesign**.

**Codex:** open this repository in Codex; it finds `.agents/plugins/marketplace.json`. Choose the **CabDesign** marketplace and install **cabdesign**.

**Gemini CLI:** `gemini extensions install https://github.com/BespokeWoodcraftStudio/cabdesign-plugins`. This repository's root is the extension: `gemini-extension.json`, `GEMINI.md` and `commands/`.

## Layout

```
.claude-plugin/marketplace.json     Claude marketplace
.agents/plugins/marketplace.json    Codex marketplace
gemini-extension.json, GEMINI.md,   Gemini CLI extension (generated from the skills)
commands/*.toml
plugins/cabdesign/
  .claude-plugin/plugin.json        Claude manifest
  .codex-plugin/plugin.json         Codex manifest
  .mcp.json                         the CabDesign connector, https://studio.cabdesign.app/v1
  skills/<job>/SKILL.md             one folder per job
evals/cabdesign/                    claude plugin eval cases and mocks (outside the plugin folder, so the submitted plugin stays small); run with scripts/run-evals.sh
scripts/build.mjs                   checks every tool name against the real tool list, and writes the Gemini files
scripts/refresh-tools.mjs            rewrites the saved tool list from a cabinet-designer checkout
scripts/house-rules.md              the rules every skill carries word for word
```

## Working on it

- The skills are the source. After changing one, run `node scripts/build.mjs`. `node scripts/build.mjs --check` fails when a skill names a tool the server does not offer, a skill's house rules differ from `scripts/house-rules.md`, or the Gemini files are out of date.
- `evals/cabdesign/mocks/cabdesign/_tools.json` is the server's real `tools/list` answer. Refresh it when the server's tools change: with a cabinet-designer checkout at origin/main, run `node scripts/refresh-tools.mjs <path to that checkout>` (it reads the tools api/v1-mcp.js serves, in served order), and `--check` says whether the saved list still matches.
- Check the manifests: `claude plugin validate .` and `claude plugin validate plugins/cabdesign --profile directory`.
- Measure the skills: `claude plugin eval plugins/cabdesign --runs 1 --no-publish`. The cases answer from mocks and never connect to a CabDesign account.

## License

[MIT](LICENSE)
