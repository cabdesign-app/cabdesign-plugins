# Countertop and hardware (reference of the `hardware` skill)

Formerly the `countertop-and-hardware` skill; its command /cabdesign:countertop-and-hardware is now /cabdesign:hardware. When to read this file: Set a CabDesign project's countertop, a different countertop on one wall's run or on the island, a wall's backsplash (on or off, how high, what it is made of), the hardware finish the 3D view shows, and which of the shop's saved hardware sets the project follows. Each change is made in CabDesign at once. Use when the person invokes /countertop-and-hardware, names a countertop or a backsplash (quartz, granite, butcher block, a 4 inch splash, full height to the uppers), wants another top on the island or on one run, or names a hardware finish (brushed nickel, matte black) or a hardware set for the project. For the cabinet boards use set-materials.

Other tasks this file names, and where each one is now: `quote` is `quote-and-reports`, references/quote.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_set_project_surfaces` | `find_tools` with `designer_set_project_surfaces`, then `run_add` |
| `designer_set_countertop` | `find_tools` with `designer_set_countertop`, then `run_add` |
| `designer_set_backsplash` | `find_tools` with `designer_set_backsplash`, then `run_add` |
| `outputs_get_report` | `find_tools` with `outputs_get_report`, then `run_read` |
| `shop_get_shop_state` | `find_tools` with `shop_get_shop_state`, then `run_read` |
| `shop_set_countertop_standards` | `find_tools` with `shop_set_countertop_standards`, then `run_change` |
| `designer_set_hardware_set_part` | `find_tools` with `designer_set_hardware_set_part`, then `run_add` |
| `hardware_search_hardware` | `find_tools` with `hardware_search_hardware`, then `run_read` |
| `designer_apply_hardware` | `find_tools` with `designer_apply_hardware`, then `run_add` |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `designer_set_closet_rod` | `find_tools` with `designer_set_closet_rod`, then `run_add` |
| `cabdesign_run_steps` | directly (on your list) |
| `shop_save_hardware_set` | `find_tools` with `shop_save_hardware_set`, then `run_change` |

Put the countertop, the backsplash and the hardware look on a project, the way Project Setup, Countertop And Hardware and each wall's and island's Countertop and Backsplash sections do in CabDesign.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`
- The whole project: `designer_set_project_surfaces`
- One wall's run or one island: `designer_set_countertop`
- One wall's backsplash: `designer_set_backsplash`
- The holes cut into the countertops, for the fabricator: `outputs_get_report` with `report` `bom`
- How much countertop the shop keeps around a sink or cooktop cutout: `shop_get_shop_state`, `shop_set_countertop_standards`
- The part one row of a saved hardware set holds: `designer_set_hardware_set_part`, with `hardware_search_hardware` to find the part

Every Designer tool takes `id`, the saved design's id from `list_projects`, and `project_id`. `designer_set_countertop` takes the wall's or the island's own id as `target_id`, because `id` names the saved design. `shop_set_countertop_standards` takes only `cutout_edge_min`, and `hardware_search_hardware` takes `query`.

## House rules

The house rules in SKILL.md apply.

## What CabDesign does with these

