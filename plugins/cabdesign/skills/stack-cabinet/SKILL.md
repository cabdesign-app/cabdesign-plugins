---
name: stack-cabinet
description: "Plan a StackDesign Systainer cabinet in CabDesign: which cataloged systainers go in each cabinet, how many of each box the shop owns, and sending the job to the cut list. StackDesign sizes every cabinet from its contents. Use when the person invokes /stack-cabinet or asks about Systainers, a Systainer cabinet or wall, their Systainer inventory, or sends a photo of their Systainer stack."
---

# A StackDesign cabinet

StackDesign sizes every cabinet from what goes in it. You choose the boxes and their order; its engine works out the cabinet height, the tray positions and whether the stack fits. You never send a dimension.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `get_project`, `stack_get_stack_state`, `stack_search_catalog`, `cabdesign_proposal_status`
- Cabinets: `stack_propose_cabinet`, `stack_add_cabinet`, `stack_add_boxes_to_cabinet`, `stack_remove_cabinet`, `stack_place_systainers`
- Suggestions on the StackDesign page: `stack_accept_proposal`, `stack_discard_proposal`
- Inventory: `stack_set_inventory_qty`, `stack_propose_inventory`
- The cut list: `stack_send_to_cut_list`

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What StackDesign enforces

- A box is named by its catalog code. Never guess a code: it comes from the catalog, the saved job, the box's own label, or the person.
- A cabinet has no size of its own; the engine sizes it from the boxes in it.
- A reading taken from a photo is a suggested inventory (`stack_propose_inventory`), with only the boxes whose label you actually read; anything you could not read is a question to the person. A number the person tells you directly is `stack_set_inventory_qty`.
- `stack_send_to_cut_list` refuses while any suggestion is still waiting to be accepted; a cut list is never built from a guess. Pass its words on.

## Steps

### 1. Read the job

Find the StackDesign job with `list_projects` and confirm which one. Try `stack_get_stack_state` once. From outside CabDesign it may answer that the open job cannot be seen and to read the saved job with `get_project`: do that, following `next_cursor`, and keep the cabinets, the boxes in each (by code) and the shop's counts.

### 2. Turn the person's words into codes

Try `stack_search_catalog` once with their words ("my track saw case"). If it answers that it cannot be read from here, use the codes already in the saved job, or ask the person for the code printed on the box's label. Two codes that could fit: ask which.

### 3. Ask for the change

- **A whole cabinet** (boxes in order): `stack_propose_cabinet` with the boxes and a one-line summary. On their Yes in CabDesign it lands as a suggestion on the StackDesign page, where they accept it or throw it away. Call `stack_accept_proposal` only when the person tells you yes to that suggestion, and `stack_discard_proposal` when they say no.
- **An empty cabinet, then boxes**: `stack_add_cabinet`, and after it reads `applied`, `stack_add_boxes_to_cabinet` with its `cabinet_id` from the saved job.
- **Let StackDesign fill cabinets with what the shop owns**: `stack_place_systainers`. Report what it did; the arrangement is StackDesign's.
- **Remove a cabinet** and everything in it: `stack_remove_cabinet`, naming the cabinet.

Say "waiting for your Yes in CabDesign" and end the turn. When they say they answered, `cabdesign_proposal_status` once, then read the saved job again with `get_project`.

### 4. The cut list

When no suggestion is waiting and the person asks, `stack_send_to_cut_list`. Then the `cut-list` skill reports it.

## Done

One sentence: each cabinet and what is in it, as the saved job reads. Offer one next job.
