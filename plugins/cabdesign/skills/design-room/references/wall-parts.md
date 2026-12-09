# Wall parts: a Top Filler along a run, a Wall Panel (reference of the `design-room` skill)

When to read this file: Place a part that belongs to a wall and to no cabinet in a CabDesign project: a Top Filler, one top filler along the top of a run across cabinets and side fillers (to the ceiling, flush with the fronts, cut in pieces where the shop chooses), or a Wall Panel, a panel on the wall (for example in the open space between two talls); change one, or take one off. Use when the person asks for a filler along the top of the run, a top filler to the ceiling over several cabinets, or a panel on the wall between cabinets. One cabinet's own strip on its top is `edit-cabinet`'s job (`designer_set_cabinet_field` `top_filler`).

Other jobs this file names, and where each one is now: `edit-cabinet` is `edit-cabinets`, references/edit-cabinet.md; `cut-list` is `cut-list`, references/cut-list.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `designer_set_cabinet_field` | directly (on your list) |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_add_wall_part` | `find_tools` with `designer_add_wall_part`, then `run_add` |
| `designer_update_wall_part` | `find_tools` with `designer_update_wall_part`, then `run_add` |
| `designer_delete_wall_part` | `find_tools` with `designer_delete_wall_part`, then `run_change` |
| `cabdesign_run_steps` | directly (on your list) |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_add_room_object` | `find_tools` with `designer_add_room_object`, then `run_add` |
| `designer_update_room_object` | `find_tools` with `designer_update_room_object`, then `run_add` |
| `designer_get_problems` | `find_tools` with `designer_get_problems`, then `run_read` |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`
- Placing, changing and removing a wall part: `designer_add_wall_part`, `designer_update_wall_part`, `designer_delete_wall_part`
- Two or more changes as one job: `cabdesign_run_steps`; putting one back: `cabdesign_undo_change`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`. On a project of more than one room, every change takes `room_id`, as the read does (references/job-rooms.md).

## House rules

The house rules in SKILL.md apply.

## What a wall part is

A wall part belongs to the wall, not to a cabinet. It is placed the way a side filler is placed: on a wall, from the wall's start, at a height. It draws in the plan, the elevation and the 3D, and its pieces go on the cut list, the labels, the buy list and the price.

- **Top Filler** (`kind` `top_filler`): one top filler along the top of a run, across cabinets and side fillers. Left out, it sits on the highest cabinet top on the wall, fits to the ceiling, runs the widest free run at that height, is flush with the fronts, uses the fronts' board, is banded on its bottom edge and splits itself to fit the sheet.
- **Wall Panel** (`kind` `wall_panel`): a panel on the wall. Left out, it starts at the floor, runs floor to ceiling along the widest free run, sits on the wall and is banded on its four edges.
- **Not this:** one cabinet's own strip on its top is `designer_set_cabinet_field` with `top_filler` (`edit-cabinet`), and it is unchanged by wall parts. `designer_add_room_object` and `designer_update_room_object` refuse a wall part by name and point here.
- Room Items on the Designer lists the wall parts under Fillers And Panels. Its Wall Panel row places the panel over a selected cabinet, else along the widest floor to ceiling run, else in the largest open space, and the answer says where it went.

### A wall part cut round a window or door

