---
name: stack-inventory-report
description: "Say which Systainers the shop owns, how many sit in a cabinet on a wall and how many are free or left over, counted across every StackDesign job together, as StackDesign's Inventory Report counts them. It only reads and changes nothing. Use when the person invokes /stack-inventory-report or, without naming a job, asks for their inventory report, how many Systainers they own in all, how many are on their walls, which are free, spare, unused or left over, or which are not on any wall yet; and when they ask to print, save or download that report. When they name one job, or want a count changed, use stack-cabinet."
---

# The Systainer inventory report

What the shop owns of each Systainer, how many of them sit in a cabinet on a wall across every StackDesign job, and how many are still free: the numbers the Inventory Report page in StackDesign shows. This job only reads. Nothing here files a request, so nothing waits for a Yes.

## Tools

Call only this CabDesign tool:

- Reading: `stack_inventory_get_stack_inventory_state`

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## Where the numbers come from

`stack_inventory_get_stack_inventory_state` answers the report as the Inventory Report page counts it, across every saved StackDesign job. Leave `id` out; it reads the shop's own report. Its answer holds `state.models` and `state.totals`, and `jobs_counted`, how many jobs the count covers.

- Each model in `models`: `brand`, `model` (its name), `code`, `size` (the footprint letter, such as M, L or XXL), `height_mm`, `owned`, `on_walls` and `free`.
- **Owned** is how many the shop owns of that model, once for the whole shop, not per job. Only models with a count above zero are listed, the same as on the report.
- **On a wall** is every box in a cabinet of every job. **Free** is owned less on a wall, and never below zero: when more are on walls than the shop owns, free is 0, as the report shows it.
- `totals`: `models`, `owned`, `on_walls` and `free` across every model.
- A read opens each job as it was last saved. A suggestion still waiting in an open StackDesign tab is not on a wall yet and is not counted, the same as on the report.
- `height_mm` is millimeters with no unit mark. Say a height only when asked, converted exactly (an inch is 25.4 mm), and until you know the shop's unit give inches and millimeters both.

## Steps

### 1. Read the report

Call `stack_inventory_get_stack_inventory_state` once. When `models` is empty and every total is 0, the shop owns no Systainer in the catalog yet: say so, and that the counts are set on the StackDesign planner (the `stack-cabinet` job sends them).

### 2. Say what they asked

Name each box the way StackDesign does, its model name and its code: "Systainer³ M 137 (M137): 6 owned, 3 on a wall, 3 free." Use only the numbers the read gave; never add jobs or boxes up yourself.

- **How many do I own, or how many are free:** the totals in one sentence.
- **Which are free, or not in any cabinet yet:** only the models whose `free` is above zero.
- **One model:** its owned, on a wall and free.
- **The whole report:** one line per model, in the order the read lists them, then the totals.
- **Over the count:** when a model has more `on_walls` than `owned`, say it in one line ("2 M237 are on your walls and you own 1"). Changing the owned count is the `stack-cabinet` job.

Say `jobs_counted` once when the person asks how many jobs it covers.

## Needs CabDesign: no tool yet

- **Print it, save it as a PDF, or download it** to a spreadsheet or a text file: no tool does that from here. Tell the person to open Inventory Report in StackDesign (the left menu, under Library, or https://studio.stackdesign.app/inventory-report) and use Print Or Save As PDF, Download CSV or Download Text.
- **Change how many the shop owns:** this report never changes a count. Use the `stack-cabinet` job, which sends the change as a request the person says Yes to on the StackDesign planner, or change it in the Inventory panel on the StackDesign planner.
- **One job's own cabinets and boxes:** `stack-cabinet` reads a single job.

## Done

One sentence with what they asked for, as the read gave it. Offer one next job: put the free boxes into cabinets with `stack-cabinet`, or print the report on the Inventory Report page.
