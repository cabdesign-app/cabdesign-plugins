---
name: cut-list
description: "Send a CabDesign design to the Cut List Optimizer, generate the sheet layout, and report the parts, sheets and cost exactly as CabDesign shows them, in the project's unit. Use when the person invokes /cut-list, asks for the cut list, parts list, sheet count, yield, what to buy, or to change the layout options (kerf, edge trim, cut method). For the CNC files use cnc-pack; for the price of the job use quote."
---

# The cut list

Get the design onto the cut list, have CabDesign lay out the sheets, and report what CabDesign says. Every number here is CabDesign's own: its nesting engine places the parts and prices the buy. Never work out a sheet count, a yield or a cost yourself.

## Tools

Call only these CabDesign tools:

- Reading: `designer_get_design_state`, `list_projects`, `get_project`, `cutlist_get_cutlist_state`, `cutlist_get_parts`, `cutlist_get_cost_report`, `cabdesign_proposal_status`
- Changing: `designer_send_to_cut_list`, `cutlist_generate_layout`, `cutlist_set_layout_options`

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## Where the cut list lives

The cut list reads (`cutlist_get_cutlist_state`, `cutlist_get_parts`, `cutlist_get_cost_report`) read the Cut List page that is open in CabDesign. From outside CabDesign they may answer that the page cannot be seen and to read the saved cut list project with `get_project` instead. That is an answer: follow it once.

## Steps

### 1. Check the design

Call `designer_get_design_state`. With no cabinets, say there is nothing to cut yet and offer `design-room`. With cabinets but no board on the carcass (no material whose `defaultFor` names it), say the boxes have no material yet and offer `set-materials` first.

### 2. Send it to the cut list

Call `designer_send_to_cut_list`. CabDesign checks the design first and says plainly if a piece cannot be used: pass that on in its own words. Say "waiting for your Yes in CabDesign" on the Designer and end the turn.

When they say they answered, `cabdesign_proposal_status` once. On `applied`, the cut list project exists.

### 3. Lay out the sheets

Call `cutlist_generate_layout`. CabDesign's own nesting engine places every part on the person's Cut List page when they say yes there. If the sheets carry hand moves, the new layout replaces them, and CabDesign's card says so. End the turn.

To change the Layout Options first (kerf, edge trim, smallest offcut worth keeping, strategy, cut method, first cut, passes, rotation), send `cutlist_set_layout_options` with only the fields the person named, each length written as text in the page's unit (for example `"1/8"` or `"3 mm"`).

### 4. Report

When the layout reads `applied`:

1. Try `cutlist_get_cutlist_state` once (sheets per material, yield, parts that did not place, the stop sign's problems). Then `cutlist_get_parts` or `cutlist_get_cost_report` if the person asked for parts or cost.
2. If they answer that the page cannot be seen from here, find the cut list project with `list_projects` and read it with `get_project`, following `next_cursor`. Report what it holds (materials, part names and counts). For sheet counts, yield and cost, point the person to the Layout tab on the Cut List page, where CabDesign shows them.

Say it in one or two sentences: sheets by material, anything that did not place, and the buy headline when the cost report gave one. Repeat CabDesign's own text for every number and money amount.

## Done

Offer one next job: the CNC shop pack (`cnc-pack`) or the job's price (`quote`).
