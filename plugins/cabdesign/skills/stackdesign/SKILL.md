---
name: stackdesign
description: "StackDesign Systainer jobs in CabDesign: a job's walls, their sizes and what the cabinets work around, the setup guide, the cabinets and the Systainers in them, placing what the shop owns, undo, the inventory and the inventory report, the job's cut list, and printing or downloading a wall's elevation. Use when the person says StackDesign, Systainer, a Systainer wall or inventory."
---

# StackDesign

A StackDesign job: its walls, its cabinets and the Systainers in them, the shop's inventory, and the wall drawings. Each job below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is a request exactly like one from a listed tool: it waits for the person's Yes in CabDesign.

| Tool | How to call it |
| --- | --- |
| `cabdesign_proposal_status` | directly (on your list) |
| `stack_get_stack_state` | `find_tools` with `stack_get_stack_state`, then `run_read` |
| `stack_switch_wall` | `find_tools` with `stack_switch_wall`, then `run_change` |
| `stack_add_wall` | `find_tools` with `stack_add_wall`, then `run_change` |
| `stack_add_obstruction` | `find_tools` with `stack_add_obstruction`, then `run_change` |
| `stack_set_setup_guide_field` | `find_tools` with `stack_set_setup_guide_field`, then `run_change` |
| `stack_search_catalog` | `find_tools` with `stack_search_catalog`, then `run_read` |
| `stack_propose_cabinet` | `find_tools` with `stack_propose_cabinet`, then `run_add` |
| `stack_add_boxes_to_cabinet` | `find_tools` with `stack_add_boxes_to_cabinet`, then `run_change` |
| `stack_set_inventory_qty` | `find_tools` with `stack_set_inventory_qty`, then `run_change` |
| `stack_send_to_cut_list` | `find_tools` with `stack_send_to_cut_list`, then `run_change` |
| `stack_print_wall_elevation` | `find_tools` with `stack_print_wall_elevation`, then `run_add` |
| `stack_download_wall_elevation` | `find_tools` with `stack_download_wall_elevation`, then `run_add` |
| `stack_inventory_get_stack_inventory_state` | `find_tools` with `stack_inventory_get_stack_inventory_state`, then `run_read` |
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
| A job's walls (add, rename, switch, delete, size), what the cabinets work around (door, window, outlet, keep-clear area), the setup guide | [references/stack-walls-setup.md](references/stack-walls-setup.md) | `stack_get_stack_state`, `stack_switch_wall`, `stack_add_wall`, `stack_add_obstruction`, `stack_set_setup_guide_field` |
| The cabinets and the Systainers in them: what is in one, a new one, boxes in or out, copy, rename, delete, auto-place, undo, the shop's inventory, the job's cut list | [references/stack-cabinet.md](references/stack-cabinet.md) | `stack_get_stack_state`, `stack_search_catalog`, `stack_propose_cabinet`, `stack_add_boxes_to_cabinet`, `stack_set_inventory_qty`, `stack_send_to_cut_list` |
| Print or download a wall's elevation drawing | [references/stack-elevation.md](references/stack-elevation.md) | `stack_print_wall_elevation`, `stack_download_wall_elevation` |
| Which Systainers the shop owns, how many are on walls and how many are free, across every job | [references/stack-inventory-report.md](references/stack-inventory-report.md) | `stack_inventory_get_stack_inventory_state` |

## Every job

1. Find the job's `id` with `list_projects`, then read it once with `stack_get_stack_state` before any change.
2. Find a box's code with `stack_search_catalog`; never guess one. StackDesign sizes every cabinet from its contents.
3. Send the request the reference names, say "waiting for your Yes in CabDesign" and end the turn.
4. When the person says they answered, call `cabdesign_proposal_status` once, then read the job back once.

Starting, renaming, copying, opening or deleting a StackDesign job is the `get-started` skill.
