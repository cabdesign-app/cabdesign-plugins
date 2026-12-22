# StackDesign walls and setup (reference of the `stackdesign` skill)

Formerly the `stack-walls-setup` skill; its command /cabdesign:stack-walls-setup is now /cabdesign:stackdesign. When to read this file: Set up the walls of a StackDesign Systainer project in CabDesign, each change made in the project at once: add, rename or delete a wall; the lower and upper cabinets width, the tallest a cabinet may get, where the uppers start, the worktop and what the wall is made of; and what the cabinets work around (a door, window, outlet, bench, electrical panel, wheel well, or a keep-clear area for anything else such as a water heater or a post): add it, place it, size it, rename it or take it off; and any other field or button of StackDesign's setup guide. Use when the person invokes /stack-walls-setup, or asks about a wall of a StackDesign project, its width or height, something on that wall, or the setup guide. For the cabinets and the Systainers in them use stack-cabinet.

Other tasks this file names, and where each one is now: `set-materials` is `materials`, references/set-materials.md; `stack-cabinet` is `stackdesign`, references/stack-cabinet.md; `stack-elevation` is `stackdesign`, references/stack-elevation.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `stack_get_stack_state` | `find_tools` with `stack_get_stack_state`, then `run_read` |
| `stack_add_wall` | `find_tools` with `stack_add_wall`, then `run_change` |
| `stack_rename_wall` | `find_tools` with `stack_rename_wall`, then `run_change` |
| `stack_delete_wall` | `find_tools` with `stack_delete_wall`, then `run_change` |
| `stack_add_obstruction` | `find_tools` with `stack_add_obstruction`, then `run_change` |
| `stack_move_obstruction` | `find_tools` with `stack_move_obstruction`, then `run_change` |
| `stack_remove_obstruction` | `find_tools` with `stack_remove_obstruction`, then `run_change` |
| `stack_set_setup_guide_field` | `find_tools` with `stack_set_setup_guide_field`, then `run_change` |
| `stack_run_setup_guide_action` | `find_tools` with `stack_run_setup_guide_action`, then `run_change` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `cabdesign_run_steps` | directly (on your list) |

StackDesign plans Systainer cabinets along a wall. The wall's width, how tall a cabinet may get and what is on the wall decide what fits, so set them first, then fill the cabinets (`stack-cabinet`).

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `stack_get_stack_state`
- Walls: `stack_add_wall`, `stack_rename_wall`, `stack_delete_wall`
- What is on the wall: `stack_add_obstruction`, `stack_move_obstruction`, `stack_remove_obstruction`
- The setup guide: `stack_set_setup_guide_field`, `stack_run_setup_guide_action`

Every StackDesign tool takes `id`, the project's id from `list_projects` (a row whose `tool` is `stackdesign`), and three tools take an optional `wall_id` (`stack_add_obstruction`, `stack_move_obstruction`, `stack_set_setup_guide_field`); the others that work on a wall act on the project's active wall.

## House rules

The house rules in SKILL.md apply.

## What StackDesign does

### Which wall