- **A look, never a part.** The countertop, the backsplash and the hardware finish are drawn in the elevation and the 3D view only. CabDesign cuts, counts and prices none of them, so the cut list and the price do not change. A hole cut into a countertop (a cooktop, a sink, a faucet on the deck) is listed for the fabricator on the Bill of Materials, under Countertop Cutouts (For The Countertop Fabricator): the cabinet under it, its width and its front to back, where its middle is from the cabinet's left side, and the manufacturer's cutout and what the manufacturer asks where a model names them. Each hole is drawn centered front to back on its cabinet; the fabricator sets it from the manufacturer's template. `outputs_get_report` with `report` `bom` reads that table (the `quote-and-reports` skill).
- **The project's top and a run's own.** Every wall run and island uses the project's countertop unless it was given its own. A run's own top wins; an empty `material_id` puts that run back on the project's top.
- **A counter needs cabinets.** A wall with no cabinets shows no countertop and no backsplash. They show once cabinets are on it.
- **The backsplash belongs to a wall.** It is on by default on every wall with cabinets, 100 mm (3 15/16 inches) tall. It is either a set height above the counter, or runs up to the underside of the cabinets hanging above; where nothing hangs above, it rises to where the project's uppers hang by default. Behind a range or a cooktop with a hood above, it runs up to the hood, whatever height is set. It never runs behind a cabinet or across a window. It is made of a countertop material, or matches the countertop when none is picked. An island has no backsplash.
- **The hardware finish** is the metal look of the pulls and door and window hardware in the 3D view. An appliance's handles and trim are drawn in the appliance's own finish, never this one (its Finish, the `design-room` skill).
- **Who supplies the project's hardware:** `designer_set_project_surfaces` with `supplied_by`, for example `{"pull": "customer"}` (any kind the tool lists: pull, hinge, hinge_plate, hinge_accessory, slide, slide_clip, leg, leg_part, lift, power_supply, rod, rod_support, shelf_pin, connector). Those parts stay drawn but leave the buy list and the price; `null` gives the kind back to the shop. A cabinet's own `supplied_by` (`designer_apply_hardware`) wins over the project's. Project Setup shows it as The Customer Supplies.
- **The project's closet rod finish** is its own setting beside the hardware finish: Project Setup, the Closet Rod Finish and Closet Rod Flanges rows. Over the connector, `designer_set_project_defaults` with `defaults.closetRodFinish` `{ rod, flange }` sets it: each part by its library name or id, or a color as `#rrggbb`; `""` puts that part back to Steel (Standard). The rod takes a hardware finish or a hardwood, the flanges a hardware finish or a color, never a wood; an unknown name, a sheet good, a wood flange or a bad color is refused in words and nothing changes. Every box with a rod takes it unless the box has its own (the Cabinet Editor's closet rod section, or `designer_set_closet_rod` `rod_finish` and `flange_color`, the `edit-cabinets` skill). With none anywhere, a rod is the standard steel and follows the project's hardware finish. `designer_get_design_state` reads the project's as `closet_rod_finish_default`, `{ rod_finish, flange_color }` by their library names or the color. Beside the finish, each closet can pick its own rod and end support (`designer_apply_hardware` slots `rod` and `rod_support`, references/cabinet-hardware.md): the finish names the look, the pick names the part the buy list orders.
- **A hardware set** is one of the shop's saved sets of hinges, slides and pulls. The project's cabinets take their hardware from the set the project follows; a cabinet given its own hardware keeps it.

## Steps

### 1. Read the design

Find the project with `list_projects` and confirm which one. Call `designer_get_design_state` with its `id`. Keep:

- the `unit`
- each wall's `id` and `name`, and which walls have cabinets (each cabinet's `wallId` names its wall)
- each island's `id` and `name` (the island's own `id`, never a side's `ref`)
- `countertops`: each countertop material's `id` and `name`, the only ids the countertop and the backsplash take
- `hardwareFinishes` (each `id` and `name`) and `hardwareSets` (by name)
- in `defaults`, `countertopMaterial` and `hardwareMaterial`: the ids the project uses now (empty is the default look)

If the read says the project has more than one room, read it again with `room_id` for the room the person means. Give that `room_id` with every change, and say which room you changed.

### 2. Match their words to real rows

- Match the countertop, the finish or the set to a row by its name. Two that could fit, or none: ask which, naming the real ones. Never send a name where an id is asked, and never guess an id. Only the hardware set is sent by its name.
- Nothing fits: say it is not in the shop's library yet, name the ones that are, and say it is added on the Materials page in CabDesign (or with the `set-materials` task). Then carry on once it is there.
- Where it goes: "the countertops", "the whole kitchen", "all the tops" is the project. A wall they name or the island is that run only. When you cannot tell, ask once, recommending the whole project.
- A wall with no cabinets: say it shows no counter or backsplash until cabinets are on it, and send only if they still want it.

