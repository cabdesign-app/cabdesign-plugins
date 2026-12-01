# Countertop and hardware (reference of the `hardware` skill)

Formerly the `countertop-and-hardware` skill; its command /cabdesign:countertop-and-hardware is now /cabdesign:hardware. When to read this file: Set a CabDesign job's countertop, a different countertop on one wall's run or on the island, a wall's backsplash (on or off, how high, what it is made of), the hardware finish the 3D view shows, and which of the shop's saved hardware sets the job follows. Each change goes to CabDesign as a request the person approves. Use when the person invokes /countertop-and-hardware, names a countertop or a backsplash (quartz, granite, butcher block, a 4 inch splash, full height to the uppers), wants another top on the island or on one run, or names a hardware finish (brushed nickel, matte black) or a hardware set for the job. For the cabinet boards use set-materials.

Other jobs this file names, and where each one is now: `quote` is `quote-and-reports`, references/quote.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `cabdesign_proposal_status` | directly (on your list) |
| `designer_set_project_surfaces` | `find_tools` with `designer_set_project_surfaces`, then `run_add` |
| `designer_set_countertop` | `find_tools` with `designer_set_countertop`, then `run_add` |
| `designer_set_backsplash` | `find_tools` with `designer_set_backsplash`, then `run_add` |
| `shop_get_shop_state` | `find_tools` with `shop_get_shop_state`, then `run_read` |
| `shop_set_countertop_standards` | `find_tools` with `shop_set_countertop_standards`, then `run_change` |
| `designer_set_hardware_set_part` | `find_tools` with `designer_set_hardware_set_part`, then `run_add` |
| `hardware_search_hardware` | `find_tools` with `hardware_search_hardware`, then `run_read` |

Put the countertop, the backsplash and the hardware look on a job, the way Project Setup, Countertop And Hardware and each wall's and island's Countertop and Backsplash sections do in CabDesign.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_proposal_status`
- The whole job: `designer_set_project_surfaces`
- One wall's run or one island: `designer_set_countertop`
- One wall's backsplash: `designer_set_backsplash`
- How much countertop the shop keeps around a sink or cooktop cutout: `shop_get_shop_state`, `shop_set_countertop_standards`
- The part one row of a saved hardware set holds: `designer_set_hardware_set_part`, with `hardware_search_hardware` to find the part

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`. `designer_set_countertop` takes the wall's or the island's own id as `target_id`, because `id` names the saved design. `shop_set_countertop_standards` takes only `cutout_edge_min`, and `hardware_search_hardware` takes `query`.

## House rules

The house rules in SKILL.md apply.

## What CabDesign does with these

- **A look, never a part.** The countertop, the backsplash and the hardware finish are drawn in the elevation and the 3D view only. CabDesign cuts, counts and prices none of them, so the cut list and the price do not change.
- **The job's top and a run's own.** Every wall run and island uses the job's countertop unless it was given its own. A run's own top wins; an empty `material_id` puts that run back on the job's top.
- **A counter needs cabinets.** A wall with no cabinets shows no countertop and no backsplash. They show once cabinets are on it.
- **The backsplash belongs to a wall.** It is on by default on every wall with cabinets, 100 mm (3 15/16 inches) tall. It is either a set height above the counter, or runs up to the underside of the cabinets hanging above; where nothing hangs above, it rises to where the job's uppers hang by default. Behind a range or a cooktop with a hood above, it runs up to the hood, whatever height is set. It never runs behind a cabinet or across a window. It is made of a countertop material, or matches the countertop when none is picked. An island has no backsplash.
- **The hardware finish** is the metal look of the pulls, appliance handles and door and window hardware in the 3D view.
- **A hardware set** is one of the shop's saved sets of hinges, slides and pulls. The job's cabinets take their hardware from the set the job follows; a cabinet given its own hardware keeps it.

## Steps

### 1. Read the design

Find the project with `list_projects` and confirm which one. Call `designer_get_design_state` with its `id`. Keep:

- the `unit`
- each wall's `id` and `name`, and which walls have cabinets (each cabinet's `wallId` names its wall)
- each island's `id` and `name` (the island's own `id`, never a side's `ref`)
- `countertops`: each countertop material's `id` and `name`, the only ids the countertop and the backsplash take
- `hardwareFinishes` (each `id` and `name`) and `hardwareSets` (by name)
- in `defaults`, `countertopMaterial` and `hardwareMaterial`: the ids the job uses now (empty is the default look)

