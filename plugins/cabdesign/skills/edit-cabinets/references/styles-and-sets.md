# Styles and Sets (reference of the `edit-cabinets` skill)

Formerly the `styles-and-sets` skill; its command /cabdesign:styles-and-sets is now /cabdesign:edit-cabinets. When to read this file: Put a CabDesign project on the shop's saved Styles and Sets, one change each: a construction method, a front style for the whole project or only the uppers (slab, shaker, raised panel, five-piece, glass), and a hardware set. Save, copy or change a construction method, front style, material assignment, hardware set or saved connection of the shop's, each made at once; putting a project on a material assignment stays on the page. Use when the person invokes /styles-and-sets, names a door or drawer front style, asks for glass uppers, asks to set a project up with their saved method, fronts or hardware set, or asks to save or change a method, front style, material assignment, hardware set or connection. For one part's board use set-materials.

Other tasks this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `set-materials` is `materials`, references/set-materials.md.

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
| `shop_save_construction_method` | `find_tools` with `shop_save_construction_method`, then `run_change` |
| `shop_save_front_style` | `find_tools` with `shop_save_front_style`, then `run_change` |
| `shop_save_material_set` | `find_tools` with `shop_save_material_set`, then `run_change` |
| `shop_save_hardware_set` | `find_tools` with `shop_save_hardware_set`, then `run_change` |
| `shop_save_connection` | `find_tools` with `shop_save_connection`, then `run_change` |
| `cabdesign_run_steps` | directly (on your list) |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |

