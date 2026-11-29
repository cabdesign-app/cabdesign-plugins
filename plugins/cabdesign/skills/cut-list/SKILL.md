---
name: cut-list
description: "Send a CabDesign design to the Cut List Optimizer, ask CabDesign to lay out the sheets, report the parts list and the cut list totals exactly as CabDesign gives them, and say what a job needs to buy (sheet goods, lumber, edgebanding, hardware) from those reads and the Buy List page, in the project's unit. Use when the person invokes /cut-list, asks for the cut list, the parts list, the buy list, what to buy or order for a job, how many sheets, how much lumber, how many rolls of edgebanding or what hardware a job needs, to change the layout options (kerf, edge trim, cut method), asks how many sheets the laid-out job used, its yield or which parts will not fit, says they cut a job and want their offcut rack updated, or asks for the Cut List report on the Reports page, to print the cut list, or to show only some parts or the edgebanding totals on it. For the CNC files use cnc-pack; for the Designer's estimate use quote."
---

# The cut list

Get the design onto the cut list, have CabDesign lay out the sheets, report the parts and totals CabDesign reads back, and say what the job needs to buy. Every number here is CabDesign's own. Its nesting engine lays the parts out on the Cut List Optimizer, and the Buy List page lists what to buy and prices it, where the person reads them. Never work out a sheet count, a yield, a roll count or a cost yourself.

## Tools

Call only these CabDesign tools:

- Reading: `designer_get_design_state`, `list_projects`, `get_project`, `designer_get_parts`, `designer_get_cut_list_summary`, `cabdesign_proposal_status`
- Changing: `designer_send_to_cut_list`, `cutlist_generate_layout`, `cutlist_set_layout_options`

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What you can read and what stays on the page

- **You read, from the saved design, before nesting:** the parts list (`designer_get_parts`) and the cut list totals (`designer_get_cut_list_summary`). Both work on the design as last saved, with the person's own materials, Company Standards and unit.
- **The person reads, on the Cut List Optimizer's Sheet Layout tab:** the laid-out sheets: Sheets used, Material yield, Offcut / waste and Won't fit, the sheets to buy of each material, and the problems. CabDesign's nesting engine works them out after their Yes. No tool reads them from here yet: see "The laid-out sheets" below.
- **The person reads, on the Buy List page:** what the job needs to buy, in one list: the sheets to buy of each board, the lumber, the edgebanding rolls, every hardware line, each row's cost and the Buy List Total. No tool reads that list yet. The Buy List is step 2 on the bar across the top of the Designer (Designer, Buy List, Cut List Optimizer).
- **The person reads and prints, on the Reports page:** the Cut List report (Reports in the left menu, then Cut List under Shop): every part to cut, grouped by grain, with its cut size, material and quantity, the kinds of parts it shows, its edgebanding totals, and its Print and Export buttons. No tool reads the report as the page lays it out, or prints it, yet.

## Steps

### 1. Check the design

Call `designer_get_design_state`. With no cabinets, say there is nothing to cut yet and offer `design-room`. With cabinets but no board on the carcass (no material whose `defaultFor` names it), say the boxes have no material yet and offer `set-materials` first.

### 2. Send it to the cut list

Call `designer_send_to_cut_list`. CabDesign checks the design first and says plainly if a piece cannot be used: pass that on in its own words. Say "waiting for your Yes in CabDesign" on the Designer and end the turn.

