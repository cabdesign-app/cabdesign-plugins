---
name: cut-list
description: "Send a CabDesign design to the Cut List Optimizer, ask CabDesign to lay out the sheets, and report the parts list and the cut list totals exactly as CabDesign gives them, in the project's unit. Use when the person invokes /cut-list, asks for the cut list, the parts list, how much sheet goods or lumber a design takes, what to buy, or to change the layout options (kerf, edge trim, cut method). For the CNC files use cnc-pack; for the Designer's estimate use quote."
---

# The cut list

Get the design onto the cut list, have CabDesign lay out the sheets, and report the parts and totals CabDesign reads back. Every number here is CabDesign's own. Its nesting engine places the parts and prices the buy on the Cut List page, where the person reads them. Never work out a sheet count, a yield or a cost yourself.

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
- **The person reads, on the Cut List page:** the sheets per material, the yield, any part that did not place, and the buy and its cost. CabDesign's nesting engine works them out after their Yes. Send the person to the Layout tab and the cost report on the Cut List page for them.

## Steps

### 1. Check the design

Call `designer_get_design_state`. With no cabinets, say there is nothing to cut yet and offer `design-room`. With cabinets but no board on the carcass (no material whose `defaultFor` names it), say the boxes have no material yet and offer `set-materials` first.

### 2. Send it to the cut list

Call `designer_send_to_cut_list`. CabDesign checks the design first and says plainly if a piece cannot be used: pass that on in its own words. Say "waiting for your Yes in CabDesign" on the Designer and end the turn.

When they say they answered, `cabdesign_proposal_status` once. On `applied`, the cut list project is saved: `list_projects` lists it, and `get_project` reads its saved fields (the design's details and one page of its parts, each a path and a value). Those fields confirm it is there; they are not the sheet count.

### 3. Lay out the sheets

Call `cutlist_generate_layout`. CabDesign's own nesting engine places every part on the person's Cut List page when they say yes there. If the sheets carry hand moves, the new layout replaces them, and CabDesign's card says so. End the turn.

To change the Layout Options first (kerf, edge trim, smallest offcut worth keeping, strategy, cut method, first cut, passes, rotation), send `cutlist_set_layout_options` with only the fields the person named, each length written as text in the page's unit (for example `"1/8"` or `"3 mm"`).

### 4. Report

When the layout reads `applied`, the sheets are laid out on the person's Cut List page. Read the design's `id` from `list_projects`, then:

1. `designer_get_cut_list_summary`: the parts, the distinct cuts, the sheet area by material, lumber in board feet, hardware items, drawer boxes, and any parts with no stock or a size problem. Its areas are before nesting: say so.
2. `designer_get_parts` when the person asks for the parts list: the CSV the Outputs page exports, one row per distinct cut piece with its part name, material, thickness, quantity, length and width, and a note. While `next_cursor` is not null, call again with it and join every page's content in order.

On a project of more than one room, the first answer names the rooms: ask which one and give its `room_id`.

Say it in one or two sentences, in CabDesign's own text: the parts and the totals by material, and anything with no stock or a size problem. The CSV gives each length and width in both millimeters and inches: repeat the column in the project's unit. Then say the sheet count, the yield and the cost are on the Layout tab and the cost report on the Cut List page. Never work them out.

## Done

Offer one next job: the CNC shop pack (`cnc-pack`) or the Designer's estimate (`quote`).