A shop names its building blocks once, on its CabDesign account, and points any project at them: construction methods, front styles, material assignments, hardware sets and saved connections. From here you can point a project at a saved construction method, front style or hardware set. Saving, copying or changing one is done from here, each made at once, except putting a project on a material assignment and deleting or hiding a set, which are done in CabDesign.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_get_change`, `hardware_search_hardware`
- Point the project at a saved set: `designer_use_construction_method`, `designer_set_project_front_style`, `designer_set_project_surfaces`
- Change the part one row of a saved hardware set holds: `designer_set_hardware_set_part`
- Save or change a saved set of the shop's: `shop_save_construction_method`, `shop_save_front_style`, `shop_save_material_set`, `shop_save_hardware_set`, `shop_save_connection`
- Several changes as one call, and putting one back: `cabdesign_run_steps`, `cabdesign_undo_change`

Every Designer tool takes `id`, the saved design's id from `list_projects`, `project_id`, and `room_id` on a project of several rooms. `hardware_search_hardware` takes `query`.

## House rules

The house rules in SKILL.md apply.

## What a saved set does to the project

- **A construction method** sets every construction setting of the project: how the box goes together, the gaps around the doors and drawer fronts, the drawer boxes and the trim. Cut sizes can change across the whole project. A setting made on one cabinet stays.
- **A front style** is how the doors and drawer fronts are built (slab, shaker, raised panel, five-piece or glass) with its frame sizes. Every cabinet that was not given its own style follows it, cabinets added later too, and the uppers can follow a style of their own. The drawing and the cut list change with it.
- **A hardware set** names the hinges, drawer guides and pulls the project orders. Its hinge bores the doors and its drawer guide sizes each drawer box, so the cut list can change. A cabinet or a door given its own pick keeps it.
- **A material assignment** names which material each part is made from. `shop_save_material_set` makes or changes one; no tool puts a project on one from here yet (Follow an assignment, on the page).
- **A saved connection** is a named way of joining the case corners. A construction method points at one, and naming a connection changes no cut until a method does. `shop_save_connection` makes or changes one.

## Steps

### 1. Read the project

Call `list_projects` for the design's id when you do not have it, then `designer_get_design_state`; the read is refused without `id`. When the person names no project, take the newest CabDesign project: the shop's saved methods, styles and sets are the same in every project. On a project of several rooms the answer names the rooms: read again with the `room_id` of the room the person means. Keep:

- `constructionMethods`: the shop's saved methods, by name.
- `frontStyles`: each saved front style's `id`, `name` and `panelStyle` (`slab`, `shaker`, `raised-panel`, `5-piece` or `glass`). In `defaults`, `frontStyleId` is the style the project follows (empty: none) and `frontStyleIdUpper` is the uppers' own (empty: they follow the project).
- `hardwareSets`: the shop's saved hardware sets, by name.

The read does not say which method or hardware set the project follows now. When the person asks, say so: on the Designer in CabDesign, Styles and Sets, This project's assignments shows everything the project follows on one sheet.

### 2. Match their words to a saved one

Match by name, and a front style also by its kind ("shaker doors" is the shop's one shaker style). One clear match: use it. Two that could fit, or none: name the real ones and ask which. Never guess a name or an id. An empty list means the shop has none saved yet: say where to make one (step 5) and stop. When the project already follows what they asked for, say so and make no change.

### 3. Make the changes

- **A construction method**: `designer_use_construction_method` with `method_name` exactly as the read lists it. Say once that every construction setting of the project follows it now, that cut sizes can change across the project, and that what is set on one cabinet stays. `cabdesign_undo_change` puts it back.
- **A front style for the whole project**: `designer_set_project_front_style` with the style's `front_style_id`, and `applies_to` left out.
- **A front style for the uppers only**: the same with `applies_to` `"uppers"`. "Glass uppers over shaker bases" is two changes, the project's style and the uppers' style, and neither changes the other. When the project already follows the base style, the uppers' change alone does it.
- **Stop following a front style**: `front_style_id` `""`. On the project, it goes back to its own front settings; on the uppers, they follow the rest of the project again.
- **A hardware set**: `designer_set_project_surfaces` with only the hardware_set field: the set's name as the read lists it, or `""` to follow no set. Leave out the countertop and the hardware finish, so they stay as they are.
- **The part one row of a saved hardware set holds** ("make the hinge in my Kitchen set a Blum CLIP top"): `designer_set_hardware_set_part` with `part` (`hinge_overlay`, `hinge_inset`, `hinge_plate`, `lift_system`, `drawer_guide`, `door_pull`, `drawer_pull`, `leg`, `shelf_pin`, `rod` or `rod_support`), `item_id` and the hardware_set field, the set's name as the read's `hardwareSets` lists it (left out, this project's). `item_id` is the part's id or its manufacturer and part number, found with `hardware_search_hardware` (one word or one part number at a time; references/cabinet-hardware.md of the `hardware` skill has the steps), or `""` for the Shop Standard. Never name a part the search did not return. One change per row. Say once that its hinge bores the doors and its drawer guide sizes each drawer box, so the cut list can change.
- **Save or change a set of the shop's** (each is made at once and is the shop's, so every project that follows it changes with it: name the set and say so in the same reply). Give the id to change one, or only a `name` to make one:
  - `shop_save_construction_method` with `method_id` (or `name`) and `settings` holding only the values that change, by the names `designer_get_design_state` uses in its `defaults`, each exactly as the person gave it (lengths in millimeters; `null` takes a value off the method). A number under its setting's floor (a negative gap, reveal, offset or depth, 0 on a part's own size, a fraction of a count) is refused in the words `designer_set_project_defaults` uses, and nothing is saved (`"cornerFrontGapMm" is 0 or more millimeters, so -5 cannot be set. Nothing was saved.`). A screw hole size or depth of 0 or less is refused in the same words as the other floors (`"screwHoleDiaMm" must be a number of millimeters more than zero. Nothing was saved.`, and `screwHoleDepthMm`); a method already saved with such a value stays as saved. A new one starts from the shop's own construction. `designer_use_construction_method` puts it on a project.
  - `shop_save_front_style` with `front_style_id` (or `name`) and `style`: `panel_style` (slab, shaker, raised-panel, 5-piece or glass) and the frame numbers in millimeters (stile and rail width, panel tongue, panel undersize, solid panel undersize, glass inset), each kept exactly as given: a stile or rail width is more than 0 and the other four are 0 or more, with no top, and a non-number or a negative is refused in words. A field left out keeps its value; a new style starts from the factory numbers. `designer_set_project_front_style` puts it on a project.
  - `shop_save_material_set` with `set_id` (or `name`) and `assignments`: each role (carcass, back, applied, drawerbox, drawerbottom, door, faceframe) that changes with a material id from `materials_get_materials_state`; empty text takes a role off the set.
  - `shop_save_hardware_set` with hardware_set (a set's id, or `name` for a new one), `copy_of` (a set id) to start from a copy, and `rows`: each row that changes with a part id from `hardware_search_hardware` (empty text takes the row off). Its hinge bores the doors and its drawer guide sizes each drawer box, so the cut list can change.
  - `shop_save_connection` with `connection_id` (or `name`), `joint` (butt, domino, domino-glue, screw-domino or confirmat; a new one needs it) and `tenon_mm` (4, 5, 6, 8, 10, 12 or 14, only for a Domino joint).
  Only the values the person gave, never a size of your own. `cabdesign_undo_change` takes a save back.

When the person named what they want, make it without asking first: the read back is the check, and Undo is one call. Two or more changes go as ONE `cabdesign_run_steps` call, with a new `idempotency_key`. Say what the answer says was made, and pass on every line of `warnings`.

A name or an id that is not one of the shop's comes back refused with the real ones, and a hidden front style comes back saying it is hidden: pass the reason on and offer the real ones.

### 4. Read it back

The call answers at once with what it made.

- `applied`: say what the answer's steps say each one did. For a front style, check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none) for `frontStyleId` or `frontStyleIdUpper` holding the style's id. The read lists a hardware set by name only, so for a set's row part the step's note is the read-back.
- `failed`: nothing was written; say the step and `error.message`, fix that step and send the whole call again with a new key.
- `conflict`: nothing changed, because the design was saved at the same moment; send the same call again (same key).

### 5. Saving or changing a saved set

Step 3 saves or changes a construction method, front style, material assignment, hardware set or saved connection. What it does not do stays on the page: put a project on a material assignment, delete or hide a saved set, and rename or reorder the rows of one. Say so in one sentence and name the place below. For a method, a front style or a hardware set, offer to point this project at it once it is saved. Send no other change in its place.

| They want to | Where in CabDesign, on the Designer |
| --- | --- |
| Put the project on a material assignment | Project Setup, Material Assignments: Follow an assignment |
| Delete or hide a construction method, a front style, a material assignment, a hardware set or a saved connection | The set's own row in Project Setup (Saved Construction Methods, Front Styles, Material Assignments, Hardware Sets, Saved Connections) |

Construction methods and fronts, material assignments and hardware sets are also under Styles and Sets in the Designer's left menu. To put boards on this project's parts now, without a saved set, use `set-materials`.

## Done

One sentence: what the project follows now. A method, a front style or a hardware set can change cut sizes, so offer the cut list next (`cut-list`). When the change set a construction method or a front style, say in that sentence that cut sizes can change.
