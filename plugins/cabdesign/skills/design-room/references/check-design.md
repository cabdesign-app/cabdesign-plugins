# Check the design and undo a change (reference of the `design-room` skill)

Formerly the `check-design` skill; its command /cabdesign:check-design is now /cabdesign:design-room. When to read this file: Check a CabDesign design before anyone calls it done, and take a change back. Checks that every run fits its wall and nothing overlaps or collides, counts the parts with no stock or a size problem, compares the design with what was asked for, and puts a change back as it was with `cabdesign_undo_change`. Use when the person invokes /check-design, asks what is wrong with a design, whether it is ready to cut or done, to check or verify it, about the Problems list or the stop sign, or to undo a change. For the cut list itself use cut-list; for what happened to one change use check-approvals.

Other jobs this file names, and where each one is now: `check-approvals` is `requests-and-feedback`, references/check-approvals.md; `cut-list` is `cut-list`, references/cut-list.md; `design-room` is `design-room`, references/design-room.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `list_projects` | directly (on your list) |
| `designer_check_design` | directly (on your list) |
| `designer_get_problems` | `find_tools` with `designer_get_problems`, then `run_read` |
| `designer_get_cut_list_summary` | directly (on your list) |
| `designer_verify_design` | `find_tools` with `designer_verify_design`, then `run_read` |
| `designer_get_design_state` | directly (on your list) |
| `cabdesign_list_changes` | `find_tools` with `cabdesign_list_changes`, then `run_read` |
| `cabdesign_get_change` | directly (on your list) |
| `designer_set_line_boring` | `find_tools` with `designer_set_line_boring`, then `run_add` |
| `designer_set_cabinet_field` | directly (on your list) |
| `designer_apply_hardware` | `find_tools` with `designer_apply_hardware`, then `run_add` |
| `designer_restore_version` | `find_tools` with `designer_restore_version`, then `run_add` |

