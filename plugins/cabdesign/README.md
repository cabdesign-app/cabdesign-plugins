# CabDesign

Cabinet design workflows for your own AI app, powered by your CabDesign account through the hosted CabDesign connector at `https://studio.cabdesign.app/v1`.

The connector gives an AI app CabDesign's tools: 283 of them, the same ones CabDesign's own assistant uses. Its address lists 14 everyday tools and a small front door: `find_tools` finds any other tool by plain words or its exact name, and `run_read`, `run_add` and `run_change` run it, so a session starts cheap and every tool stays reachable. `https://studio.cabdesign.app/v1?tools=all` lists every tool instead, for an app that searches tools itself or wants a permission rule per tool; the skills work at either address. This plugin adds the jobs: which tools to call, in what order, when to ask the person, and when to stop. Your AI makes each change in CabDesign at once, reads back what it built, and can undo any change with one call.

## What you get

Ten skills, one per job a shop does. A skill's description is all an app loads at the start; its steps for each job are in its `references/` folder and load only when that job is asked for. Start with `/cabdesign:get-started`.

| Skill | The jobs | Its references |
| --- | --- | --- |
| `get-started` | First run: check the connection, explain how changes and Undo work, open a project; start, rename, copy, open or delete a Designer project or StackDesign job; save, list and restore versions; the job's customer and numbers; set a project up like earlier ones; read your account (plan, renewal, email updates) | onboard, manage-projects, setup-from-earlier, account |
| `design-room` | Walls and cabinets from your pictures and words; islands; windows, doors, columns, appliances and sinks; a Top Filler band or a Wall Panel on a wall; floating shelves; the rooms of a job; what the Designer shows (plan colors, grid, guide lines); your own catalog and named cabinets; the Problems list; check a design, undo a change | design-room, designer-facts, room-items, wall-parts, job-rooms, designer-show, designer-catalog, floating-shelf, check-design |
| `edit-cabinets` | A cabinet already in the design (fronts, drawers, shelves, finished ends, handles, sink base, its box); how the job is built; saved styles and sets; joinery and the Joinery Library | edit-cabinet, setup-construction, styles-and-sets, set-joinery, joinery-library |
| `materials` | The job's boards, edgebanding and grain; a supplier price list into your library; tidy or back up the library; what a quantity costs; Shop Sheet Stock and offcuts; laminated panels; finish colors; the shared CabDesign catalog | set-materials, import-supplier-pricing, manage-library, cost-calculator, sheet-stock, laminated-panel, finishes, shared-catalog |
| `hardware` | A maker's hinge, slide, pull, knob, leg or lift on cabinets; the Hardware Library; Gola; the countertop, backsplash, hardware finish and hardware set | cabinet-hardware, hardware-library, gola-profiles, countertop-and-hardware |
| `cut-list` | Send the design to the cut list, lay out the sheets, the parts, totals, yield, cost and buy list; cut list parts by hand or from a photo of fronts; the CNC shop pack, prints and exports | cut-list, cut-list-parts, cnc-pack, spec-photo |
| `quote-and-reports` | The Designer's estimate, a project's own rates and charges, extra items and spare parts, the shop rates and company details; saved quotes and new versions; every report on the Reports page, read or printed; the plan and elevation drawing sheets | quote, extra-items, print-drawings |
| `stackdesign` | A StackDesign job's walls and setup, its cabinets and Systainers, the inventory and the inventory report, a wall's elevation | stack-walls-setup, stack-cabinet, stack-elevation, stack-inventory-report |
| `shop-standards` | The Company Standards on Shop Details (units, defaults, rounding, glue-ups, labels), and the shop's pricing tables | company-standards |
| `requests-and-feedback` | What your AI changed, and undoing a change; a bug report or feedback for the CabDesign team; exact length math and units | check-approvals, feedback, unit-converter |

## What is new in 0.4.23

