---
name: shop-standards
description: "The shop's CabDesign standards on Shop Details and its pricing tables in Pricing, read or changed: units, upper height, StackDesign start values, rounding, countertop cutout, glue-up loss, label templates, how the shop drills, pricing tables, pricing a project by a table. Use for a shop standard, default, unit, rounding, label, glue-up or pricing table, or to price a project with one."
---

# Shop standards and pricing tables

The shop's own settings: the Company Standards on Shop Details, and the pricing tables in Pricing, Your Pricing. Prices, labor hours and the words on quotes are in Pricing, never on Shop Details. Read the reference or the section the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is made at once, exactly like one from a listed tool.

| Tool | How to call it |
| --- | --- |
| `designer_new_project` | `find_tools` with `designer_new_project`, then `run_change` |
| `cabdesign_run_steps` | directly (on your list) |
| `materials_add_batch` | `find_tools` with `materials_add_batch`, then `run_add` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `cabdesign_list_changes` | `find_tools` with `cabdesign_list_changes`, then `run_read` |
| `designer_restore_version` | `find_tools` with `designer_restore_version`, then `run_add` |
| `designer_get_design_state` | directly (on your list) |
| `shop_get_shop_state` | `find_tools` with `shop_get_shop_state`, then `run_read` |
| `shop_set_cabinet_defaults` | `find_tools` with `shop_set_cabinet_defaults`, then `run_change` |
| `shop_set_stackdesign_defaults` | `find_tools` with `shop_set_stackdesign_defaults`, then `run_change` |
| `shop_set_units` | `find_tools` with `shop_set_units`, then `run_change` |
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
| `designer_set_cabinet_field` | directly (on your list) |

## House rules