### 3. Make the change

- **The project's countertop, hardware finish or hardware set:** `designer_set_project_surfaces` with only what changes. The countertop (`countertop_material_id`) and the finish (the hardware_finish_material_id field) take an id from the read, or `""` for the default look. The set (the hardware_set field) takes a name from `hardwareSets`, or `""` to follow no set. One call can carry all three.
- **One wall's run or one island:** `designer_set_countertop` with `surface` (`wall` or `island`), `target_id` (that wall's or island's id) and `material_id`. `""` puts it back on the project's countertop. One change per run.
- **A wall's backsplash:** `designer_set_backsplash` with `wall_id` and only what changes:
  - off or back on: `on` false or true
  - a height they gave: `mode` `height` and `height_mm` in millimeters (4 inches is 101.6, 6 inches is 152.4)
  - up to the cabinets above: `mode` `to-uppers`, with no `height_mm` (sending a height switches it back to a set height)
  - what it is made of: `material_id` from `countertops`, or `""` to match the countertop

  One change per wall. "Every wall": one change for each wall that has cabinets.
- **How much countertop stays around a sink or cooktop cutout:** read `shop_get_shop_state` first, then `shop_set_countertop_standards` with `cutout_edge_min`, the length exactly as the person said it ("1 1/2 in", "38"). Empty text or 0 is no check; never set is 1 1/2 in (38 mm), the Designer's starting value. Never say "the usual one". Never a number you suggested or worked out. A number is saved as given, with no most. This is the shop's standard on Shop Details, not this project's alone: say so once.
- **The part one row of a saved hardware set holds:** `designer_set_hardware_set_part` with `part` (`hinge_overlay`, `hinge_inset`, `hinge_plate`, `lift_system`, `drawer_guide`, `door_pull`, `drawer_pull`, `leg`, `shelf_pin`, `rod` or `rod_support`), `item_id` and the hardware_set field, the set's name as `hardwareSets` lists it (left out, this project's). `item_id` is the part's id or its manufacturer and part number from `hardware_search_hardware` (search one word or one part number at a time; references/cabinet-hardware.md, step 2, has the steps), or `""` for the Shop Standard. Never name a part the search did not return.

When the person gave every value and asked for the change, make it without asking first: the read back is the check, and Undo is one call. Two or more changes go as one `cabdesign_run_steps` call with a new `idempotency_key`, so they are made together and undone together. A refusal comes back in the tool's own words (no such countertop, no such set): say it and name the real choices it lists.

Say what the answer says was made, in the project's unit, and pass on every line of `warnings`.

### 4. Read it back

Check the answer: its `status`, its steps' notes and its `changes` (or `result`).

- `applied`: say what each step's note says. The read's `defaults` show the project's countertop and finish; a run's own top and a wall's backsplash are not in the read, so the step's note is the read-back. The shop's cutout standard reads back from `shop_get_shop_state`; a saved set's row part is not in the design read, so the step's note is the read-back.
- `failed`: nothing was written. Say the step and `error.message`, fix that step and send the whole call again with a new key.
- `conflict`: nothing changed; send the same call again (same key).

## What no tool does yet

Say plainly that it is done in CabDesign, on the page named:

- **Make a saved hardware set, copy one, add a row to one, or change a row of one** (its hinges, slides and pulls): `shop_save_hardware_set` makes it at once; `edit-cabinets` has the steps.
- **Charge for a countertop:** CabDesign never prices one. A shop that charges for the top adds it as an extra item in Project Setup, Extra Items And Services.
- **A backsplash on an island, or the slab's height, thickness, overhang or edge:** CabDesign has no setting for these.

## Done

One sentence: what the project's top and each changed run or wall show now, and that nothing is cut or priced. Offer one next task, usually the quote (`quote`).
