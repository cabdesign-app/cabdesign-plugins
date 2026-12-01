# The Systainer inventory report (reference of the `stackdesign` skill)

Formerly the `stack-inventory-report` skill; its command /cabdesign:stack-inventory-report is now /cabdesign:stackdesign. When to read this file: Say which Systainers the shop owns, how many sit in a cabinet on a wall and how many are free or left over, counted across every StackDesign job together, as StackDesign's Inventory Report counts them. It only reads and changes nothing. Use when the person invokes /stack-inventory-report or, without naming a job, asks for their inventory report, how many Systainers they own in all, how many are on their walls, which are free, spare, unused or left over, or which are not on any wall yet; and when they ask to print, save or download that report. When they name one job, or want a count changed, use stack-cabinet.

Other jobs this file names, and where each one is now: `stack-cabinet` is `stackdesign`, references/stack-cabinet.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `stack_inventory_get_stack_inventory_state` | `find_tools` with `stack_inventory_get_stack_inventory_state`, then `run_read` |

What the shop owns of each Systainer, how many of them sit in a cabinet on a wall across every StackDesign job, and how many are still free: the numbers the Inventory Report page in StackDesign shows. This job only reads. Nothing here files a request, so nothing waits for a Yes.

## Tools

Call only this CabDesign tool:

- Reading: `stack_inventory_get_stack_inventory_state`

## House rules

The house rules in SKILL.md apply.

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