- **A change is made at once.** Every CabDesign tool that changes something makes the change in the person's account in the same call. There is no request to approve and no Yes to wait for in CabDesign, so never ask the person to approve or press Yes there. The answer reads `applied` with a `change_id`, each step's note and the ids it made: say what was made from it. An open CabDesign page shows the change within seconds.
- **Name what went.** A change that removes something (a wall and its cabinets, a project, a library row) happens the moment you call it, with no Yes step, like every change here. Send it, and in the same reply name what went and what went with it, and say Undo puts it back.
- **Read it back.** Before the next change, check what the answer shows against what was asked: for a Designer change its `changes` (only what moved: each touched row with its changed `fields`, and what was added or removed; send `return` `full` with the change only when you need the whole design in `result`; a call that began with `designer_new_project` leaves the new project's own settings out of `changes`, as its `result_note` says), for another project its `result` (the project as it stands now), or, for a library, the shop or a sent item, the `rows` it wrote and each step's `note`. Make one read only when the answer shows none of these. Fix only what differs. Pass on every line of `warnings`.
- **One task, one call.** Two or more changes of one page (the Designer, the cut list, StackDesign, hardware, the shop or materials) go as one `cabdesign_run_steps` call (a set of materials as one `materials_add_batch`) with a new random `idempotency_key`: all of it is made, or none. Its `id`, `project_id` and `room_id` go once at the top, never inside a step. A quote, a catalog offer and feedback are single calls, never steps of one. Send a call that got no answer again with the same key; a changed call takes a new key.
- **Undo is one call.** When the person wants a change back, call `cabdesign_undo_change` with its `change_id` (`cabdesign_list_changes` lists what you changed). When it answers `changed_since`, say the work was edited since and name the saved version it gives, which `designer_restore_version` brings back for a Designer project (a StackDesign project's version comes back on its Versions button).
- **A failed call changed nothing.** An answer with `status` `failed` and `written` false wrote nothing: say its `error.message` in plain words and fix that one thing. Send the same call again only when `retryable` is true, after `retry_after_seconds` when given. Never send an argument named confirm, approve or yes.
- **New work goes in a new project.** To build something new (a new kitchen or room), make `designer_new_project` the first step of the same `cabdesign_run_steps` call as the build, not a call of its own before it. Any other Designer change names its project with `project_id` (`designer_get_design_state` gives it), never the one open on screen: with none it is refused and nothing is written.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A Designer change may leave `id` out: CabDesign then uses the person's one design (and makes the first when there is none); with two or more it refuses and lists them, so ask which. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. A change answers in the same call.
- **Short replies.** Reply in one or two sentences and offer one next task at a time.

## Tasks

| The person wants | Read | The main tools |
| --- | --- | --- |
| The Company Standards: Cabinet Defaults, StackDesign Defaults, the unit sizes show in, Rounding, Countertops, Glue-Ups, Label Templates, how the shop drills (screws, measuring edges, jigs) | [references/company-standards.md](references/company-standards.md) | `shop_get_shop_state`, `shop_set_cabinet_defaults`, `shop_set_stackdesign_defaults`, `shop_set_units`, `shop_set_rounding`, `shop_set_countertop_standards`, `shop_set_glue_ups`, `shop_set_label_template`, `cabdesign_run_steps` |
| The shop's pricing tables: read them, add, change or remove one; price a project by a table | Pricing tables, below | `shop_get_pricing_tables`, `shop_add_pricing_table`, `shop_change_pricing_table`, `shop_remove_pricing_table`, `designer_set_project_pricing_method`, `cabdesign_undo_change` |

## Pricing tables

1. Read the tables once with `shop_get_pricing_tables` and say what the person asked in the table's own words and figures.
2. Add, change or remove a table only on the person's word, with `shop_add_pricing_table`, `shop_change_pricing_table` or `shop_remove_pricing_table`. The change is made at once, and a remove goes the moment you call it: name the table in the same reply that removes it. Every figure in a table is the shop's: use only the figures the person gives, and never suggest one. Undo restores the table's previous version.
   A table also keeps the shop's measuring answers, and only the shop picks them: `shop_get_pricing_tables` gives each version's `answers` (`fillers`, `filler_each_amount`, `end_panels`, `corners`, `island`; null is not answered) and says them in `answers.words`. Set one with `shop_change_pricing_table`, only as the person said it: `fillers` `cabinet` (priced at the cabinet price), `each` (a price each, `filler_each_amount` to the cent as said) or `included` (every filler, the top filler too, priced at zero); `end_panels` `included` or `each`; `corners` `both` or `front`; `island` `once` or `both`; `none` clears one, and an answer the person did not give is left as the table has it. A top filler is priced only by Fillers Included or A price each, and a wall panel only by End Panels: until the table answers, the quote and the cabinet pricing report read that part as not priced, with the reason in words. That is the table waiting for the shop's answer, not a fault: ask which answer they want. Each save is the table's next version: a project that follows the table prices by it, and a project that keeps an older version stays on it until it is moved with `designer_set_project_pricing_method` (the table's id and no `keep`) or Priced By in Pricing, This Project; nothing moves a project by itself.
3. To price one project by a table, find the design's `id` with `list_projects` and call `designer_set_project_pricing_method` with the `table_id` the read gave. A project with no pricing table of its own is priced by the shop's way of pricing: its pricing table when the shop prices by one, else its own labor, overhead and markup numbers. `table_id` `""` takes the project's own table off so it follows the shop's way; the answer, and a refusal when the project already follows it, names what prices the project.
4. A project's `pricing_method` (in `designer_get_design_state` and in that change's answer) gives the table's `name` and `charges` when the shop holds it, and `in_shop` false with a `note` when the shop's tables were read and it is not among them (a project that keeps a version is still priced by that saved version; one that follows the table goes back to the shop's own labor, overhead and markup numbers). With only `table_id` and `version` the shop's tables were not read: say nothing about whether the shop holds it. Say the note as given.
5. When the person wants to see or change a table themselves, send them to Pricing, Your Pricing, Your Prices in CabDesign: Edit This Table and New Table are there, and one project's price list is picked in Pricing, Current Project, Change This Project's Prices (the Pricing Method row in the Designer's Project Setup only shows it, with Change In Pricing). Shop Details no longer holds the table editor.
6. A charge with no `applies_to` (All Cabinets in Pricing, Your Prices) is charged on every cabinet and never on an appliance, whatever its method: Per Cabinet, by the foot, by the cubic foot, a finish or a percent. An appliance in the design (a refrigerator, a range, a dishwasher) is there to show the customer the room and to plan its opening; the shop does not sell it, so it adds nothing to the price. A cabinet above or beside an appliance is a cabinet and is charged. A charge set to Base, Wall, Tall or Corner reads as it always did. Never tell the person an All Cabinets charge counts their appliances. An appliance is never counted as a cabinet: a room of three cabinets, a range and a dishwasher is 3 cabinets and 2 appliances, never 5 cabinets.
7. The shop answers Taxed or Not Taxed for each kind of charge once, in Your Pricing, The Words On Your Quote, Sales Tax. A kind it has not answered is Not Set and adds no tax. Never answer for the shop, and never name a rule or a law.
8. A shop can make its own cabinet kinds on Pricing, Your Prices (Add A Cabinet Kind), give one catalog cabinet its own price, and mark several cabinets at once in the Designer with Price As. From here one base, wall or tall cabinet is priced as one of those kinds with `designer_set_cabinet_field` and `pricing_kind`, the kind's key; `""` takes it off, so the cabinet takes its base, wall or tall price again. A kind of another family, or a key the shop does not have, is refused in words that name the shop's kinds: pass them on. Fillers, end panels, appliances and open shelving keep their own price line. The quote's Price step names the kind under Priced From, and one `cabdesign_undo_change` puts the cabinet back. Ask what kinds of cabinet and what project types the shop has before you set prices.

## Every task

Each change is made at once: say what the answer says was made, from what to what in the shop's unit, then check its rows against what was asked, or read back once when it has none. Two or more changes are one `cabdesign_run_steps` call with a new `idempotency_key`. To put a change back, call `cabdesign_undo_change` with its `change_id`. One project's own heights are the `edit-cabinets` skill; the shop's rates, markup and company details are `quote-and-reports`.
