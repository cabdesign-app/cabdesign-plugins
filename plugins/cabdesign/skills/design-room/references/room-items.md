# Room items (reference of the `design-room` skill)

Formerly the `room-items` skill; its command /cabdesign:room-items is now /cabdesign:design-room. When to read this file: Put what stands in a room onto its walls in CabDesign, each made in CabDesign by its own call: windows and doors (place, size, kind and hinge side), bought appliances (fridge, range, dishwasher, wall oven stack, range hood, over-the-range microwave or a custom one), an appliance's style and finish, a panel-ready dishwasher or refrigerator wearing the project's door fronts, an old wall oven stack built into an oven tower and the sink and faucet on a base cabinet; change or remove a window or a door. Use when the person invokes /room-items, or asks to add, move, resize, change or remove a window, door or doorway, add an appliance, or make a base the sink base or put on or take off its sink or faucet. Columns, posts, outlets, switches, vents, pipes, gas lines, lights and decorative items (plant, rug, table, stool, picture, person) are stood on a wall by `designer_add_room_object`, moved, resized, turned or locked by `designer_update_room_object`, and taken off by `designer_delete_room_object`. For walls and cabinets use design-room.

Other tasks this file names, and where each one is now: `design-room` is `design-room`, references/design-room.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `designer_add_room_object` | `find_tools` with `designer_add_room_object`, then `run_add` |
| `designer_update_room_object` | `find_tools` with `designer_update_room_object`, then `run_add` |
| `designer_delete_room_object` | `find_tools` with `designer_delete_room_object`, then `run_change` |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_add_opening` | `find_tools` with `designer_add_opening`, then `run_add` |
| `designer_update_opening` | `find_tools` with `designer_update_opening`, then `run_add` |
| `designer_delete_opening` | `find_tools` with `designer_delete_opening`, then `run_change` |
| `designer_add_appliance` | `find_tools` with `designer_add_appliance`, then `run_add` |
| `designer_set_appliance_look` | `find_tools` with `designer_set_appliance_look`, then `run_add` |
| `designer_build_into_cabinet` | `find_tools` with `designer_build_into_cabinet`, then `run_add` |
| `designer_set_sink_base` | `find_tools` with `designer_set_sink_base`, then `run_add` |
| `cabdesign_run_steps` | directly (on your list) |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_set_cooktop` | `find_tools` with `designer_set_cooktop`, then `run_add` |
| `designer_set_cabinet_field` | directly (on your list) |
| `designer_update_cabinet_dim` | directly (on your list) |
| `designer_move_cabinet` | `find_tools` with `designer_move_cabinet`, then `run_add` |
| `designer_delete_cabinet` | directly (on your list) |