If the read says the project has more than one room, read it again with `room_id` for the room the person means. Say which room when you send, so they answer with that room open in the Designer.

### 2. Match their words to real rows

- Match the countertop, the finish or the set to a row by its name. Two that could fit, or none: ask which, naming the real ones. Never send a name where an id is asked, and never guess an id. Only the hardware set is sent by its name.
- Nothing fits: say it is not in the shop's library yet, name the ones that are, and say it is added on the Materials page in CabDesign (or with the `set-materials` job). Then carry on once it is there.
- Where it goes: "the countertops", "the whole kitchen", "all the tops" is the job. A wall they name or the island is that run only. When you cannot tell, ask once, recommending the whole job.
- A wall with no cabinets: say it shows no counter or backsplash until cabinets are on it, and send only if they still want it.

### 3. Send the request

- **The job's countertop, hardware finish or hardware set:** `designer_set_project_surfaces` with only what changes. The countertop (`countertop_material_id`) and the finish (the hardware_finish_material_id field) take an id from the read, or `""` for the default look. The set (the hardware_set field) takes a name from `hardwareSets`, or `""` to follow no set. One request can carry all three.
- **One wall's run or one island:** `designer_set_countertop` with `surface` (`wall` or `island`), `target_id` (that wall's or island's id) and `material_id`. `""` puts it back on the job's countertop. One request per run.
- **A wall's backsplash:** `designer_set_backsplash` with `wall_id` and only what changes:
  - off or back on: `on` false or true
  - a height they gave: `mode` `height` and `height_mm` in millimeters (4 inches is 101.6, 6 inches is 152.4)
  - up to the cabinets above: `mode` `to-uppers`, with no `height_mm` (sending a height switches it back to a set height)
  - what it is made of: `material_id` from `countertops`, or `""` to match the countertop

  One request per wall. "Every wall": one request for each wall that has cabinets.
- **How much countertop stays around a sink or cooktop cutout:** read `shop_get_shop_state` first, then `shop_set_countertop_standards` with `cutout_edge_min`, the length exactly as the person said it ("1 1/2 in", "38"). Empty text clears the shop's own standard, so designs use the usual one. Never a number you suggested or worked out. A number past the ceiling is refused in the page's own words: pass it on. This is the shop's standard on Shop Details, not this job's alone: say so once.
- **The part one row of a saved hardware set holds:** `designer_set_hardware_set_part` with `part` (`hinge_overlay`, `hinge_inset`, `hinge_plate`, `lift_system`, `drawer_guide`, `door_pull`, `drawer_pull`, `leg`, `shelf_pin`, `rod` or `rod_support`), `item_id` and the hardware_set field, the set's name as `hardwareSets` lists it (left out, this project's). `item_id` is the part's id or its maker and part number from `hardware_search_hardware` (search one word or one part number at a time; references/cabinet-hardware.md, step 2, has the steps), or `""` for the Shop Standard. Never name a part the search did not return.

When the person gave every value, send without asking first: their Yes in CabDesign is the check. Requests that do not need each other's answers go out together in one reply. A refusal comes back in the tool's own words (no such countertop, no such set): say it and name the real choices it lists.

Say "waiting for your Yes in CabDesign" on the Designer, pass on any link the answer gives, and end the turn.

### 4. Read it back

When they say they answered, `cabdesign_proposal_status` once for each `proposal_id`.

- `applied`: say what each step's note says. The read's `defaults` show the job's countertop and finish; a run's own top and a wall's backsplash are not in the read, so the step's note is the read-back. The shop's cutout standard reads back from `shop_get_shop_state`; a saved set's row part is not in the design read, so the step's note is the read-back.
- `declined`: nothing changed; ask what to change.
- `failed`: say which step stopped and why.
- An answer that the design changed after the request: read the design again and send that step again.

## What no tool does yet

Say plainly that it is done in CabDesign, on the page named:

- **Make a saved hardware set, copy one, add a row to one, or change a set other than the part one of its rows holds** (its hinges, slides and pulls): Project Setup, Hardware Sets, with + New Hardware Set.
- **Charge for a countertop:** CabDesign never prices one. A shop that charges for the top adds it as an extra item in Project Setup, Extra Items And Services.
- **A backsplash on an island, or the slab's height, thickness, overhang or edge:** CabDesign has no setting for these.

## Done

One sentence: what the job's top and each changed run or wall show now, and that nothing is cut or priced. Offer one next job, usually the quote (`quote`).
