---
name: stack-inventory-report
description: "Say which Systainers the shop owns, how many sit in a cabinet on a wall and how many are free or left over, counted across every StackDesign job together, the way StackDesign's Inventory Report counts them. It only reads and changes nothing. Use when the person invokes /stack-inventory-report or, without naming a job, asks for their inventory report, how many Systainers they own in all, how many are on their walls, which are free, spare, unused or left over, or which are not on any wall yet; and when they ask to print, save or download that report. When they name one job, or want a count changed, use stack-cabinet."
---

# The Systainer inventory report

What the shop owns of each Systainer, how many of them sit in a cabinet on a wall across every StackDesign job, and how many are still free: the numbers the Inventory Report page in StackDesign shows. This job only reads. Nothing here files a request, so nothing waits for a Yes.

## Tools

Call only this CabDesign tool:

- Reading: `stack_get_stack_state`

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## Where the numbers come from

- **Owned** is `owned_systainers` in a job's read: each catalog `code` with its `qty_owned`, `model_name` and `footprint`. The shop owns its boxes once, not per job, so every job's read gives the same owned counts. Only boxes with a count above zero are listed, the same as on the report.
- **On a wall** is every box in `lower_cabinets` and `upper_cabinets` of every StackDesign job. One job's read holds the cabinets of all its walls.
- **Free** is owned less on a wall, and never below zero: when more are on walls than the shop owns, free is 0, as the report shows it. The free total is each model's free added up.
- A read opens the job as it was last saved. A suggestion still waiting in an open StackDesign tab is not on a wall yet and is not counted, the same as on the report.
- `footprint` is the size letter (M, L, XXL). A height comes as `height_mm`: say it in the job's `unit`.

## Steps

### 1. Read the newest job

Call `stack_get_stack_state` with no `id`; it reads the person's newest StackDesign job. Keep `owned_systainers`, the `code` of every box in every cabinet of `lower_cabinets` and `upper_cabinets`, the `unit`, and `page.projects`: every StackDesign job by `id` and `title`, with `open: true` on the one just read.

If it answers that there is no saved StackDesign job yet, say so: nothing is on a wall, and what the shop owns is on the Inventory Report page (see below), because no tool reads the owned counts without a job.

### 2. Read every other job

For each job in `page.projects` that is not `open`, call `stack_get_stack_state` with its `id` and count its boxes the same way. Read each job once. A job that does not read after two tries: name it, and say its boxes are not in the count.

### 3. Count

For each code in `owned_systainers`:

- Owned: its `qty_owned`.
- On a wall: how many times that code is a box in a cabinet, across every job.
- Free: owned less on a wall, or 0 when that would go below zero.

Then the totals: how many models, owned, on a wall and free.

When a code sits on walls more times than the shop owns it, or the shop owns none of a code that is on a wall, say it in one line ("2 M237 are on your walls and you own 1"). Changing the owned count is the `stack-cabinet` job.

### 4. Answer what they asked

Name each box the way StackDesign does, its model name and its code: "Systainer³ M 137 (M137): 6 owned, 3 on a wall, 3 free."

- **How many do I own, or how many are free:** the totals in one sentence.
- **Which are free, or not in any cabinet yet:** only the models whose free is above zero.
- **One model:** its owned, on a wall and free.
- **The whole report:** one line per model, in the order the read lists them, then the totals.

## Needs CabDesign: no tool yet

- **Print it, save it as a PDF, or download it** to a spreadsheet or a text file: no tool does that from here. Tell the person to open Inventory Report in StackDesign (the left menu, under Library, or https://studio.stackdesign.app/inventory-report) and use Print Or Save As PDF, Download CSV or Download Text.
- **The report as StackDesign counts it:** the page's own count is not read over this connection yet, so this job adds up each job's read. If a number here and the page disagree, the Inventory Report page is the one to trust.
- **Change how many the shop owns:** this report never changes a count. Use the `stack-cabinet` job, which sends the change as a request the person says Yes to on the StackDesign planner, or change it in the Inventory panel on the StackDesign planner.

## Done

One sentence with what they asked for, as counted. Offer one next job: put the free boxes into cabinets with `stack-cabinet`, or print the report on the Inventory Report page.
