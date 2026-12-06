# Room items (reference of the `design-room` skill)

Formerly the `room-items` skill; its command /cabdesign:room-items is now /cabdesign:design-room. When to read this file: Put what stands in a room onto its walls in CabDesign, each made in CabDesign by its own call: windows and doors (place, size, kind and hinge side), bought appliances (fridge, range, dishwasher, wall oven stack, range hood or a custom one) and the sink and faucet on a base cabinet; change or remove a window or a door. Use when the person invokes /room-items, or asks to add, move, resize, change or remove a window, door or doorway, add an appliance, or make a base the sink base or put on or take off its sink or faucet. Columns, posts and decorative items (plant, rug, table, stool, picture, person) are stood on a wall by `designer_add_room_object`, moved, resized, turned or locked by `designer_update_room_object`, and taken off by `designer_delete_room_object`. For walls and cabinets use design-room.

Other jobs this file names, and where each one is now: `design-room` is `design-room`, references/design-room.md.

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
| `designer_set_sink_base` | `find_tools` with `designer_set_sink_base`, then `run_add` |
| `designer_update_cabinet_dim` | directly (on your list) |
| `designer_move_cabinet` | `find_tools` with `designer_move_cabinet`, then `run_add` |
| `designer_delete_cabinet` | directly (on your list) |
| `cabdesign_run_steps` | directly (on your list) |

Windows, doors, appliances and sinks are what the cabinets fit around. Put them on the walls first, then build the cabinets (`design-room`).

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`
- Windows and doors: `designer_add_opening`, `designer_update_opening`, `designer_delete_opening`
- Appliances: `designer_add_appliance`
- Sinks and faucets: `designer_set_sink_base`
- Columns, posts and decorative items: `designer_add_room_object`, `designer_update_room_object`, `designer_delete_room_object`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`. On a project of more than one room, every change takes `room_id`, as the read does.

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

- An appliance is bought, never built: it takes its width in the run, the cabinets beside it fit to it and cannot cross it, and it is never on the cut list.
- `kind` is fridge, range, dishwasher, oven-stack (a wall oven stack), hood (a range hood, hung in the upper row) or custom (any other bought appliance).
- `wall_id` is the wall, or an island side's `ref` from the read. The appliance goes at the end of that run as it stands now (a hood at the end of the upper run), so add it in its turn as the run is built from the wall's left end.
- Left out, its size starts at its kind's usual size. Give `width_mm`, `height_mm` and `depth_mm` only from the person or from the maker's own spec sheet for the model they named.
- A hood may take `vent`: ducted or recirculating. No other kind has a vent.
- The read lists a placed appliance among the cabinets, with type `appliance`, and counts it under `summary.parts`, not as a cabinet.

### Sinks and faucets

- A sink and its faucet sit on a base cabinet and never change its size. Only a base cabinet takes one; anything else is refused.
- `designer_set_sink_base` takes the cabinet's id and what to change: `sink_base` true marks it as the sink base (named SB); `sink` true drops the starting sink into the countertop over it and its top becomes open rails, which is how a sink base is built (false takes the sink off and leaves the rails); `faucet` true adds a faucet lined up on the sink (false takes it off).
- When the person asks for "the sink base", send `sink_base`, `sink` and `faucet` all true, the way a sink base comes in CabDesign's catalog, unless they said no sink or no faucet. Say once that its top becomes open rails.
- One of the person's own sinks or faucets goes on with `sink_appliance_id` or `faucet_appliance_id`, the row's id exactly as a CabDesign answer gave it. Never guess one. With no id given, the person picks it on the Designer, in the Catalog's Sinks and faucets.
- The read lists each sink and faucet under `appliances`, with `hostCabinetId`, the cabinet it sits on.
- A new sink base cabinet is a cabinet: the `design-room` job adds it.

## Columns, posts and decorative items