- A Wall Panel or a Top Filler placed over a window or a door is cut round it by itself, as one piece. Nothing is typed for the hole: the cutout comes from the wall's own opening, so when the window moves, the cutout moves with it. The 3D and the elevation draw the part as one board cut round the opening.
- The opening must sit wholly inside one piece of the part, with board left on every side, unless its cutout is open to an edge (below). One that runs past an edge of the part, or across a joint, is refused by `designer_add_wall_part` and `designer_update_wall_part`, naming which edge and the ways out (make the part reach past the window or end it at the window's edge, and, when it runs past one edge only, open its cutout to that edge; move the joint off the window).
- `designer_get_design_state` reads each cutout back on the part: `cutouts` `[{ kind, from_left_mm, from_bottom_mm, width_mm, height_mm, narrowest_mm }]`, measured from the part's left end and bottom edge; `narrowest_mm` is the narrowest strip of board left round the opening.
- With `edgebanding` `cutout` true, the edgebanding's length is the opening's finished outline, and the opening is cut larger by the edgebanding on each side so it finishes at the window's size.
- **An open cutout.** A cutout can run out through one edge of the part, an open U, instead of leaving a strip all round the opening: `cutout_open_to` `top`, `bottom`, `left` or `right` on `designer_add_wall_part` or `designer_update_wall_part`; `""` closes it again. It applies to every cutout on that part, and the opening may reach past the open edge (a window taller than the panel, opened to the top, is the same U). The legs and the strip on the far side stay one piece. The cutout's edges are banded (`edgebanding.cutout`, as before), and the open edge is banded only on what is left of it (opened to the top: the two leg tops only). Three refusals say why in words, each with its fix: `cutout-joint`, opened to an end the cutout would run across a joint and the piece would fall in two (move the joint off it with `joints_mm`, type the joints so none is in its way when the part splits itself, or open it to the top); `cutout-cross`, it would run into another cutout on the part (open the cutouts to another edge, or close them with `""`); `cutout-apart`, nothing would be left on the far side to hold the piece together (make the part reach past the window at that edge, or open the cutout to another edge). Read `designer_get_design_state` after: the part's `cutout_open_to` (null when closed) and each cutout's `open`. The Designer's cut row and its note carry the open cutout, and a wall panel or top filler cut round a window or door open to an edge reaches the Cut List with that open edge and is cut as one piece: the sheet picture draws the outline with the bite in it, and the CNC pack cuts it in the part's outside profile (the `cut-list` skill).

### Grain and the sheet

- The grain picks which side of the board's sheet runs along the wall: `horizontal` uses the sheet's length, `vertical` its width (each less 10 mm at each end for the trim). A panel too long for the sheet with the grain up can often be cut in one piece with the grain sideways: a back wall lining 1949 mm wide and 989.5 mm high, in a board whose sheet is 1524 x 2743.2 mm, is longer than the sheet with the grain up (the sheet gives 1504), so either type a joint (`joints_mm`) or set `grain` `horizontal` with `auto_split` false for one piece (1949 along the 2743.2 side, 2723.2 usable).
- With the grain sideways the part's height must fit across the sheet; when it does not, the Problems list says it "is taller than its board's sheet across the grain" with both numbers: turn the grain the other way, or make it lower.

### Two panels in an inside corner

- Line both walls of a nook as two parts, one per wall. The panel seen square on runs into the corner; the other starts at its thickness, so the two butt and never overlap. For example, in 7 mm board, the back wall panel runs from 2036 mm to the corner, 1082 mm wide and cut round the window; the side wall panel starts at `x0_mm` 7 (the back panel's thickness) and is 603.5 mm wide, out to the front plane at 610.5 mm.
- Leave the corner edge unbanded (it is hidden against the other panel) and band the front edge that shows: on the side panel, `edgebanding` `{ top: false, bottom: false, left: false, right: true }`.
- Read the Problems list (`designer_get_problems`) after placing: two parts that overlap in a corner, or a part that runs into a cabinet on the next wall, are listed with the numbers to fix it (where to start the part, or where to end the other). It informs and moves nothing. The start it names is the top of the highest cabinet the part runs into (several cabinets: the highest one), also for a part that stands wholly below the cabinets; starting the part there clears them, and `designer_update_wall_part` `y_mm` keeps its height (WP2 on "Wall 1" runs into Base, 3 drawers of "Wall 2" from 0" to 31.5" up. Start it at 34.5", or move it).

## Steps

### 1. Read the design first

Call `list_projects` when the design's id is not known yet, then `designer_get_design_state`. Keep the `unit`, each wall's id, name, length and height, the cabinets on the wall with their tops and fronts, and `roomObjects`: a wall part already there is the row whose kind is `top_filler` or `wall_panel`, with its id and its `part` block.

### 2. Get what the person gave, then ask once

Lengths go in millimeters. Send only what the person gave; everything left out takes the defaults above.

- **Where:** `wall_id` (required), `x0_mm` (from the wall's start), `width_mm`, `y_mm` (its bottom from the floor), and `height_mm` or `fit_to_ceiling` true.
- **Its face:** `front`: `doors` (flush with the door and drawer fronts), `box` (flush with the box front), `setback` with `setback_mm`, or `wall`.
- **Its board and edges:** `scribe_mm`, `material_id` (`""` is the fronts' board), `edgebanding` `{ top, bottom, left, right, cutout }` (true or false for each edge; `cutout` is the edgebanding round a window or door the part is cut round, and starts true), `edgebanding_material_id`, and `grain`: `vertical` (up its height) or `horizontal` (along the wall). Left out, a Wall Panel's grain runs up its height and a Top Filler's along the wall. `cutout_open_to` opens its cutouts to one edge (above).
- **Its pieces:** `joints_mm`, the joint positions from the wall's start (`[]` clears them), or `auto_split` true to cut it in pieces that fit the sheet.
- **Its mounting strip (a Top Filler only):** `mounting_strip` true lays a strip on the cabinet tops under it, so the top filler is screwed to the cabinets and stays where it is set (flush with the fronts). Left out, the strip is 100 mm deep, as a filler's mounting panel is; `mounting_strip_depth_mm` sets the depth the person gives, and a depth alone also turns it on. `mounting_strip` false takes it away (false with a depth is refused). A Wall Panel takes none. One strip is cut over the cabinets under it, broken at each cabinet seam and joined across a joint of the top filler so every joint has strip behind it; a joint over a gap, or with no cabinet top under it, is said in the Problems list, and a strip deeper than the shallowest cabinet under it is not cut and says why. The screws down through the strip into each top are the shop's three Mounting Strip settings (the `shop-standards` skill) or the project's own (`designer_set_project_defaults` with `mountStripScrewMinCount`, `mountStripScrewSpacingMm` and `mountStripScrewEndInsetMm`, in millimeters); until they are set, each strip's cut row says they are Not Set.
- `name`, only when the person names the part; leave it out otherwise. It is kept as typed, and every drawing, the cut list and the quote label the part by its kind first, then its name in brackets: "Top Filler (Over the range)", "Wall Panel (Back wall lining)". An unnamed part, or one whose name is its kind's name, reads "Top Filler" or "Wall Panel". `designer_update_wall_part` with `name` `""` takes the name off; `designer_get_design_state` says the name as stored, and gives each top filler and wall panel a `label` beside it, the words every surface names it by ("Top Filler", "Top Filler (Over the range)", "Wall Panel (Back wall lining)"). Say the `label` to the person; `name` stays exactly what they typed (null when they named it nothing).

A size seen only in a picture is asked for, once, in one short numbered list with your recommendation first. When the person gave every value and asked you to build it, build: the read back is the check, and Undo is one call.

### 3. Make it

- **Add:** `designer_add_wall_part` with `wall_id`, `kind` and the fields above.
- **Change:** `designer_update_wall_part` with `target_id`, the part's id from `roomObjects`, and only the fields that change. `fit_to_ceiling` true sets its height from its bottom to the ceiling, with the scribe allowance on the top edge.
- **Remove:** `designer_delete_wall_part` with `target_id`. Its pieces leave the cut list and the price. Send it, and name the part (its kind, wall and place) in the same reply, and say Undo puts it back.

Every field is judged before anything is written: a refusal says why in CabDesign's own words and changes nothing. Pass the reason on and offer one change that fits. Two or more changes go as one `cabdesign_run_steps` job with a new `idempotency_key`.

### 4. Read it back

Check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none). The part's row in `roomObjects` has a `part` block: `front`, `setback_mm`, `scribe_mm`, `material_id` and name, `thickness_mm`, `edgebanding`, `joints_mm`, `auto_split`, `mounting_strip` (null when off; else `depth_mm`, `depth_typed` and `strips_mm`, each strip's length), `cut_height_mm`, `pieces_mm` and `face_mm`. Say its pieces and its cut height from there, in the project's unit; never work a size out.

An example to check against: a top filler 2304 to 2429 mm high on a 3573 mm wall with 50 mm side fillers, flush with the door fronts, a 3 mm scribe and one joint at 1786.5 mm: two pieces of 1736.5 mm, cut 128 mm high (125 plus the scribe).

## Done

One sentence: what was placed or changed, on which wall, its pieces and its height, in the project's unit. Offer one next job, usually the cut list (`cut-list`).
