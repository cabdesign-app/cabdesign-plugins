# Design a room (reference of the `design-room` skill)

Formerly the `design-room` skill; its command /cabdesign:design-room is now /cabdesign:design-room. When to read this file: Design or change a room of cabinets in CabDesign from the person's pictures (photo, floor plan, elevation, sketch) and words: read the pictures, say what is printed, ask once for the sizes no picture or word gives, show the plan, then build the walls and cabinets in CabDesign and read the design back. Use when the person invokes /design-room, sends a picture of a room or a drawing, or asks to design, lay out, add or resize walls, cabinets, islands, uppers, fillers or end panels, or to move, turn, rename or remove an island, or to change a wall: a corner, the room's shape, a free standing wall or peninsula, a half wall, a soffit or bulkhead, a sloped ceiling, how far the cabinets stand off it, its name, or taking it out, or to slide, reorder, center, widen, copy, merge, rename or delete a cabinet, fill a gap, hang an upper or add a corner cabinet. For materials use set-materials; for the cut list use cut-list.

Other jobs this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `edit-cabinet` is `edit-cabinets`, references/edit-cabinet.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_add_wall` | directly (on your list) |
| `designer_set_wall_dim` | directly (on your list) |
| `designer_set_wall_turn` | `find_tools` with `designer_set_wall_turn`, then `run_add` |
| `designer_apply_room_preset` | `find_tools` with `designer_apply_room_preset`, then `run_change` |
| `designer_set_wall_anchor` | `find_tools` with `designer_set_wall_anchor`, then `run_add` |
| `designer_clear_wall_anchor` | `find_tools` with `designer_clear_wall_anchor`, then `run_add` |
| `designer_set_wall_soffit` | `find_tools` with `designer_set_wall_soffit`, then `run_add` |
| `designer_set_wall_slope` | `find_tools` with `designer_set_wall_slope`, then `run_add` |
| `designer_set_wall_to_ceiling` | `find_tools` with `designer_set_wall_to_ceiling`, then `run_add` |
| `designer_set_wall_standoff` | `find_tools` with `designer_set_wall_standoff`, then `run_add` |
| `designer_set_wall_to_plan_thickness` | `find_tools` with `designer_set_wall_to_plan_thickness`, then `run_add` |
| `designer_set_wall_snap` | `find_tools` with `designer_set_wall_snap`, then `run_add` |
| `designer_rename_wall` | `find_tools` with `designer_rename_wall`, then `run_add` |
| `designer_delete_wall` | `find_tools` with `designer_delete_wall`, then `run_change` |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `designer_calc` | `find_tools` with `designer_calc`, then `run_read` |
| `designer_layout_run` | `find_tools` with `designer_layout_run`, then `run_read` |
| `cabdesign_run_steps` | directly (on your list) |
| `designer_add_cabinet` | directly (on your list) |
| `designer_add_cabinet_to_each_wall` | `find_tools` with `designer_add_cabinet_to_each_wall`, then `run_add` |
| `designer_add_corner_cabinet` | `find_tools` with `designer_add_corner_cabinet`, then `run_add` |
| `designer_update_cabinet_dim` | directly (on your list) |
| `designer_set_drawer_count` | `find_tools` with `designer_set_drawer_count`, then `run_add` |
| `designer_delete_cabinet` | directly (on your list) |
| `designer_set_filler_return` | `find_tools` with `designer_set_filler_return`, then `run_add` |
| `designer_set_cabinet_field` | directly (on your list) |
| `designer_get_part_drilling` | `find_tools` with `designer_get_part_drilling`, then `run_read` |
| `designer_set_cabinet_gap` | `find_tools` with `designer_set_cabinet_gap`, then `run_add` |
| `designer_move_cabinet` | `find_tools` with `designer_move_cabinet`, then `run_add` |
| `designer_center_cabinet` | `find_tools` with `designer_center_cabinet`, then `run_add` |
| `designer_expand_cabinet` | `find_tools` with `designer_expand_cabinet`, then `run_add` |
| `designer_fill_gap` | `find_tools` with `designer_fill_gap`, then `run_add` |
| `designer_duplicate_cabinet` | `find_tools` with `designer_duplicate_cabinet`, then `run_add` |
| `designer_merge_cabinets` | `find_tools` with `designer_merge_cabinets`, then `run_change` |
| `designer_rename_cabinet` | `find_tools` with `designer_rename_cabinet`, then `run_add` |
| `designer_set_mount_height` | `find_tools` with `designer_set_mount_height`, then `run_add` |
| `designer_split_filler` | `find_tools` with `designer_split_filler`, then `run_add` |
| `designer_set_shelves` | `find_tools` with `designer_set_shelves`, then `run_add` |
| `designer_set_applied_panels` | `find_tools` with `designer_set_applied_panels`, then `run_add` |
| `designer_add_island` | `find_tools` with `designer_add_island`, then `run_add` |
| `designer_set_island_dim` | `find_tools` with `designer_set_island_dim`, then `run_add` |
| `designer_move_island` | `find_tools` with `designer_move_island`, then `run_add` |
| `designer_rotate_island` | `find_tools` with `designer_rotate_island`, then `run_add` |
| `designer_rename_island` | `find_tools` with `designer_rename_island`, then `run_add` |
| `designer_delete_island` | `find_tools` with `designer_delete_island`, then `run_change` |
| `designer_answer_open_question` | `find_tools` with `designer_answer_open_question`, then `run_add` |
| `designer_accept_proposal` | `find_tools` with `designer_accept_proposal`, then `run_change` |
| `designer_discard_sketch` | `find_tools` with `designer_discard_sketch`, then `run_add` |
| `designer_new_project` | `find_tools` with `designer_new_project`, then `run_change` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_join_walls` | `find_tools` with `designer_join_walls`, then `run_add` |
| `designer_add_line` | `find_tools` with `designer_add_line`, then `run_add` |

