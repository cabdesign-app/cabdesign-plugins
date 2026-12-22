---
name: stackdesign
description: "StackDesign Systainer projects in CabDesign: a project's walls, their sizes and what the cabinets work around, the setup guide, building the cabinets and the Systainers in them, placing what the shop owns, undo, the inventory and the inventory report, the project's cut list, and a wall's elevation drawing as an SVG file. Use when the person says StackDesign, Systainer, a Systainer wall or inventory."
---

# StackDesign

A StackDesign project: its walls, its cabinets and the Systainers in them, the shop's inventory, and the wall drawings. Each task below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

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
| `stack_get_stack_state` | `find_tools` with `stack_get_stack_state`, then `run_read` |
| `stack_add_wall` | `find_tools` with `stack_add_wall`, then `run_change` |
| `stack_add_obstruction` | `find_tools` with `stack_add_obstruction`, then `run_change` |
| `stack_set_setup_guide_field` | `find_tools` with `stack_set_setup_guide_field`, then `run_change` |
| `stack_search_catalog` | `find_tools` with `stack_search_catalog`, then `run_read` |
| `stack_add_cabinet` | `find_tools` with `stack_add_cabinet`, then `run_change` |
| `stack_add_boxes_to_cabinet` | `find_tools` with `stack_add_boxes_to_cabinet`, then `run_change` |
| `stack_set_inventory_qty` | `find_tools` with `stack_set_inventory_qty`, then `run_change` |
| `stack_send_to_cut_list` | `find_tools` with `stack_send_to_cut_list`, then `run_change` |
| `stack_print_wall_elevation` | `find_tools` with `stack_print_wall_elevation`, then `run_add` |
| `stack_download_wall_elevation` | `find_tools` with `stack_download_wall_elevation`, then `run_add` |
| `stack_inventory_get_stack_inventory_state` | `find_tools` with `stack_inventory_get_stack_inventory_state`, then `run_read` |
| `list_projects` | directly (on your list) |
| `stack_move_obstruction` | `find_tools` with `stack_move_obstruction`, then `run_change` |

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
| A project's walls (add, rename, delete, size), what the cabinets work around (door, window, outlet, keep-clear area), the setup guide | [references/stack-walls-setup.md](references/stack-walls-setup.md) | `stack_get_stack_state`, `stack_add_wall`, `stack_add_obstruction`, `stack_set_setup_guide_field` |
| The cabinets and the Systainers in them: what is in one, a new one, boxes in or out, copy, rename, delete, auto-place, undo, the shop's inventory, the project's cut list | [references/stack-cabinet.md](references/stack-cabinet.md) | `stack_get_stack_state`, `stack_search_catalog`, `stack_add_cabinet`, `stack_add_boxes_to_cabinet`, `stack_set_inventory_qty`, `stack_send_to_cut_list`, `cabdesign_undo_change` |
| Print or download a wall's elevation drawing | [references/stack-elevation.md](references/stack-elevation.md) | `stack_print_wall_elevation`, `stack_download_wall_elevation` |
| Which Systainers the shop owns, how many are on walls and how many are free, across every project | [references/stack-inventory-report.md](references/stack-inventory-report.md) | `stack_inventory_get_stack_inventory_state` |

## Every task

1. Find the project's `id` with `list_projects`, then read it once with `stack_get_stack_state` before any change.
2. Find a box's code with `stack_search_catalog`; never guess one. StackDesign sizes every cabinet from its contents.
3. Make the change the reference names with the project's `id` (and, for `stack_add_obstruction`, `stack_move_obstruction` or `stack_set_setup_guide_field`, the `wall_id` of the wall it is for; every other tool acts on the project's active wall), and say what was made, in the project's unit.
4. Check the answer's `steps` and `warnings`, and its `result`: the project as `stack_get_stack_state` reads it after the change. Only when `result` is null (its `result_note` says so), read the project back once with `stack_get_stack_state`.

You cannot change which StackDesign project is open on the person's screen, and none needs opening: every tool names its project. Asked to switch to or open a project, say that, and that you can read or change it by its title straight away (read it with `stack_get_stack_state` if they want to see what is in it). Never say it is open, loaded or switched.

Starting, renaming, copying or deleting a StackDesign project is the `get-started` skill; it needs the connection's `projects:manage` permission.
