---
name: cut-list
description: "The CabDesign cut list and CNC: send a design to the cut list, lay out the sheets, report the parts, totals, yield, layout cost and what to buy, add or change cut list parts by hand or from a photo of fronts, the CNC shop pack, DXF, SVG and CSV exports, labels and prints. Use when the person asks for a cut list, parts list, buy list, what to buy, sheets, nesting, CNC files, DXF or labels."
---

# The cut list and CNC

From a design to the Cut List Optimizer, its parts, its sheet layout, what to buy, and the files and prints for the shop. Each job below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is a request exactly like one from a listed tool: it waits for the person's Yes in CabDesign.

| Tool | How to call it |
| --- | --- |
| `cabdesign_proposal_status` | directly (on your list) |
| `outputs_get_buy_list` | `find_tools` with `outputs_get_buy_list`, then `run_read` |
| `designer_get_cut_list_summary` | directly (on your list) |
| `designer_get_parts` | directly (on your list) |
| `designer_send_to_cut_list` | `find_tools` with `designer_send_to_cut_list`, then `run_change` |
| `cutlist_generate_layout` | `find_tools` with `cutlist_generate_layout`, then `run_change` |
| `cutlist_get_cutlist_state` | `find_tools` with `cutlist_get_cutlist_state`, then `run_read` |
| `cutlist_get_cost_report` | `find_tools` with `cutlist_get_cost_report`, then `run_read` |
| `cutlist_get_parts` | `find_tools` with `cutlist_get_parts`, then `run_read` |
| `cutlist_add_parts` | `find_tools` with `cutlist_add_parts`, then `run_change` |
| `cutlist_edit_part` | `find_tools` with `cutlist_edit_part`, then `run_change` |
| `cutlist_bulk_edit_parts` | `find_tools` with `cutlist_bulk_edit_parts`, then `run_change` |
| `cutlist_assign_material` | `find_tools` with `cutlist_assign_material`, then `run_change` |
| `cutlist_download_cnc_pack` | `find_tools` with `cutlist_download_cnc_pack`, then `run_change` |
| `cutlist_print` | `find_tools` with `cutlist_print`, then `run_change` |
| `cutlist_download_exports` | `find_tools` with `cutlist_download_exports`, then `run_change` |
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
| Send a design to the cut list, lay out the sheets, the parts list and totals, the yield and the layout's cost, the buy list and what to buy, mark a job cut, the Cut List report | [references/cut-list.md](references/cut-list.md) | `outputs_get_buy_list`, `designer_get_cut_list_summary`, `designer_get_parts`, `designer_send_to_cut_list`, `cutlist_generate_layout`, `cutlist_get_cutlist_state`, `cutlist_get_cost_report` |
| Read, add, change, copy or delete cut list parts by hand; band or turn the grain of several; cut a group of parts from another board | [references/cut-list-parts.md](references/cut-list-parts.md) | `cutlist_get_parts`, `cutlist_add_parts`, `cutlist_edit_part`, `cutlist_bulk_edit_parts`, `cutlist_assign_material` |
| The CNC shop pack, a print (cut list, labels, offcut labels, sheets), the DXF, SVG or CSV export | [references/cnc-pack.md](references/cnc-pack.md) | `cutlist_generate_layout`, `cutlist_download_cnc_pack`, `cutlist_print`, `cutlist_download_exports` |
| Photos or sketches of door and drawer fronts with sizes into cut list parts | [references/spec-photo.md](references/spec-photo.md) | `cutlist_add_parts` |

## Every job

1. Find the row with `list_projects`: a Designer design and its cut list are two rows (the cut list's `module` is `cut-list-project`); the reference says which `id` each tool takes.
2. Read before any change, as the reference says, and report numbers exactly as CabDesign gives them.
3. Send the request the reference names, say "waiting for your Yes in CabDesign" on the Cut List page and end the turn.
4. When the person says they answered, call `cabdesign_proposal_status` once.

What the cut list cuts from (Shop Sheet Stock, offcuts, edgebanding) is the `materials` skill; the Designer's estimate is `quote-and-reports`; a StackDesign job's cut list is `stackdesign`.
