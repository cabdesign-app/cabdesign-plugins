# CabDesign: Free Cabinet Design Software With A Cut List, Until March 31, 2027

CabDesign is cabinet design software that runs in your browser, free until March 31, 2027, with no card. Draw your room and put in the cabinets, frameless or face frame. CabDesign makes the cut list from your drawing: every part, with its size, material and quantity. Then it lays the parts out on the sheets you use and shows how many to buy.

**[Start at cabdesign.app](https://cabdesign.app/).** You sign up with Google or your email. It runs on a Mac or a PC, with nothing to install.

![A walnut built-in drawn in CabDesign, with its cut list beside it: 231 pieces, 282.51 square feet of sheet goods and 32.1 board feet of walnut](images/cabdesign-cut-list.png)

## What You Can Do In It

- **Draw the room to size.** Pick a room shape, type your wall lengths, and put in the windows, doors and appliances.
- **Put in the cabinets.** Base, upper, tall and corner cabinets, at any width, height and depth. Change a 24-inch base to 30 inches, and its parts change too.
- **See it three ways.** As a floor plan, as an elevation of each wall, and in 3D.
- **Get the [cut list](https://cabdesign.app/cabinet-design-software-with-cutlist) and the sheet layouts.** Save the parts list as CSV and each sheet as a DXF or SVG drawing.
- **Know what to buy.** One list has the sheets, the edgebanding, the hinges and the slides.

**No account?** If you already have a parts list, the [free cut list calculator](https://cabdesign.app/cabinet-cut-list-calculator) lays it out on sheets without one.

**After March 31, 2027,** the design part stays free, and cut lists come with a paid plan. The [pricing page](https://cabdesign.app/pricing) has the details.

**What is on this page:** the CabDesign plugin for AI apps, free to use under the MIT license. CabDesign itself is not open source.

## The Plugin For AI Apps

The official CabDesign plugin for AI apps. It teaches Claude, Codex and the Gemini CLI how to use CabDesign through its MCP connector: design cabinets from pictures and words, set materials, build the cut list and the CNC shop pack, read the parts list, the cut list totals and the Designer's estimate, and set your shop rates and company details. The AI makes each change in CabDesign at once, like any real connection, and almost every one can be undone. Its 10 skills cover the pages of CabDesign and StackDesign that a connection can reach, and any of the connector's 336 tools is one search away.

The connector is one hosted address, `https://studio.cabdesign.app/v1`. The plugin's skills point at the same address, so a person who has both sees one set of tools.

That address lists a small front door: 13 everyday tools, `find_tools` to search every other CabDesign tool by plain words or exact name, and `run_read`, `run_add` and `run_change` to run what it finds, so a session starts cheap and every tool stays reachable. `https://studio.cabdesign.app/v1?tools=all` lists every tool instead, for an app or gateway that searches tools itself (Claude Code does) or wants a permission rule per tool. The skills work at either address.

### Plugins

| Plugin | What it does |
| --- | --- |
| [**cabdesign**](plugins/cabdesign) | Ten skills over the CabDesign connector, one per task a shop does: get-started, design-room, edit-cabinets, materials, hardware, cut-list, quote-and-reports, stackdesign, shop-standards and requests-and-feedback. [COVERAGE.md](plugins/cabdesign/COVERAGE.md) lists every page of both sites with its tools and its skill |
| [**cabdesign-essentials**](plugins/cabdesign-essentials) | CabDesign Essentials, the smaller edition, under 500 KiB: the four skills a shop uses most (design-room, edit-cabinets, cut-list and quote-and-reports), over the same connector. Its [README](plugins/cabdesign-essentials/README.md) lists what only the full plugin holds |

Install one of the two: each carries the CabDesign connection, so with both turned on an app connects to CabDesign twice.

See [plugins/cabdesign/README.md](plugins/cabdesign/README.md) for the tasks and [plugins/cabdesign/SETUP.md](plugins/cabdesign/SETUP.md) for setup in each app.

### Install

**Claude Code**

```
/plugin marketplace add cabdesign-app/cabdesign-plugins
/plugin install cabdesign@cabdesign
```

For CabDesign Essentials, the second line is `/plugin install cabdesign-essentials@cabdesign`.

**Claude (claude.ai, the desktop app, Cowork):** **Customize > Plugins > Add > Add marketplace**, enter `cabdesign-app/cabdesign-plugins`, and enable **CabDesign** (or **CabDesign Essentials**).

**Codex:** open this repository in Codex; it finds `.agents/plugins/marketplace.json`. Choose the **CabDesign** marketplace and install **cabdesign** (or **cabdesign-essentials**).

**Gemini CLI:** install the extension from this repository's address, `https://github.com/cabdesign-app/cabdesign-plugins`, the way the Gemini CLI's own guide to extensions says ([geminicli.com/docs/extensions](https://geminicli.com/docs/extensions/)). This repository's root is the extension: `gemini-extension.json`, `GEMINI.md` and `commands/`.

### Layout

```
.claude-plugin/marketplace.json     Claude marketplace
.agents/plugins/marketplace.json    Codex marketplace
gemini-extension.json, GEMINI.md,   Gemini CLI extension (generated from the skills)
commands/*.toml
plugins/cabdesign/
  .claude-plugin/plugin.json        Claude manifest
  .codex-plugin/plugin.json         Codex manifest
  .mcp.json                         the CabDesign connector, https://studio.cabdesign.app/v1
  skills/<skill>/SKILL.md           one folder per skill; its tasks' steps in skills/<skill>/references/*.md, read only when needed
plugins/cabdesign-essentials/       CabDesign Essentials, the smaller edition, written by scripts/build.mjs (never edited by hand)
scripts/editions.json               what each smaller edition keeps, leaves out and cuts, and its size limit
evals/cabdesign/                    claude plugin eval cases and mocks (outside the plugin folder, so the submitted plugin stays small); run with scripts/run-evals.sh
scripts/build.mjs                   checks every tool name against the real tool list, writes each file's tool table and the Gemini files
scripts/refresh-tools.mjs           rewrites the saved tool list and scripts/front-door.json from a cabinet-designer checkout
scripts/house-rules.md              the rules every skill carries word for word
scripts/front-door-rule.md          how every skill reaches a tool through the front door, word for word in each
scripts/count-skill-tokens.mjs      counts the skill descriptions' tokens at session start (Anthropic's count_tokens)
tests/skills.test.mjs               the skills test: sizes, tools, routes, and no content lost from the 37 old skills
```

### Working on it

- The skills are the source. After changing one, run `node scripts/build.mjs`: it writes each file's `| Tool | How to call it |` table (directly for one of the 13 everyday tools, otherwise `find_tools` with its name and then the run tool of its tier). `node scripts/build.mjs --check` fails when a skill names a tool the server does not offer, a skill's house rules or front door rule differ from `scripts/house-rules.md` or `scripts/front-door-rule.md`, a table is out of date, or the Gemini files are out of date.
- CabDesign Essentials is written by `node scripts/build.mjs` from the full plugin and `scripts/editions.json`: the skills it keeps, the references it leaves out, the exact words it cuts (each found once) and its limit, 512,000 bytes of non-image files (500 KiB, what Anthropic's plugin directory allows an organization it has not verified). It drops the lines that only map the 37 old skills to the new ones and writes its tool tables short; no kept line gains a word, and the skills test proves every kept line is the full plugin's own. `--check` fails when it passes its limit; then leave out one more reference in `scripts/editions.json`. Its version is always the full plugin's.
- Run the skills test: `node tests/skills.test.mjs` (it reads the cabinet-designer checkout beside this repository, or the one `CABDESIGN_SOURCE` names). Each description stays at 400 characters or fewer and all of them at 4,500 or fewer; `node scripts/count-skill-tokens.mjs --base d7730af` counts the tokens (1,448 now, 9,499 for the 37 skills before).
- `evals/cabdesign/mocks/cabdesign/_tools.json` is the server's real `tools/list` answer at `?tools=all`, and `scripts/front-door.json` the default address's everyday tools and front door. Refresh both when the server's tools change: with a cabinet-designer checkout at origin/main, run `node scripts/refresh-tools.mjs <path to that checkout>` (it reads the lists api/v1-mcp.js serves, in served order), and `--check` says whether the saved lists still match.
- Check the manifests: `claude plugin validate .`, `claude plugin validate plugins/cabdesign --profile directory` and `claude plugin validate plugins/cabdesign-essentials --profile directory`.
- Measure the skills: `claude plugin eval plugins/cabdesign --runs 1 --no-publish`. The cases answer from mocks and never connect to a CabDesign account. The mocks serve every tool by its own name, the way `?tools=all` lists them, so a case checks which tool and which arguments a skill picks; the front door itself (`find_tools` and the run tools) is proven in cabinet-designer by `tests/p4548-front-door.test.cjs`.

### License

[MIT](LICENSE)
