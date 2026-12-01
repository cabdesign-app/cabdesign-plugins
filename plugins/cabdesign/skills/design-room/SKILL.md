---
name: design-room
description: "Design or change a room in CabDesign from pictures and words: walls, corners, soffits, sloped ceilings, cabinets on a wall, fillers, uppers, islands, windows, doors, appliances, sinks, the rooms of a job, the view and elevation measurements, and checking a design or undo and redo. Use when the person sends a room photo, plan or sketch, or asks to lay out, add, move, resize or remove any of these."
---

# Design a room

A room in the Designer: its walls, the cabinets on them, islands, what stands in the room, the rooms of a job, what the Designer shows, and checking the design. Each job below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is a request exactly like one from a listed tool: it waits for the person's Yes in CabDesign.

| Tool | How to call it |
| --- | --- |
| `cabdesign_proposal_status` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_add_wall` | directly (on your list) |
| `designer_set_wall_dim` | directly (on your list) |
| `designer_add_cabinet` | directly (on your list) |
| `designer_update_cabinet_dim` | directly (on your list) |
| `designer_delete_cabinet` | directly (on your list) |
| `designer_move_cabinet` | `find_tools` with `designer_move_cabinet`, then `run_add` |
| `designer_add_island` | `find_tools` with `designer_add_island`, then `run_add` |
| `cabdesign_propose_steps` | directly (on your list) |
| `designer_add_opening` | `find_tools` with `designer_add_opening`, then `run_add` |
| `designer_update_opening` | `find_tools` with `designer_update_opening`, then `run_add` |
| `designer_add_appliance` | `find_tools` with `designer_add_appliance`, then `run_add` |
| `designer_set_sink_base` | `find_tools` with `designer_set_sink_base`, then `run_add` |
| `designer_add_room` | `find_tools` with `designer_add_room`, then `run_add` |
| `designer_switch_room` | `find_tools` with `designer_switch_room`, then `run_add` |
| `designer_rename_room` | `find_tools` with `designer_rename_room`, then `run_add` |
| `designer_delete_room` | `find_tools` with `designer_delete_room`, then `run_change` |
| `designer_set_view_mode` | `find_tools` with `designer_set_view_mode`, then `run_add` |
| `designer_set_room_look` | `find_tools` with `designer_set_room_look`, then `run_add` |
| `designer_add_dimension` | `find_tools` with `designer_add_dimension`, then `run_add` |
| `catalog_search_catalog` | `find_tools` with `catalog_search_catalog`, then `run_read` |
| `catalog_get_catalog_product` | `find_tools` with `catalog_get_catalog_product`, then `run_read` |
| `designer_check_design` | directly (on your list) |
| `designer_get_cut_list_summary` | directly (on your list) |
| `designer_verify_design` | `find_tools` with `designer_verify_design`, then `run_read` |
| `designer_undo_change` | `find_tools` with `designer_undo_change`, then `run_add` |
| `designer_redo_change` | `find_tools` with `designer_redo_change`, then `run_add` |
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
| A room from pictures and words; walls (length, corner, shape, soffit, slope, standoff, rename, remove); cabinets on a wall (add, size, move, center, widen, fill a gap, copy, merge, rename, corner, uppers, delete); islands | [references/design-room.md](references/design-room.md), and [references/designer-facts.md](references/designer-facts.md) for the Designer's sizes and terms | `designer_get_design_state`, `designer_add_wall`, `designer_set_wall_dim`, `designer_add_cabinet`, `designer_update_cabinet_dim`, `designer_delete_cabinet`, `designer_move_cabinet`, `designer_add_island`, `cabdesign_propose_steps` |
| Windows, doors, appliances, the sink and faucet on a base | [references/room-items.md](references/room-items.md) | `designer_add_opening`, `designer_update_opening`, `designer_add_appliance`, `designer_set_sink_base` |
| Add, switch, rename, copy or delete a room of the job | [references/job-rooms.md](references/job-rooms.md) | `designer_add_room`, `designer_switch_room`, `designer_rename_room`, `designer_delete_room` |
| The view, the room's look in 3D, measurements on a wall's elevation | [references/designer-show.md](references/designer-show.md) | `designer_set_view_mode`, `designer_set_room_look`, `designer_add_dimension` |
| A maker's appliance, sink or faucet from the catalog; a sink from their catalog on a base; named cabinets | [references/designer-catalog.md](references/designer-catalog.md) | `catalog_search_catalog`, `catalog_get_catalog_product`, `designer_set_sink_base` |
| Check the design before anyone calls it done; compare with what was asked; undo or redo | [references/check-design.md](references/check-design.md) | `designer_check_design`, `designer_get_cut_list_summary`, `designer_verify_design`, `designer_undo_change`, `designer_redo_change` |

## Every job

1. Find the design's `id` with `list_projects`, then read it once with `designer_get_design_state` before any change.
2. Ask once for every size no picture or word gives, as the reference says.
3. Send the requests the reference names, in its order; two or more changes go as one request with `cabdesign_propose_steps`. Say "waiting for your Yes in CabDesign" and end the turn.
4. When the person says they answered, call `cabdesign_proposal_status` once, then read the design back once with `designer_get_design_state`.

Materials are the `materials` skill, a placed cabinet's fronts, shelves and build are `edit-cabinets`, and the cut list is `cut-list`.
