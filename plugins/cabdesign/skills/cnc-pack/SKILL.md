---
name: cnc-pack
description: "Prepare the CNC shop pack for a CabDesign cut list: one zip with a layered DXF for every sheet and part, an SVG of every sheet, the parts, holes and labels lists and a README, for the shop that owns the CNC machine to bring into its own CAM software. Also print the cut list, the part labels, the offcut labels or the sheet diagrams from the Cut List page, and save the DXF, SVG or CSV export of the layout, each as a request the person approves on the Cut List page. Use when the person invokes /cnc-pack or asks for CNC files, DXF or SVG files, the shop pack, drilling or hole files, files for a CNC shop, the cut list as a CSV file, or to print the cut list, its labels or the sheets."
---

# The CNC shop pack, the prints and the exports

Have CabDesign save the shop pack for the current layout to the person's computer, and tell them what is in it. For a print, or a DXF, SVG or CSV file, send the request that does what the Cut List page's own button does. The person says yes on the Cut List page.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `cabdesign_proposal_status`
- Changing: `cutlist_generate_layout`, `cutlist_download_cnc_pack`, `cutlist_download_exports`, `cutlist_print`

Every one of the four takes `id`: the saved cut list project's id from `list_projects`, the row whose `module` is `cut-list-project`. Never send a Designer design's id there. The Cut List page opens that project when the person answers.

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

The pack is made from the layout on the Cut List page. Call `list_projects` and take the row whose `module` is `cut-list-project` and whose `title` is the name the person gave. A Designer design and its cut list are two rows and often share a name: use the cut list's row. When two cut list rows fit, ask once which, naming each with the day it last changed. When none fits, the design was never sent to the cut list: run the `cut-list` skill first.

### 2. Make sure the layout is current

The layout the person has open on the Cut List page is the one the pack is made from, and whether it is current cannot be read from here. It is current when it was generated after the last change to the design, the parts, the Sheet Stock or the Layout Options.

- The person already said it is current: go on to step 3.
- They said something changed since, or they say no or are not sure when you ask once: send `cutlist_generate_layout` with the `id` first. If the sheets carry hand moves, the new layout replaces them, and CabDesign's card says so. Say "waiting for your Yes in CabDesign" on the Cut List page and end the turn. Do not ask for the pack in the same turn.

When they say they answered, `cabdesign_proposal_status` once, and go on when it reads `applied`.

### 3. Ask for the pack

Call `cutlist_download_cnc_pack` with the `id`. Tell the person to answer it in CabDesign with the project open on the Cut List page (the request's link opens that page): on their Yes, CabDesign saves the zip to their computer. Say "waiting for your Yes in CabDesign" and end the turn.

### 4. Confirm

When they say they answered, `cabdesign_proposal_status` once. On `applied`, say in one or two sentences that the zip was saved to their computer, what is in it, and to check the `_ZNOTSET` layer if it has anything on it. On `failed`, say which step stopped and why, with one next action.

## Steps: prints and the other exports

A print and an export change nothing in the project. Each is a request: on the person's Yes, the Cut List page opens its print view, or saves the file to their computer.

### 1. Find the cut list

As step 1 above, for the `id`.

### 2. Pick the request

| The person wants | Send |
| --- | --- |
| The cut list on paper | `cutlist_print` with `what` `cut_list` |
| A sticker label for every part | `cutlist_print` with `what` `labels` |
| A sticker for every usable offcut | `cutlist_print` with `what` `offcut_labels` |
| The sheet diagrams on paper, each sheet on its own page | `cutlist_print` with `what` `layouts` |
| A DXF drawing of the nested sheets | `cutlist_download_exports` with `format` `dxf` |
| An SVG drawing of the nested sheets | `cutlist_download_exports` with `format` `svg` |
| The cut list as a CSV file | `cutlist_download_exports` with `format` `csv` |

- **The DXF and the SVG** are made from the layout, so it has to be current: ask as in step 2 of the shop pack, and send `cutlist_generate_layout` first when it is not. The CSV is the Cut List tab's own and needs no layout.
- **A print that needs a layout** (the sheet diagrams do): when there is none, CabDesign answers in the page's own words. Pass them on, and offer to lay out the sheets (`cut-list`).
- **One request for each thing**, sent together in one reply when the person wants several ("the DXF and the SVG"), and say how many are waiting. The shop pack holds a DXF and an SVG of every sheet too: say so once when the person wants the sheet drawings, and send `cutlist_download_cnc_pack` only when they ask for the pack.

### 3. Wait for the Yes

Say "waiting for your Yes in CabDesign" on the Cut List page, with the `approve_url` the answer carries, and end the turn. When they say they answered, `cabdesign_proposal_status` once for each request. On `applied`, say in one sentence that the print view opened, or that the file was saved to their computer. A refusal says why: pass it on in its words.

## Not done from here

Two things on those prints are the page's own settings, not part of a request. Say so in one sentence and name the place on the Cut List page:

| The person wants | Where they do it on the Cut List page |
| --- | --- |
| Only the parts ticked In layout, or the Cut, Edgebanded and Done boxes, the joinery or a compact page on the cut list print | Cut List tab, Print, in the Print menu |
| The CSV laid out for other cabinet programs or spreadsheets, or one row per cut, longest first, in mm and inches | Cut List tab, Spreadsheet import and Cut station list, beside CSV |

To have the parts list read out here instead of saved as a file, use the `cut-list` skill.

## Done

Offer one next job: the Designer's estimate (`quote`).