Still 283 tools, 14 everyday ones; four take new fields: `designer_get_design_state` (`cursor`), `designer_set_applied_panels` (a top or bottom's `front` and `front_adjust_mm`), `designer_add_wall_part` and `designer_update_wall_part` (`grain`, `edgebanding.cutout`).

- **A whole design in one read** (design-room, edit-cabinets, hardware, materials): `designer_get_design_state` is never refused for size; each cabinet type's usual values come once under `cabinet_usual`, and a very large design comes a page at a time with `next_cursor`. A project of one room takes no `room_id`, and another project of the design is named by `project_id`.
- **Sections drilled and joined** (edit-cabinets, cut-list, quote-and-reports): a sectioned cabinet's 32 mm holes run only in the sections that take shelves and stop at each divider, the Fixed Divider Shelf takes the Side To Fixed Shelf joint, and the quote and the reports name the box by its sections, top first.
- **The applied top and bottom on the front plane** (edit-cabinets, design-room, cut-list): `door-front` sets a top's or bottom's front edge flush with the fronts (new projects start so), `as-set` keeps it at the side panels, a signed adjustment moves it, and the cut list cuts the new depth.
- **The corner says when it is held** (design-room): the Designer holds the corner reserve only where the other run reaches the corner, `designer_layout_run` says each corner's state, and the Problems list says when the fronts nearest a free corner cannot open, with three ways out.
- **Wall panels round a window** (design-room, cut-list): a Wall Panel or Top Filler is cut round the window or door inside it as one piece, with its edgebanding, a grain up or along the wall, its name kept on the cut row, and a corner overlap said with the numbers.
- **Clearance fillers and limiters** (design-room, hardware): an appliance's clearance filler runs from the floor to a tall appliance's top with its match in the upper row, open slots are offered, a fitted limiter reads as fitted, a limiter no longer needed can be taken off, and a free-standing wall at a run's end counts for the door swing.
- **Lamello ends and codes** (cut-list, edit-cabinets): every Lamello line names the end it is measured from, Divario lines give finished and sawn figures and the shelf end, `lamello-p-system.csv` gains `along_end`, `across_end` and `part_end`, and every Lamello label and the mounting panel's note carry the part code.

## What is new in 0.4.22

Still 283 tools, 14 everyday ones; `cabdesign_run_steps` now says how much one call holds.

- **Cabinets built in sections** (edit-cabinets, hardware, design-room, cut-list): each section's drawer boxes are cut from its own opening and drilled for their runners, its doors get their own hinge cups and plate line, the Problems list checks each section's drawer fronts against its own face, a saved job says once what moved, and the box is named by its sections, top first ("Tall, 2 doors over 3 drawers").
- **Every drawer of a bank drilled** (hardware): a box cut from its share of the opening has its floor at the bottom of that share, the top drawer included.
- **Lamello on the bench sheet and the Cut List's labels** (cut-list, edit-cabinets, shop-standards): each groove and access hole on its own line, a `lamello` column in `labels.csv`, the filler mounting panel's note naming its joint and count, and Divario P-18 shelves grooved, bored and written to the pack.
- **One front plane per run** (edit-cabinets, design-room, hardware): with Door Gap From Hinge on, every overlay front of a run, drawer fronts and flush fillers included, stands at the run's deepest hinge gap, and a flush filler never asks for an opening limiter.
- **Truer notes** (design-room, edit-cabinets, cut-list, hardware): reads open a saved design as the Designer does, a Top Filler never raises a drawer faces row, a cabinet with its holes Off gets no 32 mm note, a split filler's pieces go by tag, a shelf change names the cut rows it changed, and Salice's span rule names a way out only when one clears it.
- **A resend is safe** (design-room, requests-and-feedback): the same key answers `replayed` with the `change_id` it made, so Undo still works; a kitchen of about 60 steps fits one call, past that one call per wall; `design.doc_version` counts changes to every project in the design.

## What is new in 0.4.21

No change to the tools: still 283 tools, 14 everyday ones.

- **Hinge plate holes at the maker's printed size, with the page** (hardware, cut-list): a Salice BAP plate with pre-mounted Euro screws (BAPGR, for example BAPGR39/16) is drilled ø5 x 11 mm and a knock-in BAP7R ø10 x 11.5 mm, as Salice Silentia+ USA p.62 prints them, and each hinge plate hole line names that page; a shop row's own Screw Hole Diameter and Screw Hole Depth, both set, still win.

## What is new in 0.4.20

No change to the tools: still 283 tools, 14 everyday ones.

- **Where Blum's hinges are sold** (hardware): Blum's built-in hinges, mounting plates and the 70T3553 limiter that Blum's 2025 US hinge catalog prints name the United States; in Canada and International they read as not stated by Blum, never as not sold.
- **A hinge's Default Plate reaches the connector's drilling** (hardware, cut-list): `designer_get_part_drilling` and `designer_send_to_cut_list` drill each door for the plate the shop set on its hinge, as the Designer's own Send To Cut List does; a plate row's id given as the Default Plate saves that row's part number.

## What is new in 0.4.19

No change to the tools: still 283 tools, 14 everyday ones.

- **The design audit, read as CabDesign answers it** (design-room): the findings in the answer's order, never dropped or re-ranked; a finding whose check names no source yet has `source` null and `not_sourced` lists that check; a drilling finding has no fix; after a fix, the audit read again says what it lists now.

## What is new in 0.4.18

Still 283 tools, 14 everyday ones; no new tool. `designer_set_room_look` takes one `floor`, `floor_angle_deg` and `solid_walls` in place of `floor_color` and `floor_style`.

- **The room's look in one pop-up:** one floor choice, its direction and Solid Walls (design-room).
- **Hinges by door material and angle:** a Salice Universal CB glass or 8 mm panel door takes its own part and bores no cup, the Series 200 rows hold their figures by angle, and a Grass pick drills as Grass's own on every project (hardware).
- **Salice Futura runners** carry Salice's screw rows (hardware).
- **One row per part** on a maker or SKU change and on a copy (hardware).
- **Every Designer send carries its drilling stamp,** and hinge holes name the cup pattern's page (cut-list).
- **Costs not known:** the category total and Materials Subtotal read Not Known, unknown labor reads Not Set, and Pricing Setup says where a real job's overhead is set (quote-and-reports).
- **A face frame drawer bank taller than its face** is cut to fit and said; SERVO-DRIVE's power supply is on the buy list (edit-cabinets).

## What is new in 0.4.17

No change to the skills or the tools: still 283 tools, 14 everyday ones. This release readies the plugin for Anthropic's plugin directory.

- **The listing's icon.** The plugin's manifest names its icon, `assets/logo.png`, for the directory listing. Claude Code does not read it, so nothing changes in an app.
- **Installing the Gemini CLI extension.** The setup guide now points to the Gemini CLI's own guide to installing extensions, with this repository's address, in place of a command to copy.

## What is new in 0.4.16

Still 283 tools, 14 everyday ones; no new tool. `designer_audit_design` takes `ideas`, and `outputs_get_report` and `outputs_print_report` take `print_for` and `drilling_only`.

- **Your own ideas in the audit.** Send your ideas back to `designer_audit_design` with `ideas`: each one it can cite comes back with its source and a fix tried on a copy, each one it cannot is a question with `why_asked`; one trial per answer across fixes and ideas. The Designer page's Audit This Design button gives the same audit as a Design Audit card (design-room).
- **Face frame runner screws on a flush side are drilled.** Each is the maker's figure from the frame's front face less the frame's thickness, from the side's own front edge; the stile, blocking, an inset front and a box taller than its opening are still said, not drilled. A drawer bottom carries the chosen clip's screw marks and a drawer back its hook bores (hardware, cut-list).
- **A pull's holes come from its own row on every send.** Every route to the Cut List reads the pull's row as the library holds it then, with one mark that says so when the row has no hole count or centers (hardware, cut-list).
- **Runner packaging and cabinet member.** Maker Packaging says the box the maker packs a runner in, and a slide's `specSummary` names its Cabinet Member (hardware).
- **The hinge calculator by Salice's own pages.** K is searched in the hinge's printed range; a Universal CB door of glass or 8 mm panel takes its own law and K 0 to 22 (`material`), Universal CB is full overlay only, and the Series 200 155 degree cup is 8 mm deep (hardware).
- **The library holds one row per part.** A catalog add answers `in_library` when the library already holds the same maker and part number, its own or a built-in one; a merge that keeps the built-in row is refused when a project picked a copy (hardware, materials, design-room).
- **Labels and the CNC pack.** Each part's label prints its fixed shelf joints and pull holes; a served fixed shelf's Domino mortises are `shelf_joint` rows; a job the Outputs page hands off keeps the drilling settings (cut-list).
- **The drilling sheet.** `drilling_only` prints the Assembly Report's Drilling section alone, and `print_for` prints it for another 32 mm tool without changing the project (quote-and-reports).
- **Drilling settings back to Not Set.** `none` puts a shop's drilling setting back to Not Set (shop-standards).
- **Costs by category and the overhead.** Cost By Category reads Not Known for a category with an unpriced line; an overhead never set reads Not Set in the job estimate; In Your Labor Rate and Not In This Price say how the overhead stands (quote-and-reports).

## What is new in 0.4.15

- **Audit the whole design.** `designer_audit_design` (new) lists every check's finding worst first with its source, the drilling problems included, and a `fix` for each: one change tried on a copy first (`preview`: what it clears and adds), or where on the Designer page the person makes it; your own ideas come after the findings and cite a source (design-room).
- **Drilling problems.** `designer_get_drilling_problems` and `cutlist_get_drilling_problems` (new, 283 tools) list holes that overlap or meet, a 32 mm hole a screw left out and what could not be placed, as the Cut List's Problems sign shows them, and `designer_get_problems` and `designer_check_design` carry the same rows in a `drilling` block, listed and never counted; they inform, never block (design-room, cut-list).
- **Fixed shelves held by their joint are set from here.** `fixedShelfJoints`, `fixedShelfHeldBy` and `dominoFirstMm` on `designer_set_project_defaults`, `new_projects_fixed_shelves_held` and `new_projects_domino_first_tenon` on `shop_set_cabinet_defaults`, `designer_set_cabinet_joint` at `side-fixed-shelf`, and `designer_get_cabinet_joints` reads the shelf's row; the bench sheet, the CNC pack (`MARK_SHELF_LINE`, `SLOT_W..._Z...`, FIXED SHELF JOINTS BY HAND) and each part's `lines` carry the joint. 0.4.14 said production refused these keys (edit-cabinets, shop-standards, cut-list).
- **Pulls are placed and printed.** A pull row's own Door Offset and Drawer Position place every pull that wears it; the bench sheet prints its holes and the CNC pack drills them, or marks them when the row has no hole size (hardware, cut-list). 0.4.14 said pull holes were not printed.
- **Each part's bench sheet lines.** `cutlist_get_part_drilling` and `designer_get_part_drilling` give each part's `lines`, the bench sheet's Drilling block word for word; the Assembly Report has a Drilling section under each cabinet; the CSV's Hinge column measures from the project's end (cut-list, quote-and-reports).
- **Blum and Grass hinges by their own catalogs.** A new project bores, buys and counts Blum hinges by Blum's 2025 US catalog and Grass hinges by Grass's own pages (overlay law, plates, cup pattern, reveal, hinges per door, face frame hinges and plates); a saved job keeps its numbers until it takes the corrections, and a saved job's Changed Since You Saved row says what a corrected maker number moved (hardware, design-room). Grass hinges and plates do not state Canada; 0.4.14 said every Grass America part was sold there.
- **Opening limiters.** Eight built-in limiters (Salice and Blum) with their angle and page; the buy line cites the part's page; one door takes its own limiter with `door`; a door that swings into a wall or a front standing forward gets a Problems row with its maker's limiter and a `take` (hardware, design-room).
- **Refresh from the library.** A saved cabinet's copy of a part that the library now changes is offered as a row with `changes`, and `refresh_all` refreshes every older copy in a room in one change; `hardware_update_from_maker` writes over the connector with a `change_id` (design-room, hardware).
- **Merging duplicates moves the picks.** `hardware_merge_duplicates` now moves every cabinet's pick, project default and saved hardware set to the kept row (`picks_moved`, `projects_changed`) (hardware).
- **A cost not known.** The working quote reads Not Known, never $0.00 or a 100% margin, when no cost is priced, and At Most while part of it is; its `rate` says whether the customer sees the feet and the rate (quote-and-reports).

## Earlier releases

The notes of 0.4.0 to 0.4.14 are in this repository's history: each release commit names what changed.

## Quick start

1. Install the plugin. In Claude Code:

   ```
   /plugin install cabdesign --marketplace cabdesign-app/cabdesign-plugins
   ```

   [SETUP.md](SETUP.md) has the steps for Claude, Claude Code, Codex and the Gemini CLI.
2. Start a new chat and run `/cabdesign:get-started`.
3. Sign in to CabDesign when your AI app asks, and allow the permissions you want. To let your AI make changes, allow the permission to change your designs.
4. Ask for the work. Your AI makes it in CabDesign, says what it built, and undoes any change you want back.

## Design principles

- **Build, then check.** Your AI makes each change at once and reads back what CabDesign answered before the next one. It names what a removal takes out and asks you first, and any change can be undone.
- **Only real values.** Sizes, prices, ids and catalog codes come from CabDesign or from you, never from a guess. A size seen only in a picture is asked for.
- **Your unit, your settings.** Sizes are said in your project's unit, and your own project defaults, shop rates and material names come first.
- **Short and one step at a time.** Replies are a sentence or two, with one next job.

## Tested with

Measured with `claude plugin eval` (see `evals/cabdesign/` at the repository root) on Claude Sonnet, 11/11/2026, Claude Code 2.1.322: 5 of 5 cases pass with the plugin (overall score 1.0), answered from mocks of the CabDesign tools with no account connected. Those cases checked that a change was reported as waiting for your Yes, that sizes go out in millimeters and come back in your unit, that a missing size is asked for, that a request's status is read once, and that the job's material uses the job default. Version 0.3.0, against the connector's tools as production serves them on 12/02/2026 (Claude Code 2.1.334, Claude Sonnet, one run each): 11 of 11 cases pass, one or more for each of the 10 skills: a rename, a saved version and a new cabinet group made at once, a new wall with its length and name as one job, a new StackDesign wall with its width as one job, the CNC pack handed over by its one-hour link, a hardware part, a shop standard, three quote charges, an offer to the shared catalog, and feedback sent with the person's choice of updates. The skills are written for Claude Sonnet or Opus; a smaller model may skip steps.

## Support

support@cabdesign.app · [Privacy](https://cabdesign.app/privacy) · [Terms](https://cabdesign.app/terms)
