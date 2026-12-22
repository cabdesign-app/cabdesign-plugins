---
name: edit-cabinets
description: "Change cabinets in a CabDesign project at once: fronts, drawers, heights, shelves, finished ends, handle style (bar pull, knob) for all uppers or bases, sink base, how the box is built (face frame, toe kick, groups); joinery types (their joints, which projects use one), dowel counts; saved methods, front styles, material sets, hardware sets. Use when the person names a cabinet, joint or the build."
---

# Edit cabinets

A cabinet already in the design, how the project is built, the shop's saved styles and sets, and joinery. Each task below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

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
| `designer_set_cabinet_front` | `find_tools` with `designer_set_cabinet_front`, then `run_add` |
| `designer_edit_cabinet_sections` | `find_tools` with `designer_edit_cabinet_sections`, then `run_add` |
| `designer_set_drawer_count` | `find_tools` with `designer_set_drawer_count`, then `run_add` |
| `designer_set_shelves` | `find_tools` with `designer_set_shelves`, then `run_add` |
| `designer_set_cabinet_field` | directly (on your list) |
| `designer_set_cooktop` | `find_tools` with `designer_set_cooktop`, then `run_add` |
| `designer_set_all_handle_type` | `find_tools` with `designer_set_all_handle_type`, then `run_change` |
| `designer_set_cabinet_construction` | `find_tools` with `designer_set_cabinet_construction`, then `run_add` |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `designer_use_construction_method` | `find_tools` with `designer_use_construction_method`, then `run_change` |
| `designer_copy_standards` | `find_tools` with `designer_copy_standards`, then `run_change` |
| `designer_set_cabinet_group` | `find_tools` with `designer_set_cabinet_group`, then `run_add` |
| `designer_set_project_front_style` | `find_tools` with `designer_set_project_front_style`, then `run_add` |
| `designer_set_project_surfaces` | `find_tools` with `designer_set_project_surfaces`, then `run_add` |
| `shop_save_construction_method` | `find_tools` with `shop_save_construction_method`, then `run_change` |
| `shop_save_front_style` | `find_tools` with `shop_save_front_style`, then `run_change` |
| `shop_save_material_set` | `find_tools` with `shop_save_material_set`, then `run_change` |
| `shop_save_hardware_set` | `find_tools` with `shop_save_hardware_set`, then `run_change` |
| `shop_save_connection` | `find_tools` with `shop_save_connection`, then `run_change` |
| `designer_get_cabinet_joints` | `find_tools` with `designer_get_cabinet_joints`, then `run_read` |
| `designer_set_project_joinery_type` | `find_tools` with `designer_set_project_joinery_type`, then `run_add` |
| `designer_set_room_joinery_type` | `find_tools` with `designer_set_room_joinery_type`, then `run_add` |
| `designer_set_cabinet_joinery_type` | `find_tools` with `designer_set_cabinet_joinery_type`, then `run_add` |
| `designer_set_cabinet_joint` | `find_tools` with `designer_set_cabinet_joint`, then `run_add` |
| `shop_get_joinery_library` | `find_tools` with `shop_get_joinery_library`, then `run_read` |
| `shop_save_joinery_type` | `find_tools` with `shop_save_joinery_type`, then `run_change` |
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
| One cabinet's front, drawers, drawer heights, a box in sections (Split Into Sections; split, remove, move or size a section, one drawer front's height, a section preset such as a drawer bank, a microwave opening or a hamper), shelves (one kept level with the upper beside it), closet rod (at a height, or by rule below the shelf), top filler, corner shape, finished ends and their front, bottom and back edges, applied panels and a top or bottom running past the cabinet's end (over a filler, to the wall), 32 mm holes, handles, sink base, a cooktop on a base, a wood hood's insert, the oven in an oven tower or its own box | [references/edit-cabinet.md](references/edit-cabinet.md) | `designer_set_cabinet_front`, `designer_edit_cabinet_sections`, `designer_set_drawer_count`, `designer_set_shelves`, `designer_set_cabinet_field`, `designer_set_cooktop`, `designer_set_all_handle_type`, `designer_set_cabinet_construction`, `cabdesign_run_steps` |
| How the whole project is built and how tall its room is: ceiling, toe kick, frameless or face frame (and its door style: full overlay, partial overlay or inset; how it hangs a drawer runner), back, gaps, a saved construction method, another project's standards copied once, a cabinet's group | [references/setup-construction.md](references/setup-construction.md) | `designer_set_project_defaults`, `designer_use_construction_method`, `designer_copy_standards`, `designer_set_cabinet_group`, `cabdesign_run_steps` |
| The project on the shop's saved construction method, front style (slab, shaker, glass uppers) or hardware set; save or change a method, front style, material assignment, hardware set or connection of the shop's | [references/styles-and-sets.md](references/styles-and-sets.md) | `designer_use_construction_method`, `designer_set_project_front_style`, `designer_set_project_surfaces`, `shop_save_construction_method`, `shop_save_front_style`, `shop_save_material_set`, `shop_save_hardware_set`, `shop_save_connection`, `cabdesign_run_steps` |
| The joinery a project, group or cabinet uses; one cabinet's drawer box joints and connectors | [references/set-joinery.md](references/set-joinery.md) | `designer_get_design_state`, `designer_get_cabinet_joints`, `designer_set_project_joinery_type`, `designer_set_room_joinery_type`, `designer_set_cabinet_joinery_type`, `designer_set_cabinet_joint`, `cabdesign_run_steps` |
| The shop's Joinery Library: its types, joints, and which projects use a type; make or change a type | [references/joinery-library.md](references/joinery-library.md) | `shop_get_joinery_library`, `shop_save_joinery_type`, `designer_get_design_state`, `designer_get_cabinet_joints` |

## Every task

1. Find the design's `id` with `list_projects`, then read it once with `designer_get_design_state` and find the cabinet by what the person called it. A cabinet row that lacks a field takes it from `cabinet_usual[<its type>]` (`null` in the row: no such field), and while `next_cursor` is not null the read goes on with `cursor` set to it.
2. Ask once for what is missing, as the reference says.
3. Make the change the reference names (two or more as one `cabdesign_run_steps` call with a new `idempotency_key`) and say what the answer says was made, in the project's unit.
4. Check the answer's `changes`, what moved (`result` when you sent `return` `full`), against what was asked, or read the design back once with `designer_get_design_state` when it has none. To put a change back, call `cabdesign_undo_change` with its `change_id`.

Adding, sizing, moving or deleting a cabinet is the `design-room` skill; what a project is made of is `materials`; a manufacturer's hinge, slide, pull or knob is `hardware`.
