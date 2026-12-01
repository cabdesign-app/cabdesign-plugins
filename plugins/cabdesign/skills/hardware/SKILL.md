---
name: hardware
description: "CabDesign hardware, Gola and countertops: put a maker's hinge, slide, pull, knob, leg or lift (Blum, Salice, Hettich) on cabinets; keep the shop's Hardware Library (add, price, rename, hide or delete a part); make cabinets handleless with Gola and read the profile lengths; set a job's countertop, backsplash, hardware finish and hardware set. Use when the person names any of these."
---

# Hardware, Gola and countertops

Hardware on a job's cabinets, the shop's Hardware Library, the Gola channel, and a job's countertop, backsplash, hardware finish and hardware set. Each job below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is a request exactly like one from a listed tool: it waits for the person's Yes in CabDesign.

| Tool | How to call it |
| --- | --- |
| `cabdesign_proposal_status` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `hardware_search_hardware` | `find_tools` with `hardware_search_hardware`, then `run_read` |
| `designer_apply_hardware` | `find_tools` with `designer_apply_hardware`, then `run_add` |
| `hardware_get_hardware_state` | `find_tools` with `hardware_get_hardware_state`, then `run_read` |
| `hardware_add_hardware` | `find_tools` with `hardware_add_hardware`, then `run_change` |
| `hardware_update_hardware` | `find_tools` with `hardware_update_hardware`, then `run_change` |
| `hardware_hinge_calculator` | `find_tools` with `hardware_hinge_calculator`, then `run_read` |
| `designer_set_all_handle_type` | `find_tools` with `designer_set_all_handle_type`, then `run_change` |
| `designer_set_cabinet_field` | directly (on your list) |
| `outputs_get_gola_profiles` | `find_tools` with `outputs_get_gola_profiles`, then `run_read` |
| `designer_set_project_surfaces` | `find_tools` with `designer_set_project_surfaces`, then `run_add` |
| `designer_set_countertop` | `find_tools` with `designer_set_countertop`, then `run_add` |
| `designer_set_backsplash` | `find_tools` with `designer_set_backsplash`, then `run_add` |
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
| A real part (hinge, slide, pull, knob, leg, lift) from the Hardware Library on every cabinet, some cabinets, one door or one side; take a pick off; which part a cabinet takes now | [references/cabinet-hardware.md](references/cabinet-hardware.md) | `designer_get_design_state`, `hardware_search_hardware`, `designer_apply_hardware` |
| The shop's Hardware Library: find a part and its price, add, change, hide, show or delete one; where to drill for a hinge (the Hinge Calculator) | [references/hardware-library.md](references/hardware-library.md) | `hardware_search_hardware`, `hardware_get_hardware_state`, `hardware_add_hardware`, `hardware_update_hardware`, `hardware_hinge_calculator` |
| Gola, handleless, the channel, C, L or top profiles: put it on or take it off; the profile lengths and what to buy | [references/gola-profiles.md](references/gola-profiles.md) | `designer_set_all_handle_type`, `designer_set_cabinet_field`, `outputs_get_gola_profiles` |
| The job's countertop, one run's or the island's top, a backsplash, the hardware finish, the hardware set the job follows | [references/countertop-and-hardware.md](references/countertop-and-hardware.md) | `designer_set_project_surfaces`, `designer_set_countertop`, `designer_set_backsplash` |

## Every job

1. Find the design's `id` with `list_projects` and read it once with `designer_get_design_state`; find a part in the library with `hardware_search_hardware` before naming it.
2. Match the person's words to real rows; never name a part the reads did not return.
3. Send the request the reference names, say "waiting for your Yes in CabDesign" and end the turn.
4. When the person says they answered, call `cabdesign_proposal_status` once, then read back once.

A handle style alone, a hinge side or a hinge count is the `edit-cabinets` skill; a maker's part from the shared catalog is `materials` (its shared catalog job).
