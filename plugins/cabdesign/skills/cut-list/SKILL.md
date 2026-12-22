---
name: cut-list
description: "The CabDesign cut list and CNC: send a design to the cut list, lay out the sheets, report parts, totals, yield, layout cost and what to buy, edit parts or add fronts from a photo, the Cut List report (read or print), the CNC shop pack, DXF, SVG and CSV exports, labels as files. Use when the person asks for a cut list, parts list, buy list, what to buy, sheets, nesting, CNC files, DXF or labels."
---

# The cut list and CNC

From a design to the Cut List Optimizer, its parts, its sheet layout, what to buy, and the files and prints for the shop. Each task below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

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
| `outputs_get_buy_list` | `find_tools` with `outputs_get_buy_list`, then `run_read` |
| `designer_get_cut_list_summary` | `find_tools` with `designer_get_cut_list_summary`, then `run_read` |
| `designer_get_parts` | directly (on your list) |
| `designer_send_to_cut_list` | `find_tools` with `designer_send_to_cut_list`, then `run_change` |
| `cutlist_generate_layout` | `find_tools` with `cutlist_generate_layout`, then `run_change` |
| `cutlist_get_cutlist_state` | `find_tools` with `cutlist_get_cutlist_state`, then `run_read` |
| `cutlist_get_cost_report` | `find_tools` with `cutlist_get_cost_report`, then `run_read` |
| `outputs_get_report` | `find_tools` with `outputs_get_report`, then `run_read` |
| `outputs_print_report` | `find_tools` with `outputs_print_report`, then `run_read` |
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
| Send a design to the cut list, lay out the sheets, the parts list and totals, the yield and the layout's cost, the buy list and what to buy, mark a project cut, the Cut List report (read it or print it as a file) | [references/cut-list.md](references/cut-list.md) | `outputs_get_buy_list`, `designer_get_cut_list_summary`, `designer_get_parts`, `designer_send_to_cut_list`, `cutlist_generate_layout`, `cutlist_get_cutlist_state`, `cutlist_get_cost_report`, `outputs_get_report`, `outputs_print_report` |
| Read, add, change, copy or delete cut list parts by hand; band or turn the grain of several; cut a group of parts from another board | [references/cut-list-parts.md](references/cut-list-parts.md) | `cutlist_get_parts`, `cutlist_add_parts`, `cutlist_edit_part`, `cutlist_bulk_edit_parts`, `cutlist_assign_material` |
| The CNC shop pack, a print (cut list, labels, offcut labels, sheets), the DXF, SVG or CSV export | [references/cnc-pack.md](references/cnc-pack.md) | `cutlist_generate_layout`, `cutlist_download_cnc_pack`, `cutlist_print`, `cutlist_download_exports` |
| Photos or sketches of door and drawer fronts with sizes into cut list parts | [references/spec-photo.md](references/spec-photo.md) | `cutlist_add_parts` |

## Every task

1. Find the row with `list_projects`: a Designer design and its cut list are two rows (the cut list's `module` is `cut-list-project`); the reference says which `id` each tool takes.
2. Read before any change, as the reference says, and report numbers exactly as CabDesign gives them.
3. Make the change the reference names and say what the answer says was made; a download or a print answers the file (inline up to 40 KB, else a `url` that works for one hour), so give the person the link and say it lasts an hour.
4. Check the answer's `changes` (a Designer change: what moved) or `result`, or one read when it has none, against what was asked.

What the cut list cuts from (Shop Sheet Stock, offcuts, edgebanding) is the `materials` skill; the Designer's estimate is `quote-and-reports`; a StackDesign project's cut list is `stackdesign`.