- **A column, a post or a decorative item** (Plant, Rug, Table And Chairs, Stool, Wall Picture, Person For Scale): three tools do it, each made the moment it is called. `designer_add_room_object` stands one against a wall: `wall_id` and `kind` (column, post, or a decorative kind the Room Items panel adds; any other kind is refused with the kinds it has), with `width_mm`, `depth_mm`, `height_mm` (0 is floor to ceiling) and `y_mm` (off the floor) as the person gave them. It lands in the wall's free run, as Room Items places it, and a shelf left unsized takes the page's own size. `designer_update_room_object` changes one: `x0_mm` along the wall from its start, `y_mm`, `width_mm`, `depth_mm`, `height_mm`, `turn` true for a quarter turn and `lock_size` true or false. To put a new one at a place along the wall, add it and then change it with `x0_mm`, taking its id from the answer or from `roomObjects` in a read. Say what was made in the same reply (its kind, wall, place and size in the project's unit) and that Undo puts it back. A column's size and place come from the person: its real size and its place From The Wall Start. A size seen only in a picture is asked for. A column or a post holds its width floor to ceiling, so the cabinets beside it fit to it. A decorative item is For Looks Only: it never changes a cabinet, a cut or a price. Turn It and Lock Size are `turn` and `lock_size` of `designer_update_room_object`. Taking one off is `designer_delete_room_object`: `id` is the design's id and `target_id` is the room object's own `id` from `roomObjects` in the read (it is named `target_id` because `id` names the design). It happens the moment you call it, with no Yes step: name the object by its kind and place in the same reply, and say Undo puts it back. Two objects that could fit: ask which. None: say what `roomObjects` lists.

- **A Top Filler or a Wall Panel** (Room Items lists them under Fillers And Panels) is a wall part, not a room item: references/wall-parts.md has its steps. The room item tools refuse one by name.

## What has no tool yet

Say it plainly, name the place in CabDesign, and never stand in for the item with something else (a custom appliance, a filler or a doorway), because each of those is a different thing on the drawings and the lists.

- What is already there can still be read: `designer_get_design_state` lists columns, posts and decorative items under `roomObjects`, each with its kind, wall, place and size. Read them before planning cabinets on that wall.
- **A placed appliance** is resized with `designer_update_cabinet_dim` (any size above 0, the size the person or the maker's page gives), moved along its run with `designer_move_cabinet` and removed with `designer_delete_cabinet`; it is changed to another kind on the Designer: select it and use its panel (its Appliance type for the kind).
- **A sink or a faucet** is resized or moved on the Designer, from the cabinet's own panel (its Sink and faucet section).

## Steps

### 1. Read the design first

Call `list_projects` when the design's id is not known yet, then `designer_get_design_state`. Keep the `unit`, each wall's id, name, length and height, each wall's `openings`, the cabinets with their `displayName` and type, `roomObjects` and `appliances`.

On a project of more than one room, a read without `room_id` names the rooms (each with its name and id): read again with the one the person means. Give that same `room_id` with every change on such a project, and the change is made in that room, whichever room is open in CabDesign (references/job-rooms.md).

### 2. Match the words to real things

- The wall by its name in the read. Two that could fit, or none: ask which, naming the real ones.
- An opening to change or remove by its type, place and size in the read. Two that could fit: ask which, describing each in the project's unit ("the 36 in window 42 in from the left end"). Never guess an `index`.
- The cabinet for a sink by its `displayName` or tag. It has to be a base.

### 3. Get every size, then ask once

- **A window**: its place, width, height and sill. **A door**: its place, width and height, its kind, and for a hinged door its hinge side.
- **An appliance**: its kind, its wall, and its width, since it holds that width in the run. Offer the kind's starting size as a choice when they have no width yet. Height and depth only when the person or the maker's sheet gives them.
- **A sink**: which base cabinet, and whether it gets the sink, the faucet or both.
- **A column, a post or a decorative item**: its wall, its kind, its size (a column or a post: width and depth, held floor to ceiling) and its place along the wall.
- A place given another way is worked out, with the sum said: "centered on the 120 in wall: 120 less 36, halved, is 42 in from the left end".
- Before sending, check a window's sill plus its height, and a door's height, against the wall's height from the read.

Ask for everything missing in one short numbered list, each question with lettered choices and your recommendation first, at most six. A photo prints no sizes: every size seen only in a picture is asked for. End the turn.

When the person already gave every value and asked you to build it, skip the question and build: the read back is the check, and Undo is one call.

### 4. Make the changes

1. Convert every length to millimeters exactly (inches times 25.4).
2. A wall's windows and doors, columns and posts go before its cabinets. Two or more changes go as one `cabdesign_run_steps` job with a new `idempotency_key`.
3. Removing a door or a window: say which one, by its place and size, in the same reply.
4. Each change answers `applied` with its `change_id`, each step's note and the ids it made: say what was made, in the project's unit.

A refused call comes back `failed` with a sentence in `error.message`: nothing was written. Say the reason in plain words and offer one fix (a window too tall for the wall: check its sill and height).

### 5. Read it back

Each answer says `applied` or `failed`.

- `applied`: check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none). Check each item is on its wall at the place and size asked; say what an opening pulled back to the wall's end came to. Where a cabinet on that wall now crosses a window or door, say which.
- `failed`: nothing was written; say the step and `error.message`, fix that step and send the whole job again with a new key.
- `conflict`: nothing changed; send the same call again with the same key.

Then one sentence on what is now on the wall, in the project's unit, and offer one next job, usually the cabinets on that wall (`design-room`).
