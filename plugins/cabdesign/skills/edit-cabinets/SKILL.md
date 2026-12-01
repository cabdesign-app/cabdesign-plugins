---
name: edit-cabinets
description: "Change cabinets already in a CabDesign design: fronts, door style, drawers and their heights, shelves, closet rods, corner shape, finished ends, applied panels, 32 mm holes, handles, sink base, how the box is built (frameless, face frame, back, toe kick, ceiling height, groups), saved construction methods, front styles and joinery. Use when the person names a cabinet or the job's build to change."
---

# Edit cabinets

A cabinet already in the design, how the job is built, the shop's saved styles and sets, and joinery. Each job below has a reference with its steps, its arguments and what to say: read the one the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is a request exactly like one from a listed tool: it waits for the person's Yes in CabDesign.

| Tool | How to call it |
| --- | --- |
| `cabdesign_proposal_status` | directly (on your list) |
| `designer_set_cabinet_front` | `find_tools` with `designer_set_cabinet_front`, then `run_add` |
| `designer_set_drawer_count` | `find_tools` with `designer_set_drawer_count`, then `run_add` |
| `designer_set_shelves` | `find_tools` with `designer_set_shelves`, then `run_add` |
| `designer_set_cabinet_field` | directly (on your list) |
| `designer_set_all_handle_type` | `find_tools` with `designer_set_all_handle_type`, then `run_change` |
| `designer_set_cabinet_construction` | `find_tools` with `designer_set_cabinet_construction`, then `run_add` |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `designer_use_construction_method` | `find_tools` with `designer_use_construction_method`, then `run_change` |
| `designer_set_cabinet_group` | `find_tools` with `designer_set_cabinet_group`, then `run_add` |
| `designer_set_project_front_style` | `find_tools` with `designer_set_project_front_style`, then `run_add` |
| `designer_set_project_surfaces` | `find_tools` with `designer_set_project_surfaces`, then `run_add` |
| `designer_get_design_state` | directly (on your list) |
| `designer_get_cabinet_joints` | `find_tools` with `designer_get_cabinet_joints`, then `run_read` |
| `designer_set_project_joinery_type` | `find_tools` with `designer_set_project_joinery_type`, then `run_add` |
| `designer_set_room_joinery_type` | `find_tools` with `designer_set_room_joinery_type`, then `run_add` |
| `designer_set_cabinet_joinery_type` | `find_tools` with `designer_set_cabinet_joinery_type`, then `run_add` |
| `designer_set_cabinet_joint` | `find_tools` with `designer_set_cabinet_joint`, then `run_add` |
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
| One cabinet's front, drawers, drawer heights, shelves, closet rod, corner shape, finished ends, applied panels, 32 mm holes, handles, sink base or its own box | [references/edit-cabinet.md](references/edit-cabinet.md) | `designer_set_cabinet_front`, `designer_set_drawer_count`, `designer_set_shelves`, `designer_set_cabinet_field`, `designer_set_all_handle_type`, `designer_set_cabinet_construction` |
| How the whole job is built and how tall its room is: ceiling, toe kick, frameless or face frame, back, gaps, a saved construction method, a cabinet's group | [references/setup-construction.md](references/setup-construction.md) | `designer_set_project_defaults`, `designer_use_construction_method`, `designer_set_cabinet_group` |
| The job on the shop's saved construction method, front style (slab, shaker, glass uppers) or hardware set; where to save or change one | [references/styles-and-sets.md](references/styles-and-sets.md) | `designer_use_construction_method`, `designer_set_project_front_style`, `designer_set_project_surfaces` |
| The joinery a job, group or cabinet uses; one cabinet's drawer box joints and connectors | [references/set-joinery.md](references/set-joinery.md) | `designer_get_design_state`, `designer_get_cabinet_joints`, `designer_set_project_joinery_type`, `designer_set_room_joinery_type`, `designer_set_cabinet_joinery_type`, `designer_set_cabinet_joint` |
| The shop's Joinery Library: its types, joints, and which jobs use a type | [references/joinery-library.md](references/joinery-library.md) | `designer_get_design_state`, `designer_get_cabinet_joints` |

## Every job

1. Find the design's `id` with `list_projects`, then read it once with `designer_get_design_state` and find the cabinet by what the person called it.
2. Ask once for what is missing, as the reference says.
3. Send the request the reference names, say "waiting for your Yes in CabDesign" and end the turn.
4. When the person says they answered, call `cabdesign_proposal_status` once, then read the design back once with `designer_get_design_state`.

Adding, sizing, moving or deleting a cabinet is the `design-room` skill; what a job is made of is `materials`; a maker's hinge, slide, pull or knob is `hardware`.
