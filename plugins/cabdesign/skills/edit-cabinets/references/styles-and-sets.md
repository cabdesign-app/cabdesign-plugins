# Styles and Sets (reference of the `edit-cabinets` skill)

Formerly the `styles-and-sets` skill; its command /cabdesign:styles-and-sets is now /cabdesign:edit-cabinets. When to read this file: Put a CabDesign job on the shop's saved Styles and Sets, one change each: a construction method, a front style for the whole job or only the uppers (slab, shaker, raised panel, five-piece, glass), and a hardware set. Say where in CabDesign to save, copy or change a construction method, front style, material assignment, hardware set or saved connection, which no tool does from outside CabDesign yet, except the part one row of a saved hardware set holds. Use when the person invokes /styles-and-sets, names a door or drawer front style, asks for glass uppers, asks to set a job up with their saved method, fronts or hardware set, or asks to save or change a method, front style, material assignment, hardware set or connection. For one part's board use set-materials.

Other jobs this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `cabdesign_get_change` | directly (on your list) |
| `hardware_search_hardware` | `find_tools` with `hardware_search_hardware`, then `run_read` |
| `designer_use_construction_method` | `find_tools` with `designer_use_construction_method`, then `run_change` |
| `designer_set_project_front_style` | `find_tools` with `designer_set_project_front_style`, then `run_add` |
| `designer_set_project_surfaces` | `find_tools` with `designer_set_project_surfaces`, then `run_add` |
| `designer_set_hardware_set_part` | `find_tools` with `designer_set_hardware_set_part`, then `run_add` |
| `cabdesign_run_steps` | directly (on your list) |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |

