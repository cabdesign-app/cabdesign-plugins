---
name: materials
description: "CabDesign materials and the library: the board for each part of a job, edgebanding, grain, a board the library lacks, a supplier price list or quote into the library, deleting, copying or backing up materials, Shop Sheet Stock and offcuts, laminated (HPL, veneer) panels, and the shared catalog of maker products. Use when the person names a material, board, sheet, edgebanding, swatch or price list."
---

# Materials and the library

What a job is made of, the shop's material library, the sheets and offcuts the cut list cuts from, laminated panels, and the shared CabDesign catalog. Each job below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is a request exactly like one from a listed tool: it waits for the person's Yes in CabDesign.

| Tool | How to call it |
| --- | --- |
| `cabdesign_proposal_status` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_find_material` | `find_tools` with `designer_find_material`, then `run_read` |
| `designer_set_project_default_material` | `find_tools` with `designer_set_project_default_material`, then `run_add` |
| `designer_add_material` | `find_tools` with `designer_add_material`, then `run_add` |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |
| `materials_propose_batch` | `find_tools` with `materials_propose_batch`, then `run_change` |
| `materials_delete_material` | `find_tools` with `materials_delete_material`, then `run_change` |
| `materials_duplicate_material` | `find_tools` with `materials_duplicate_material`, then `run_change` |
| `materials_export_materials_csv` | `find_tools` with `materials_export_materials_csv`, then `run_add` |
| `list_projects` | directly (on your list) |
| `cutlist_get_stock` | `find_tools` with `cutlist_get_stock`, then `run_read` |
| `cutlist_add_stock` | `find_tools` with `cutlist_add_stock`, then `run_change` |
| `cutlist_add_remnant` | `find_tools` with `cutlist_add_remnant`, then `run_change` |
| `materials_add_material` | `find_tools` with `materials_add_material`, then `run_change` |
| `designer_set_applied_panels` | `find_tools` with `designer_set_applied_panels`, then `run_add` |
| `catalog_search_catalog` | `find_tools` with `catalog_search_catalog`, then `run_read` |
| `catalog_get_catalog_product` | `find_tools` with `catalog_get_catalog_product`, then `run_read` |
| `catalog_add_catalog_product` | `find_tools` with `catalog_add_catalog_product`, then `run_change` |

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
| A job's board for each part, its edgebanding and banded edges, the grain, a board or edgebanding the library lacks, one or two boards from a supplier quote | [references/set-materials.md](references/set-materials.md) | `designer_get_design_state`, `designer_find_material`, `designer_set_project_default_material`, `designer_add_material`, `materials_get_materials_state`, `materials_propose_batch` |
| A whole supplier price list or several quotes into the library, priced by collection, group or tier; TFL, melamine, HPL or edgebanding pricing | [references/import-supplier-pricing.md](references/import-supplier-pricing.md) | `materials_get_materials_state`, `materials_propose_batch` |
| Delete or copy a material, delete a swatch picture, save the library as CSV or JSON, bring a JSON backup back in | [references/manage-library.md](references/manage-library.md) | `materials_get_materials_state`, `materials_delete_material`, `materials_duplicate_material`, `materials_export_materials_csv` |
| Shop Sheet Stock and Shop Edgebanding: what is stocked, add sheets or offcuts, change or remove a row | [references/sheet-stock.md](references/sheet-stock.md) | `list_projects`, `cutlist_get_stock`, `cutlist_add_stock`, `cutlist_add_remnant` |
| Laminated panels: face sheets and cores, a panel with known thickness and price, a thick end glued up from boards | [references/laminated-panel.md](references/laminated-panel.md) | `materials_get_materials_state`, `materials_add_material`, `designer_set_applied_panels` |
| The shared CabDesign catalog: find a maker's board, edgebanding or hardware, copy it into the library, offer or correct a product, take an offer back | [references/shared-catalog.md](references/shared-catalog.md) | `catalog_search_catalog`, `catalog_get_catalog_product`, `catalog_add_catalog_product` |

## Every job

1. Read before any change: the library with `materials_get_materials_state`, a job's materials with `designer_get_design_state` (its `id` from `list_projects`), as the reference says.
2. Name new rows the way the person's own rows are named, and check the library for duplicates first.
3. Send the request the reference names, say "waiting for your Yes in CabDesign" and end the turn.
4. When the person says they answered, call `cabdesign_proposal_status` once, then read back once with the read you started from.

An appliance, sink or faucet from the catalog is the `design-room` skill; laying out the sheets is `cut-list`; a hardware part in the Hardware Library is `hardware`.