Windows, doors, appliances and sinks are what the cabinets fit around. Put them on the walls first, then build the cabinets (`design-room`).

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`
- Windows and doors: `designer_add_opening`, `designer_update_opening`, `designer_delete_opening`
- Appliances: `designer_add_appliance`, `designer_set_appliance_look` (an appliance's look, and a panel-ready dishwasher's or refrigerator's panels), `designer_build_into_cabinet` (an old wall oven stack built into an oven tower)
- Sinks and faucets: `designer_set_sink_base`
- Columns, posts and decorative items: `designer_add_room_object`, `designer_update_room_object`, `designer_delete_room_object`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and `project_id`. On a project of more than one room, every change takes `room_id`, as the read does.

## House rules

The house rules in SKILL.md apply.

## What CabDesign does with each item

### Windows and doors

- A window or a door is an opening in a wall. Its place counts from the left end of its wall, seen from inside the room facing that wall: `x0_mm` is the opening's left edge. `width_mm` and `height_mm` are the opening in the wall.
- A window takes `sill_mm`, the height of its bottom from the floor. A door stands on the floor and takes no sill.
- `subtype` is its kind. A door: `""` (a plain door), french, bifold, sliding, pocket or doorless (a doorway with no door). A window: `""` (a plain window), single-hung, double-hung, casement, awning, slider, picture or transom. Leave it out when the person named no kind.
- A hinged door's hinge side goes in only when the person said it or a drawing shows it, and one way only: `hinge_near_wall_id`, the wall that meets this one at the corner nearer the hinges (use it whenever they name the side by a wall or a corner, as "hinged on the closet wall side"), or `hinge`, left or right seen from the room facing the wall. A window and a doorless opening take no hinge.
- `designer_add_opening` refuses an opening whose top would be above the wall's height (a window's sill plus its height, a door's height); `designer_update_opening` makes the change and its answer says the top is above the wall's own height: tell the person. An opening that runs past the wall's end is pulled back to the end, and the answer says what it came to: tell the person.
- Cabinets are not placed across an opening, so a wall's windows and doors go on before its cabinets.
- The read lists each wall's `openings`, each with its `index` on that wall, its type, kind, place and size, and a door's hinge side. `designer_update_opening` and `designer_delete_opening` name an opening by `wall_id` and that `index`.

### Appliances

- An appliance is bought, never built: it takes its width in the run, the cabinets beside it fit to it and cannot cross it, and it is never on the cut list. Only a panel-ready dishwasher's or refrigerator's panels are cut (below); the appliance itself is still bought. The Buy List lists every appliance last, supplied by others, never bought or priced (the `cut-list` skill).
- `kind` is fridge, range, dishwasher, oven-stack (a wall oven stack), hood (a range hood, hung in the upper row), otr-microwave (an over-the-range microwave, hung in the upper row) or custom (any other bought appliance).
- `wall_id` is the wall, or an island side's `ref` from the read. The appliance goes at the end of that run as it stands now (a hood at the end of the upper run; an over-the-range microwave over its range, below), so add it in its turn as the run is built from the wall's left end.
- Left out, its size starts at its kind's usual size. Give `width_mm`, `height_mm` and `depth_mm` only from the person or from the manufacturer's own spec sheet for the model they named.
- A hood may take `vent`: ducted or recirculating. No other kind has a vent.
- The read lists a placed appliance among the cabinets, with type `appliance`, and counts it under `summary.parts`, not as a cabinet. Each one reads its look: `appliance_style` and `appliance_finish` (its kind's default when none was set), and `panel_model` on a panel-ready one.
- **An over-the-range microwave** (`otr-microwave`) hangs in the upper row where the project's uppers hang, and starts at the size of its manufacturer's sheet. Added to a wall that has a range, it hangs centered over the range. With no range on the wall it goes at the end of the upper run, like any upper. If uppers already fill the space over the range, nothing is moved: it goes at the end of the run and the answer says so. It takes no `vent` and needs no clearance filler beside it. The answer gives its top's height from the floor and its height above the range, with what GE asks of its height and of the cabinets around it: pass it on, and change nothing for it unless the person asks.
- **Its look** (the appliance's Style and Finish on its panel): `designer_set_appliance_look` with `cabinet_id` and `appliance_style`, `appliance_finish` or both. The styles by kind, the default first: a fridge `french-door`, `side-by-side` or `panel-ready`; a dishwasher `standard` or `panel-ready`; an oven-stack `double`, `single` or `combination`; a hood `chimney` or `under-cabinet`; a range `freestanding`, an over-the-range microwave `standard` and a custom appliance `plain`, one style each. The finishes: `stainless` (the default), `black-stainless`, `white` or `black`. An appliance's handles and trim are drawn in its own finish, never in the project's hardware finish. Only how it is drawn changes, in the 3D view and on the elevation (the Buy List's appliance row names the style and finish too): never its size, the cut list or a price. Panel-ready is the one style that cuts parts (below). A style its kind does not draw is refused in words and nothing is changed. To add an appliance and set its look in one `cabdesign_run_steps` call, give the look step `cabinet_id` as `{ "$ref": "<the add step's ref>.cabinet_id" }` (references/design-room.md, step 5).
- **A panel-ready dishwasher or refrigerator** wears the project's own door fronts: `designer_set_appliance_look` with `panel_model`, the manufacturer model it is: a dishwasher `bosch-shv78cm3n` (Bosch SHV78CM3N) or `miele-g7986scvi` (Miele G 7986 SCVi), a refrigerator `fp-rs36a80j1` (Fisher & Paykel RS36A80J1). `appliance_style` `panel-ready` with no `panel_model` takes the kind's first model. Its panels are cut from the run's door stock, in the project's door style, banded like the run's doors, each with the run's pull and no hinge: one Dishwasher Panel, or two Refrigerator Door Panels over one Refrigerator Drawer Panel. Each is cut at the run's door size for the slot, held inside the manufacturer's printed range; a size outside it is cut at the nearest printed end and said on a Worth Knowing row, never refused. The answer gives each panel's size with the manufacturer's document and page, and what the manufacturer asks: pass it on. The panels are on the cut list and the Door List and their pulls on the Buy List's hardware; the appliance itself stays bought, on the Buy List's appliances by its manufacturer model. The 3D view and the elevation draw the panels; the floor plan draws the appliance as before. A model of the other kind, or `panel_model` with another `appliance_style`, is refused in words and nothing is changed. Another style takes the panels off the cut list.
- **A wall oven stack** (`oven-stack`) is a wall oven standing in the run with no cabinet around it, drawn as a wall oven by its style in a steel housing. On the Designer page the Build menu offers + Oven Tower in its place, a tall cabinet built around the oven (references/design-room.md). An old stack is built into a tower with `designer_build_into_cabinet`: `cabinet_id` and `appliance_model`, one of `ge-cafe-ctd90dp` (GE Cafe CTD90DP), `bosch-hbl8651uc` (Bosch HBL8651UC), `kitchenaid-30-double` (KitchenAid 30 in double oven) or `miele-h7780bp2` (Miele H 7780 BP2). As its card's Build Into A Cabinet does, it becomes a tall of the same id, place, width, height and depth: drawers below (one under a GE or KitchenAid oven, two under a Bosch or Miele), the oven in an opening sized from its manufacturer's cutout, doors above. Say what the answer says was built; `cabdesign_undo_change` with its `change_id` puts the stack back in one step. Never delete the stack and add a tall in its place. A face frame project is refused in words. Each stack is named on the Problems list as Worth Knowing ("A wall oven stands with no cabinet around it."); build it in only when the person asks.
- **A cooktop or a wood hood is not an appliance in the run.** A cooktop is cut into the countertop over a base cabinet (`designer_set_cooktop`), and a wood hood is an upper cabinet built around a bought hood insert (`designer_set_cabinet_field` with `insert`); the `edit-cabinets` skill (references/edit-cabinet.md) has both. A range hood bought whole is `kind` `hood`.

### Sinks and faucets

- A sink and its faucet sit on a base cabinet and never change its size. Only a base cabinet takes one; anything else is refused.
- `designer_set_sink_base` takes the cabinet's id and what to change: `sink_base` true marks it as the sink base (named SB); `sink` true drops the starting sink into the countertop over it and its top becomes open rails, which is how a sink base is built (false takes the sink off and leaves the rails); `faucet` true adds a faucet lined up on the sink (false takes it off).
- When the person asks for "the sink base", send `sink_base`, `sink` and `faucet` all true, the way a sink base comes in CabDesign's catalog, unless they said no sink or no faucet. Say once that its top becomes open rails.
- One of the person's own sinks or faucets goes on with `sink_appliance_id` or `faucet_appliance_id`, the row's id exactly as a CabDesign answer gave it. Never guess one. With no id given, the person picks it on the Designer, in the Catalog's Sinks and faucets.
- The read lists each sink and faucet under `appliances`, with `hostCabinetId`, the cabinet it sits on.
- A new sink base cabinet is a cabinet: the `design-room` task adds it.

## Columns, posts and decorative items

- **A column, a post or a decorative item** (Plant, Rug, Table And Chairs, Stool, Wall Picture, Person For Scale): three tools do it, each made the moment it is called. `designer_add_room_object` stands one against a wall: `wall_id` and `kind` (column, post, outlet, switch, vent, pipe, gas line, light, or a decorative kind the Room Items panel adds; any other kind is refused with the kinds it has), with `width_mm`, `depth_mm`, `height_mm` (0 is floor to ceiling) and `y_mm` (off the floor) as the person gave them. It lands in the wall's free run, as Room Items places it, and a shelf left unsized takes the page's own size. `designer_update_room_object` changes one: `x0_mm` along the wall from its start, `y_mm`, `width_mm`, `depth_mm`, `height_mm`, `turn` true for a quarter turn and `lock_size` true or false. To place an outlet, switch, vent, pipe, gas line or light a visit measured, call designer_add_room_object once: wall_id, kind, width_mm, height_mm, depth_mm, x0_mm from the wall's left end to its left edge, y_mm from the floor to its bottom edge (for a place measured to its center, take off half the width and half the height). Say what was made in the same reply (its kind, wall, place and size in the project's unit) and that Undo puts it back. A column's size and place come from the person: its real size and its place From The Wall Start. A size seen only in a picture is asked for. A column or a post holds its width floor to ceiling, so the cabinets beside it fit to it. A decorative item is For Looks Only: it never changes a cabinet, a cut or a price. Turn It and Lock Size are `turn` and `lock_size` of `designer_update_room_object`. Taking one off is `designer_delete_room_object`: `id` is the design's id and `target_id` is the room object's own `id` from `roomObjects` in the read (it is named `target_id` because `id` names the design). It happens the moment you call it, with no Yes step: name the object by its kind and place in the same reply, and say Undo puts it back. Two objects that could fit: ask which. None: say what `roomObjects` lists.

- **A Top Filler or a Wall Panel** (Room Items lists them under Fillers And Panels) is a wall part, not a room item: references/wall-parts.md has its steps. The room item tools refuse one by name.

## What has no tool yet

Say it plainly, name the place in CabDesign, and never stand in for the item with something else (a custom appliance, a filler or a doorway), because each of those is a different thing on the drawings and the lists.

- What is already there can still be read: `designer_get_design_state` lists columns, posts and decorative items under `roomObjects`, each with its kind, wall, place and size. Read them before planning cabinets on that wall.
- **A placed appliance** is resized with `designer_update_cabinet_dim` (any size above 0, the size the person or the manufacturer's page gives), moved along its run with `designer_move_cabinet` and removed with `designer_delete_cabinet`; it is changed to another kind on the Designer: select it and use its panel (its Appliance type for the kind).
- **A sink or a faucet** is resized or moved on the Designer, from the cabinet's own panel (its Sink and faucet section).

## Steps

### 1. Read the design first

Call `list_projects` when the design's id is not known yet, then `designer_get_design_state`. Keep the `unit`, each wall's id, name, length and height, each wall's `openings`, the cabinets with their `displayName` and type, `roomObjects` and `appliances`.

On a project of more than one room, a read without `room_id` names the rooms: read again with the one the person means, and give it with every change (references/job-rooms.md).

### 2. Match the words to real things

- The wall by its name in the read. Two that could fit, or none: ask which, naming the real ones.
- An opening to change or remove by its type, place and size in the read. Two that could fit: ask which, describing each in the project's unit ("the 36 in window 42 in from the left end"). Never guess an `index`.
- The cabinet for a sink by its `displayName` or tag. It has to be a base.

### 3. Get every size, then ask once

- **A window**: its place, width, height and sill. **A door**: its place, width and height, its kind, and for a hinged door its hinge side.
- **An appliance**: its kind, its wall, and its width, since it holds that width in the run. Every size comes from the person or the manufacturer's page: when they have no width yet, ask for the model, and never offer a size of your own. A size left out starts at the kind's usual size: say so, and that it changes once they know the model.
- **A sink**: which base cabinet, and whether it gets the sink, the faucet or both.
- **A column, a post or a decorative item**: its wall, its kind, its size (a column or a post: width and depth, held floor to ceiling) and its place along the wall.
- A place given another way is worked out, with the sum said: "centered on the 120 in wall: 120 less 36, halved, is 42 in from the left end".
- Before sending, check a window's sill plus its height, and a door's height, against the wall's height from the read.

Ask for everything missing in one short numbered list, each question with lettered choices and your recommendation first, at most six. A photo prints no sizes: every size seen only in a picture is asked for. End the turn.

When the person already gave every value and asked you to build it, skip the question and build: the read back is the check, and Undo is one call.

### 4. Make the changes

1. Convert every length to millimeters exactly (inches times 25.4).
2. A wall's windows and doors, columns and posts go before its cabinets. Two or more changes go as one `cabdesign_run_steps` call with a new `idempotency_key`.
3. Removing a door or a window: say which one, by its place and size, in the same reply.
4. Each change answers `applied` with its `change_id`, each step's note and the ids it made: say what was made, in the project's unit.

A refused call comes back `failed` with a sentence in `error.message`: nothing was written. Say the reason in plain words and offer one fix (a window too tall for the wall: check its sill and height).

### 5. Read it back

Each answer says `applied` or `failed`.

- `applied`: check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none). Check each item is on its wall at the place and size asked; say what an opening pulled back to the wall's end came to. Where a cabinet on that wall now crosses a window or door, say which.
- `failed`: nothing was written; say the step and `error.message`, fix that step and send the whole call again with a new key.
- `conflict`: nothing changed; send the same call again with the same key.

Then one sentence on what is now on the wall, in the project's unit, and offer one next task, usually the cabinets on that wall (`design-room`).
