# CabDesign

Cabinet design workflows for your own AI app, powered by your CabDesign account through the hosted CabDesign connector at `https://studio.cabdesign.app/v1`.

The connector gives an AI app CabDesign's tools: nearly 200 of them, the same ones CabDesign's own assistant uses. This plugin adds the jobs: which tools to call, in what order, when to ask the person, and when to stop. Every change your AI asks for goes to CabDesign as a request with **Yes** and **No**, and nothing changes until you say yes there.

## What you get

Start with `/cabdesign:onboard`. It checks the connection, opens one of your saved projects, and offers one next job:

| Skill | The job | CabDesign tools it uses |
| --- | --- | --- |
| `onboard` | First run: check the connection, explain approvals, open a project, offer one next job | 6 |
| `manage-projects` | Start, rename, copy, open or delete a Designer project or a StackDesign job | 10 |
| `design-room` | Walls and cabinets from your pictures and words: read the pictures, ask once for what is missing, show the plan, send the requests, read the design back | 45 |
| `job-rooms` | Add, switch, rename or delete the rooms of a job, or copy a room | 7 |
| `room-items` | Windows, doors, appliances and the sink and faucet on a room's walls | 8 |
| `edit-cabinet` | Change a cabinet already in the design: front, drawers, shelves, finished ends, handles, hinges, slides, sink base, box build | 16 |
| `cabinet-hardware` | Put a real part from the Hardware Library (hinge, slide, pull, knob, leg, lift) on a job's cabinets | 8 |
| `gola-profiles` | Make a job's cabinets handleless with the Gola channel, or take it off; read the profile lengths and the sticks and parts to buy | 6 |
| `countertop-and-hardware` | A job's countertop (job, one wall or island), backsplash, hardware finish and hardware set | 6 |
| `designer-show` | What the Designer shows: view, 3D room look, and measurements on a wall elevation | 8 |
| `designer-catalog` | The Designer's Catalog: read an appliance, sink or hood from the shared catalog, put a sink on a base cabinet, say where to save a cabinet | 7 |
| `styles-and-sets` | Put a job on the shop's saved construction methods, front styles and hardware sets | 6 |
| `check-design` | Check a design before anyone calls it done, and take a change back (undo, redo) | 8 |
| `check-approvals` | What happened to a request: waiting, declined, made, or stopped partway | 3 |
| `set-materials` | The job's board for each part, its edgebanding, grain, a board the library lacks, or a supplier quote into your material library | 20 |
| `import-supplier-pricing` | A whole supplier price list (any maker, priced by collection, group or tier) into your material library: one row per product at its printed price | 6 |
| `manage-library` | Tidy the material library: delete or copy a material, delete a swatch picture, save or restore a backup | 8 |
| `laminated-panel` | Laminated panels: a face, a core and a back as one sheet | 6 |
| `shared-catalog` | The shared CabDesign catalog: find a maker's product, copy it into your library, offer one, suggest a correction | 10 |
| `hardware-library` | The shop's Hardware Library: find, add, price, rename, hide or delete a hinge, slide, pull, knob, leg or other part | 7 |
| `set-joinery` | Read a job's joinery and say where to change it; one cabinet's drawer box joints | 8 |
| `joinery-library` | Read the shop's Joinery Library and say where to make or change a type or joint | 8 |
| `setup-construction` | How a job is built and how tall its room is: ceiling, toe kick, frameless or face frame, back, gaps, a construction method, one cabinet's box | 7 |
| `setup-from-earlier` | Set a project up the way your earlier projects were set up, as one request | 4 |
| `cut-list` | Send the design to the cut list, lay out the sheets, read the sheets, the yield and the layout's cost, mark a job cut, report the parts and totals, and say what to buy | 12 |
| `cut-list-parts` | Read, add, change, copy and delete cut list parts by hand, set the grain or edgebanding of several at once, and set the board for a group of parts | 12 |
| `sheet-stock` | Shop Sheet Stock and Shop Edgebanding: read what is stocked, add sheets, remnants and edgebanding, change a row's count or price, remove a row | 10 |
| `cnc-pack` | The CNC shop pack (DXF files, parts list, hole list) for the shop that runs the CNC, the cut list prints, and the DXF, SVG and CSV exports | 6 |
| `spec-photo` | Photos or sketches of door and drawer fronts with sizes into cut list parts, as one request | 3 |
| `quote` | The Designer's estimate as CabDesign gives it, a project's own rates and charges, and the shop rates and company details | 7 |
| `company-standards` | Read the Company Standards on Shop Details and change them: the height for uppers, StackDesign defaults, rounding, the countertop around a cutout, the glue-up loss and label templates | 9 |
| `stack-walls-setup` | The walls of a StackDesign job: add, rename, switch, delete, size, and what the cabinets work around | 12 |
| `stack-cabinet` | A StackDesign cabinet: boxes found by name in the catalog, copy, rename, delete, auto-place, your inventory, the cut list | 20 |
| `stack-elevation` | Print or download the elevation drawing of a StackDesign wall | 6 |
| `stack-inventory-report` | Which Systainers the shop owns, how many are in cabinets and how many are free, across every job, in one read | 1 |
| `unit-converter` | Exact length math through CabDesign: add, take away, split, and convert between units | 3 |
| `feedback` | A short report for the CabDesign team, ready for you to send | 1 |

## Quick start

1. Install the plugin. In Claude Code:

   ```
   /plugin install cabdesign --marketplace BespokeWoodcraftStudio/cabdesign-plugins
   ```

   [SETUP.md](SETUP.md) has the steps for Claude, Claude Code, Codex and the Gemini CLI.
2. Start a new chat and run `/cabdesign:onboard`.
3. Sign in to CabDesign when your AI app asks, and allow the permissions you want. To let your AI ask for changes, allow "Change a saved design one named step at a time".
4. Answer each request in CabDesign with **Yes, do it** or **No**.

## Design principles

- **Ask before changing.** Every change is a request you answer in CabDesign. The skills never say a change is done until CabDesign says it was made.
- **Only real values.** Sizes, prices, ids and catalog codes come from CabDesign or from you, never from a guess. A size seen only in a picture is asked for.
- **Your unit, your settings.** Sizes are said in your project's unit, and your own project defaults, shop rates and material names come first.
- **Short and one step at a time.** Replies are a sentence or two, with one next job.

## Tested with

Measured with `claude plugin eval` (see `evals/cabdesign/` at the repository root) on Claude Sonnet, 11/11/2026, Claude Code 2.1.322: 5 of 5 cases pass with the plugin (overall score 1.0), answered from mocks of the CabDesign tools with no account connected. The cases check that a change is reported as waiting for your Yes, that sizes go out in millimeters and come back in your unit, that a missing size is asked for, that a request's status is read once, and that the job's material uses the job default. The skills are written for Claude Sonnet or Opus; a smaller model may skip steps.

## Support

support@cabdesign.app · [Privacy](https://cabdesign.app/privacy) · [Terms](https://cabdesign.app/terms)