- A project has one wall or more. The read's `page.walls` lists each one: its `id`, its `name`, whether it is `active` (the wall the project is on now) and the `id`, `kind` and `label` of each thing on it.
- Every change here acts on the project's active wall, the row of `page.walls` with `active` true: renaming or deleting a wall, adding, moving or removing something on it, and the setup guide's wall fields. Only `stack_add_obstruction`, `stack_move_obstruction` and `stack_set_setup_guide_field` take a `wall_id` (the wall's `id` in `page.walls`) to act on another wall; `stack_rename_wall`, `stack_delete_wall` and `stack_remove_obstruction` take none.
- So a change to another wall with `stack_add_obstruction`, `stack_move_obstruction` or `stack_set_setup_guide_field` just names that wall's `wall_id`; nothing is switched first. A change to something that is not on the wall it acts on is refused with its reason.
- No tool switches the active wall. A rename, a delete or a removal on a wall that is not the active one is not sent: say it acts on the active wall (name it), and that the person picks the wall they mean in the Wall box at the top of StackDesign first, then asks again.

### Lengths are typed, never worked out

- A StackDesign tool takes a length as text, the way the person types it: "12 ft", "144 in", `11' 6"`, "3658 mm". Send the person's own words. Never send a number you worked out, and never turn it into millimeters: StackDesign reads it in the wall's unit, and refuses what it cannot read.
- A place the person gives another way (centered, 2 feet in from the right end): work it out from the read, show the sum in their unit, and send it only after they say that number.
- A read shows lengths the way StackDesign does, as `display` text (`12' 0"`, `2' 8"`). Some show no unit mark (`47.24`). Tallest a cabinet may get, Worktop thickness, Where upper cabinets start and the three allowances are in the project's `unit`; the wall's widths and every field of something on the wall are in the wall's width unit (the guide's `wall-unit`). Say each one with its unit.

### Walls

- `stack_add_wall` adds an empty wall with the `name` given; its `wall_id` is in the answer's `steps`. It has no width until one is set: set its Lower cabinets width (`wall`) next, with that `wall_id`. The new wall is the active wall from then on.
- `stack_rename_wall` renames the active wall. A name moves and resizes nothing.
- `stack_delete_wall` deletes the wall that is active (`active` true in `page.walls`) and every cabinet and upper on it the moment you call it, with no Yes step: send it, and in the same reply name the wall and say its cabinets and uppers went with it; `cabdesign_undo_change` puts it back. The other walls keep theirs. The read does not say which wall a cabinet stands on, so pass on the answer's `note`, which names what went. It is refused on the project's last wall (add another first) and while a cabinet on that wall is locked (a cabinet with `locked_height_mm` in the read): the person unlocks it on StackDesign first.

### What is on the wall

- `page.obstruction_kinds` lists the kinds by `id`. Each is in the table below. Anything else that blocks part of a wall is a keep-clear area.
- `stack_add_obstruction` with `kind` puts one at the left end of the wall named by `wall_id`, at its kind's usual sizes. Its `id` is in the next read (and in the answer's `steps` when it gives one); then place it and set its sizes. Send the add alone, as its own call, before the call that places and sizes it: the new `id` comes back in its answer.
- Its place is its left edge, measured from the left end of the wall: `stack_move_obstruction` with `obstruction_id` and `from_left`. A distance past the end of the wall is pulled back to the end, and the answer's `warnings` say so. A wall made narrower pulls back anything past its new end.
- Its sizes, its type and its label are setup guide fields (below), one call each, or one `cabdesign_run_steps` call for several.
- `stack_remove_obstruction` takes it off the wall that is active (`active` true in `page.walls`).

