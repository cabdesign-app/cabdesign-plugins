---
name: cnc-pack
description: "Prepare the CNC shop pack for a CabDesign cut list: one zip with a layered DXF for every sheet and part, the parts list, the hole list and a README, for the shop that owns the CNC machine to bring into its own CAM software. Use when the person invokes /cnc-pack or asks for CNC files, DXF files, the shop pack, drilling or hole files, or files for a CNC shop."
---

# The CNC shop pack

Have CabDesign save the shop pack for the current layout to the person's computer, and tell them what is in it.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `get_project`, `cabdesign_proposal_status`
- Changing: `cutlist_generate_layout`, `cutlist_download_cnc_pack`

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What the pack is

- One zip: a layered DXF for every sheet and every part, the parts list (CSV), the hole list (`holes.csv`) and a README.
- It is for the shop that owns the CNC machine, to bring into its own CAM software. It is not a program for one machine; never call it one.
- Every part is drawn from the face that is drilled, and that face goes up: sides from the inside, doors from the back, left and right parts already the right way round.
- The 32 mm holes, the hinge cups and the hinge plate screws are drawn. A hole with no depth set is on its own `_ZNOTSET` layer, never guessed: tell the person to check that layer with their CNC shop before anything is cut.
- Saving the pack changes nothing in the project.

## Steps

### 1. Find the cut list

The pack is made from a cut list's current layout. If this conversation has not sent the design to the cut list, run the `cut-list` skill first. Otherwise find the cut list project with `list_projects` and confirm with the person which one.

### 2. Make sure the layout is current

The layout is on the Cut List page and cannot be read from outside CabDesign. Ask the person once whether the layout there is current: generated after the last change to the design, its parts, Sheet Stock or Layout Options. When they say no or are not sure, send `cutlist_generate_layout` first, say "waiting for your Yes in CabDesign" and end the turn. When they say they answered, `cabdesign_proposal_status` once, and go on when it reads `applied`.

### 3. Ask for the pack

Call `cutlist_download_cnc_pack`. Tell the person to answer it in CabDesign with the project's Cut List page open: on their Yes, CabDesign saves the zip to their computer. End the turn.

### 4. Confirm

When they say they answered, `cabdesign_proposal_status` once. On `applied`, say in one or two sentences that the zip was saved to their computer, what is in it, and to check the `_ZNOTSET` layer if it has anything on it. On `failed`, say which step stopped and why, with one next action.

## Done

Offer one next job: the Designer's estimate (`quote`).
