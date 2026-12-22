---
name: get-started
description: "Start with CabDesign and manage projects: check the connection, explain Undo, open a project, start, rename, copy or delete a project or StackDesign project, save, list or restore versions, set project details, set one up like earlier projects, explain Account Settings (plan, renewal). Use on first run, what can CabDesign do, new project, rename, copy, versions, customer, plan, renewal, my last project."
---

# Get started and projects

The first run with CabDesign, and the projects themselves. Each task below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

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
| `list_projects` | directly (on your list) |
| `get_project` | directly (on your list) |
| `designer_rename_project` | `find_tools` with `designer_rename_project`, then `run_add` |
| `designer_duplicate_project` | `find_tools` with `designer_duplicate_project`, then `run_add` |
| `designer_save_version` | `find_tools` with `designer_save_version`, then `run_add` |
| `designer_list_versions` | `find_tools` with `designer_list_versions`, then `run_read` |
| `designer_set_job_details` | `find_tools` with `designer_set_job_details`, then `run_add` |
| `stack_get_stack_state` | `find_tools` with `stack_get_stack_state`, then `run_read` |
| `stack_new_project` | `find_tools` with `stack_new_project`, then `run_change` |
| `intake_get_visit` | `find_tools` with `intake_get_visit`, then `run_read` |
| `intake_set_visit_measure` | `find_tools` with `intake_set_visit_measure`, then `run_add` |
| `designer_get_account_setup` | `find_tools` with `designer_get_account_setup`, then `run_read` |
| `designer_apply_setup_changes` | `find_tools` with `designer_apply_setup_changes`, then `run_change` |
| `account_get_account` | `find_tools` with `account_get_account`, then `run_read` |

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
| First run: check the connection, say how changes work, open a project, offer one next task | [references/onboard.md](references/onboard.md) | `list_projects`, `get_project`, `designer_get_design_state` |
| Start, rename, copy, open or delete a Designer project or a StackDesign project; save, list or restore a version; set the customer, the site address, the customer's phone and email, and the project, contract and order numbers | [references/manage-projects.md](references/manage-projects.md) | `list_projects`, `designer_new_project`, `designer_rename_project`, `designer_duplicate_project`, `designer_save_version`, `designer_list_versions`, `designer_restore_version`, `designer_set_job_details`, `stack_get_stack_state`, `stack_new_project` |
| A lead's shop visit: measure a wall (its name, lengths, windows, doors, outlets and the rest, how it is out of true, notes); what of the visit reaches the Designer | [references/shop-visit.md](references/shop-visit.md) | `intake_get_visit`, `intake_set_visit_measure` |
| Set a project up like their earlier projects, or like one project they name | [references/setup-from-earlier.md](references/setup-from-earlier.md) | `list_projects`, `designer_get_account_setup`, `designer_apply_setup_changes` |
| Which account, email, workspace or plan they are on, when it renews or ends, email updates, which assistants are connected; how to change or cancel any of it (a link, never a change) | [references/account.md](references/account.md) | `account_get_account` |

## Every task

1. Find the project with `list_projects`; ask once when two rows fit.
2. Read before any change, as the reference says.
3. Make the change the reference names and say what the answer says was made. A new project that the person also wants built in is the first step of one `cabdesign_run_steps` call with the build (`design-room`).
4. Check the answer's `changes` (a Designer change: what moved) or `result`, or one read when it has none, against what was asked.

The other tasks are their own skills: a room's walls and cabinets (`design-room`), a cabinet already placed (`edit-cabinets`), materials (`materials`), hardware (`hardware`), the cut list and CNC (`cut-list`), the estimate and quote (`quote-and-reports`), StackDesign (`stackdesign`), the shop's standards (`shop-standards`), and requests, feedback and length math (`requests-and-feedback`).
