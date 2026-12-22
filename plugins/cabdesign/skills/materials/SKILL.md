---
name: materials
description: "CabDesign materials and the library: a project's boards, edgebanding and grain, another project's materials, a board the library lacks, a supplier price list, backing up materials, what a quantity costs, Shop Sheet Stock, Shop Edgebanding, laminated panels, finish collections, the shared catalog (copy, offer, withdraw an offer). Use when the person names a material, sheet, edgebanding or price list."
---

# Materials and the library

What a project is made of, the shop's material library, the sheets and offcuts the cut list cuts from, laminated panels, and the shared CabDesign catalog. Each task below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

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
| `designer_find_material` | `find_tools` with `designer_find_material`, then `run_read` |
| `designer_set_project_default_material` | `find_tools` with `designer_set_project_default_material`, then `run_add` |
| `designer_copy_project_materials` | `find_tools` with `designer_copy_project_materials`, then `run_change` |
| `designer_add_material` | `find_tools` with `designer_add_material`, then `run_add` |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |
| `materials_update_material` | `find_tools` with `materials_update_material`, then `run_change` |
| `materials_delete_material` | `find_tools` with `materials_delete_material`, then `run_change` |
| `materials_duplicate_material` | `find_tools` with `materials_duplicate_material`, then `run_change` |
| `materials_export_materials_csv` | `find_tools` with `materials_export_materials_csv`, then `run_add` |
| `list_projects` | directly (on your list) |
| `cutlist_get_stock` | `find_tools` with `cutlist_get_stock`, then `run_read` |
| `cutlist_add_stock` | `find_tools` with `cutlist_add_stock`, then `run_change` |
| `cutlist_add_remnant` | `find_tools` with `cutlist_add_remnant`, then `run_change` |
| `materials_build_laminated_panel` | `find_tools` with `materials_build_laminated_panel`, then `run_change` |
| `materials_add_material` | `find_tools` with `materials_add_material`, then `run_change` |
| `designer_set_applied_panels` | `find_tools` with `designer_set_applied_panels`, then `run_add` |
| `materials_cost_calculator` | `find_tools` with `materials_cost_calculator`, then `run_read` |
| `shop_save_finish_collection` | `find_tools` with `shop_save_finish_collection`, then `run_change` |
| `designer_set_finishes` | `find_tools` with `designer_set_finishes`, then `run_add` |
| `catalog_search_catalog` | `find_tools` with `catalog_search_catalog`, then `run_read` |
| `catalog_get_catalog_product` | `find_tools` with `catalog_get_catalog_product`, then `run_read` |
| `catalog_add_catalog_product` | `find_tools` with `catalog_add_catalog_product`, then `run_change` |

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
| A project's board for each part, its edgebanding and banded edges, the grain, another project's materials copied onto this one, a board or edgebanding the library lacks, one or two boards from a supplier quote | [references/set-materials.md](references/set-materials.md) | `designer_get_design_state`, `designer_find_material`, `designer_set_project_default_material`, `designer_copy_project_materials`, `designer_add_material`, `materials_get_materials_state`, `materials_add_batch` |
| A whole supplier price list or several quotes into the library, priced by collection, group or tier; TFL, melamine, HPL or edgebanding pricing | [references/import-supplier-pricing.md](references/import-supplier-pricing.md) | `materials_get_materials_state`, `materials_add_batch` |
| Delete or copy a material, delete a swatch picture, set the parts a material may build and its own markup or tax, save the library as CSV or JSON, bring a JSON backup back in | [references/manage-library.md](references/manage-library.md) | `materials_get_materials_state`, `materials_update_material`, `materials_delete_material`, `materials_duplicate_material`, `materials_export_materials_csv` |
| Shop Sheet Stock and Shop Edgebanding: what is stocked, add sheets or offcuts, change or remove a row | [references/sheet-stock.md](references/sheet-stock.md) | `list_projects`, `cutlist_get_stock`, `cutlist_add_stock`, `cutlist_add_remnant` |
| Laminated panels: build one from a face, a core and a back; face sheets and cores, a panel with known thickness and price, a thick end glued up from boards | [references/laminated-panel.md](references/laminated-panel.md) | `materials_get_materials_state`, `materials_build_laminated_panel`, `materials_add_material`, `designer_set_applied_panels` |
| What a quantity of one library material costs: so many sheets, a list of parts by the piece, linear foot or board foot, or an amount of edgebanding off a roll | [references/cost-calculator.md](references/cost-calculator.md) | `materials_get_materials_state`, `materials_cost_calculator` |
| The finish the client sees in 3D (boxes, doors and drawer fronts, interiors) and finish collections or paint colors: make or change a collection; pick a project's finishes | [references/finishes.md](references/finishes.md) | `shop_save_finish_collection`, `designer_set_finishes` |
| The shared CabDesign catalog: find a manufacturer's board, edgebanding or hardware, copy it into the library, offer or correct a product, take an offer back | [references/shared-catalog.md](references/shared-catalog.md) | `catalog_search_catalog`, `catalog_get_catalog_product`, `catalog_add_catalog_product` |

## Every task

1. Read before any change: the library with `materials_get_materials_state`, a project's materials with `designer_get_design_state` (its `id` from `list_projects`), as the reference says. A cabinet row that lacks a field takes it from `cabinet_usual[<its type>]` (`null` in the row: no such field), and while `next_cursor` is not null the read goes on with `cursor` set to it.
2. Name new rows the way the person's own rows are named, and check the library for duplicates first.
3. Make the change the reference names, and say what the answer says was made, in the person's unit.
4. Check the answer's `changes` or `result` (a project's materials) or its rows (the library) against what was asked, and read back once with the read you started from only when the answer does not show it.

An appliance, sink or faucet from the catalog is the `design-room` skill; laying out the sheets is `cut-list`; a hardware part in the Hardware Library is `hardware`.