Read CabDesign's own checks of the design and say what fails, in its words, with the fix it names. Take a change back with `cabdesign_undo_change`, when the person asks for it.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_check_design`, `designer_get_problems`, `designer_get_cut_list_summary`, `designer_verify_design`, `designer_get_design_state`, `cabdesign_list_changes`, `cabdesign_get_change`
- Undo: `cabdesign_undo_change`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`. On a project of more than one room, a check's first answer names the rooms: ask which one and give its `room_id`.

## House rules

The house rules in SKILL.md apply.

## What you can check from here

- **`designer_check_design`** checks the saved design: every run fits its wall, no two cabinets in a run overlap, nothing collides at a corner, an island or a wall, and each box in sections has its dividers inside the box. Its failures include every Problems row that will not build or will cut wrong and the hardware fit rows, worked out on the server the same as `designer_get_problems`. It answers `pass`, each failure's `what` and `fix`, what it `checked` and what it did not (`not_checked`), and the `room` as it stands now: the ceiling, and each wall's length and height. It changes nothing.
- **A hardware fit row** of `designer_check_design` (its `kind` reads "hardware_fit") names its `check`: `slide_depth` (a runner whose socket will not reach the back), `slide_mount` (a runner on a face frame rear socket the maker does not allow, the rear socket load, an inset figure derived from the maker's figures, a pick that holds no socket figure, a runner the maker lists for the other kind of cabinet, a runner the maker prints no figure for on this mount), `side_thickness` (a drawer side thinner than the maker's smallest printed side), `lift_clearance`, `lift_weight` or "hardware_region" (a picked part not sold in the shop's region and the one that is, or, labelled Information, a part whose maker does not state whether it sells it there). `designer_check_design` lists every hardware fit row in `worth_knowing`, never as a failure (it never makes `pass` false), and its `label` is the one `designer_get_problems` and the Designer's Problems list give the same row (`Out Of Spec` only for a real out-of-spec row; a row that only informs reads `Information`). A lift whose box is taller, wider or deeper than its maker prints is one of these rows too (`check` `lift_box`), in both reads. None of them blocks: the part is used as picked, because the shop decides. Say each with its label as given.
- **`designer_get_cut_list_summary`** counts the parts with no stock (`pieces_with_no_stock`), the parts with a size problem (`pieces_with_a_size_problem`) and the cabinets left out of the cut list (`cabinets_left_out_rows`). It gives counts, not which cabinets.
- **`designer_get_problems`** reads the Problems list the stop sign on the Designer's left menu opens, in the panel's own words: every warning, worst first (will cut wrong, will not build as drawn, worth knowing), each with the cabinets it names (`cabinets`, and `cabinet_ids` to act on). It answers `counts` (`will_cut_wrong`, `will_not_build`, `worth_knowing`, and `set_aside_by_the_person`, the ones the person set aside on the Designer) and `problems`, each with its `severity`, `message` and `count`. It changes nothing. Read it when the person asks what is wrong, and again after you change the design. Say the list as it comes: never add a problem it does not name, never say there are none when it lists some, and never read a problem's cabinets from anywhere else. Hinge rows are Worth Knowing, never a block: a Salice door whose hinge span is not more than its width (Salice Silentia+ USA p.28, for example a 413 tall x 483 wide upper), a hinge side closer than A min to a filler, wall or cabinet in the door plane (p.30), a plate whose height misses the door's overlay (p.31), and a plate row with no hole layout. `designer_check_design` carries the same rows. Say the rule and the page as given.
- **A 32 mm height note** (Worth Knowing, never a fault): with Use The 32 mm System On, a cabinet whose overall height is off the 32 mm grid of its holes reads "This cabinet is 418.5 mm tall, off the 32 mm grid of its holes. The nearest heights on the grid are 394 mm below and 426 mm above ..." (the numbers are the engine's). `designer_get_problems` lists it and the answer of the change that made the height carries it; `designer_check_design` does not. Tell the person both heights and let them choose. When the height is on purpose, `designer_set_line_boring` `system` `off` on that cabinet stops the note, and its holes still drill. Never change the height for them.
- **A door size note** (Worth Knowing, never a fault; `designer_check_design` lists it in `worth_knowing` with `kind` `door_size`, and `designer_get_problems` lists it): only when the shop typed a Door Max Width or Door Max Height (Shop Details, Cabinet Defaults, or Project Defaults, Size Checks) and a door on side hinges is past it. It names the door's size and the shop's own number, and says the door is built as drawn. With no number typed there is no note, on a door of any size. Nothing needs accepting: it goes only when the shop's number changes. Never call a door too tall or too wide.
- **Hinge count notes** (Worth Knowing, never a fault). `designer_check_design` lists each door on side hinges against its hinge maker's own hinge count chart, where the data holds one, in `worth_knowing`; each row has `kind`, `cabinet_id`, `what` (the product's sentence, which names the chart and its page) and `say` (how to tell the person). The count is the person's: never changed for them, and a count above the chart is the shop's choice, so no note. Say the chart and the page as `what` gives them, never a page the answer did not give. The kinds: `hinge_count` (the door has fewer hinges than its maker's chart; `what` reads like "Salice's chart for the Silentia+ 700 (p.28): a 2,218 mm door takes 5 hinges; this door has 4. Hinge count on the cabinet sets it."; change it with `designer_set_cabinet_field` `hinge_count`, and the note goes when the door has the chart's count); `hinge_chart_width` (the door is wider than its chart, or past Blum's extra-hinge width: check the count); `hinge_past_chart` (the door is taller or heavier than the chart's last row, so it takes that row's count, followed by the maker's own words for a door beyond every chart); and, in a project started after 12/05/2026 only, `hinge_no_chart` (no maker chart is on file for this hinge, so Salice's chart for the Silentia+ 100 set its count, used because that hinge's maker prints none: check the count, FD1380 A). Tell the person once and change nothing.
- **Build Check rows** (`designer_get_problems` and `designer_check_design`; the sentence starts "Build Check:"): each says something that stops a cabinet being built as drawn, in plain words, naming the cabinet, both parts, where, and the room each needs against the room there is. Nothing is moved, refused or resized: tell the person once and let them decide. The checks: a hinge within 40 mm (CabDesign's default) of a shelf or other horizontal part it could not or must not step away from; a drawer runner longer than the cabinet's inside depth, with the longest runner that fits; a drawer box that runs into the part above or below it; at an inside corner, a front and its pull opening past the other run's end cabinet, with the width of the corner filler that clears it (it counts the front's own thickness plus the pull's Projection from the Hardware Library, and nothing else; a pull with no Projection is not counted and the row or `not_checked` says so); and a dead corner, where an end cabinet's front opens against the side of the other run's cabinet, with a blind corner cabinet or a blind panel as the answer. Say `not_checked` lines as not checked, never as passed: the roll-outs behind side-hinged doors are not checked against the open doors because the hinge's door protrusion is not recorded, and a hinge plate and a runner on one face, and screws meeting through a board, are not read. The runner check reads the runner the cabinet's method gives; a built-in Salice runner picked on a cabinet too shallow for it is not flagged by it yet, so compare its length with the inside depth yourself.
- **A newer library drilling** (Worth Knowing, never a fault; `designer_get_problems` and `designer_check_design`, a hardware fit row): a saved cabinet drills from the copy of the hardware row it was picked with. When the shop's Hardware Library row for that part now places a hole differently (a Drilling field such as Cup Depth, Side Hole Rows or Back Hook Hole), one row says "The library's drilling for <maker> <part number> is newer than <this cabinet's copy>: <fields>, <document and page>." The job still drills as it did. To take it, pick the same part again with `designer_apply_hardware` and the same `item_id` (for a door's or a drawer's own pick, name that door or drawer): that stores the library's current row for that one part on that one cabinet, and other cabinets keep their copy until each is taken. On the Designer page the row's button is Take The Newer Drilling, one Undo. `cabdesign_undo_change` with the `change_id` puts the old copy back. Never take it without the person's say: tell them once what would change and from which page of which document.
- **Four more Worth Knowing rows** (never a fault; `worth_knowing` `kind`): `drawer_fronts_floor` (a saved project's automatic drawer fronts kept at the 40 mm floor they were cut with), `framed_as_slab` (a framed or glass front cut as a slab, with the panel it would have had), `susan_fit` (a lazy susan whose size is not chosen, that is wider than the corner's clear leg, or that in a saved project was swapped for the fixed shelf) and `ceiling_not_set` (a Top Filler with no ceiling set above it). Say each as given and change nothing. A drawer bank whose hand-set fronts leave the others no height is a failure, not a Worth Knowing row.

## Job: check the design

1. Find the design's `id` with `list_projects`.
2. Call `designer_check_design`, `designer_get_problems` and `designer_get_cut_list_summary` together, once each.
3. Say what came back, in a few short sentences:
   - **Each failure:** its `what`, then its `fix`, in CabDesign's own words. Their lengths are already in the project's unit.
   - **The Problems list:** the worst first, each with the cabinets it names, in its own words (`message`); then how many are worth knowing.
   - **Parts with no stock or a size problem, or cabinets left out:** the counts, and the Problems list's rows that name the cabinets and why.
   - **The room:** where a wall's length or the ceiling in `room` differs from what the person told you, say so.
4. With `pass` true, every count 0 and `problems` empty, say it passes the checks in `checked` and that the Problems list is empty. Never say the design is ready to cut or is done.
5. Offer one fix at a time, the one a failure names. Make it only on the person's word, as its own change, with the job that owns it (`design-room` for a cabinet's size or place). Check again once that change reads `applied`.

## Job: compare with what was asked for

1. Call `designer_verify_design` once. It compares the last plan the person approved with the saved design, but only a plan built in the same session it runs in. Changes made from here are not such a plan, so from here it answers `pass` null: CabDesign has no plan to compare.
   - **`pass` null:** the changes this conversation made are the plan. Read `designer_get_design_state` once and compare it piece by piece with each change that reads `applied` (its wall, its sizes, its fronts). Say only what differs. With no changes in this conversation, say there is nothing here to compare against, and ask what they expected to see.
   - **`pass` true or false:** say each of its `differences` (the step, the field, what was planned and what is there now) and each step in `not_built`.
2. Then run the check (Job: check the design, steps 2 to 4).

## Job: undo a change

Undo puts a change back as a new revision in the person's account, whether or not CabDesign is open. There is no redo: to bring a change back, make it again.

1. **Find the change.** One made in this conversation has its `change_id` in its answer. For any other, `cabdesign_list_changes` lists this connection's changes, newest first: `change_id`, when, summary, status (applied, failed, undone), whether Undo is still possible, the design and project. `cabdesign_get_change` reads one by its `change_id`:
   - `failed`: nothing was written, so there is nothing to take back.
   - `undone`: it is already back; say so.
   - `applied`: go on.
2. **Make it.** `cabdesign_undo_change` with the `change_id`, once for each change to take back, newest first.
3. **Say what it takes back, in the same reply.** Undo takes back that one change. When the work was edited since, by the person or by a later change that touched the same things, it answers `changed_since` and writes nothing: say so, and name the saved version it gives, which `designer_restore_version` brings back (the project as it is now is kept first as a safety copy, and one Undo puts it back). Or offer to change it back with its own change instead (`design-room` for a cabinet or a wall).
4. An open CabDesign page picks the undo up within seconds.
5. `applied`: check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none) and say in one sentence what is back the way it was. `failed` because there was nothing left to undo: say so, and offer to change it back with its own change instead.
6. What Undo cannot take back, and so is said before it is sent: a bug report or feedback sent to the CabDesign team, a shared catalog submission once a curator has published it (withdraw it instead), and a download.

## Done

One sentence: what passed, what fails and its fix, or what the undo changed. Offer one next job: the fix, or the cut list (`cut-list`). For an undo, stop after that sentence: do not list the other changes or say what Undo cannot do unless `changed_since` came back or the person asks.
