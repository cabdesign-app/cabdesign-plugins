# CabDesign onboarding (reference of the `get-started` skill)

Formerly the `onboard` skill; its command /cabdesign:onboard is now /cabdesign:get-started. When to read this file: First run with CabDesign: check the connection, explain that every change is made at once and can be undone, pick a saved project, read it, and offer one next task (design a room, set materials, build the cut list, or a StackDesign cabinet). Use when the person invokes /onboard, connects CabDesign for the first time, or asks to get started, set up, or see what CabDesign can do. For one task the person already named, use that task's skill instead.

Other tasks this file names, and where each one is now: `cnc-pack` is `cut-list`, references/cnc-pack.md; `cut-list` is `cut-list`, references/cut-list.md; `design-room` is `design-room`, references/design-room.md; `quote` is `quote-and-reports`, references/quote.md; `set-materials` is `materials`, references/set-materials.md; `stack-cabinet` is `stackdesign`, references/stack-cabinet.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `get_project` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |
| `shop_get_shop_state` | `find_tools` with `shop_get_shop_state`, then `run_read` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |

Take the person from "I just connected CabDesign" to one open project and one next task.

## Tools

Call only these CabDesign tools:

- `list_projects`: the person's saved designs, newest first.
- `get_project`: one saved design, a page at a time (a StackDesign project, a cut list project, or a design of several rooms).
- `designer_get_design_state`: a CabDesign designer project the way CabDesign's own assistant reads it.
- `materials_get_materials_state`: the shop's material library.
- `shop_get_shop_state`: the shop's saved standards. From outside CabDesign it may answer that the page cannot be read yet; then the `defaults` block of `designer_get_design_state` holds the settings this design follows.

## House rules

The house rules in SKILL.md apply.

## Steps

### 1. Check the connection

Call `list_projects` with `limit: 20`.

- **No CabDesign tools at all:** say CabDesign is not connected yet, give the address `https://studio.cabdesign.app/v1`, and point to the plugin's SETUP.md (in Claude Code: `/mcp`, pick **cabdesign**, **Authenticate**). Stop.
- **A sign-in answer (401):** say to sign in to CabDesign from the app's connector settings, then try again. Stop.
- **"Not open yet" or "try again later":** the connection is switched off for a moment. Say so and stop.
- **"This assistant was withdrawn":** the person took this AI's access away in their CabDesign account settings. Say where to allow it again and stop.

### 2. Say how changes work, once

One sentence, once per conversation: "I can read your CabDesign designs, and anything I change is made at once in CabDesign, shows on any page you have open, and nearly every change can be undone with one call." The call is `cabdesign_undo_change`.

### 3. Pick a project

- **No projects:** offer to start one (the Designer for cabinets, StackDesign for a Systainer cabinet) as one yes-or-no question. A Designer project is made inside the design, and a workspace with no Designer document gets its first one; a StackDesign project also needs the connection's `projects:manage` permission. references/manage-projects.md has the steps; then go on to step 4 with the new project.
- **One project:** use it.
- **Several:** name up to five of the newest by title (and say which are StackDesign projects), then ask which one. End the turn.

### 4. Read it

- A CabDesign designer project: `designer_get_design_state` with its `id`. Keep the `unit`, the walls, `summary.cabinets` (real cabinets only; fillers, end panels and freestanding appliances are counted under `summary.parts`), the project's `materials` and its `defaults`.
- An answer that the project has more than one room, or that it is not a designer project: read it with `get_project` instead, following `next_cursor` while it is not null.
- A StackDesign project: `get_project`.

Say what is there in one or two sentences, in the project's unit, with cabinet names as their `displayName` reads.

### 5. Offer one next task

Rank from what you read and offer the first as one yes-or-no question:

| What the project has | Offer | Skill |
| --- | --- | --- |
| No walls, or walls with no cabinets | Design the room from your pictures and words | `design-room` |
| Cabinets, but no project material for the carcass or doors in `materials` (`defaultFor`) | Set the project's materials | `set-materials` |
| Cabinets and materials | Send the design to the cut list | `cut-list` |
| A StackDesign project | Plan a Systainer cabinet | `stack-cabinet` |

A no offers the next row once. A second no: say they can ask for any task by name (`/cabdesign:design-room`, `/cabdesign:set-materials`, `/cabdesign:cut-list`, `/cabdesign:cnc-pack`, `/cabdesign:quote`, `/cabdesign:stack-cabinet`). On a yes, load that skill and follow it.

## Done

Close with the project that is open, its unit, and the one next task. A change that failed wrote nothing and means the work is not finished: say which one.
