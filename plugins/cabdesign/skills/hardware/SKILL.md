---
name: hardware
description: "CabDesign hardware, Gola and countertops: put a named manufacturer's hinge, slide, pull, knob, leg or lift on cabinets or all uppers; keep the shop's Hardware Library (add, price, specs, picture, copy, CSV, hide, merge duplicates, delete), where to drill a hinge; handleless Gola and its profile lengths; a project's countertop, backsplash, hardware finish and hardware set. Use when the person names these."
---

# Hardware, Gola and countertops

Hardware on a project's cabinets, the shop's Hardware Library, the Gola channel, and a project's countertop, backsplash, hardware finish and hardware set. Each task below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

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
| `designer_get_hardware_options` | `find_tools` with `designer_get_hardware_options`, then `run_read` |
| `designer_get_hardware_library` | `find_tools` with `designer_get_hardware_library`, then `run_read` |
| `hardware_search_hardware` | `find_tools` with `hardware_search_hardware`, then `run_read` |
| `designer_apply_hardware` | `find_tools` with `designer_apply_hardware`, then `run_add` |
| `hardware_get_hardware_state` | `find_tools` with `hardware_get_hardware_state`, then `run_read` |
| `hardware_get_item` | `find_tools` with `hardware_get_item`, then `run_read` |
| `hardware_find_duplicates` | `find_tools` with `hardware_find_duplicates`, then `run_read` |
| `hardware_merge_duplicates` | `find_tools` with `hardware_merge_duplicates`, then `run_change` |
| `hardware_set_hardware_hidden` | `find_tools` with `hardware_set_hardware_hidden`, then `run_change` |
| `hardware_add_hardware` | `find_tools` with `hardware_add_hardware`, then `run_change` |
| `hardware_update_hardware` | `find_tools` with `hardware_update_hardware`, then `run_change` |
| `designer_set_hardware_price` | `find_tools` with `designer_set_hardware_price`, then `run_change` |
| `hardware_set_hardware_specs` | `find_tools` with `hardware_set_hardware_specs`, then `run_change` |
| `hardware_attach_hardware_picture` | `find_tools` with `hardware_attach_hardware_picture`, then `run_change` |
| `hardware_duplicate_hardware` | `find_tools` with `hardware_duplicate_hardware`, then `run_change` |
| `hardware_update_from_maker` | `find_tools` with `hardware_update_from_maker`, then `run_change` |
| `hardware_add_hardware_from_csv` | `find_tools` with `hardware_add_hardware_from_csv`, then `run_change` |
| `hardware_hinge_calculator` | `find_tools` with `hardware_hinge_calculator`, then `run_read` |
| `designer_set_all_handle_type` | `find_tools` with `designer_set_all_handle_type`, then `run_change` |
| `designer_set_cabinet_field` | directly (on your list) |
| `outputs_get_gola_profiles` | `find_tools` with `outputs_get_gola_profiles`, then `run_read` |
| `designer_set_project_surfaces` | `find_tools` with `designer_set_project_surfaces`, then `run_add` |
| `designer_set_countertop` | `find_tools` with `designer_set_countertop`, then `run_add` |
| `designer_set_backsplash` | `find_tools` with `designer_set_backsplash`, then `run_add` |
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
| A real part (hinge, slide, pull, knob, leg, lift, closet rod, rod support) from the Hardware Library on every cabinet, some cabinets, one door or one side; take a pick off; which part a cabinet takes now; a rod support that fits how the rods hang (On 32 mm Holes or Flanges); how a picked runner fits by its manufacturer's rules (face frame, rear socket, the range's lengths) and which plate a door's hinge buys | [references/cabinet-hardware.md](references/cabinet-hardware.md) | `designer_get_design_state`, `designer_get_hardware_options`, `designer_get_hardware_library`, `hardware_search_hardware`, `designer_apply_hardware` |
| The shop's Hardware Library: find a part and its price, read one part whole, add, change, hide, show or delete one (a built-in part too, hidden for the shop); the same part held twice, merged into one row; a part's spec numbers, note, family, picture, copy, an update from the manufacturer catalog or a CSV of parts (a runner's rear socket figures and drawer box length rule, a hinge's compatible and default plate, a runner's clips (Slide Clips, and the clip the shop buys for it), a rod support's Mount Kind and Rod Center Above Lower Pin); which built-in parts the shop's region offers; where to drill for a hinge (the Hinge Calculator) | [references/hardware-library.md](references/hardware-library.md) | `hardware_search_hardware`, `hardware_get_hardware_state`, `hardware_get_item`, `hardware_find_duplicates`, `hardware_merge_duplicates`, `hardware_set_hardware_hidden`, `hardware_add_hardware`, `hardware_update_hardware`, `designer_set_hardware_price`, `hardware_set_hardware_specs`, `hardware_attach_hardware_picture`, `hardware_duplicate_hardware`, `hardware_update_from_maker`, `hardware_add_hardware_from_csv`, `hardware_hinge_calculator` |
| Gola, handleless, the channel, C, L or top profiles: put it on or take it off; the profile lengths and what to buy | [references/gola-profiles.md](references/gola-profiles.md) | `designer_set_all_handle_type`, `designer_set_cabinet_field`, `outputs_get_gola_profiles` |
| The project's countertop, one run's or the island's top, a backsplash, the hardware finish, the hardware set the project follows | [references/countertop-and-hardware.md](references/countertop-and-hardware.md) | `designer_set_project_surfaces`, `designer_set_countertop`, `designer_set_backsplash` |

## Every task

1. Find the design's `id` with `list_projects` and read it once with `designer_get_design_state`; find a part in the library with `hardware_search_hardware` before naming it. A cabinet row that lacks a field takes it from `cabinet_usual[<its type>]` (`null` in the row: no such field), and while `next_cursor` is not null the read goes on with `cursor` set to it.
2. Match the person's words to real rows; never name a part the reads did not return.
3. Make the change the reference names. When the person gave every size and part and asked for it, make it without asking first; otherwise ask once. Then say what the answer says was made, in the project's unit.
4. Check the answer's `changes`, what moved (`result` when you sent `return` `full`), against what was asked (one `designer_get_design_state` read when it has none).

A handle style alone, a hinge side or a hinge count is the `edit-cabinets` skill; a manufacturer's part from the shared catalog is `materials` (its shared catalog task).
