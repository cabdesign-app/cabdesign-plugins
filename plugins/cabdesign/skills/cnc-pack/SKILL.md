---
name: cnc-pack
description: "Prepare the CNC shop pack for a CabDesign cut list: one zip with a layered DXF for every sheet and part, an SVG of every sheet, the parts, holes and labels lists and a README, for the shop that owns the CNC machine to bring into its own CAM software. Also say which button on the Cut List page prints the cut list, the part labels, the offcut labels or the sheet diagrams, or saves the DXF, SVG or CSV exports, since no tool does those from here yet. Use when the person invokes /cnc-pack or asks for CNC files, DXF or SVG files, the shop pack, drilling or hole files, files for a CNC shop, the cut list as a CSV file, or to print the cut list, its labels or the sheets."
---

# The CNC shop pack, the prints and the exports

Have CabDesign save the shop pack for the current layout to the person's computer, and tell them what is in it. For a print or any other file from the Cut List page, tell them which button does it.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `cabdesign_proposal_status`
- Changing: `cutlist_generate_layout`, `cutlist_download_cnc_pack`

Both changing tools work on the cut list project that is open on the Cut List page when the person answers, so they take no id.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What the pack is

- One zip: a layered DXF for every sheet and every part, an SVG of every sheet, three CSV lists (the parts in `parts.csv`, the holes in `holes.csv`, one row per piece for stickers in `labels.csv`) and a README.
- It is for the shop that owns the CNC machine, to bring into its own CAM software. It is not a program for one machine; never call it one.
- Every part is drawn from the face that is drilled, and that face goes up: sides from the inside, doors from the back, left and right parts already the right way round.
- The 32 mm holes, the hinge cups and the hinge plate screws are drawn. A hole with no depth set is on its own `_ZNOTSET` layer, never guessed: tell the person to check that layer with their CNC shop before anything is cut.
- Saving the pack changes nothing in the project.

## Steps: the shop pack

### 1. Find the cut list

The pack is made from the layout on the Cut List page. When the design was never sent to the cut list, run the `cut-list` skill first. When the person named the cut list project, use that one. Otherwise `list_projects` lists their designs: ask once which one.

### 2. Make sure the layout is current

The layout is on the Cut List page and cannot be read from outside CabDesign. It is current when it was generated after the last change to the design, the parts, the Sheet Stock or the Layout Options.

- The person already said it is current: go on to step 3.
- They said something changed since, or they say no or are not sure when you ask once: send `cutlist_generate_layout` first. If the sheets carry hand moves, the new layout replaces them, and CabDesign's card says so. Say "waiting for your Yes in CabDesign" on the Cut List page and end the turn. Do not ask for the pack in the same turn.

When they say they answered, `cabdesign_proposal_status` once, and go on when it reads `applied`.

### 3. Ask for the pack

Call `cutlist_download_cnc_pack`. Tell the person to answer it in CabDesign with the project open on the Cut List page (the request's link opens that page): on their Yes, CabDesign saves the zip to their computer. Say "waiting for your Yes in CabDesign" and end the turn.

### 4. Confirm

When they say they answered, `cabdesign_proposal_status` once. On `applied`, say in one or two sentences that the zip was saved to their computer, what is in it, and to check the `_ZNOTSET` layer if it has anything on it. On `failed`, say which step stopped and why, with one next action.

## Prints and the other exports: not done from here yet

No tool prints from the Cut List page or saves its DXF, SVG or CSV exports yet. Send no request for them. Say so in one sentence and name the button on the Cut List page:

| The person wants | Where they do it on the Cut List page |
| --- | --- |
| The cut list on paper | Cut List tab, Print, then Print all, or Print selected for only the parts ticked In layout. The same menu turns on the Cut, Edgebanded and Done boxes, the joinery and a compact page. |
| A sticker label for every part | Cut List tab, Print, Print labels; or the Sheet Layout tab's Result bar, Print Labels. Both print on the shop's own label template. |
| A sticker for every usable offcut | Sheet Layout tab, Result bar, Print Offcut Labels. |
| The sheet diagrams on paper | Sheet Layout tab, Result bar, Print Layouts: each sheet on its own page. |
| A DXF or SVG drawing of the nested sheets | Sheet Layout tab, Result bar, DXF or SVG. |
| The cut list as a CSV file | Cut List tab, CSV. Beside it, Spreadsheet import saves the columns other cabinet programs and spreadsheets read, and Cut station list saves one row per cut, longest first, in mm and inches. |

The Result bar shows once a layout is generated. When the person wants the sheet drawings as files, say once that the shop pack holds a DXF and an SVG of every sheet too, and send `cutlist_download_cnc_pack` only when they ask for the pack. To have the parts list read out here instead of saved as a file, use the `cut-list` skill.

## Done

Offer one next job: the Designer's estimate (`quote`).
