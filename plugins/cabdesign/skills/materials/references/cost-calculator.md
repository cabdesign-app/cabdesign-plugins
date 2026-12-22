# Materials cost calculator (reference of the `materials` skill)

When to read this file: Price a quantity of one material from the person's CabDesign library the way the Materials Cost Calculator on the Tools menu does: what so many sheets of a board cost, what a list of parts cut from hardwood costs (by the piece, the linear foot or the board foot), or what so much edgebanding off a roll costs. CabDesign works the cost out from the row's own price, with its waste, markup and tax, so you quote the number it gives and never multiply a price yourself. It reads and changes nothing. Use when the person asks what some boards, a hardwood order or an amount of edgebanding would cost, or what a material costs for a quantity.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |
| `materials_cost_calculator` | `find_tools` with `materials_cost_calculator`, then `run_read` |

## Tools

Call only these CabDesign tools:

- Reading: `materials_get_materials_state`, `materials_cost_calculator`

## House rules

The house rules in SKILL.md apply. Nothing here is a change, so there is no Undo.

## What CabDesign does with it

- **The row's own price decides the usage.** A sheet good is priced per sheet and takes `sheets`. A hardwood priced per piece, per linear foot or per board foot takes `parts`, each with `length_mm` and `quantity`, and `width_mm` and `thickness_mm` when the person gave them (left out, the board's own width is used). Edgebanding on a roll takes `banded_length_mm`, the total length applied.
- **Every length goes in millimeters.** Convert what the person says exactly (an inch is 25.4 mm). Say the answer back in their unit.
- **The answer** gives `cost` in dollars, the `pricing_mode` it used and its `basis`. A `cost` of null comes with the reason (the row has no price, or the usage does not fit it): say that reason in plain words and where the price is set (the Materials Library), and never put a number in its place.
- **A kerf** is the calculator's own unless the person gives one (`kerf_mm`).
- **The price is the shop's.** Never suggest a price for a row that has none.

## Steps

### 1. Find the row

Call `materials_get_materials_state` and match the person's words to one row by its name. Two rows that could fit, or none: ask which, naming the real ones. Never guess an id.

### 2. Ask only for the usage the row's price needs

When the person gave a quantity, use it. When they gave none, ask once for the one thing the row's price measures: how many sheets, which parts and how many of each, or how much edgebanding. A usage the row does not measure (parts for a sheet good) is refused with the one it needs: pass that on and ask for it.

### 3. Read the cost once

Call `materials_cost_calculator` with `material_id` and that usage. Say the `cost` exactly as the answer gives it, with the quantity it is for. A second quantity is a second call, not a sum: never add two costs up yourself, and never scale one by a number.

## Done

One sentence: the quantity of the material and its cost as the calculator gave it, or the reason there is none. Offer one next task, such as adding the board to a project.
