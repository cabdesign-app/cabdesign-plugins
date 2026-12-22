---
name: design-room
description: "Design or change a room in CabDesign: walls, soffits, cabinets, fillers, uppers, islands, windows, doors, appliances, sinks, columns, floating shelves, the person's own catalog, named cabinets, a project's rooms, plan colors, grid and lines, the Problems list, comparing a design with its plan, undoing a change. Use when the person sends a room photo, plan or sketch or asks to lay out, add or place."
---

# Design a room

A room in the Designer: its walls, the cabinets on them, islands, what stands in the room, the rooms of a project, what the Designer shows, and checking the design. Each task below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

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
| `designer_add_wall` | directly (on your list) |
| `designer_set_wall_dim` | directly (on your list) |
| `designer_add_cabinet` | directly (on your list) |
| `designer_update_cabinet_dim` | directly (on your list) |
| `designer_delete_cabinet` | directly (on your list) |
| `designer_move_cabinet` | `find_tools` with `designer_move_cabinet`, then `run_add` |
| `designer_add_island` | `find_tools` with `designer_add_island`, then `run_add` |
| `designer_add_opening` | `find_tools` with `designer_add_opening`, then `run_add` |
| `designer_update_opening` | `find_tools` with `designer_update_opening`, then `run_add` |
| `designer_add_appliance` | `find_tools` with `designer_add_appliance`, then `run_add` |
| `designer_set_appliance_look` | `find_tools` with `designer_set_appliance_look`, then `run_add` |
| `designer_build_into_cabinet` | `find_tools` with `designer_build_into_cabinet`, then `run_add` |
| `designer_set_sink_base` | `find_tools` with `designer_set_sink_base`, then `run_add` |
| `designer_add_room_object` | `find_tools` with `designer_add_room_object`, then `run_add` |
| `designer_update_room_object` | `find_tools` with `designer_update_room_object`, then `run_add` |
| `designer_add_room` | `find_tools` with `designer_add_room`, then `run_add` |
| `designer_rename_room` | `find_tools` with `designer_rename_room`, then `run_add` |
| `designer_delete_room` | `find_tools` with `designer_delete_room`, then `run_change` |
| `designer_add_wall_part` | `find_tools` with `designer_add_wall_part`, then `run_add` |
| `designer_update_wall_part` | `find_tools` with `designer_update_wall_part`, then `run_add` |
| `designer_delete_wall_part` | `find_tools` with `designer_delete_wall_part`, then `run_change` |
| `designer_copy_standards` | `find_tools` with `designer_copy_standards`, then `run_change` |
| `designer_set_room_look` | `find_tools` with `designer_set_room_look`, then `run_add` |
| `designer_add_dimension` | `find_tools` with `designer_add_dimension`, then `run_add` |
| `designer_add_line` | `find_tools` with `designer_add_line`, then `run_add` |
| `designer_shelf_catalog_list` | `find_tools` with `designer_shelf_catalog_list`, then `run_read` |
| `designer_shelf_design_preview` | `find_tools` with `designer_shelf_design_preview`, then `run_read` |
| `designer_shelf_catalog_save` | `find_tools` with `designer_shelf_catalog_save`, then `run_change` |
| `designer_shelf_place` | `find_tools` with `designer_shelf_place`, then `run_add` |
| `designer_shelf_update_version` | `find_tools` with `designer_shelf_update_version`, then `run_add` |
| `catalog_search_catalog` | `find_tools` with `catalog_search_catalog`, then `run_read` |
| `catalog_get_catalog_product` | `find_tools` with `catalog_get_catalog_product`, then `run_read` |
| `designer_list_catalog` | `find_tools` with `designer_list_catalog`, then `run_read` |
| `designer_place_catalog_item` | `find_tools` with `designer_place_catalog_item`, then `run_add` |
| `designer_save_named_cabinet` | `find_tools` with `designer_save_named_cabinet`, then `run_change` |
| `designer_check_design` | directly (on your list) |
| `designer_get_problems` | `find_tools` with `designer_get_problems`, then `run_read` |
| `designer_get_cut_list_summary` | `find_tools` with `designer_get_cut_list_summary`, then `run_read` |
| `designer_verify_design` | `find_tools` with `designer_verify_design`, then `run_read` |
| `list_projects` | directly (on your list) |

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
| A room from pictures and words; walls (length, corner, shape, soffit, slope, standoff, rename, remove); cabinets on a wall (add, size, move, center, widen, fill a gap, copy, merge, rename, corner, uppers, delete); a filler or end panel hung in the upper row, a floor filler split in two; a tall's shelf kept level with the upper beside it; a tall in sections (a catalog starter such as a pantry or a closet tower, or an oven tower); a wood hood; islands | [references/design-room.md](references/design-room.md), and [references/designer-facts.md](references/designer-facts.md) for the Designer's sizes and terms | `designer_get_design_state`, `designer_add_wall`, `designer_set_wall_dim`, `designer_add_cabinet`, `designer_update_cabinet_dim`, `designer_delete_cabinet`, `designer_move_cabinet`, `designer_add_island`, `cabdesign_run_steps` |
| Windows, doors, appliances (an over-the-range microwave too), their style and finish, panel-ready fronts, a wall oven stack built into a tower, the sink and faucet on a base; columns, posts, outlets, switches, vents, pipes, gas lines, lights and decorative items (add, move, resize, turn, lock, take off) | [references/room-items.md](references/room-items.md) | `designer_add_opening`, `designer_update_opening`, `designer_add_appliance`, `designer_set_appliance_look`, `designer_build_into_cabinet`, `designer_set_sink_base`, `designer_add_room_object`, `designer_update_room_object` |
| Add, rename, copy or delete a room of the project; work in one room of several | [references/job-rooms.md](references/job-rooms.md) | `designer_add_room`, `designer_rename_room`, `designer_delete_room` |
| A Top Filler along the top of a run (across cabinets and side fillers, to the ceiling, cut where the shop chooses) or a Wall Panel between cabinets: place, change, take off | [references/wall-parts.md](references/wall-parts.md) | `designer_add_wall_part`, `designer_update_wall_part`, `designer_delete_wall_part` |
| Set a room or project up like another one: the construction standards groups the person picks, copied once | The `edit-cabinets` skill, references/setup-construction.md | `designer_copy_standards` (`dry_run` first) |
| The view (the person's own screen), the room's look in 3D, measurements on a wall's elevation, a guide or island line | [references/designer-show.md](references/designer-show.md) | `designer_set_room_look`, `designer_add_dimension`, `designer_add_line` |
| A floating shelf: design and save one, hang a saved one on a wall, see the saved ones, update a placed one to its newest version | [references/floating-shelf.md](references/floating-shelf.md) | `designer_shelf_catalog_list`, `designer_shelf_design_preview`, `designer_shelf_catalog_save`, `designer_shelf_place`, `designer_shelf_update_version` |
| A manufacturer's appliance, sink or faucet from the catalog; read the person's own catalog and its sectioned starters, put an item from it on a wall or a base; save a cabinet as a named cabinet | [references/designer-catalog.md](references/designer-catalog.md) | `catalog_search_catalog`, `catalog_get_catalog_product`, `designer_list_catalog`, `designer_place_catalog_item`, `designer_save_named_cabinet`, `designer_set_sink_base` |
| Check the design before anyone calls it done; compare with what was asked; undo a change | [references/check-design.md](references/check-design.md) | `designer_check_design`, `designer_get_problems`, `designer_get_cut_list_summary`, `designer_verify_design`, `cabdesign_undo_change`, `cabdesign_list_changes` |

## Every task

1. Find the design's `id` with `list_projects`, then read it once with `designer_get_design_state` before any change. With no Designer design yet, there is nothing to read: leave `id` out of the first change and CabDesign makes the design. A new room or kitchen goes in a new project: begin its call with a `designer_new_project` step (the person's name for it), unless they named a project to change: then send its `project_id` with every change.
2. Ask once for every size no picture or word gives, as the reference says.
3. Make the changes the reference names, in its order; two or more go as one `cabdesign_run_steps` call with a new `idempotency_key`. Say what the answer says was made, in the project's unit.
4. Check the answer's `changes`, what moved (`result` when you sent `return` `full`), against what was asked (one `designer_get_design_state` read when it has none), and fix only what differs.

`designer_get_design_state` is never refused for size. It may give each cabinet type's usual values once, under `cabinet_usual`: a cabinet row then lists only what differs from its type's (`null`: the cabinet has no such field), so a cabinet's size, front, materials or edgebanding is its own row's value when the row has the field, else `cabinet_usual[<its type>]`. While the answer's `next_cursor` is not null, call it again with the same `id`, `project_id` and `room_id` and `cursor` set to it, and join the pages' cabinets in order; a cursor from before a change is refused ("This design changed while it was being read. Start again from the first page."): read again from the first page. `room_id` names a room only on a project of several rooms; a project of one room takes none, and a person's other room is often its own project, named by `project_id` (references/job-rooms.md).

Materials are the `materials` skill, a placed cabinet's fronts, shelves and build are `edit-cabinets`, and the cut list is `cut-list`.
