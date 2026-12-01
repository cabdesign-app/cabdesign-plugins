---
name: shop-standards
description: "The shop's CabDesign standards and pricing tables on Shop Details: how high new projects hang uppers, where new StackDesign jobs start, rounding, the countertop kept around a cutout, glue-up loss, label templates, and the shop's pricing tables. Use when the person asks what their shop's standards or defaults are, or to change a default, the rounding, a label, a glue-up or a pricing table."
---

# Shop standards and pricing tables

The shop's own settings on Shop Details: the Company Standards and the pricing tables. Read the reference or the section the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is a request exactly like one from a listed tool: it waits for the person's Yes in CabDesign.

| Tool | How to call it |
| --- | --- |
| `cabdesign_proposal_status` | directly (on your list) |
| `shop_get_shop_state` | `find_tools` with `shop_get_shop_state`, then `run_read` |
| `shop_set_cabinet_defaults` | `find_tools` with `shop_set_cabinet_defaults`, then `run_change` |
| `shop_set_stackdesign_defaults` | `find_tools` with `shop_set_stackdesign_defaults`, then `run_change` |
| `shop_set_rounding` | `find_tools` with `shop_set_rounding`, then `run_change` |
| `shop_set_countertop_standards` | `find_tools` with `shop_set_countertop_standards`, then `run_change` |
| `shop_set_glue_ups` | `find_tools` with `shop_set_glue_ups`, then `run_change` |
| `shop_set_label_template` | `find_tools` with `shop_set_label_template`, then `run_change` |
| `shop_get_pricing_tables` | `find_tools` with `shop_get_pricing_tables`, then `run_read` |
| `shop_add_pricing_table` | `find_tools` with `shop_add_pricing_table`, then `run_change` |
| `shop_change_pricing_table` | `find_tools` with `shop_change_pricing_table`, then `run_change` |
| `shop_remove_pricing_table` | `find_tools` with `shop_remove_pricing_table`, then `run_change` |
| `designer_set_project_pricing_method` | `find_tools` with `designer_set_project_pricing_method`, then `run_add` |
| `list_projects` | directly (on your list) |

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## Jobs

| The person wants | Read | The main tools |
| --- | --- | --- |
| The Company Standards: Cabinet Defaults, StackDesign Defaults, Rounding, Countertops, Glue-Ups, Label Templates | [references/company-standards.md](references/company-standards.md) | `shop_get_shop_state`, `shop_set_cabinet_defaults`, `shop_set_stackdesign_defaults`, `shop_set_rounding`, `shop_set_countertop_standards`, `shop_set_glue_ups`, `shop_set_label_template` |
| The shop's pricing tables: read them, add, change or remove one; price a project by a table | Pricing tables, below | `shop_get_pricing_tables`, `shop_add_pricing_table`, `shop_change_pricing_table`, `shop_remove_pricing_table`, `designer_set_project_pricing_method` |

## Pricing tables

1. Read the tables once with `shop_get_pricing_tables` and say what the person asked in the table's own words and figures.
2. Add, change or remove a table only on the person's word, with `shop_add_pricing_table`, `shop_change_pricing_table` or `shop_remove_pricing_table`. Every figure in a table is the shop's: use only the figures the person gives, and never suggest one.
3. To price one project by a table, find the design's `id` with `list_projects` and send `designer_set_project_pricing_method` with the `table_id` the read gave.

## Every job

Each change is a request: say "waiting for your Yes in CabDesign" and end the turn. When the person says they answered, call `cabdesign_proposal_status` once, then read back once. One job's own heights are the `edit-cabinets` skill; the shop's rates, markup and company details are `quote-and-reports`.