| Kind (`kind`) | Its fields on the setup guide | What the cabinets do |
| --- | --- | --- |
| Door (`door`) | Door opening width, Clear each side of the door | No cabinet across it, floor to ceiling. Its span is the opening plus the clearance on each side, and its place is where that span starts |
| Window (`window`) | Window width, Sill height, Window height, Sill clearance needed below | No upper across it. The lower run passes under it only when the sill is at least as high as the lower cabinets, the worktop and the sill clearance together |
| Outlet (`outlet`) | Outlet height (to the box's center), Outlet type | Never splits the run. Flush duplex: a note to cut an access hole. Surface box or 240 V: StackDesign warns when a cabinet covers it |
| Bench (`bench`) | Bench width, Bench depth, Bench height, Treat this bench as, Warn if the clear to an upper is under | No lower cabinet across it. As an existing bench it is kept clear; as an opening for a bench, the cabinets are planned to its edges. Uppers above it stay, with a warning when the clear to them is short |
| Electrical panel (`electrical_panel`) | Panel width, Minimum blocked width, Working space depth, Headroom | No cabinet across it, floor to ceiling, over the wider of its width and its minimum blocked width |
| Wheel well (`wheel_well`) | Wheel-well width, Floor raised by | Blocks nothing. The cabinet over it is built on the raised floor |
| Keep clear (`keep_clear`) | Width, Bottom (from floor), Top (from floor), Excludes | Anything else: a water heater, a furnace, a mini-split, a hose bib, a post, a floor drain, a garage-door track. It keeps the run its Excludes field names clear: the lower run, the upper run, or nothing (a note only) |

### The setup guide

- The read's `setup_guide.steps` is StackDesign's setup guide as it stands now: each step's `id`, `title` and `done`, and each field's `id`, `label`, `kind`, `value`, `display`, its choices (`options`) and its `action`.
- `stack_set_setup_guide_field` with `field_id` and `value` sets a text, length or choice field, the way typing it and pressing its Save button does. A choice field takes one of its `options` by its `id`, exactly (`masonry`, never "concrete").
- `stack_run_setup_guide_action` with `action` presses a button: a field whose `kind` is `action`, by its `action`.
- StackDesign checks a setup guide change when the call is made, and a refused one reads `failed`, writes nothing and gives the guide's own words. So send only a field `id`, a choice or an `action` the read lists right now, and pass any refusal on.
- The guide's `wall` step (Set your lower cabinets width) is for the wall in `wall_id`, or for the active wall when you give none:

| Field `id` | Label | It takes |
| --- | --- | --- |
| `wall-unit` | Lower cabinets width unit | mm, cm, in, in_frac or ft |
| `wall` | Lower cabinets width | a length. While the uppers are linked to it, it sets the Upper cabinets width too |
| `wall-upper` | Upper cabinets width | a length, for uppers unlinked from the lowers (see "Not done from here yet") |
| `ceiling` | Tallest a cabinet may get | a length, from the floor to whatever is above the run |
| `worktop-thickness` | Worktop thickness | a length; 0 for a bare cabinet top |
| `upper-bottom` | Where upper cabinets start | a length, from the floor to the bottom of the uppers |
| `span-fit-allowance`, `span-closed-end-allowance`, `span-filler-warn` | Fit allowance per open span, Clearance at a closed end, Warn about leftover past | a length each: the shop's own allowances for the open stretches between the things on the wall |
| `wall-material` | What the wall is made of | studs, masonry, metal_studs or unsure; one answer for the whole project |
| `obs-<obstruction id>-label`, `obs-<obstruction id>-fromLeft`, and one field per size or type | each thing on the wall: its label, its place, and the fields in the table above | text, a length or a choice. Take each `id` exactly as the guide lists it |

- The other steps (Name your project, Say what you are building with, Stock your project, Place on the wall, Fill the upper run, Send it to the cut list) take their fields and buttons the same way.

## Steps

### 1. Read the project

Call `list_projects` and find the StackDesign project; with several, confirm which by its title. Call `stack_get_stack_state` with its `id`. Keep the `unit`, `page.walls`, `page.obstruction_kinds`, the guide's `wall` step (read again with the wall's `wall_id` when it is for another wall), and each cabinet's `label` and `locked_height_mm`.

### 2. Match the words to what is there

