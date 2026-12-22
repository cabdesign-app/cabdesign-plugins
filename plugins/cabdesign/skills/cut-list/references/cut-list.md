# The cut list (reference of the `cut-list` skill)

Formerly the `cut-list` skill; its command /cabdesign:cut-list is now /cabdesign:cut-list. When to read this file: Send a CabDesign design to the Cut List Optimizer, ask CabDesign to lay out the sheets, report the parts list and the cut list totals exactly as CabDesign gives them, and say what a project needs to buy (sheet goods, lumber, edgebanding, hardware) from those reads and the Buy List page, in the project's unit. Use when the person invokes /cut-list, asks for the cut list, the parts list, the buy list, what to buy or order for a project, how many sheets, how much lumber, how many rolls of edgebanding or what hardware a project needs, to change the layout options (kerf, edge trim, cut method), asks how many sheets the laid-out project used, its yield, which parts will not fit or what the layout costs, says they cut a project and want their offcut rack updated, or asks for the Cut List report on the Reports page, to print that report, or to show only some parts or the edgebanding totals on it. For the CNC files, and to print or save a file from the Cut List Optimizer itself (its cut list, labels or sheet diagrams, or the DXF, SVG or CSV), use cnc-pack; for the Designer's estimate use quote.

Other tasks this file names, and where each one is now: `cnc-pack` is `cut-list`, references/cnc-pack.md; `design-room` is `design-room`, references/design-room.md; `quote` is `quote-and-reports`, references/quote.md; `set-materials` is `materials`, references/set-materials.md; `stack-cabinet` is `stackdesign`, references/stack-cabinet.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `cutlist_get_cutlist_state` | `find_tools` with `cutlist_get_cutlist_state`, then `run_read` |
| `cutlist_get_cost_report` | `find_tools` with `cutlist_get_cost_report`, then `run_read` |
| `designer_get_design_state` | directly (on your list) |
| `list_projects` | directly (on your list) |
| `get_project` | directly (on your list) |
| `designer_get_parts` | directly (on your list) |
| `designer_get_cut_list_summary` | `find_tools` with `designer_get_cut_list_summary`, then `run_read` |
| `designer_send_to_cut_list` | `find_tools` with `designer_send_to_cut_list`, then `run_change` |
| `cutlist_generate_layout` | `find_tools` with `cutlist_generate_layout`, then `run_change` |
| `cutlist_delete_project` | `find_tools` with `cutlist_delete_project`, then `run_change` |
| `cutlist_set_layout_options` | `find_tools` with `cutlist_set_layout_options`, then `run_change` |
| `cutlist_mark_sheet_nested` | `find_tools` with `cutlist_mark_sheet_nested`, then `run_change` |
| `outputs_get_buy_list` | `find_tools` with `outputs_get_buy_list`, then `run_read` |
| `outputs_get_report` | `find_tools` with `outputs_get_report`, then `run_read` |
| `outputs_print_report` | `find_tools` with `outputs_print_report`, then `run_read` |
| `cutlist_add_part` | `find_tools` with `cutlist_add_part`, then `run_change` |
| `cutlist_add_parts` | `find_tools` with `cutlist_add_parts`, then `run_change` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_get_hardware_options` | `find_tools` with `designer_get_hardware_options`, then `run_read` |

Get the design onto the cut list, have CabDesign lay out the sheets, report the parts and totals CabDesign reads back, and say what the project needs to buy. Every number here is CabDesign's own. Its nesting engine lays the parts out on the Cut List Optimizer, `cutlist_get_cutlist_state` and `cutlist_get_cost_report` read what it made, and the Buy List page lists what to buy and prices it. Never work out a sheet count, a yield, a roll count or a cost yourself.

## Tools

Call only these CabDesign tools:

- Reading: `designer_get_design_state`, `list_projects`, `get_project`, `designer_get_parts`, `designer_get_cut_list_summary`, `cutlist_get_cutlist_state`, `cutlist_get_cost_report`
- Changing: `designer_send_to_cut_list`, `cutlist_generate_layout`, `cutlist_delete_project`, `cutlist_set_layout_options`, `cutlist_mark_sheet_nested`

## House rules

The house rules in SKILL.md apply.

## What you can read and what stays on the page

- **You read, from the saved design, before nesting:** the parts list (`designer_get_parts`) and the cut list totals (`designer_get_cut_list_summary`). Both work on the design as last saved, with the person's own materials, Company Standards and unit. Name the project with `project_id`: `designer_get_parts` with none reads the account's last saved project and says which in `project_note`. Before the shop cuts a project saved before 12/10/2026 with an oven tower, say its Changed since you saved row: the fronts under and over a GE or KitchenAid oven are shorter by the manufacturer's clearance (GE-I p.3, KA-I p.5), the row names each front now and as saved, nothing is re-picked, and a tower made after shows none. (P5317)
- **You read, from the saved cut list project, after nesting:** the laid-out sheets (`cutlist_get_cutlist_state`): the sheets and the yield of each material, the parts that did not place, the problems on the stop sign, the Layout Options and each sheet's id; and what the layout costs and needs to buy (`cutlist_get_cost_report`). CabDesign's nesting engine makes the layout again from the saved parts, Sheet Stock, offcut rack and options each time, so a part moved by hand in an open Cut List Optimizer tab is not in it: see "The laid-out sheets" below.
- A read of a saved design (its parts, its drilling, a send) opens it as the Designer does, so a fix reaches it at once: names follow the tags, and a side hidden by a neighbour carries no finished end note. What moved since the save is one Changed since you saved row (Worth Knowing): a finished side or a name, or, on a cabinet built in sections, each drawer whose box height moved (today's and the saved height) and the runner screw holes its sides now drill. The cut list already cuts and drills today's numbers: say it once; nothing needs changing.
- **The person reads, on the Buy List page:** what the project needs to buy, in one list: the sheets to buy of each board, the lumber, the edgebanding rolls, every hardware line, each row's cost and the Buy List Total, and last the appliances, supplied by others and never bought. `outputs_get_buy_list` reads that list as the page shows it; the Cut List page's own Buy this card is read with `cutlist_get_cost_report`. The Buy List is step 2 on the bar across the top of the Designer (Designer, Buy List, Cut List Optimizer).
- **The person reads and prints, on the Reports page:** the Cut List report (Reports in the left menu, then Cut List under Shop): every part to cut, grouped by grain, with its cut size, material and quantity, the kinds of parts it shows, its edgebanding totals, and its Print and Export buttons. `outputs_get_report` with `report` `cut-list` reads the report as the page lays it out (the tables Export What I See writes), and `outputs_print_report` with `report` `cut-list` prints it as an HTML file to download (the Cut List Optimizer's own print is `cnc-pack`).

## Steps

### 1. Check the design

Call `designer_get_design_state`. With no cabinets, say there is nothing to cut yet and offer `design-room`. With cabinets but no board on the carcass (no material whose `defaultFor` names it), say the boxes have no material yet and offer `set-materials` first.

### 2. Send it to the cut list

Call `designer_send_to_cut_list`. CabDesign checks the design first and says plainly if a piece cannot be used: pass that on in its own words, and nothing is made. Otherwise the cut list project is made in the same call, with the design's parts in it. Sending the same design again brings its parts up to date and keeps each change made on the Cut List to one of them: its board, size, quantity, edgebanding, name or grain, and a part deleted there stays deleted. The answer's `note` counts the changes kept, and its `warnings` name each part the design changed too and each change it could not carry: pass every one on, since the part is to be checked before it is cut. Parts added on the Cut List (`cutlist_add_part`, `cutlist_add_parts`, the Add a part dialog, Bulk add, Duplicate) are kept, after the design's own; never tell the person a send will remove them. A pull's holes are read from its Hardware Library row at the time of the send, so a change to the row reaches the next send of every project that wears that pull.

The answer says what was made. `list_projects` lists the cut list project now, and `get_project` reads its saved fields (the design's details and one page of its parts, each a path and a value). Those fields confirm it is there; they are not the sheet count.

A cut list sent from a Designer project takes that project's drilling settings (the screw, the measuring edges, the 32 mm system and the hinge inset); its Optimizer drilling options show them read only. Change them in the Designer's Project Setup and send again. A cut list typed by hand keeps its own options.

To delete a cut list project, `find_tools` "delete a cut list project" gives `cutlist_delete_project`; run it with `run_change` and the project's `id` from `list_projects`. It sets the project aside with Undo (`cabdesign_undo_change` brings it back) and is refused for the only project.

### 3. Lay out the sheets

Every Cut List Optimizer tool takes `id`: the cut list project's id from `list_projects` (a row whose `module` is `cut-list-project`, named after the project). When two rows could be the project, ask which, naming them. When none is, the parts have not reached the cut list yet: go back to step 2.

Call `cutlist_generate_layout` with that `id`. CabDesign checks it against the saved project first: a project with no parts is refused in CabDesign's own words, so pass them on. CabDesign's own nesting engine places every part in the same call and answers the sheets. If the sheets carry hand moves (parts dragged on the sheets by hand), the new layout replaces them: when the person said they moved parts by hand, say so and ask once before laying out. A part with a closed window or door cutout (a wall panel lined round a window) is nested as its whole blank: the hole is waste, nothing is nested into it and it is never offered as a remnant; the sheet picture, the print and the enlarged sheet draw the part with its hole, its label on the board beside it. A cutout open to an edge (the `design-room` skill, references/wall-parts.md) reaches the Cut List with its open edge: the part's cutout row carries `open` (`top`, `bottom`, `left` or `right`) and, when its edges are banded, `banded: true`. The sheet picture draws the part's outline with the bite in it, one piece (an open-top U is 8 corners), with no line across the opening, and the CNC pack cuts it in the part's outside profile (references/cnc-pack.md). Only a cutout the cut list cannot read is still sent as a whole blank with no hole in it, and that is said apart from any cabinet left out: `designer_send_to_cut_list` carries it in `warnings`, without the words "left out" ("... has a window or door cutout the cut list could not read, so it was sent as a whole blank with no hole in it. Cut the opening by hand from the note on its row, or fix the part in the design and send again."). Pass that on.

To change the Layout Options first (kerf, edge trim, smallest offcut worth keeping, strategy, cut method, first cut, passes, rotation), call `cutlist_set_layout_options` with the same `id` and only the fields the person named, each length written as text in the page's unit (for example `"1/8"` or `"3 mm"`). A new cut method, first cut or number of passes lays the sheets out again when it is made. The other options count the next time the sheets are laid out: when the change reads `applied`, call `cutlist_generate_layout`.

### 4. Report

When the layout reads `applied`, the sheets are laid out. Read the design's `id` from `list_projects`, then:

1. `designer_get_cut_list_summary`: the parts, the distinct cuts, the sheet area by material, lumber in board feet, hardware items, drawer boxes, and any parts with no stock or a size problem. Its areas are before nesting: say so.
2. `designer_get_parts` when the person asks for the parts list: the CSV the Outputs page exports, one row per distinct cut piece with its part name, material, thickness, quantity, length and width, and a note. While `next_cursor` is not null, call again with it and join every page's content in order. A part of a cabinet in sections names its section after its name, for example "Door, top section" or "Adjustable Shelf, bottom section"; parts of the whole box (sides, top, bottom, back) name none.

On a project of more than one room, the first answer names the rooms: ask which one and give its `room_id`.

Say it in one or two sentences, in CabDesign's own text: the parts and the totals by material, and anything with no stock or a size problem. The CSV gives each length and width in both millimeters and inches: repeat the column in the project's unit. Then read the sheets the layout made (`cutlist_get_cutlist_state`, "The laid-out sheets" below) and say what to buy and its cost from the Buy List page, or from the layout (`cutlist_get_cost_report`). Never work them out.

## The buy list: what the project needs

For "what do I need to buy", "how many sheets", "how much lumber", "how many rolls of edgebanding", "what hardware do I order". Both reads change nothing, and nothing is sent to the cut list unless the person asks.

### 1. Read the totals

Take the design's `id` from `list_projects`. A StackDesign project (its `tool` is stackdesign) is not read here: offer `stack-cabinet`, which sends it to the cut list.

Call `outputs_get_buy_list` with that `id` (`find_tools` with `outputs_get_buy_list`, then `run_read`). Go straight to it: it gives the sheets to buy of each board (from the last nest, else estimated from area, and it says which), the lumber, the edgebanding rolls and every hardware line with its count and its cost where priced. A hardware line is priced from the Hardware Library part as it is now (a price changed after the pick counts, with no re-pick); a line priced at a quantity break carries `price_break` (the break it used, in words), and a part with a stock note carries `stock_note`. Repeat both as given. A line with no price says Cost Not Known: the part has no price in the library yet (`hardware` skill). `outputs_get_buy_list` reads the same live prices as the page. A line priced from the price the cabinet stored when the part was picked (the part was removed or archived from the library) carries `price_from` saying so; repeat it to the person. Each priced hardware line also carries `each_price`, the price of one in the line's own unit as the page's Each column shows it (`$4.82`, or `$18.00 / Pair` for a slide); a line priced at a quantity break shows the break's price there. Use it when the person asks what one part costs; a line with no price has no `each_price`. A hardware line names the part the cabinet takes (its own pick first, such as the picked runner's length), and a hinge plate's part number is the same one the cut list's hardware row names. The drawer side length, the runner's buy line, the 3D rail and the cut list's note all come from one runner answer, so they always name the same runner (a 590 mm deep frameless base, 564 mm inside, with Salice G7U6S533XXF6: 533 everywhere). A plate line names the Default Plate the shop set for that hinge when there is one, else the plate the manufacturer's table gives, by its real US part number. A hinge plate row's setback is where its side is drilled: the plate row and the side's marks name one plate and one number. A side whose plate row gives no hole layout says so on its label and asks for the manufacturer's figure. Repeat each figure as given and never add up. The answer's hardware notes are the notes the Buy List page shows beside its Hardware group (a part out of spec, a short slide, the tools a hand build needs, the words of a refused Domino joint); say them as given, as the page does. (P5382, P5383) For the parts and areas before nesting, `designer_get_cut_list_summary` gives the totals.

**Lamello connectors on the Buy List.** A Lamello connector line (for example "Lamello Clamex P-14", 6) is followed by one line per half, kind `connectorHalf`: the half's words, its count (one per connector), its own Lamello article and the packs in one sentence, for example "Clamex P-14 Half With The Lever", 6, 145338, "Sold as 145338 in boxes of 2,000; or as pairs: 145334 (80), 145346 (300), 145356 (1,000)." (Lamello catalogue PDF 18, printed page 34). Tenso P-14 With Preload Clip has three half lines: the half with spring (145440), the half without spring (145441) and the preload clip (145426 in boxes of 300 or 145436 in boxes of 1,000; pairs with clip 145415S (80) and 145425S (300); catalogue PDF 25, printed page 48). Bisco has one half line, Divario two (145520 for the P-System groove, 145540 for the drill holes, one each a connector). A half line carries no money: it reads In The Connector Price, the money is on the connector line, and a half line is never a Cost Not Known line and never counted twice (the totals, the priced and unpriced line counts and the Hardware To Buy count are the connector line's). The Buy List page, the vendor order and the Shopping List show the half lines right under their connector line, under manufacturer Lamello, and the Buy List's Lamello band counts a half line as a line: one priced Clamex P-14 line and its two halves read 3 Lines; with the connector line unpriced, 3 Lines · 1 Cost Not Known. `designer_get_hardware_options`'s `buy_list` carries each half line right after its connector line (kind `connectorHalf`, with `part`, `qty`, a note and its price as "in the connector line above"), and the connector line's `price_source` says where its price comes from: "the shop's own connector row 145346 in the Hardware Library, the price of one connector", or with no row that no price is set yet and which row would price it. Repeat these as given.

**Closet rods on the Buy List.** A picked closet rod whose library row has a Stock Length is bought in whole lengths: the cut rods are packed into lengths of the stock less its Trim per Stock Length, with its Saw Kerf per Cut between pieces (blank allows none, and the line says Kerf: Not Set, Trim: Not Set). The line reads "Closet Rod, <finish>, <stock length> Stock Length", its count is the lengths, and its note is the cut plan, length by length. A rod longer than one usable length is said in words, never split. A rod with no pick, or a pick with no Stock Length, is bought per cut rod as before. Each room's buy list packs its own rods; the Outputs page's All rooms (whole project) packs every room's rods together once. A rod whose cabinet picks an end support buys 2 of it per rod, named by that part.

**Appliances on the Buy List.** The list's last group, when the design holds any, is Appliances, Supplied By Others (Not Bought): each freestanding appliance (its kind with its style and finish, or a panel-ready one by its manufacturer model) and where it stands, each built-in appliance in a cabinet section (an oven in an oven tower) with its cabinet, section and opening, each cooktop with its cutout, and each wood hood's insert with the cut-out in the hood's bottom. Each row reads `cost` null and `price_words` Not Bought: the shop never buys it, it is never priced, and it is in no count and no total, so never call it a missing price. A panel-ready dishwasher's or refrigerator's panels are cut parts and their pulls are hardware lines; the appliance itself is in this group. `designer_get_hardware_options` gives the same rows as `appliances_supplied_by_others`.

- `available` false: the cut list is not open to this account. Pass on its `note` in its own words and stop.
- A `note` that there are no pieces yet: there is nothing to buy yet. Offer `design-room`. When the note says every cabinet is left out of the cut list, say so, and that the Problems list on the Designer says why.
- A project of more than one room: the answer names the rooms. Ask which room, or, when the person asked for the whole project, read each room it names with its `room_id`, one call each. Give each room's lines under its name and never add rooms together.

### 2. Say what the project needs

In one or two sentences, in CabDesign's own words and the project's unit:

- **What stops a buy, first:** `pieces_with_no_stock` (pieces with no board yet: offer `set-materials`) and `pieces_with_a_size_problem`. These change what to buy.
- **Sheet goods:** each `sheet_goods` row's material, pieces and area. The area is the parts' own area before nesting, never a sheet count: never divide it by a sheet size.
- **Lumber:** each `lumber` row's material, pieces and board feet. These are the board feet the parts make. The Buy List's Board Feet To Buy adds rough thickness and waste, so never call the summary's figure what to buy.
- **Hardware:** the answer's hardware items figure is a count only, with `drawer_boxes` and `buyout_fronts` (doors and drawer fronts bought ready-made). `outputs_get_buy_list` names the hinges, slides and pulls to buy, with their counts; it names a shop's own hinge by its own row (its manufacturer as the row states it, and its name), the same label `designer_get_hardware_options` gives, and a built-in Blum or Salice hinge keeps its family's name.
- **Edgebanding:** `outputs_get_buy_list` gives the rolls.
- **Appliances:** the Buy List's last group, supplied by others: say them as not bought, never as a cost.
- **Money:** `estimate_total` is the project's estimated price, not what the materials cost. Never give it as the cost of the buy. For the project's price offer `quote`.

Then give the sheets to buy, the edgebanding rolls, the hardware lines and the costs as `outputs_get_buy_list` gave them.

### 3. One board's pieces

When the person asks what is cut from one board ("how many pieces of Baltic birch, and what sizes"), call `designer_get_parts` with the `id` (and the same `room_id` on a project of more than one room). While `next_cursor` is not null, call again with it and join every page in order. Give that board's rows from the Material column as CabDesign wrote them: the part, the quantity, and the length and width from the CSV's columns in the project's unit (the inch columns for an inch project). That board's total is its `pieces` in the summary from step 1: never add the rows up yourself.

### 4. The sheet count from the nest

The Buy List's sheet rows say Estimated until the Cut List Optimizer has laid out the sheets for the design as it is now, and Nested after. When the person wants the count from the nest and the project has a cut list project (`list_projects`, a row whose `module` is `cut-list-project`), the sheets the layout needs are in `cutlist_get_cost_report` ("The laid-out sheets" below). When it has none, offer steps 2 and 3 above (send the design to the cut list, then lay out the sheets). Each is made in CabDesign the moment you call it.

### Where the person sees it

`outputs_get_buy_list` reads the Buy List page. To point the person at it:

- **The sheets to buy of each board:** the Buy List page, Sheet Goods (its tile is under What This Project Needs). The sheets the laid-out layout needs are in `cutlist_get_cost_report`, when the project has a layout.
- **How many rolls of edgebanding:** the Buy List page, Edgebanding (its tile says Rolls To Buy). The layout's edgebanding comes as a length, never as rolls.
- **The lumber boards and board feet to buy:** the Buy List page, Lumber.
- **Which hinges, slides, pulls and other hardware to buy, and how many:** the Buy List page, Hardware.
- **The appliances, supplied by others:** the Buy List page, its last card, Appliances, Supplied By Others (Not Bought).
- **What a row costs, the Buy List Total, or a price for a row that says Cost Not Known:** the Buy List page; the row's Set Price button sets its price. Never give a price yourself.
- **A runner's clips** are their own Buy List row (Salice Progressa+ clips, for example AFCGXX3B, counted per drawer); Set Price on a built-in clip saves the shop's own copy of it at that price, and a row that reads Not Set needs Clip Your Shop Buys set on the runner (`hardware`).
- **Blum's rear bracket:** a face frame cabinet on Rear Socket with a Blum runner whose sheet names one lists the bracket, two per drawer.
- **Placing the order:** CabDesign does not order or buy anything. The person orders from the Buy List.

## The Cut List report on the Reports page

For "print my cut list", "the cut list report", "what size are the side panels", "show only the door parts", "add the edgebanding totals". The Reports page draws its Cut List from the saved design. Reading it changes nothing, and nothing is sent to the cut list.

### 1. Read the parts

Take the design's `id` from `list_projects`. A StackDesign project (its `tool` is stackdesign) has no Reports page: offer `stack-cabinet`.

Call `designer_get_parts` with that `id`: the parts file the Outputs page exports for the saw, one row per distinct cut piece with its part name, material, thickness, quantity, length, width and note. While `next_cursor` is not null, call again with it and join every page in order. When the cut list cuts nothing for a wall part or a floating shelf, the answer says so in `left_out`, beside `content`: `[{ tag, name, kind, why }]`, `kind` `wall_part` or `floating_shelf` and `why` the cut list's own sentence (for example a window moved past a Wall Panel's top edge). With nothing left out the key is not there. When it is there, tell the person which part and why, and fix the part or the opening on the design before calling the cut list ready; never report a cut list as complete while `left_out` names a part. On a project of more than one room, the answer names the rooms: ask which one and call again with its `room_id`.

For the totals (how many parts, each board's area, the lumber, any part with no stock or a size problem), call `designer_get_cut_list_summary` with the same `id`. Its areas are before nesting: say so.

For the report itself as the Reports page lays it out, in the shop's own columns, order and options, call `outputs_get_report` with the same `id` and `report` `cut-list` (`find_tools` with `outputs_get_report`, then `run_read`), and repeat its cells as it gives them.

### 2. Say it

Answer what the person asked from those rows, in CabDesign's own words: the part, the material, the quantity, and the length and width from the CSV's columns in the project's unit (the inch columns for an inch project). Pass on a row's note when it tells the bench something, such as a notch or a mirrored pair (Salice's notch figure is a maximum, 13 mm, so a Progressa drawer side is cut with no notch; its rear hook bore is 6 mm wide and 10 deep, 7 mm in from the side's inside face and 11 mm above the bottom's underside). A note is written for this project: a drawer part's runner note names the runner the cabinet takes and its own length (when the box keeps the cabinet's length because the manufacturer prints no box rule, the note says so), and a Top Applied Panel says it sits under the countertop only on a base that has one. Say a note in its own words, never a note of your own. Give the rows in the order and the words they came in. Never regroup them by grain, sort them or add them up yourself: that is the report's work, on the page.

Then say the report itself, ready to print, is on Reports, Cut List in CabDesign.

### Not done from here yet

`outputs_print_report` with `report` `cut-list` gives the report as a file that prints the same sheets. No tool changes its columns, options or page setup, and none sends it to a printer: say so in one sentence, never say it printed, make no other change in its place, and name the place in CabDesign:

- **Print the Cut List report on paper:** Reports, Cut List, then the Print button above the report. Printing from the Cut List Optimizer (its Cut List tab, labels or sheet diagrams) is the `cnc-pack` task. Page Setup beside Columns sets the paper size, the direction (tall or wide), the margins, and the report name and page numbers at the bottom of each page.
- **Show only some kinds of parts:** Reports, Cut List, Columns, How to lay it out: Show Case Parts (the box, shelves, back, toe kick, stretchers and drawer box parts), Show Face Frame Parts, and Show Door And Drawer Front Parts. All three start ticked.
- **The project's edgebanding totals:** tick Show Edgebanding Totals in the same place (it starts unticked). `outputs_get_buy_list` gives the edgebanding rolls to buy, and `cutlist_get_cost_report` the length the laid-out sheets use.
- **The report as a file:** the Export button beside Print.
- **The report set up the shop's way every time:** Saved Settings beside Columns names the setup to pick again on any project, and a tool reads the report with it (`saved_setting`).

## The laid-out sheets

For "how many sheets did it take", "what's my yield", "did everything fit", "what does the layout cost", and "we cut the job, update my rack". Both reads change nothing.

### What the sheets came to

Take the cut list project's `id` from `list_projects` (the row whose `module` is `cut-list-project`; when none fits, the parts have not reached the cut list yet: step 2). Call `cutlist_get_cutlist_state` with it.

- **`has_layout` false, or `part_count` 0:** nothing is laid out yet. Offer step 3.
- **`needs_regenerate` true:** the parts, the Sheet Stock or the options changed since the layout, and the sheets and the yield are left out. Pass on its `stale_note` and offer step 3.
- **Otherwise,** say each `groups` row in CabDesign's own numbers: the material and its `thickness_display`, its `sheet_count`, its `yield_pct` and its `part_count`; the `overall_yield_pct`; `unplaced_count` parts that did not place (Won't fit); and each `problems` entry in the stop sign's own words. Never work a sheet count, a yield or a cost out from the parts list or the summary's areas.
- **The layout is made now** from the saved parts, stock, offcut rack and options. The answer says so. When the person moved parts by hand in an open Cut List Optimizer tab, say those moves are not in this read and the tab's Sheet Layout shows them.

### What the layout costs and what to buy from it

Call `cutlist_get_cost_report` with the same `id`. Say its `headline`, then its `total`. When `partial` is true, some material has no price yet: say how many rows (`unpriced_count`) and read each unpriced row's `note`. Never price a row yourself. Then the `buy` lists as CabDesign gives them: `sheets` (material, size and `buy`, with the `remnants` it uses), `edgebanding` (a length), `boards` (pieces and boards) and `hardware` (label and quantity). It is the Cut List page's Buy this card, read from the layout; the Buy List page is the project's own list, so say the Buy List page when the person asks for that one. When `needs_regenerate` is true there is no report: offer step 3.

### Mark a project cut

On the Sheet Layout tab, I Cut This Project: Update My Rack takes the remnants this layout uses off the person's offcut rack and saves the new offcuts worth keeping, for the whole layout at once, then lays the sheets out again on the new rack. It cannot be undone, so it is done once, after the cuts are really made. When the person says the project is cut:

1. Call `cutlist_get_cutlist_state`. When `needs_regenerate` is true, lay the sheets out again first (step 3), so the rack matches what was cut.
2. Read `rack_update`. When `available` is false, the layout uses no remnant and leaves no offcut worth keeping: say there is nothing to update, and make no change. Otherwise it gives `remnants_used`, `offcuts_saved` and their `materials`: say them, and that the update cannot be undone.
3. Call `cutlist_mark_sheet_nested` with the `id`, a `sheet_id` copied from a sheet in `groups` (the update covers the whole layout, whichever sheet it is sent with), and `nested` true. Never make up a sheet id.
4. Say what the answer says was made (the rack update, for the whole layout, cannot be undone).

## Done

Offer one next task: the CNC shop pack (`cnc-pack`) or the Designer's estimate (`quote`).