Turn the person's pictures and words into walls and cabinets in their CabDesign project, the way a careful designer reads a client's drawings: read first, separate what is printed from what is worked out or missing, ask once, show the plan, build, then read it back and compare.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`
- Walls and the room: `designer_add_wall`, `designer_set_wall_dim`, `designer_set_wall_turn`, `designer_apply_room_preset`, `designer_set_wall_anchor`, `designer_clear_wall_anchor`, `designer_set_wall_soffit`, `designer_set_wall_slope`, `designer_set_wall_to_ceiling`, `designer_set_wall_standoff`, `designer_set_wall_to_plan_thickness`, `designer_set_wall_snap`, `designer_rename_wall`, `designer_delete_wall`, `designer_set_project_defaults`
- Lengths and runs, read only: `designer_calc`, `designer_layout_run`
- A whole job as one call: `cabdesign_run_steps`
- Cabinets: `designer_add_cabinet`, `designer_add_cabinet_to_each_wall`, `designer_add_corner_cabinet`, `designer_update_cabinet_dim`, `designer_set_drawer_count`, `designer_delete_cabinet`
- A return behind a filler's end: `designer_set_filler_return`
- A hidden mounting panel behind a flush filler, so the filler has something to be fixed to: `designer_set_cabinet_field` with `filler_mount_panel` (`left` or `right`, the side of the filler the cabinet stands on; `none` takes it off) and `filler_mount_panel_depth_mm` (how far back from its front edge it runs; left out, the Designer's own starting depth, which the read gives back). It is a carcass board screwed to the outside of that cabinet's side, its front edge directly behind the filler, as tall as that side where the side really runs (clipped to the filler; a split filler takes one per piece). On a project whose `doorGapFromHinge` is `on`, a flush filler stands at its run's door plane (610.5 beside a 590 deep box with 19 mm doors on Salice Silentia+, beside a drawer-only base too), so its depth and the panel's front edge (591.5) follow it. The cabinet, its widths and the filler stay as they are. A depth given in the person's own words is stored as that depth. Screws fasten it to the side, driven from inside the cabinet, and where they go is the project's Mounting Panel Screws, `fillerMountScrewPlace` (`designer_set_project_defaults`; Shop Details sets it for new projects). With `behind` (Behind The Hinge Plates And Drawer Slides, the factory setting) there is one screw at the middle of each hinge plate's two fixing holes and one at each of a drawer runner's Hidden Screw Spots (the runner row's list, the `hardware` skill) on that side, inside the part of the side the panel covers, so none is ever seen; the screw is the project's `fillerMountScrewDiaMm` and `fillerMountScrewLengthMm`, a flat head, Not Set until someone sets them (never pick a screw size for the person). When a runner's back spot misses a short panel, `fillerMountScrewClearanceMm` (Mounting Panel Screw Clearance) is the room a second screw keeps from the panel's back edge and from the runner's own holes; Not Set places no second screw, and the side's drilling says so. A side with no hinge plate and no runner there gets no screw and says why; never suggest Count And Spacing unless the person accepts screws that show inside the cabinet. Read it back as `filler_mounting_panel` on the filler in `designer_get_design_state`: each piece's `screws` gives `place` `behind`, `where`, `through` (the cabinet and side that carry the screws), `screw` (`dia_mm`, `length_mm`, `head` flat), `count`, and when there is one `not_placed` or `left_out`; each screw's spot is that side's drilling (`designer_get_part_drilling` on that cabinet's side panel), never a second count. With `spaced` (Count And Spacing), how many and how far apart are the project's `fillerMountScrewCount` and `fillerMountScrewSpacingMm`, both Not Set until someone sets them. With the count Not Set, or a count of 2 or more and no spacing, the panel gets no screw holes and one note says where to set them: never pick a count or a spacing for the person, ask or leave it Not Set. Set, the group is centered along the panel (the first screw (length - (count - 1) x spacing) / 2 from its bottom end, then one every spacing) on its center line, half its depth from its front edge, each the shop's own screw and hole; a group longer than the panel is kept and said as Out Of Spec. Read it back as `filler_mounting_panel` on the filler in `designer_get_design_state`: `side`, `depth_mm`, `pieces` (each with `screws`: `count`, `spacing_mm`, `positions` with `along_mm` from the bottom end and `across_mm` from the front edge, and `screw`, or `not_set` with the note) and `not_cut`.
- Cabinets already on a wall: `designer_set_cabinet_gap`, `designer_move_cabinet`, `designer_center_cabinet`, `designer_expand_cabinet`, `designer_fill_gap`, `designer_duplicate_cabinet`, `designer_merge_cabinets`, `designer_rename_cabinet`, `designer_set_mount_height`, `designer_split_filler`; a tall's shelf kept level with an upper: `designer_set_shelves`; a top or bottom panel run past a cabinet's end: `designer_set_applied_panels`
- Islands: `designer_add_island`, `designer_set_island_dim`, `designer_move_island`, `designer_rotate_island`, `designer_rename_island`, `designer_delete_island`
- A sketch already waiting in CabDesign (`sketchQuestions` in the read): `designer_answer_open_question`, `designer_accept_proposal`, `designer_discard_sketch`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`. On a project of more than one room, every change takes `room_id`, as the read does.

