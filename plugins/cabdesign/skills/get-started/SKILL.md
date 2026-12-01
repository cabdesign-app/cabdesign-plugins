---
name: get-started
description: "Start with CabDesign and manage projects: check the connection, say how every change waits for the person's Yes, open and read a saved project, start, rename, copy, open or delete a Designer project or StackDesign job, or set one up like earlier projects. Use on first run, get started, what can CabDesign do, a new project or job, rename, copy, delete, versions, or set it up like my last job."
---

# Get started and projects

The first run with CabDesign, and the projects themselves. Each job below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is a request exactly like one from a listed tool: it waits for the person's Yes in CabDesign.

| Tool | How to call it |
| --- | --- |
| `cabdesign_proposal_status` | directly (on your list) |
| `list_projects` | directly (on your list) |
| `get_project` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_new_project` | `find_tools` with `designer_new_project`, then `run_change` |
| `designer_rename_project` | `find_tools` with `designer_rename_project`, then `run_add` |
| `designer_duplicate_project` | `find_tools` with `designer_duplicate_project`, then `run_add` |
| `designer_save_version` | `find_tools` with `designer_save_version`, then `run_add` |
| `stack_get_stack_state` | `find_tools` with `stack_get_stack_state`, then `run_read` |
| `stack_new_project` | `find_tools` with `stack_new_project`, then `run_change` |
| `designer_get_account_setup` | `find_tools` with `designer_get_account_setup`, then `run_read` |
| `designer_apply_setup_changes` | `find_tools` with `designer_apply_setup_changes`, then `run_change` |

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
| First run: check the connection, say how changes work, open a project, offer one next job | [references/onboard.md](references/onboard.md) | `list_projects`, `get_project`, `designer_get_design_state` |
| Start, rename, copy, open or delete a Designer project or a StackDesign job; save, list or restore a version | [references/manage-projects.md](references/manage-projects.md) | `list_projects`, `designer_new_project`, `designer_rename_project`, `designer_duplicate_project`, `designer_save_version`, `stack_get_stack_state`, `stack_new_project` |
| Set a project up like their earlier projects, or like one project they name | [references/setup-from-earlier.md](references/setup-from-earlier.md) | `list_projects`, `designer_get_account_setup`, `designer_apply_setup_changes` |

## Every job

1. Find the project with `list_projects`; ask once when two rows fit.
2. Read before any change, as the reference says.
3. Send the change the reference names, say "waiting for your Yes in CabDesign" and end the turn.
4. When the person says they answered, call `cabdesign_proposal_status` once for that `proposal_id`.

The other jobs are their own skills: a room's walls and cabinets (`design-room`), a cabinet already placed (`edit-cabinets`), materials (`materials`), hardware (`hardware`), the cut list and CNC (`cut-list`), the estimate and quote (`quote-and-reports`), StackDesign (`stackdesign`), the shop's standards (`shop-standards`), and requests, feedback and length math (`requests-and-feedback`).