A shop names its building blocks once, on its CabDesign account, and points any job at them: construction methods, front styles, material assignments, hardware sets and saved connections. From here you can point a job at a saved construction method, front style or hardware set. Saving, copying or changing one is done in CabDesign, except the part one row of a saved hardware set holds, which is changed from here.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_get_change`, `hardware_search_hardware`
- Point the job at a saved set: `designer_use_construction_method`, `designer_set_project_front_style`, `designer_set_project_surfaces`
- Change the part one row of a saved hardware set holds: `designer_set_hardware_set_part`
- Several changes as one job, and putting one back: `cabdesign_run_steps`, `cabdesign_undo_change`

Every Designer tool takes `id`, the saved design's id from `list_projects`, an optional `project_id`, and `room_id` on a project of several rooms. `hardware_search_hardware` takes `query`.

## House rules

The house rules in SKILL.md apply.

## What a saved set does to the job

- **A construction method** sets every construction setting of the job: how the box goes together, the gaps around the doors and drawer fronts, the drawer boxes and the trim. Cut sizes can change across the whole job. A setting made on one cabinet stays.
- **A front style** is how the doors and drawer fronts are built (slab, shaker, raised panel, five-piece or glass) with its frame sizes. Every cabinet that was not given its own style follows it, cabinets added later too, and the uppers can follow a style of their own. The drawing and the cut list change with it.
- **A hardware set** names the hinges, drawer guides and pulls the job orders. Its hinge bores the doors and its drawer guide sizes each drawer box, so the cut list can change. A cabinet or a door given its own pick keeps it.
- **A material assignment** names which material each part is made from. No tool puts a job on one from here yet.
- **A saved connection** is a named way of joining the case corners. A construction method points at one, and naming a connection changes no cut until a method does. No tool works on connections from here yet.

## Steps

### 1. Read the job

Call `list_projects` for the design's id when you do not have it, then `designer_get_design_state`. On a project of several rooms the answer names the rooms: read again with the `room_id` of the room the person means. Keep:

- `constructionMethods`: the shop's saved methods, by name.
- `frontStyles`: each saved front style's `id`, `name` and `panelStyle` (`slab`, `shaker`, `raised-panel`, `5-piece` or `glass`). In `defaults`, `frontStyleId` is the style the job follows (empty: none) and `frontStyleIdUpper` is the uppers' own (empty: they follow the job).
- `hardwareSets`: the shop's saved hardware sets, by name.

The read does not say which method or hardware set the job follows now. When the person asks, say so: on the Designer in CabDesign, Styles and Sets, This job's assignments shows everything the job follows on one sheet.

### 2. Match their words to a saved one

Match by name, and a front style also by its kind ("shaker doors" is the shop's one shaker style). One clear match: use it. Two that could fit, or none: name the real ones and ask which. Never guess a name or an id. An empty list means the shop has none saved yet: say where to make one (step 5) and stop. When the job already follows what they asked for, say so and make no change.

### 3. Make the changes

- **A construction method**: `designer_use_construction_method` with `method_name` exactly as the read lists it. Say once that every construction setting of the job follows it now, that cut sizes can change across the job, and that what is set on one cabinet stays. `cabdesign_undo_change` puts it back.
- **A front style for the whole job**: `designer_set_project_front_style` with the style's `front_style_id`, and `applies_to` left out.
- **A front style for the uppers only**: the same with `applies_to` `"uppers"`. "Glass uppers over shaker bases" is two changes, the job's style and the uppers' style, and neither changes the other. When the job already follows the base style, the uppers' change alone does it.
- **Stop following a front style**: `front_style_id` `""`. On the job, it goes back to its own front settings; on the uppers, they follow the rest of the job again.
- **A hardware set**: `designer_set_project_surfaces` with only the hardware_set field: the set's name as the read lists it, or `""` to follow no set. Leave out the countertop and the hardware finish, so they stay as they are.
- **The part one row of a saved hardware set holds** ("make the hinge in my Kitchen set a Blum CLIP top"): `designer_set_hardware_set_part` with `part` (`hinge_overlay`, `hinge_inset`, `hinge_plate`, `lift_system`, `drawer_guide`, `door_pull`, `drawer_pull`, `leg`, `shelf_pin`, `rod` or `rod_support`), `item_id` and the hardware_set field, the set's name as the read's `hardwareSets` lists it (left out, this project's). `item_id` is the part's id or its maker and part number, found with `hardware_search_hardware` (one word or one part number at a time; references/cabinet-hardware.md of the `hardware` skill has the steps), or `""` for the Shop Standard. Never name a part the search did not return. One change per row. Say once that its hinge bores the doors and its drawer guide sizes each drawer box, so the cut list can change.

When the person named what they want, make it without asking first: the read back is the check, and Undo is one call. Two or more changes go as ONE `cabdesign_run_steps` job, with a new `idempotency_key`. Say what the answer says was made, and pass on every line of `warnings`.

A name or an id that is not one of the shop's comes back refused with the real ones, and a hidden front style comes back saying it is hidden: pass the reason on and offer the real ones.

### 4. Read it back

The call answers at once with what it made.

- `applied`: say what the answer's steps say each one did. For a front style, check the answer's `result` (one `designer_get_design_state` read when it has none) for `frontStyleId` or `frontStyleIdUpper` holding the style's id. The read lists a hardware set by name only, so for a set's row part the step's note is the read-back.
- `failed`: nothing was written; say the step and `error.message`, fix that step and send the whole job again with a new key.
- `conflict`: nothing changed, because the design was saved at the same moment; send the same call again (same key).

### 5. Saving or changing a saved set: done in CabDesign

No tool saves, copies or changes a construction method, front style, material assignment, hardware set or saved connection from outside CabDesign yet, and none puts a job on a material assignment. Say so in one sentence and name the place below. For a method, a front style or a hardware set, offer to point this job at it once it is saved. Never send another change in its place. The one exception is the part one row of a saved hardware set holds: step 3 changes it.

| They want to | Where in CabDesign, on the Designer |
| --- | --- |
| Save this job's construction as a method, start a new one, or copy or change one | Project Setup, Saved Construction Methods: Save this project as a method, New method, or the method's own row |
| Add or change a front style | Project Setup, Front Styles: New front style, or the style's own row |
| Save which part gets which material as a set, change one, or put the job on one | Project Setup, Material Assignments: + New assignment, the set's own row, or Follow an assignment |
| Make, copy or change a hardware set, other than the part one of its rows holds | Project Setup, Hardware Sets: + New Hardware Set |
| Add or change a saved connection | Project Setup, Saved Connections: New connection, or the connection's own row |

Construction methods and fronts, material assignments and hardware sets are also under Styles and Sets in the Designer's left menu. To put boards on this job's parts now, without a saved set, use `set-materials`.

## Done

One sentence: what the job follows now. A method, a front style or a hardware set can change cut sizes, so offer the cut list next (`cut-list`).
