# Cut list parts (reference of the `cut-list` skill)

Formerly the `cut-list-parts` skill; its command /cabdesign:cut-list-parts is now /cabdesign:cut-list. When to read this file: Read, add, change, copy and delete parts on a CabDesign cut list by hand, set the grain or the edgebanding of several parts at once, and set the board for a group of parts (every part, every door, every cabinet side), each made at once in CabDesign. Use when the person invokes /cut-list-parts, or asks what parts a cut list holds, to add a part or a list of parts to a cut list, change a part's size, quantity, name, type, grain or board, swap its width and length, copy a part, delete a part, band the edges of some parts or change their grain, or cut a group of parts from another board. To send a design to the cut list or lay out the sheets use cut-list; to change what a Designer design is made of use set-materials.

Other tasks this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `design-room` is `design-room`, references/design-room.md; `set-materials` is `materials`, references/set-materials.md; `sheet-stock` is `materials`, references/sheet-stock.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `cutlist_get_parts` | `find_tools` with `cutlist_get_parts`, then `run_read` |
| `cutlist_get_cutlist_state` | `find_tools` with `cutlist_get_cutlist_state`, then `run_read` |
| `cutlist_get_stock` | `find_tools` with `cutlist_get_stock`, then `run_read` |
| `cutlist_add_part` | `find_tools` with `cutlist_add_part`, then `run_change` |
| `cutlist_add_parts` | `find_tools` with `cutlist_add_parts`, then `run_change` |
| `cutlist_edit_part` | `find_tools` with `cutlist_edit_part`, then `run_change` |
| `cutlist_delete_part` | `find_tools` with `cutlist_delete_part`, then `run_change` |
| `cutlist_duplicate_part` | `find_tools` with `cutlist_duplicate_part`, then `run_change` |
| `cutlist_bulk_edit_parts` | `find_tools` with `cutlist_bulk_edit_parts`, then `run_change` |
| `cutlist_assign_material` | `find_tools` with `cutlist_assign_material`, then `run_change` |
| `cabdesign_run_steps` | directly (on your list) |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `cutlist_add_stock` | `find_tools` with `cutlist_add_stock`, then `run_change` |
| `cutlist_add_banding` | `find_tools` with `cutlist_add_banding`, then `run_change` |
| `designer_get_parts` | directly (on your list) |
| `outputs_get_report` | `find_tools` with `outputs_get_report`, then `run_read` |
| `designer_get_cut_list_summary` | `find_tools` with `designer_get_cut_list_summary`, then `run_read` |