- A wall by its name in `page.walls`. None or two that could fit: ask which, naming the project's walls.
- Something on a wall by its kind and label in `page.walls`. Its place and sizes are in the `wall` step, for the one wall you give `wall_id` for. Two that could fit: ask which, by place ("the outlet 8' 0" from the left end"). Something the wall does not have: say what it has, and offer to add it. Never guess an id.

### 3. Name the wall

Give `stack_add_obstruction`, `stack_move_obstruction` and `stack_set_setup_guide_field` the `wall_id` of the wall the person means, from `page.walls`; nothing is switched first. A new wall's `wall_id` is in the answer to `stack_add_wall`, and the new wall is the active wall now. Inside one `cabdesign_run_steps` call `{ "$ref": "w1.wall_id" }` carries the id of the wall the step with `ref` `w1` adds. When the person did not say which wall and the project has several, ask which. `stack_rename_wall`, `stack_delete_wall` and `stack_remove_obstruction` act on the active wall: when the wall the person means is not `active` in `page.walls`, do not send them; say which wall is active and that the person picks the wall they mean in the Wall box at the top of StackDesign first.

### 4. Ask once for what is missing

- **A new wall**: its name, and its width.
- **Something on the wall**: its kind, its place from the left end of the wall, and the sizes and type its kind takes in the table. A size the person does not know keeps its kind's usual size: say which ones you kept.
- **A height**: from the floor.

Ask for everything missing in one short numbered list, each question with lettered choices and your recommendation first, at most six. A photo prints no sizes: every size seen only in a picture is asked for. End the turn.

When the person gave every value and asked you to build it, skip this and build: the read back is the check, and Undo is one call.

### 5. Make the changes

Each is made in the same call and answers `applied` with each step's `note`. Say what was made, in the project's unit, and pass on each line of `warnings`.

- Changes that do not need each other go together as ONE `cabdesign_run_steps` call (`surface` `stack`, the project's `id` once at the top, never inside a step) with a new `idempotency_key`, so they are made and undone together: the place and several sizes of something already on the wall, or several wall fields.
- A change that needs an id another change makes takes it from that change's answer, or from a `$ref` inside one call:
  - a new wall's width needs the new wall's `wall_id`;
  - a new thing's place, sizes and type need its `id`, which the next read gives once it is added;
- Deleting a wall: only the wall the person named; send it, and in the same reply say what went with it (every cabinet and upper on it). Removing something from a wall: name it by its kind and place in the same reply.
- A call that fails comes back `failed` with `error.message`: nothing was written. Say the reason in plain words and offer one fix.

### 6. Read it back

Right after each change: check the answer.

- `applied`: read the answer's `result`, the project as it stands now (when it is null, `stack_get_stack_state` once), and compare with what was asked: the wall's name and width, each thing's place and sizes as the guide shows them. A place pulled back to the end of the wall: say where it ended. Then make the change that needed this one.
- `failed`: nothing was written; say the step and `error.message` (for a setup guide change, the guide's own words), fix that step and send the whole call again with a new key.

## Not done from here yet

No tool does these yet. Say so in one sentence and name the place in StackDesign where the person does it:

- **Uppers of their own width.** While the uppers are linked to the lowers, a change to the Lower cabinets width sets them back to it. On StackDesign the person clicks the chain button between Lower cabinets width and Upper cabinets width to unlink them. After that, `stack_set_setup_guide_field` with `wall-upper` sets the uppers alone. The uppers start linked and the read does not show the chain: when the person asks for an upper width of its own and has not said they unlinked them, do not send `wall-upper` yet. Tell them to unlink first, say the upper width can be set from here after that (or they type it there), and send nothing.
- **The boards and the slide model on the setup guide** (Cabinet boxes, Lower back board, Upper back board, Pull-out trays, Edgebanding, Slide model): the guide lists no choices for them here, so the person picks them on StackDesign, in the setup guide's step Say what you are building with.
- **A board the library does not have**: a short form, not one value. The person fills it in on the setup guide (Add it to my library), or the `set-materials` task adds it to the Materials library.
- **Unlocking a cabinet** so its wall can be deleted: on StackDesign, on that cabinet.
- **Dragging something along the wall** on the elevation: StackDesign's own; from here it moves by a typed distance (`stack_move_obstruction`).
- **Sending the project to the cut list**: never the guide's Send to Cut List button. The `stack-cabinet` task sends it.

The cabinets and the Systainers in them: `stack-cabinet`. Printing the wall's elevation: `stack-elevation`.

## Done

One sentence: the wall, its width, and what is on it with each place, as the read shows them now. Offer one next task, usually filling the cabinets (`stack-cabinet`).