## House rules

The house rules in SKILL.md apply.

## Steps

### 1. Read the design first

Call `designer_get_design_state`. Keep the `unit`, each wall's id and length, each cabinet's id, `displayName` and sizes, the islands and their `sides`, the `defaults` block (the project's own settings, such as the toe kick and heights) and any `sketchQuestions`. This read is the only trustworthy source of what is there now; never re-total the cabinets yourself.

If it answers that the project has more than one room, it names the rooms (each with its name and id) and gives no design. Read again with `room_id` set to the room the person means; ask which when it is not clear. Give that same `room_id` with every change on such a project, and the change is made in that room, whichever room is open in CabDesign (references/job-rooms.md).

### 2. Read the pictures

Before you ask anything, say what kind each picture is: a photo, a floor plan, an elevation, a sketch or a design render, and read each as what it is.

- **A photo prints no sizes.** Describe what it shows (the pieces, their fronts, the walls, openings and obstacles); every size the build needs from it is the person's to give.
- **A drawing** is read in a few short lines under one heading, **What is printed**: each picture on one line (its kind and the units printed on it), the printed numbers the build uses, each chain along a wall once with its sum, and any chain that disagrees with another or with the person's words.
- Only printed numbers and the person's answers are measurements. Never measure a length off a picture or estimate a drawn ratio. A sheet is to scale only when it prints a scale. A dimension runs between the faces its extension lines land on.
- Never write back a size the person already gave in words. Say only where a picture and their words disagree, and what is missing.

### 3. Mark every size, then ask once

For each size the build needs that the person has not given, decide where it comes from: **READ** (printed), **GIVEN** (their words), **SETTING** (a project setting from `defaults`; name it), **WORKED OUT** (the one unknown of a chain; give the sum), **INFERRED** (from what a picture shows; give the basis), **ASSUMED** (a standard; give the basis) or **MISSING**.

Ask in one short numbered list, each question with lettered choices and your recommendation first: every MISSING size, and each WORKED OUT, INFERRED or ASSUMED one that decides a cut. At most six, grouped (a door's place, size and swing are one question). Where a project setting holds the size, ask whether to use it before offering a standard of your own. Name every conflict between views; never settle one silently. End the turn.

### 4. Show the plan and ask once

In a few lines, in the project's unit: the walls, then each run from the left end of its wall (type, width, height, depth, fronts), then the uppers and fillers. Ask one question: "Build this in CabDesign?" End the turn.

When the person already gave every size and asked you to build it, skip the question and build: the read back is the check, and Undo is one call. Skip steps 2 to 4 the same way for one small change whose every value they gave ("make the sink base 36 inches wide").

### 5. Make the changes, in order

One change goes by its own tool. Two or more go as ONE `cabdesign_run_steps` job, so they are made together and undone together: `surface` `designer`, the design's `id` once at the top with `project_id` and, on a project of more than one room, `room_id` beside it (never inside a step), a one-line `summary` in plain words, a new random `idempotency_key` for each new job, and the `steps` in build order:

0. **A new project first**, when the person asked for something new rather than a change to a project they named: a `designer_new_project` step with their name for it, so the job builds there and never into the project that is open.
1. **Walls**: add, length, corner or room shape, a free standing wall's place, and the name, soffit, sloped ceiling, standoff, catch or removal of a wall when the person asked for one.
2. **Corner cabinets** first (`designer_add_corner_cabinet`), then **floor units** on each wall from its left end, then **uppers and top boxes** with `above_cabinet_id`, then **fillers and end panels**. An upper placed with `above_cabinet_id` stays centred over that base and moves with it (a corner cabinet added at the start of the run, a resize, a move along the run), so never re-gap the uppers after adding a corner cabinet. A filler or end panel that hangs (above a base, beside an upper, up to the ceiling) is `designer_add_cabinet` with `mount_height_mm`, its bottom from the floor: it goes in the upper row with the uppers, and `above_cabinet_id` lines it up over a floor cabinet as it does an upper. Without `mount_height_mm` it stands on the floor.

A step uses what an earlier step adds through that step's `ref`: `{ "$ref": "w3.wall_id" }` is the wall the step with ref `w3` adds, `{ "$ref": "b1.cabinet_id" }` the cabinet. Every other id comes from the read. A refused step comes back with its step number and the reason, and nothing of the job is written: fix that step and send the whole job again with a new `idempotency_key`.

The answer lists what each step did and every new id it made (`ids`): say what was made, in the project's unit, and pass on each of its `warnings`. An open CabDesign page shows the change within seconds, and `cabdesign_undo_change` with the answer's `change_id` takes it back. The answer's `design.doc_version` counts changes to every project in the design, not just the one you are reading.

`failed`: nothing was written; say the step and `error.message`, fix that step and send the whole job again with a new key. `conflict`: CabDesign was saving at the same moment and nothing changed; send the same call again with the same key. `engine_lacks`: CabDesign cannot work that step out from here and nothing was written; say so and offer one change that fits. A call that got no answer, or one that failed with `written` null, goes again with the same key: a key that already made its change answers `replayed` with that `change_id` (Undo still takes it back), and a lost answer comes back `applied` with its `change_id` and a recovered note, made once. One call has about 20 s of server time, a whole kitchen of about 60 steps on a large shop library: past that, or when a job says it ran past its time limit (nothing was written), send one job per wall.

### 6. Read it back

When the last change reads `applied`, compare the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none) piece by piece with the plan. Fix only the piece that differs, with its own change. Then a few short sentences: what differs from the plan and why, and only what truly needs the person. Offer one next job, usually the job's materials (`set-materials`).

## Change a wall

For a change to the walls themselves, on their own or as part of a build. Read the design first (step 1): each wall's `id`, `name`, `length_display`, `height_display` and `turn_deg`, and its `anchor` (a free standing wall) or `thickness_display` when it has one. Call each wall by its `name`. A wall the person names that the read does not have: ask which, naming the real ones. A size the person did not give is asked for, once.

**Pick the tool.** Every length goes in millimeters.

- **A new wall**: `designer_add_wall`. It joins the far end of the last wall at a square corner (`turn_deg` 90), named "Wall" and its number, with no length yet. Set the length next. A wall that should come before the first wall is placed and joined as in **Two walls that meet** below.
- **A length**: `designer_set_wall_dim`, `key` `length_mm` (any length above 0; over 30000 mm the answer says the length in the person's unit and asks whether a unit slipped). Before you shorten a wall that has cabinets, read `designer_layout_run` for it: when the run is longer than the new length, name the cabinets that would hang past the end and ask before you send.
- **A corner**: `designer_set_wall_turn` on the wall after the corner, `deg`: 90 for an inside corner (the usual one, where two runs meet), -90 for an outside corner (the wall turns away from the room, around a bump-out), 0 straight on, or any angle between (45 for a corner cut across). The first wall has no corner, and a free standing wall takes none.
- **A room shape**: `designer_apply_room_preset`, `shape` `straight`, `l`, `u` or `g`. It needs at least 1, 2, 3 or 4 walls, so add them first. It sets every corner at once (the shape's corners square, every wall after them straight on) and keeps every length. On a design that has cabinets, say it is a big change before you send it.
- **A free standing wall** (a peninsula, a back-to-back run, a wall out in the room): `designer_set_wall_anchor` with where it starts, `x_mm` to the right and `y_mm` down the page from where the first wall starts, and the way it runs, `heading_deg` (0 to the right, 90 down the page, -90 up, 180 to the left). Its cabinets stand on the right-hand side of the way it runs, so at 0 they are below it on the plan. Two runs facing each other across a galley run opposite ways, the far one starting at the far end. A place the person did not give is asked for. `designer_clear_wall_anchor` joins it back onto the end of the wall before it; say that it moves.
- **Two walls that meet** (a left return in front of the first wall, a free standing wall whose end lands on another wall's start): `designer_join_walls` with `wall_id` and `to_wall_id`, in either order. It joins them where they already meet, so the corner counts: corner clearance, corner cabinets and the corner checks read it, and `designer_layout_run` names it. Nothing moves; the walls are listed one run after the other, and the second turns off the first by the angle they meet at. A corner exists only between walls joined in one run, so a wall placed with `designer_set_wall_anchor` whose end lands on another wall's start makes no corner until it is joined, and the Problems list says so. To put a wall before the first wall: `designer_add_wall`, its length, `designer_set_wall_anchor` so its end is on the first wall's start, then `designer_join_walls`. It refuses, saying why and changing nothing, when the ends are apart, when either end already joins a wall, or when both walls run into the corner the same way.
- **A half wall or pony wall** (measured up from the floor): `designer_set_wall_dim`, `key` `height_mm` (any height above 0; a wall set taller than the project's ceiling is made, and the answer says so). Only a wall that stops short gets a height. The ceiling is the project's setting, not a wall size: `designer_set_project_defaults`, with the key the `defaults` block names for it.
- **A soffit or bulkhead** (the wall's top measured down from the ceiling): `designer_set_wall_soffit` with `drop_mm`, how far below the ceiling the top sits. CabDesign draws the soffit above it and keeps the uppers under it. `measured_from` (`floor` or `ceiling`) on its own keeps the same top and changes only which way it is measured. Send one of the two, never both.
- **Back to full height**: `designer_set_wall_to_ceiling` takes off the wall's own height or soffit, and the wall follows the project's ceiling again.
- **A sloped ceiling**: `designer_set_wall_slope`, with the whole slope in every call. The angle is more than 0 and less than 90 degrees.
  - `side` `room`, a knee wall: the ceiling climbs off the wall's top into the room at `angle_deg`, up to `end_height_mm` (left out, the room's ceiling). `start_height_mm` is the wall's own height and must be below the room's ceiling.
  - `side` `start` or `end`: the ceiling runs along the wall from its low end, the left (`start`) or the right (`end`) seen facing the wall: `start_height_mm` at that end, rising at `angle_deg`, or to `end_height_mm`, or both.
  - `side` `none`: a flat ceiling again, with no heights or angle.
  A wall has a soffit or a slope, never both: a slope ends the soffit.
- **Cabinets off the wall** (to clear a baseboard or a pipe chase): `designer_set_wall_standoff`, `standoff_mm` from the wall's face to the back of each cabinet on it. A minus number sets them back into the wall (a run recessed into furring); 0 puts them flat against it. A cabinet with its own standoff keeps it.
- **A wall thicker or thinner than the plan's usual** (furred out for plumbing, a light partition): `designer_set_wall_dim`, `key` `thickness_mm` (any thickness above 0; over 500 mm the answer asks whether a unit slipped, and the plan draws it as given). `designer_set_wall_to_plan_thickness` puts it back.
- **Where a wall catches a cabinet dragged near it**, only when the person asks: `designer_set_wall_snap` with `room_side_catches` or `wall_side_catches` (true or false; a wall side that catches lets a run be built on the back of the wall, back to back with the room side) and how far each reaches, `room_side_mm` and `wall_side_mm`. `usual` true on its own puts it back.
- **A new name**: `designer_rename_wall` with the name the person gave.
- **Taking a wall out**: `designer_delete_wall`. Every cabinet on it goes too, and the last wall cannot go. Name those cabinets (from the read) and ask before you send it.

A soffit, a slope, the standoff, a thickness and the catch change the drawing only: nothing is cut or priced from them. Say so when the person asks what they change.

**Let CabDesign do the sums.** A chain of lengths along a wall, what is left of a wall, a wall split into equal parts: `designer_calc` with the lengths in the person's own words ("144 in - 36 in - 24 in"), then say its answer. One length on its own needs no call.

**Make it and read back.** As in step 5: one change by its own tool, several as one `cabdesign_run_steps` job. Compare each wall in the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none) with what was asked. The read from outside CabDesign may not show a soffit or a slope; for those, say what the answer says each step did.

**A guide line or an island line on the floor plan:** `designer_add_line` (`references/designer-show.md`, step 4c): `kind` guide or island, from a wall with `wall_id` and `distance_mm`, or the Build menu's island line across the room.

**Not in CabDesign yet, or not from here:**

- A curved or bowed wall: every wall in CabDesign is straight for now. Offer an angled corner (`designer_set_wall_turn`) or the curve built from short straight walls.

## Change cabinets on a wall

For a change to cabinets that are already there, or a corner cabinet: a size, a slide along the wall, the order, centering, widening, a gap, a copy, two boxes into one, a name, how high an upper hangs, a box above another, taking one out. What is on the front of a box or inside it (doors, drawers, shelves, a corner cabinet's shape, finished ends) is `edit-cabinet`'s job. Read the design first (step 1), then:

1. **Find the cabinet.** The person may name it by its tag (B3, U1), its `displayName` or what and where it is ("the sink base", "the drawer base left of the range"). Keep its `id`, its wall, `run_position` (1 at the wall's left end), `gap_mm` and sizes. Call it by its `displayName`. Two could fit, or none: ask which, naming the real ones. Never guess an id. A size or distance the person did not give is asked for, once.
2. **Pick the tool.** Every length goes in millimeters.
   - **A size**: `designer_update_cabinet_dim`, `key` `width`, `height` or `depth`, and `value_mm`. One size per change. A size the Designer refuses comes back with its own sentence and nothing is written: say it as given. A size past the cut list's usual size is built with a note to check: pass the note on. A box sitting on this one moves with its height.
   - **Slide it along the wall** ("6 inches to the right", "start it 3 inches off the left wall"): `designer_set_cabinet_gap`. `gap_mm` is the open space before it: from the cabinet before it in the same row, or from the wall's left end for the first. 0 puts it tight. To move it by a distance, add the distance to its `gap_mm` from the read (to the right) or take it off (to the left, never below 0). Every cabinet after it in that row moves the same distance: say which ones. To keep the next one where it is, take the same distance off its gap in the same job; that works only when its gap is at least that big. A run that starts at the corner takes no gap: never copy the hatched corner strip's width into a gap. The Designer holds a corner only where the other wall's run reaches it (references/designer-facts.md); where that run stops short, read `designer_layout_run`'s `corners` before you set a gap there.
   - **The order** ("swap the sink base and the drawer base"): `designer_move_cabinet`, `direction` `earlier` (toward the wall's left end, facing it) or `later`, and `steps` (how many places; 1 when left out). Only the order changes: every box keeps its size and its own gap. Uppers and floor units are separate rows, and a corner cabinet stays in its corner.
   - **Center it** on a window, a door, a range or the middle of the wall: `designer_center_cabinet` with `center_on` in its Center on menu's words: `window`, `window #2`, `door`, `range` or `middle of the wall`. It slides the box by changing the gap before it, so the cabinets after it in that row move with it: say so. The menu's middle of the wall leaves out what is kept at the wall's ends (a corner cabinet's leg), so it can differ from the middle of the whole wall. A place where the box would be drawn through something is refused with the places the menu does offer: give those to the person.
   - **Widen it into the open space beside it** ("stretch it to the wall"): `designer_expand_cabinet`, `direction` `left` or `right`. It grows to the next cabinet, window, door or wall end on that side. A filler, end panel or appliance keeps its width and is refused.
   - **Fill a gap**: `designer_fill_gap` on the cabinet AFTER the gap, with `how`: `filler` (a filler strip as wide as the gap, stopping at a window or door) or `widen` (the cabinet before the gap grows to close it; a refrigerator or an end panel never does). The person did not say which: ask. The space the plan keeps clear beside a refrigerator is not a gap. In the upper row the filler strip hangs like the cabinet after the gap (its bottom and top match that upper's, not the project's usual hang), and the answer says the hang; an upper on the project's own hang stores none. A hung filler or end panel added with `designer_add_cabinet` with `mount_height_mm` and no `height_mm` is as tall as the upper it lands beside.
   - **A clearance filler beside an appliance**: beside a tall appliance (a wall oven stack, a refrigerator: its top stands above where the uppers hang) it is one board from the floor to the appliance's top; beside a range or a dishwasher it keeps the floor row's height. Where the upper row has a joint at the same place (an upper ends where the base beside the appliance ends, and the next upper, often the hood, starts where the appliance starts), a filler of the same width goes into the upper row between those two uppers, so the hood stays over the range and each upper over its base. Over a tall appliance nothing hangs: the next upper moves along by the same width (`designer_set_cabinet_gap`) so it stays over its base. The Problems list's clearance row names every part of the fix (references/check-design.md). When the Problems list offers a filler (an appliance clearance, an open slot in the upper row, a filler that stops short of a tall appliance), say its words and take the step they name; never guess a size the row does not give.
   - **A base under a window beside a side filler**, whose top should run over the filler to the wall (a glued-up top on a closet base): build the base and the filler first, then `designer_set_applied_panels` on the base, face `top` with `extend_to_wall` `right` (or `left`). The top runs over the filler and stops at the wall; the base keeps its width. With its front edge `door-front` (new projects start so), the top lines up with the filler's face: the top's front edge, the drawer fronts, the filler and the plinth share one front plane. A filler that runs floor to ceiling rises through the top: the answer says so, and the person chooses whether to split the filler under the top (below) or lower it. A cabinet or appliance in the way is refused by name with the most that fits: pass that on. The `edit-cabinets` skill (references/edit-cabinet.md) has the panel's own settings.
   - **A copy** ("two more just like it"): `designer_duplicate_cabinet` puts a copy right after it in its row, with the same type, sizes, front, inside and materials. Each copy is its own change. A copy that would run past the wall's end is refused.
   - **Two into one** ("make the two 18s one 36"): `designer_merge_cabinets` on the first of the two, the one nearer the wall's left end, with the other right after it. Both must be the same type, height and depth. The first keeps its settings and takes both widths; the second is removed.
   - **A name** ("call it Pantry"): `designer_rename_cabinet` with `name`; `""` gives back the automatic name. A name changes no size and no cut: it is what the drawings, the cut list and the labels call the box. Its tag (B1, U2) stays.
   - **Lights recessed under an upper** ("put a 19 mm panel under U2 for lights, grow it down and let the doors cover it"): the panel the lights sit in is an applied bottom panel, and the doors usually cover it. It is one `designer_set_applied_panels` call per cabinet, never a hand change of the hang height, the height and the door sizes: `faces` `{ bottom: { on: true, layers: 1, joint: "under", fronts_cover: true, keep_box: true } }`. For example, a 418.5 mm upper hung at 1885.5 mm grows 19 mm down to 437.5 mm with its bottom at 1866.5 mm; its top stays at 2304 mm, its box stays 418.5 mm with its inside floor at 1904.5 mm, the tall shelves linked to it stay level with it, and its doors grow from 412.5 mm to 431.5 mm to cover the panel. Leave `keep_box` out when the upper cannot move (a window below, a valance above): the panel goes inside its height, the box gets 19 mm shorter, its inside floor and linked shelves move up 19 mm, and with `fronts_cover` the doors keep their height and cover the panel. The panel's board is the project's applied panel material and its front edge takes the job's edgebanding (`core_material_id` and `edgebanding_material_id` name others). The light recesses and the wire channel are not recorded on the panel yet: say so if asked. The `edit-cabinets` skill (references/edit-cabinet.md, Applied panels) has both settings and their refusals.
   - **How high an upper hangs** ("raise the upper over the window to 60 inches"): `designer_set_mount_height` with `value_mm`, the height of its bottom from the floor. Only uppers hang; a floor cabinet is refused. A filler or end panel hung in the upper row (the read gives it `run` `upper` and its `mount_height_mm`) hangs the same way and moves with `value_mm`; one standing on the floor is refused. To sit a box on a tall or a base instead (a top box on a pantry, doors over a drawer base), give `on_cabinet_id` in place of `value_mm`: its bottom is then that cabinet's top, and it follows that cabinet's height.
   - **Split a floor filler in two** ("the filler beside the window should stop under the base top and start again at the upper"): `designer_split_filler` with `cabinet_id` and one of: `to_neighbours` true (the lower piece runs from the floor to the top of the floor cabinet beside it, or under that cabinet's top panel where the panel reaches over the filler; the upper piece hangs from the bottom of the upper beside it to the filler's top), `lower_top_mm` with `upper_bottom_mm`, or `at_mm` (the two pieces meet there). The filler keeps its id and becomes the lower piece; the upper piece is a new filler in the upper row (its id is in the answer's `ids`), with the same width, depth, board and scribe. Each piece is its own filler from then on: `designer_set_mount_height` moves the upper one. A piece under 3 mm, an upper row already taken at the filler, or a window the upper piece would cover is refused, and nothing is written. Example: a 36 mm filler from the floor to a 2429 mm ceiling beside a window, next to a 480 mm base whose top runs over it (underside 442 mm) and an upper hung at 2050 mm: `to_neighbours` true makes it 36 x 442 from the floor and a new 36 x 379 hung from 2050 mm to the ceiling, so the window stays clear between them. Say both pieces in the project's unit. The floor cabinet's side stops under its top where the top runs over the filler, so the lower piece still covers it and Automatic keeps that side unfinished; a neighbour that stops lower leaves its side showing, and Automatic suggests it finished. The lower piece keeps its tag (F2, "Filler (2)") and the upper takes the next (F3, "Filler (3)"): name them by tag. With Door Gap From Hinge on, both pieces stand at their run's door plane, one depth.
   - **A return behind a filler** ("close the gap under the filler hung over the window", "put a return on the floor filler"): `designer_set_filler_return` with `cabinet_id` and `ends`: `none`, `bottom`, `top` or `both`. A return is a flat strip of the filler's own board behind an end, as wide as the filler and running back to the wall. `bottom` closes the gap under a filler hung in the upper row, flush with the upper beside it; `top` is for a floor filler, which takes only `top`. The upper never gets an applied bottom panel instead. Read the answer, then read the filler's `filler_return` in `designer_get_design_state` and say what it shows. The return runs from the back of the filler's face board to the wall, so its depth is where the filler's face stands less its board: 609 less 19 is 590 beside a 590 box with 19 mm doors. It follows the face the filler stands at: with Door Gap From Hinge on, a flush filler's face is its neighbour's door face with the gap, so the return still reaches the wall (610.5 less 19 is 591.5). A filler added with no depth stands flush with the door face beside it, and setting its return writes that face as its Depth in the same undo step. A filler with a typed Depth keeps it (590, 600 and 609 cut 571, 581 and 590). A filler whose face stands 60 mm or less from the wall is refused (its face stands that far from the wall, so there is no gap behind it to close): set its Depth, where its face stands, with `designer_update_cabinet_dim` key `depth`, then set the return again.
   - **A tall beside an upper reads as one line** ("make the closet shelf line up with the upper"): `designer_set_shelves` on the tall with `align_to_cabinet_id`, the upper's id. The tall's top shelf (or `align_shelf`, 1 is the bottom) is kept level with the upper's inside floor (its hang height plus its bottom panel), so both read as one line when the doors are open, and it follows the upper whenever the upper is moved or resized (`designer_set_mount_height` included). Only an upper can be the target. The `edit-cabinets` skill (references/edit-cabinet.md) has the shelf's own steps and the closet rods under it.
   - **A new upper or top box over a cabinet**: `designer_add_cabinet` with `above_cabinet_id`, no `wall_id`, and its own sizes. An upper placed over a base follows it: when the base moves (a corner cabinet added at the start of the run, a resize, a move along the run), the upper stays centred over it, and `designer_get_design_state` reads that base's id back as the upper's `above_cabinet_id`. The link ends when the upper is placed by hand (a typed gap with `designer_set_cabinet_gap`, `designer_move_cabinet`, Center On, Expand, or a drag on the plan or the elevation) or when the base is deleted; the upper then keeps the place it stands in as its own gap. When a linked upper cannot sit over its base (the base went to another wall, or centring it would run into the upper before it), it keeps its own place and the Problems list has a note naming both cabinets.
   - **A corner cabinet**: `designer_add_corner_cabinet`, `type` `cornerBase` (on the floor) or `cornerWall` (an upper), `corner_type` `blind` (the default), `diagonal` or `diagonalClipped`, and `wall_id`, the wall that STARTS at that corner (the corner is where it meets the wall before it). The first wall has no corner at its start, and the room needs two walls that meet. It is anchored to its corner, so add it before the other cabinets of the two runs it joins; a `cornerBase` added after them moves its run's bases along, and each upper placed above one of them moves with it. An upper corner is its own cabinet, `cornerWall`. It takes no size: set its sizes once it is there. Its blind panel width, door side or lazy susan: `edit-cabinet`. A lazy susan takes the shop's own tray size (`lazy_susan_size_mm`); blank is "size not chosen", and a tray wider than the corner's clear leg is a Worth Knowing row that leaves the susan as it is.
   - **A cabinet on every empty wall**, to start a room fast: `designer_add_cabinet_to_each_wall` with `type` `base`, `wall`, `tall` or `shelving`. A wall that already has a cabinet is left alone. It takes no size: set each one's sizes once they are there.
   - **Take one out**: `designer_delete_cabinet`, only for a cabinet the person named. Send it, and say its `displayName` in the same reply, so they know which box the call removes.
3. **Make it.** One change by its own tool; several as one `cabdesign_run_steps` job, as step 5 says. A corner cabinet goes before the runs it joins. A refusal comes back in CabDesign's own words (`failed`, and nothing was written): say the reason in plain words and offer one change that fits.
4. **Read it back.** Check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none), and say where the cabinet is now and its size, in their unit. A new box (a copy, a filler strip, a corner cabinet) is the one the first read did not have; its id is in the answer's `ids`.

Not here yet. Say so, and send the person to CabDesign, on the Designer:

- a cabinet moved onto another wall: drag it there on the floor plan;
- the tags put back in order from left to right (B1, B2 and so on): Renumber Left To Right, beside the Tag in the cabinet's panel;
- a cabinet's label moved or turned on the drawing: Move Label, Turn Label and Reset Label, under the Name in the cabinet's panel.

## Change an island

For an island on its own: add one, size it, move it, turn it, rename it or take it out. Read the design first (step 1), then:

1. **Find the island.** Each island in the read gives its `id`, `name`, width and depth (`w_display`, `d_display`), where its middle is (`x_display`, `y_display`), its angle (`rot_deg`) and its two `sides`, each with how many cabinets it holds. Call the island by its `name`. Two islands and no name given: ask which. No island: say so and offer to add one.
2. **Pick the tool.** One call per change, every length in millimeters:
   - **Add**: `designer_add_island`. It takes no size. No size given: send it anyway, say it starts at 1800 mm by 900 mm (in their unit), and ask what size they want; the size is set next.
   - **Size**: `designer_set_island_dim`, once with `key` `w_mm` for the width and once with `d_mm` for the depth. The width runs along its two sides, where the cabinets line up; the depth is front to back. Two sizes with no word for which is which: take the longer as the width and say so.
   - **Move**: `designer_move_island` takes where its middle goes, not a distance. To move it by a distance, add the distance to the read's `x_mm` (to the right on the floor plan) or `y_mm` (down the page) and send both numbers. A move toward a wall or a window: ask which way that is on the floor plan, unless the person said.
   - **Turn**: `designer_rotate_island` takes the angle it ends at, not the turn. To turn it by an amount, add the amount to `rot_deg` (past 359, take 360 off). A quarter turn is 90.
   - **Rename**: `designer_rename_island` with the name the person gave.
   - **Take out**: `designer_delete_island`. Every cabinet on both of its sides goes with it and leaves the cut list, so say how many in the same reply (the `sides` counts). If they want to keep those cabinets, do not send it. Asking to take the island out, with one island and no word about keeping its cabinets, is the go-ahead: send it in that turn, then say how many cabinets went with it and that Undo puts them back. This is the house rule Name what went, kept in the reply that makes the change: CabDesign acts at once and has no Yes step, so never ask "shall I take it out?" first and never wait for a go-ahead; name the cabinets that went in the same reply.
3. **Make it.** Changes to an island that is already there go out together in one reply. A new island goes alone first: its answer shows the new island, the one the first read did not have. Then make its size, place, turn and name together. Together is one `cabdesign_run_steps` job (two sizes of a new island, or a size and a name, are two changes of one page).
4. **Check the walkway.** After a move, a turn or a bigger size, ask the person to check the space around the island on the Designer's floor plan. No tool here measures it.
5. **Read it back.** When the changes read `applied`, check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none) and say the island's size and place in their unit. Offer one next job, usually its cabinets: each side's `ref` is the `wall_id` for `designer_add_cabinet`.

Not here yet. Send the person to CabDesign, on the Designer, with the island selected on the floor plan:

- a copy of an island and its cabinets: Copy, then Paste (Ctrl+C, Ctrl+V);
- the island pulled in to fit its cabinets: the island's "Shrink island to its cabinets" button;
- its cabinets widened to fill the island: the island's "Expand cabinets to fill the island" button.

## What the Designer does

Read [references/designer-facts.md](references/designer-facts.md) before the first change of a build. It says how the Designer's tools behave so a build is right the first time.
