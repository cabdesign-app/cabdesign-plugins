# The CNC shop pack, the prints and the exports (reference of the `cut-list` skill)

Formerly the `cnc-pack` skill; its command /cabdesign:cnc-pack is now /cabdesign:cut-list. When to read this file: Prepare the CNC shop pack for a CabDesign cut list: one zip with a layered DXF for every sheet and part, an SVG of every sheet, the parts, holes and labels lists and a README, for the shop that owns the CNC machine to bring into its own CAM software. Also print the cut list, the part labels, the offcut labels or the sheet diagrams from the Cut List page, and make the DXF, SVG or CSV export of the layout, each answered as a file to download (nothing opens on the person's page). Use when the person invokes /cnc-pack or asks for CNC files, DXF or SVG files, the shop pack, drilling or hole files, files for a CNC shop, the cut list as a CSV file, or to print the cut list, its labels or the sheets.

Other jobs this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `quote` is `quote-and-reports`, references/quote.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `cutlist_generate_layout` | `find_tools` with `cutlist_generate_layout`, then `run_change` |
| `cutlist_download_cnc_pack` | `find_tools` with `cutlist_download_cnc_pack`, then `run_change` |
| `cutlist_download_exports` | `find_tools` with `cutlist_download_exports`, then `run_change` |
| `cutlist_print` | `find_tools` with `cutlist_print`, then `run_change` |
| `designer_set_line_boring` | `find_tools` with `designer_set_line_boring`, then `run_add` |
| `designer_get_design_state` | directly (on your list) |
| `shop_get_shop_state` | `find_tools` with `shop_get_shop_state`, then `run_read` |
| `cutlist_get_part_drilling` | `find_tools` with `cutlist_get_part_drilling`, then `run_read` |
| `designer_get_part_drilling` | `find_tools` with `designer_get_part_drilling`, then `run_read` |
| `cutlist_get_parts` | `find_tools` with `cutlist_get_parts`, then `run_read` |
| `cutlist_get_drilling_problems` | `find_tools` with `cutlist_get_drilling_problems`, then `run_read` |
| `designer_get_drilling_problems` | `find_tools` with `designer_get_drilling_problems`, then `run_read` |

Have CabDesign make the shop pack for the current layout, answered as a file to download, and tell the person what is in it. For a print, or a DXF, SVG or CSV file, call the tool that does what the Cut List page's own button does; it answers the file the same way.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`
- Changing: `cutlist_generate_layout`, `cutlist_download_cnc_pack`, `cutlist_download_exports`, `cutlist_print`

Every one of the four takes `id`: the saved cut list project's id from `list_projects`, the row whose `module` is `cut-list-project`. Never send a Designer design's id there. Nothing opens on the person's page.

## House rules

The house rules in SKILL.md apply.

## What the pack is

- One zip: a layered DXF for every sheet and every part, an SVG of every sheet, three CSV lists (the parts in `parts.csv`, the holes in `holes.csv`, one row per piece for stickers in `labels.csv`, with a `lamello` column (the sticker's Lamello words) in a pack with a Lamello operation; a fourth, `lamello-p-system.csv`, only when a job has a Lamello joint) and a README. A picked runner's side screws (`guide_side`) are rows of `holes.csv` with the runner's part number, and their note gives where the maker puts them and the document and page. The README's CHECK BEFORE DRILLING lists each runner's install line under DRAWER RUNNERS, and every runner screw that is not drilled is listed by the board it goes into under WHAT THE PARTS CARRY. The drawer back's hook bores and the runner clip holes are not in the pack yet.
- It is for the shop that owns the CNC machine, to bring into its own CAM software. It is not a program for one machine; never call it one.
- Every part is drawn from the face that is drilled, and that face goes up: sides from the inside, doors from the back, left and right parts already the right way round.
- The 32 mm holes, the hinge cups and the hinge plate screws are drawn. The default hinge line steps clear of a shelf or other horizontal part inside the door's span (40 mm, CabDesign's own default: no hinge maker prints a shelf distance), and the 3D, the printed cut sheet, the labels, the CNC pack and the connector's pack drill the plates and the cups at those same stepped heights, so a door's cups and its side panel's plate screws agree. The Outputs page's hand-off to the cut list and the Cut List page opened on the design with no hand-off waiting (Parts in the left menu) drill the same stepped line as the Designer's send. An end hinge, a hinge the shop placed and a hinge with no clear spot between its neighbours stay where they are and get a Build Check row. A hole with no depth set is on its own `_ZNOTSET` layer, never guessed: tell the person to check that layer with their CNC shop before anything is cut.
- Use The 32 mm System Off only frees the shelves' heights: the 32 mm holes are still in `holes.csv` and on the DXF, the same as with it On. To leave the holes out, the cabinet's or the job's holes are turned off (`designer_set_line_boring` `holes`), which is a different setting.
- A Lamello P-System groove in a part's face is drawn as its opening (the groove length by the 7 mm neck) on its own layer, `PSYS_P14_Z14` (the depth word and the depth), and a Clamex access hole (6 mm) on its `DRILL_D6_Z<depth>` layer in the Top or Bottom Panel's inside face, 7.5 mm from the joint (5.5 for P-10). A groove in an edge or an end is never in a DXF file: `lamello-p-system.csv` lists every Lamello operation, one row per operation per copy (cabinet, part, copy, operation `edge_groove`, `face_groove`, `access_hole`, `bore` or `guide_groove`, connector type, half, face, edge, the datum each position is measured from, along and across in mm, depth, opening, diameter, cutter radius 50.2 and Lamello's tool article: disc cutter 132142, shank tool 131342 with no angle aggregate, drill 131556), and the README section LAMELLO P-SYSTEM GROOVES IN EDGES says how to cut them (by your CAM's P-System macro or the Zeta P2). A Divario P-18 shelf writes `edge_groove` rows in its end (18 deep), one `guide_groove` per end (7 wide, 8.5 deep, its length from the front edge; the shop's 7 mm cutter) and `bore` rows in each side's inside face (8 mm, 10 deep, 16 either side of the connector centre; the shop's 8 mm drill), the bores also on the side's DXF and in `holes.csv` as `psystem_bore`. Lamello publishes CAD solids, not toolpaths. A pack with no Lamello joint is byte for byte what it was.
- A filler and its mounting panel (Filler To Mounting Panel) cross from the Designer to the Cut List Optimizer with the pair's words, so the pack machines their Lamello joint too: the panel's grooves in its front edge (edge operations, in the csv only), the filler's grooves in its back face on the `PSYS_P14_Z14` layer and, with Clamex, the access holes in the panel's free face on `DRILL_D6_Z6`. An access hole's across is measured from the edge the groove is cut in: `part_front_edge` on a mounting panel grooved in its front edge, `panel_end` on a top, bottom or fixed shelf. A fixed shelf's grooves in the side's inside face sit at the shelf's drawn height; a cabinet whose shelf height cannot be read says so and keeps the count. The bench sheet's Drilling block, the Part Notes page, the drilling reads' `lines` (`family` `carcass_joint`) and the Assembly Report print one line per Lamello groove or access hole of a board, from the same rows as `lamello-p-system.csv`: along and across from its datum in the shop's unit, depth and opening (a hole: diameter and depth) and the maker's page.
- The nested sheet draws a Lamello groove as an open slot with a centre line and a Clamex access hole as an open circle with a cross, never the filled fastener dot. A filler pair draws two slots along the filler's back face and, with Clamex, the panel's two holes; the panel's front-edge grooves are edge operations and stay off the sheet's face, as in the pack.
- The Shop Floor Labels (the Outputs page) and the Cut List's labels: a board with Lamello marks prints a Lamello line, for example "Lamello Clamex P-14: 6 Grooves And 6 Holes, Ends, Holes In Underside" (a top or a fixed shelf), "Lamello Clamex P-14: 6 Grooves, Inside Face" (a side), "Lamello Divario P-18: 6 Grooves And 2 Guide Grooves, Ends" (a Divario shelf), "Lamello Divario P-18: 6 Holes, Inside Face" (its side) or, on a filler's mounting panel, "Lamello Tenso P-14 With Preload Clip: 2 Grooves, Front Edge". Every other board reads "Lamello: No" and its sticker draws no line. The small label (Small part, 38.1 x 19.05 mm) carries the Lamello line too, so the filler of a pair names its grooves: "Lamello Clamex P-14: 2 Grooves, Back Face" when the full words fit, and without the maker's word when they do not, for example "Tenso P-14 With Preload Clip: 2 Grooves, Back Face" (the Tenso clip default). A Clamex lever board with access holes on the small label still runs past the sticker; a larger small label in the shop's details fixes that.
- How the shop drills (the screws, the measuring edges, the tools) is read with `designer_get_design_state` (its `drilling` line) and `shop_get_shop_state` (`drilling`). The hand prints (the bench sheet's Drilling block, the labels) now print by those settings once a Designer job's room is sent to the Cut List, and `cutlist_get_part_drilling` and `designer_get_part_drilling` read each hole by them. A job the Outputs page hands off to the Cut List carries the same drilling settings, and the Cut List keeps them when it reloads the design: a job rebuilt from the saved design measures from the job's own end, and opening it again imports nothing new, so its parts keep their ids and any hand arrangement. On a job sent from the Designer, each part's label also prints its fixed shelf joints (face lines, holes, mortises, slots) and each pull or knob hole, in the bench sheet's words from the job's measuring end. On such a job the bench sheet's Drilling block also prints a "Runner screw:" line for each runner screw (the same lines `cutlist_get_part_drilling` answers), the door cups on the bench sheet's Hinge block and the Part Notes page are given from the project's measuring end instead of always "down from the top", and so is the Hinge column of the cut list CSV (`cutlist_download_exports` with `format` `csv`), the Part Notes page carries the same Drilling block, and the pack's README says which end and edge the hand prints measure from (holes.csv keeps its own frame).
- **Where each hole of a part is drilled** is read, not worked out: `cutlist_get_part_drilling` (a part of the cut list, with `part_id` from `cutlist_get_parts`, or the cabinet and part words) and `designer_get_part_drilling` (a saved design, read as the Outputs page's hand-off to the Cut List would make its cut list now: nothing is handed off or saved; `id`, `project_id`, `room_id` on a project of more than one room, then the cabinet and part words) answer the holes as the bench sheet's Drilling block prints them. Each hole carries two frames, `cut` (`u_mm`, `v_mm`: the cut part) and `drawn` (`x_mm`, `y_mm`: the frame `holes.csv` uses); `print` is the shop's own datum and tool (from the bottom or top end, the LR32 stop) in the person's unit, and `maker` is the maker's datum with its document and page. `family` keeps one kind of hole (`system32`, `hinge_cup`, `hinge_plate`, `slide`, `drawer_box`, `shelf_joint`, `carcass_joint`, `pull` or `lift`; `pull` answers no hole yet: a pull's holes are only in the part's `lines`). A screw its maker prints no place for comes in `not_set` with the engine's words and page. The answer is paged by size: while `next_cursor` is not null, call again with it. One tall part can take several answers: a page that holds only some of a part's holes carries `holes_from` (where this page starts in that part's holes, counted from 0) and `holes_of` (how many holes the part has), its hinges, `not_set`, `left` and `checks` come on its first page, and you keep calling with `next_cursor` until it is null. The cabinet can be named by its tag (`B1`) or by the words the Cut List shows (`B1 · Base, 1 drawer`) as well as by its name, and each part then carries `cabinet_tag`; `cutlist_get_parts` rows of a tagged cabinet carry it too. `family` `hinge_plate` and `slide` also keep a 32 mm hole that a plate or runner screw shares (its `also` names the screw; the hole keeps `family` `system32`). Every room sent from the Designer carries its drilling stamp, factory settings included. The drilling read and a send from the connector take each door's plate from the shop's Hardware Library (its Default Plate), the same as the Designer page's own hand-off to the Cut List. Each part also carries `lines`: the Drilling block the bench sheet prints for that part and copy, word for word, even under `family` (the 32 mm column's first and last hole, each hinge plate hole and runner screw, each hinge's cup and two screw holes, a fixed shelf's joints, a pull's holes, and the Not Set sentences), in the shop's own datum and tool; a job with no stamp (sent before 12/07/2026, or typed by hand) has only the maker's Not Set words there; sending the room again stamps it. When the person asks where to drill a part, quote its `lines`; never rebuild a line from the holes. Say the line and the document and page as given, and never work out a hole yourself. A hinge's cup and screw holes name the maker's page for the cup's boring pattern where CabDesign holds one (Blum CLIP, Salice Series 200, Silentia+ 700 and Series N, Grass), else "the maker's page is not on the record": say that, never a page of your own. A hinge plate hole names the maker's page for the plate's hole layout the same way (Salice Silentia+ USA p.62 for a BAP plate). On a face frame cabinet the runner screws on a side flush with the opening are drilled like a frameless cabinet's, and `designer_get_part_drilling` names each from the side's own front edge (the maker's figure from the frame's front face, less the frame's thickness), with the maker's page.
- **Drilling problems:** `cutlist_get_drilling_problems` lists every drilling problem the Cut List's Problems sign shows for a saved cut list project (holes that overlap or meet, a 32 mm hole a screw left out, what could not be placed), each with its cabinet, part (`part_id`) and the store's own figures; `designer_get_drilling_problems` reads the same rows from a saved design, as the Designer's hand-off to the Cut List would make its cut list now: nothing is handed off or saved. They inform and never block: nothing is moved or refused because of them, and the pack refuses only what cannot be drilled.
- **A served fixed shelf and a pull in the pack.** The pack draws a served fixed shelf's face lines on `MARK_SHELF_LINE` (never cut) and a biscuit slot's centre as a small cross on `SLOT_W<width>_Z<depth>`. A pull's holes are drilled on the pull's `DRILL_` layer, or, when the pull's row has no hole size, marked as crosses on `MARK_SCREW` and named "pull holes (marked only)" in the README. holes.csv lists each of these rows with its family (`shelf_joint` or `pull`) and its maker columns: `panel_end` on a side always reads from the side's top end. A served fixed shelf's Domino mortises on a side are family `shelf_joint` in holes.csv and in `cutlist_get_part_drilling` and `designer_get_part_drilling`; their mates are in the shelf's ends, listed under FIXED SHELF JOINTS BY HAND, with the maker's distance from the shelf face. The README adds FIXED SHELF JOINTS BY HAND (the work in a shelf's end, never on a DXF) and, under CHECK BEFORE DRILLING, every Not Set these rows carry and each drilling alert in its own words (the same alerts the Problems sign shows): read those lines first.
- A screw the maker marks on its drawing but prints no distance for (Touch's orange-dotted runner hole at the end of its 128 mm dimension) is listed as Not Drilled, with the maker's own words, document and page, on the label, the Part Notes page, the bench sheet, the CNC pack README and the Assembly Report, and is never drilled or given a position. A drawer bottom carries its runner clips' screw marks (crosses on `MARK_SCREW`, mark rows in holes.csv), and a drawer back its two hook bores once its notch is cut; Show Processing draws both on the drawer. Every other runner screw that is not drilled (on a face frame cabinet, one inside the stile, one into blocking, one behind an inset front, one on a box taller than its opening or on a frame of no thickness; the maker's frameless-only positions; or one the Designer could not place) is said once on its board's label, Part Notes page and bench sheet, word for word and with the same count as the README's WHAT THE PARTS CARRY.
- Making the pack changes nothing in the project.

## Steps: the shop pack

### 1. Find the cut list

The pack is made from the cut list project's layout. Call `list_projects` and take the row whose `module` is `cut-list-project` and whose `title` is the name the person gave. A Designer design and its cut list are two rows and often share a name: use the cut list's row. When two cut list rows fit, ask once which, naming each with the day it last changed. When none fits, the design was never sent to the cut list: run the `cut-list` skill first.

### 2. Make sure the layout is current

The pack is made from the project's current layout, and whether that layout is up to date cannot be read from here. It is up to date when it was generated after the last change to the design, the parts, the Sheet Stock or the Layout Options.

- The person already said it is current: go on to step 3.
- They said something changed since, or they say no or are not sure when you ask once: call `cutlist_generate_layout` with the `id` first. If the sheets carry hand moves, the new layout replaces them: say so. Then go on to step 3.

Go on when it reads `applied`.

### 3. Make the pack

Call `cutlist_download_cnc_pack` with the `id`. The answer is the zip itself, inline or as a link to download (a file up to 40 KB comes inline, and a bigger one as a `url` that works for one hour): give the person the link and say it works for an hour. Nothing opens on their page, and a download cannot be undone, so make it only when they asked for it.

### 4. Confirm

Say in one or two sentences that the zip is ready to download (with its link), what is in it, and to check the `_ZNOTSET` layer if it has anything on it. On `failed`, nothing was made: say its `error.message`, with one next action.

## Steps: prints and the other exports

A print and an export change nothing in the project. Each answers the file itself: the print view, or the export, inline or as a link to download (a file up to 40 KB comes inline, and a bigger one as a `url` that works for one hour, so say it works for an hour). Nothing opens on the person's page.

### 1. Find the cut list

As step 1 above, for the `id`.

### 2. Pick the tool

| The person wants | Call |
| --- | --- |
| The cut list on paper | `cutlist_print` with `what` `cut_list` |
| A sticker label for every part | `cutlist_print` with `what` `labels` |
| A sticker for every usable offcut | `cutlist_print` with `what` `offcut_labels` |
| The sheet diagrams on paper, each sheet on its own page | `cutlist_print` with `what` `layouts` |
| A DXF drawing of the nested sheets | `cutlist_download_exports` with `format` `dxf` |
| An SVG drawing of the nested sheets | `cutlist_download_exports` with `format` `svg` |
| The cut list as a CSV file | `cutlist_download_exports` with `format` `csv` |

- **The DXF and the SVG** are made from the layout, so it has to be current: ask as in step 2 of the shop pack, and call `cutlist_generate_layout` first when it is not. The CSV is the Cut List tab's own and needs no layout.
- **A print that needs a layout** (the sheet diagrams do): when there is none, CabDesign answers in the page's own words. Pass them on, and offer to lay out the sheets (`cut-list`).
- **One call for each thing**, made together in one reply when the person wants several ("the DXF and the SVG"), and give each link. The shop pack holds a DXF and an SVG of every sheet too: say so once when the person wants the sheet drawings, and call `cutlist_download_cnc_pack` only when they ask for the pack.
- **The cut list on paper** (`cutlist_print` with `what` `cut_list`) prints each part's Drilling block as the Cut List tab's own Print button does: a runner screw's Not Drilled sentence and, on a job sent from the Designer with its drilling settings, every drilling line.

### 3. Give the files

Give the person each link the answers carry, in one sentence each: the print view, or the file to download. Nothing opens on their page. A refusal says why: pass it on in its words, and nothing was made.

## Not done from here

Two things on those prints are the page's own settings, not part of a call. Say so in one sentence and name the place on the Cut List page:

| The person wants | Where they do it on the Cut List page |
| --- | --- |
| Only the parts ticked In layout, or the Cut, Edgebanded and Done boxes, the joinery or a compact page on the cut list print | Cut List tab, Print, in the Print menu |
| The CSV laid out for other cabinet programs or spreadsheets, or one row per cut, longest first, in mm and inches | Cut List tab, Spreadsheet import and Cut station list, beside CSV |

To have the parts list read out here instead of saved as a file, use the `cut-list` skill.

## Done

Offer one next job: the Designer's estimate (`quote`).