When they say they answered, `cabdesign_proposal_status` once. On `applied`, the parts are handed to the Cut List Optimizer in the browser where they said yes. They become a cut list project when the person opens the Cut List Optimizer there (the Designer offers Open Cut List Optimizer) and confirms the import (Import these parts, or Update these parts for a job sent before). Then `list_projects` lists it, and `get_project` reads its saved fields (the design's details and one page of its parts, each a path and a value). Those fields confirm it is there; they are not the sheet count.

### 3. Lay out the sheets

Every Cut List Optimizer tool takes `id`: the cut list project's id from `list_projects` (a row whose `module` is `cut-list-project`, named after the job). When two rows could be the job, ask which, naming them. When none is, the parts have not reached the cut list yet: go back to step 2, or ask the person to finish the import there.

Call `cutlist_generate_layout` with that `id`. CabDesign checks it against the saved project first: a project with no parts is refused in CabDesign's own words, so pass them on. The person answers on the Cut List Optimizer with that project open, and CabDesign's own nesting engine places every part on their Yes. If the sheets carry hand moves (parts dragged on the sheets by hand), the new layout replaces them, and CabDesign's card says so. Say "waiting for your Yes in CabDesign" on the Cut List Optimizer and end the turn.

To change the Layout Options first (kerf, edge trim, smallest offcut worth keeping, strategy, cut method, first cut, passes, rotation), send `cutlist_set_layout_options` with the same `id` and only the fields the person named, each length written as text in the page's unit (for example `"1/8"` or `"3 mm"`). A new cut method, first cut or number of passes lays the sheets out again on the person's Yes. The other options count the next time the sheets are laid out: when the person says they answered, `cabdesign_proposal_status` once, and on `applied` send `cutlist_generate_layout`.

### 4. Report

When the layout reads `applied`, the sheets are laid out on the Sheet Layout tab of the person's Cut List Optimizer. Read the design's `id` from `list_projects`, then:

1. `designer_get_cut_list_summary`: the parts, the distinct cuts, the sheet area by material, lumber in board feet, hardware items, drawer boxes, and any parts with no stock or a size problem. Its areas are before nesting: say so.
2. `designer_get_parts` when the person asks for the parts list: the CSV the Outputs page exports, one row per distinct cut piece with its part name, material, thickness, quantity, length and width, and a note. While `next_cursor` is not null, call again with it and join every page's content in order.

On a project of more than one room, the first answer names the rooms: ask which one and give its `room_id`.

Say it in one or two sentences, in CabDesign's own text: the parts and the totals by material, and anything with no stock or a size problem. The CSV gives each length and width in both millimeters and inches: repeat the column in the project's unit. Then say the sheet count and the yield are on the Sheet Layout tab of the Cut List Optimizer, and what to buy and its cost on the Buy List page. Never work them out.

## The buy list: what the job needs

For "what do I need to buy", "how many sheets", "how much lumber", "how many rolls of edgebanding", "what hardware do I order". Both reads change nothing, so nothing here waits for a Yes, and nothing is sent to the cut list unless the person asks.

### 1. Read the totals

Take the design's `id` from `list_projects`. A StackDesign job (its `tool` is stackdesign) is not read here: offer `stack-cabinet`, which sends it to the cut list.

Call `designer_get_cut_list_summary` with that `id`. Go straight to it: its own answer says when there is nothing to buy.

- `available` false: the cut list is not open to this account. Pass on its `note` in its own words and stop.
- A `note` that there are no pieces yet: there is nothing to buy yet. Offer `design-room`. When the note says every cabinet is left out of the cut list, say so, and that the Problems list on the Designer says why.
- A project of more than one room: the answer names the rooms. Ask which room, or, when the person asked for the whole job, read each room it names with its `room_id`, one call each. Give each room's lines under its name and never add rooms together.

### 2. Say what the job needs

In one or two sentences, in CabDesign's own words and the project's unit:

- **What stops a buy, first:** `pieces_with_no_stock` (pieces with no board yet: offer `set-materials`) and `pieces_with_a_size_problem`. These change what to buy.
- **Sheet goods:** each `sheet_goods` row's material, pieces and area. The area is the parts' own area before nesting, never a sheet count: never divide it by a sheet size.
- **Lumber:** each `lumber` row's material, pieces and board feet. These are the board feet the parts make. The Buy List's Board Feet To Buy adds rough thickness and waste, so never call the summary's figure what to buy.
- **Hardware:** the answer's hardware items figure is a count only, with `drawer_boxes` and `buyout_fronts` (doors and drawer fronts bought ready-made). No read names the hinges, slides and pulls to buy.
- **Edgebanding:** no read gives it.
- **Money:** `estimate_total` is the job's estimated price, not what the materials cost. Never give it as the cost of the buy. For the job's price offer `quote`.

Then say the sheets to buy, the edgebanding rolls, the hardware lines and the costs are on the Buy List page.

### 3. One board's pieces

When the person asks what is cut from one board ("how many pieces of Baltic birch, and what sizes"), call `designer_get_parts` with the `id` (and the same `room_id` on a project of more than one room). While `next_cursor` is not null, call again with it and join every page in order. Give that board's rows from the Material column as CabDesign wrote them: the part, the quantity, and the length and width from the CSV's columns in the project's unit (the inch columns for an inch project). That board's total is its `pieces` in the summary from step 1: never add the rows up yourself.

### 4. The sheet count from the nest

The Buy List's sheet rows say Estimated until the Cut List Optimizer has laid out the sheets for the design as it is now, and Nested after. When the person wants the count from the nest, offer steps 2 and 3 above (send the design to the cut list, then lay out the sheets). Each is a request they answer in CabDesign.

### Not done from here yet

No tool reads the Buy List page yet. Say so in one sentence and name the place in CabDesign:

- **The sheets to buy of each board:** the Buy List page, Sheet Goods (the Sheets To Buy tile under What This Job Needs).
- **How many rolls of edgebanding:** the Buy List page, Edgebanding (the Edgebanding Rolls tile).
- **The lumber boards and board feet to buy:** the Buy List page, Lumber.
- **Which hinges, slides, pulls and other hardware to buy, and how many:** the Buy List page, Hardware.
- **What a row costs, the Buy List Total, or a price for a row that says Cost Not Known:** the Buy List page; the row's Set Price button sets its price. Never give a price yourself.
- **Placing the order:** CabDesign does not order or buy anything. The person orders from the Buy List.

## The Cut List report on the Reports page

For "print my cut list", "the cut list report", "what size are the side panels", "show only the door parts", "add the edgebanding totals". The Reports page draws its Cut List from the saved design. Reading it changes nothing, so nothing here waits for a Yes, and nothing is sent to the cut list.

### 1. Read the parts

Take the design's `id` from `list_projects`. A StackDesign job (its `tool` is stackdesign) has no Reports page: offer `stack-cabinet`.

Call `designer_get_parts` with that `id`: the parts file the Outputs page exports for the saw, one row per distinct cut piece with its part name, material, thickness, quantity, length, width and note. While `next_cursor` is not null, call again with it and join every page in order. On a project of more than one room, the answer names the rooms: ask which one and call again with its `room_id`.

For the totals (how many parts, each board's area, the lumber, any part with no stock or a size problem), call `designer_get_cut_list_summary` with the same `id`. Its areas are before nesting: say so.

### 2. Say it

Answer what the person asked from those rows, in CabDesign's own words: the part, the material, the quantity, and the length and width from the CSV's columns in the project's unit (the inch columns for an inch project). Pass on a row's note when it tells the bench something, such as a notch or a mirrored pair. Give the rows in the order and the words they came in. Never regroup them by grain, sort them or add them up yourself: that is the report's job, on the page.

Then say the report itself, ready to print, is on Reports, Cut List in CabDesign.

### Not done from here yet

No tool reads the report as the Reports page lays it out, or prints it, yet. Say so in one sentence, never say it printed or that a print was sent, send no other request in its place, and name the place in CabDesign:

- **Print the cut list:** Reports, Cut List, then the Print button above the report. Page Setup beside Choose columns sets the paper size, the direction (tall or wide), the margins, and the report name and page numbers at the bottom of each page.
- **Show only some kinds of parts:** Reports, Cut List, Choose columns, How to lay it out: Show Case Parts (the box, shelves, back, toe kick, stretchers and drawer box parts), Show Face Frame Parts, and Show Door And Drawer Front Parts. All three start ticked.
- **The job's edgebanding totals:** tick Show Edgebanding Totals in the same place (it starts unticked). No read gives edgebanding lengths.
- **The report as a file:** the Export button beside Print.
- **The report set up the shop's way every time:** Saved settings in Choose columns names the setup to pick again on any job.

## The laid-out sheets

For "how many sheets did it take", "what's my yield", "did everything fit", "what does the layout cost", and "we cut the job, update my rack".

### What the sheets came to

No tool reads the laid-out sheets from here yet. Never work out a sheet count, a yield or a cost from the parts list or the summary's areas. Say so in one sentence and send the person to the Sheet Layout tab of the Cut List Optimizer, with the job open:

- **Sheets used, Material yield, Offcut / waste and Won't fit:** the row of totals at the top of the tab. When a part will not fit, the yield says "(placed only)".
- **The sheets to buy of each material, from the layout:** the line under that row.
- **What is wrong:** the red stop sign in the top bar, with a count; a click lists each problem.
- **What the job costs and what to buy:** the Buy List page.

CabDesign's own AI Designer on the Cut List Optimizer reads these too, when the person asks it there.

### Mark a job cut

On the Sheet Layout tab, ✓ I cut this job: update my rack takes the remnants this layout uses off the person's offcut rack and saves the new offcuts worth keeping, for the whole layout at once, then lays the sheets out again on the new rack. It cannot be undone, so it is done once, after the cuts are really made.

`cutlist_mark_sheet_nested` is that button, and it needs the id of one sheet in the current layout. Only the open Cut List Optimizer lists those ids, and no tool reads them from here yet. So do not send it, and never make up a sheet id. Say so in one sentence and tell the person to press ✓ I cut this job: update my rack on the Sheet Layout tab, with the job open, once the cuts are made. The button is on the Made these cuts? line, which shows only when the layout uses a remnant or leaves an offcut worth keeping; with neither, there is nothing to update. If the parts, the sheet stock or the options changed since the last layout, lay the sheets out again first (step 3), so the rack matches what was cut.

## Done

Offer one next job: the CNC shop pack (`cnc-pack`) or the Designer's estimate (`quote`).