Read the parts on a saved cut list project the way the Parts tab of the Cut List page lists them, and change them the way it does: add one part or many, change, copy or delete one part, set the grain or the edgebanding of several parts at once, and put a group of parts on another board. Every change is made in CabDesign at once. The change is made to the cut list only: the Designer design it came from stays as it was.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `cutlist_get_parts`, `cutlist_get_cutlist_state`, `cutlist_get_stock` (only for an edgebanding's `banding_id`, or the `library_material_id` of a board or edgebanding to stock)
- Changing parts: `cutlist_add_part`, `cutlist_add_parts`, `cutlist_edit_part`, `cutlist_delete_part`, `cutlist_duplicate_part`, `cutlist_bulk_edit_parts`, `cutlist_assign_material`; several at once as one `cabdesign_run_steps` call; `cabdesign_undo_change` puts one back
- Stocking a board or an edgebanding first, when the person's is not in the project's stock: `cutlist_add_stock`, `cutlist_add_banding` (both take the same `id`; the steps are in `sheet-stock`)

Every one of the seven changes takes `id`: the saved cut list project's id from `list_projects`, the row whose `module` is `cut-list-project`. Never send a Designer design's id there. Send the same `id` on every read too: left out, a read answers for the person's newest cut list, which may not be the one they named.

## House rules

The house rules in SKILL.md apply.

## What you can read and what stays on the page

`cutlist_get_parts` lists the parts the way the Parts tab does. The answer's `unit` is the page's unit, and every size in it is already written in that unit. Each part gives:

| Field | What it is |
| --- | --- |
| `part_id` | The part's id: the `part_id` that `cutlist_edit_part`, `cutlist_delete_part` and `cutlist_duplicate_part` take, and the ones `cutlist_bulk_edit_parts` takes in its `part_ids` |
| `label` | The part's name |
| `type` | `panel`, `door`, `drawer`, `shelf`, `back` or `other` |
| `width`, `length` | The finished width and the finished length, in the page's unit |
| `qty` | How many of the part |
| `material`, `material_id` | The board it is cut from, as its name and thickness, and the `material_id` to send |
| `grain` | `length`, `width` or `none` |
| `cabinet` | The cabinet it belongs to, when the part came from a design |

A bought item (a hinge, a slide) is not a cut part and is not listed.

`cutlist_get_cutlist_state` holds what a change needs besides the parts: `materials`, the boards the project is stocked with (each `material_id`, `material` and `thickness_display`), and `assign_scopes`, the groups of parts a board can be set for (each `group_id`, `label`, `part_count` and `current_material`). Its sheet counts and yield are for the `cut-list` task. `cutlist_get_stock` lists Shop Edgebanding in its `banding` rows (each `banding_id`, `name`, `type`, `thickness`, `width` and `roll`).

The reads do not give which edgebanding a part has on which edge now: CabDesign's answer says what changed, and the Edgebanding box on a part's row shows what it has.

A Designer top or bottom applied panel that runs past its cabinet's end (set in the Designer, never on the cut list) is cut at the longer length: its Face Layer and Core Layer rows are the cabinet's width plus each end's extension along the cabinet, the depth unchanged, and the Face Layer's edgebanding runs once along that longer front edge (the core is never banded). An applied side panel whose back edge is set forward of the case back is cut that much shallower, banded on the same front edge. A top or bottom whose front edge is `door-front` (flush with the cabinet's fronts, the Designer's default for new projects) or moved by a signed `front_adjust_mm` is cut at that depth: its Face Layer and Core Layer rows read, for example, 974.5 x 610.5 in place of 974.5 x 590. The band stays on the front edge and its length does not change, since it runs along the panel's width. To change either, change the design in the Designer and send it to the cut list again.

- **Sizes you say.** Say each size as the read gives it, in the page's unit.
- **Sizes you send.** The changes take a length as text, read the way the page reads its own box: a bare number is in the page's unit. Always write the unit: `17 1/2"`, `17 1/2 in` or `445 mm`. When the person gave a size with no unit, ask once.

## Steps

### 1. Find the cut list project

Call `list_projects` and take the row whose `module` is `cut-list-project` and whose `title` is the name the person gave. A Designer design and its cut list are two rows and often share a name: use the cut list's row. When two cut list rows fit, ask which, naming each with the day it last changed. When none fits, the design has not been sent to the cut list yet: offer `cut-list` to send it.

### 2. Read the parts

Call `cutlist_get_parts` with that `id`. Find the part the person means by its label, cabinet, type and size. When two parts fit, ask which, naming each with its cabinet and size. Never pick one yourself. When the person only asked what the parts are, say them in one or two sentences and stop: nothing is changed.

### 3. Make the change

| The project | The tool and what it takes |
| --- | --- |
| Change one part: its size, quantity, name, type, grain, board or cabinet | `cutlist_edit_part` with `id`, `part_id` and only the fields that change (`label`, `width`, `length`, `qty`, `material_id`, `type`, `grain`, `cabinet`). Every field left out stays exactly as saved. |
| Swap a part's width and length | `cutlist_edit_part` with both: the old length as `width` and the old width as `length` |
| Add one part | `cutlist_add_part` with `width`, `length` and `material_id` (all three needed), and `label`, `qty`, `type`, `cabinet` when the person gave them |
| Add several parts | ONE `cutlist_add_parts` (below) |
| Copy a part | `cutlist_duplicate_part` with `id` and `part_id` |
| Delete a part | `cutlist_delete_part` with `id` and `part_id` |
| The grain or the edgebanding of several parts at once, or the edgebanding of one part | `cutlist_bulk_edit_parts` (below) |
| Put a group of parts on one board | `cutlist_assign_material` with `id`, `group_id` and `material_id` (below) |

- **The board (`material_id`).** Copy a `material_id` exactly as `cutlist_get_cutlist_state` lists it under `materials`, the whole text (a part of the project carries the same text). A board that is not in that list is not stocked in this project: say so, and offer `sheet-stock` to add the sheet first. When CabDesign answers that a board is not in the project's Sheet Stock, pass that on in its words.
- **The grain.** `length`, `width` or `none`, only when the person asks for it. On a new part it is left out, and the part takes its type's usual way.
- **Several parts.** `rows` is the text the person would paste into Bulk add: one part per line, `Label, Width, Length, Qty, Type, Grain`, each size with its unit. Qty, Type and Grain may be left blank. `material_id` puts every new part on that board; without it they arrive with no board, and the person picks one on the Parts tab. Parts on two boards go as one `cutlist_add_parts` per board. One part with no board known goes this way too, as a single row. Lines the page cannot read are skipped and named: pass that on.
- **A copy** has the same size, quantity, board, grain and edgebanding, and is named "<label> (copy)". Its own change comes after the copy is made: read `cutlist_get_parts` again for the copy's `part_id`, then call `cutlist_edit_part`.
- **Grain or edgebanding of several parts.** `cutlist_bulk_edit_parts` takes `part_ids` (every part the person means, each `part_id` from the read), and at least one of:
  - `grain`: `length`, `width` or `none`.
  - `edgebanding`: `edges` and `banding_id`. `edges` lists `all` (all four edges), `front`, `ends` (both ends), or the four edges by their slot names `top`, `bottom`, `left`, `right`. `banding_id` is a `banding_id` from `cutlist_get_stock`, or `none` to take the edgebanding off. A part typed in by hand has no known front edge, so a `front` or `ends` pick leaves it alone and CabDesign says so: pass that on.
  - The board is `cutlist_assign_material`, never this. An edgebanding the person names that is not among the `banding` rows is not in Shop Edgebanding yet: say so and offer `cutlist_add_banding` with `id` and `library_material_id` from the `library_banding` rows of `cutlist_get_stock`, as its own change. Set the edgebanding after that is made.
- **A delete** takes the whole row, every copy of it. To take off one copy, lower `qty` with `cutlist_edit_part` instead. It happens the moment you call it, with no Yes step, so name the part (label, cabinet, size and how many) in the same reply. `cabdesign_undo_change` puts it back, or it can be added again with `cutlist_add_part`.
- **A group (`group_id`).** One of the `assign_scopes` `group_id` values `cutlist_get_cutlist_state` lists right now, picked by its `label` (every part, every door, every cabinet side, the parts of one cabinet). Never type a group id of your own. CabDesign checks the group before it changes anything, and refuses one the project does not have, naming it; nothing is changed then.
- **A refusal that names a part, a group or a board id** means the parts may have changed: read `cutlist_get_parts` and `cutlist_get_cutlist_state` once more and use what they give.

One change per call. When the person asked for several changes, make them as ONE `cabdesign_run_steps` call (`surface` `cutlist`, the cut list project's `id` once at the top, never inside a step) with a new `idempotency_key`, so they are made together and undone together, and say what the answer says was made.

### 4. Read it back

Call `cutlist_get_parts` again and say the part as it now reads, in the page's unit. A change that failed wrote nothing and says why: pass that on.

A filler split in two in the Designer (the `design-room` skill) is two fillers, so once the design is sent to the cut list again it has two Filler Panel rows, one per piece: the lower piece at its new height and the upper piece at its own (for example 36 x 442 and 36 x 379 in place of one 36 x 2429), each cut that much wider for the filler's scribe when it has one, named by tag, lower piece first (F2, F3). The floor cabinet whose top runs over the lower piece keeps its side row unfinished: no finished end note, no exterior edgebanding. A wall part (a Top Filler along the top of a run, or a Wall Panel) comes as one row per piece (TF1 piece 1 of 2 and 2 of 2), cut at its cut height. A filler's return (the `design-room` skill) is one Filler Return row per return, with no edgebanding. Change their sizes on the Designer design, never by editing the cut list rows, so the design and the cut list agree. A filler's return is cut as long as the filler's Depth less its board (590 on a filler flush with 19 mm doors on a 590 box), from the filler's back to the wall at the face the filler stands at: with Door Gap From Hinge on, a flush filler's face is its neighbour's door face with the gap, so the Filler Return row reads that longer length (610.5 less 19 is 591.5). A filler that holds a return but whose Depth is 60 mm or less cuts no return; its Filler Panel row says "Return not cut: set this filler's Depth (where its face stands) and set its return again." Set the depth in the Designer and set the return again.

A Wall Panel or Top Filler cut round a window or door (the `design-room` skill, references/wall-parts.md) is listed like any part: one row with its board, thickness, quantity, length and width (the finished size), labelled by its kind and name ("Wall Panel (Window wall lining)"), in `designer_get_parts`, in the Cut List report of `outputs_get_report` (its tag WP1, WP2 in order, its note in the notes table) and in `designer_get_cut_list_summary`'s counts. Its note carries one sentence per opening, for example "Cut out the window: 574 mm x 1455 mm finished, 375 mm from the left end and 103 mm up from the bottom edge (cut 576 mm x 1457 mm at 374 mm / 102 mm on the blank, for its 1 mm edgebanding); the narrowest strip left is 12 mm, above it. Band its edges." The first size is the finished opening; a banded opening is cut larger by the edgebanding on each side, and the note gives that cut opening on the blank. An unbanded closed opening's sentence gives the finished size alone. An open cutout says its open edge ("Cut out the window, open to the top edge: ...") and, when that edge is banded, where its edgebanding stops ("The top edge is banded on the two leg tops only."). The board's piece on the sheet is still the whole rectangle with the opening cut out of it; a part with an open cutout arrives with its cutout row open to that edge and is cut as one piece, the outline with the bite in it, and the note on its row still describes the U (references/cut-list.md). When the cut list cuts nothing for a wall part, `designer_get_parts` names it in `left_out` with why (references/cut-list.md).

A filler that holds a hidden mounting panel (the `design-room` skill) has one Filler Mounting Panel row per filler, or per piece of a split filler. It is cut from the project's carcass board, as wide as the panel's depth and as long as the cabinet side it is screwed to, clipped to the filler, with only its front edge banded, with the same band a carcass side's front edge takes. Its note names the cabinet and side it is screwed to, and the joint to its filler with the count ("... is joined to its front edge with 2 Lamello Tenso P-14 With Preload Clip (145415S) connectors (Filler To Mounting Panel).", the joint's name and the buy line's part code, the words the labels print; a joint that is not a Lamello row says no connectors are drawn or counted). `designer_get_parts` gives the same note. Under Mounting Panel Screws Behind The Hinge Plates And Drawer Slides (the project's `fillerMountScrewPlace` `behind`, the factory setting) the panel itself has no screw holes: the holes are on the cabinet's side the panel is screwed to, drilled through from the inside face and countersunk, one at the middle of each hinge plate's two fixing holes and one at each Hidden Screw Spot of each drawer runner the panel covers; they print on that side's cut list row, its label, its bench sheet and drilling lines, the Assembly Report's Drilling table and the CNC pack's `holes.csv`. The panel's note gives the count and the screw, for example "Its 5 screws, flat head 4 x 32 mm, are driven from inside T1 through its left side, one behind each of its 5 hinge plates; T1's side drilling places each one.", naming only the hardware that side has; `designer_get_parts` gives the same note. A screw that cannot be hidden is not placed, and the side's drilling says why ("Its screws are not placed on F2's panel: ..." when none is). Behind a runner, each spot that holds a screw and each spot left out (with why) is said on the side's drilling, and so is the second screw or why there is none: with Mounting Panel Screw Clearance Not Set no second screw is placed. A runner's Hidden Screw Spots are read from the cabinet's own saved copy of its hardware row (`hidden_screw_spots` on the slide), the same in the drilling read, `designer_get_parts` and the Assembly Report; editing the library row never moves a saved cabinet on its own, and a newer spot comes in only through Refresh From The Library on the Problems list. When the copy has no spot, the screw line reads "Mounting panel screws not placed behind B1's Touch TCH-23101 runner: B1's saved copy of its row holds no Hidden Screw Spot, and a screw anywhere else would be seen. Set Hidden Screw Spots on its row in the Hardware Library (each From Front along its screw line), then bring them into B1's copy with Refresh From The Library on the Problems list.", then the back-edge and clearance sentence; say it as given. Under Count And Spacing (`spaced`) the holes are the panel's own, on the face against the side, as many and as far apart as the project's Mounting Panel Screws and Mounting Panel Screw Spacing, centered along the panel and on its center line, each sized by the shop's own screw (a mark and no hole for a wood screw marked only); they print on the cut list, the labels and the CNC pack's `holes.csv`, measured from the panel's bottom end and front edge. With the count or the spacing Not Set the panel has no screw holes and says once, on the cut list and in the CNC pack's README, where to set them: pass that on, never a count or a spacing of your own. A panel that cannot be cut (no cabinet against that edge, a filler narrower than the board, a depth deeper than the side) cuts no row, and the filler's Filler Panel row says why: pass that on. Change it on the Designer design, never by editing the row.

A Top Filler with its mounting strip on (the `design-room` skill) has one Top Filler Mounting Strip row per strip. It is cut from the project's carcass board, as wide as the strip's depth (100 mm unless the person set another) and as long as its run along the wall, with no edgebanding and the grain along its length. Its note names the cabinets whose tops it lies on, says its front edge sits flush behind the Top Filler and where it runs from the wall start, and names the Top Filler joint it backs ("Backs TF1's joint at 1786.5."). The Top Filler's own rows then say it is fixed to its strips, joined to each strip's front edge with the project's Filler To Mounting Panel joint; the joint's connectors (Lamello Tenso P-14 With Preload Clip unless the joinery type sets another) are grooved in both parts, measured from each part's left end, and counted on the labels, the bench sheet, the CNC pack and the buy list. The screws down through the strip into each cabinet top follow the Mounting Strip screw settings (the `shop-standards` skill); with any of them Not Set the strip has no screw holes and its note says which to set: pass that on, never a count or a spacing of your own. A Top Filler joint with no strip behind it, or a strip that cannot be cut, is said on the Top Filler's rows and in the Problems list. Change it on the Designer design, never by editing the row.

A panel-ready dishwasher or refrigerator (the `design-room` skill) has its panels as fronts of the run: one Dishwasher Panel, or two Refrigerator Door Panels and one Refrigerator Drawer Panel, cut from the project's door stock in its door style and banded like the run's doors, at the size its manufacturer's printed range allows, on the Door List too, each with one pull and no hinge. The appliance itself is never a part. A wood hood's Bottom Panel (the `edit-cabinets` skill) carries the insert's cut-out in a note that starts "THE HOOD INSERT'S CUT-OUT": its size, where it sits and the manufacturer's document and page. An oven tower is cut like any tall in sections, with a Fixed Divider Shelf under the oven and one over it; the oven is never a part. Change any of them on the Designer design, never by editing the row.

The sheets are not laid out again on their own. Offer `cut-list` to lay out the sheets again. A change the design itself should build goes on the Designer design (`design-room`, `set-materials`), and the design is sent to the cut list again.

## Not done from here yet

A new sheet in stock, or an edgebanding added to Shop Edgebanding, is not on this list: `cutlist_add_stock` and `cutlist_add_banding` do it, each with `id` and a `library_material_id` from `cutlist_get_stock` (`library_sheets` or `library_banding`). `sheet-stock` has the steps.

No tool does these. Say so in one sentence and name the place on the Cut List page where the person does it:

- **Which edgebanding a part has on each edge now**: the Edgebanding box on its row, Parts tab.

## Done

One sentence: which parts changed and how. Offer one next task, usually laying out the sheets again (`cut-list`). Say only what the answer says was made: whether a part fits a sheet is the layout's to say, never yours to guess.
