# A shop visit's walls (reference of the `get-started` skill)

When to read this file: The person is at a shop visit for a lead (a project still in Project Intake) and wants a wall measured: its name, its lengths, what is on it, how it is out of true and its notes; or asks what of the visit reaches the Designer. Use when the person says measure, the visit, Measure, a wall's window, outlet or slope at the visit, or Go To Design.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `intake_get_visit` | `find_tools` with `intake_get_visit`, then `run_read` |
| `intake_set_visit_measure` | `find_tools` with `intake_set_visit_measure`, then `run_add` |
| `intake_go_to_design` | `find_tools` with `intake_go_to_design`, then `run_add` |

## Tools

Call only these CabDesign tools:

- Reading: `intake_get_visit` (the project's visit: its rooms with their ids, and each measured wall with its lengths in millimeters, the visit's unit, the windows, doors, outlets and other objects and the conditions on it)
- Measuring: `intake_set_visit_measure`, one wall of one room at a time
- Moving the lead to the Designer, only when the person asks: `intake_go_to_design`

## House rules

The house rules in SKILL.md apply, with one difference: `intake_set_visit_measure` has no Undo yet. To put a value back, measure the wall again with the value you read before.

## Measure one wall

At the visit, Measure draws the room as its walls are typed. A wall has its letter (A, B) until the person names it (Sink Wall); the name shows on the photo tags and on Wrap Up, and the letter stays its short label. Read the visit first with `intake_get_visit` for the room's id and each wall's id.

Call `intake_set_visit_measure` with the project's `project_id`, the room's `room_id` and `wall`: its `id` (left out, a new wall), its `name` in the shop's words (`""` goes back to its letter), up to three `lengths` readings, and its `note`. Put what is on the wall in `objects` (`kind`: window, door, outlet, switch, vent, pipe, gas, light or other), each with its size (`width`, `height`, `depth` where it matters) and its place: `from_corner` (from the left corner, or the right with `from_corner_side` right; `to_center` true for its middle, else its edge) and `from_floor`; a window's `sill`. Put how the wall is out of true in `conditions` (`kind` slopes, curves, outOfPlumb or outOfSquare) with its `amount` and `where`. An object or a condition changes by its `id`; `remove_objects` and `remove_conditions` take ids off.

Every length is text the way the person said it ("42 1/2", "1220 mm"), read in the visit's unit (the shop's unit until one is set for the visit; on Measure, Inches or Millimeters) and kept in millimeters. Never send a number you converted. `unit` (mm, cm, in, in_frac or ft) sets the visit's unit and never moves a stored length. A length that does not read is refused by name, and nothing is written. Nothing is required: a size the person did not give is left out, never guessed. Two walls of a room may share a name: the answer warns, and both are kept.

## What reaches the Designer today

Go To Design (`intake_go_to_design`) moves the lead to the Designer's list and builds no walls. The walls come from Dex's draft: asked in the Designer's own chat to draft the design from the shop visit, Dex reads the visit and proposes the design, and nothing changes until the person says Yes. It builds each measured wall with its name and length, and its windows and doors at their typed places. Apply the visit also places the outlets, switches, vents, pipes, gas lines and lights on their walls, and keeps each wall's conditions and notes with the wall in From The Visit. A wall built from the visit and measured again later is never moved by itself (the `design-room` skill, references/design-room.md, Change a wall).

## Done

One sentence: the wall as the answer saved it, in the visit's unit, with any warning the answer gave. Offer one next job, usually the next wall.
