---
name: onboard
description: "First run with CabDesign: check the connection, explain that every change waits for the person's Yes in CabDesign, pick a saved project, read it, and offer one next job (design a room, set materials, build the cut list, or a StackDesign cabinet). Use when the person invokes /onboard, connects CabDesign for the first time, or asks to get started, set up, or see what CabDesign can do. For one job the person already named, use that job's skill instead."
---

# CabDesign onboarding

Take the person from "I just connected CabDesign" to one open project and one next job.

## Tools

Call only these CabDesign tools:

- `list_projects`: the person's saved designs, newest first.
- `get_project`: one saved design, a page at a time (a StackDesign job, a cut list project, or a design of several rooms).
- `designer_get_design_state`: a CabDesign designer project the way CabDesign's own assistant reads it.
- `materials_get_materials_state`: the shop's material library.
- `shop_get_shop_state`: the shop's saved standards. From outside CabDesign it may answer that the page cannot be read yet; then the `defaults` block of `designer_get_design_state` holds the settings this design follows.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## Steps

### 1. Check the connection

Call `list_projects` with `limit: 20`.

- **No CabDesign tools at all:** say CabDesign is not connected yet, give the address `https://studio.cabdesign.app/v1`, and point to the plugin's SETUP.md (in Claude Code: `/mcp`, pick **cabdesign**, **Authenticate**). Stop.
- **A sign-in answer (401):** say to sign in to CabDesign from the app's connector settings, then try again. Stop.
- **"Not open yet" or "try again later":** the connection is switched off for a moment. Say so and stop.
- **"This assistant was withdrawn":** the person took this AI's access away in their CabDesign account settings. Say where to allow it again and stop.

### 2. Say how changes work, once

One sentence, once per conversation: "I can read your CabDesign designs, and anything I change goes to CabDesign as a request with Yes and No, so nothing changes until you say yes there."

### 3. Pick a project

- **No projects:** no tool can create a project from outside CabDesign yet. Say to create and save one in CabDesign (the Designer for cabinets, StackDesign for a Systainer cabinet), then come back. Stop.
- **One project:** use it.
- **Several:** name up to five of the newest by title (and say which are StackDesign jobs), then ask which one. End the turn.

### 4. Read it

- A CabDesign designer project: `designer_get_design_state` with its `id`. Keep the `unit`, the walls, `summary.cabinets` (real cabinets only; fillers, end panels and freestanding appliances are counted under `summary.parts`), the project's `materials` and its `defaults`.
- An answer that the project has more than one room, or that it is not a designer project: read it with `get_project` instead, following `next_cursor` while it is not null.
- A StackDesign job: `get_project`.

Say what is there in one or two sentences, in the project's unit, with cabinet names as their `displayName` reads.

### 5. Offer one next job

Rank from what you read and offer the first as one yes-or-no question:

| What the project has | Offer | Skill |
| --- | --- | --- |
| No walls, or walls with no cabinets | Design the room from your pictures and words | `design-room` |
| Cabinets, but no job material for the carcass or doors in `materials` (`defaultFor`) | Set the job's materials | `set-materials` |
| Cabinets and materials | Send the design to the cut list | `cut-list` |
| A StackDesign job | Plan a Systainer cabinet | `stack-cabinet` |

A no offers the next row once. A second no: say they can ask for any job by name (`/cabdesign:design-room`, `/cabdesign:set-materials`, `/cabdesign:cut-list`, `/cabdesign:cnc-pack`, `/cabdesign:quote`, `/cabdesign:stack-cabinet`). On a yes, load that skill and follow it.

## Done

Close with the project that is open, its unit, and the one next job. A request still waiting in CabDesign means the work is not finished: say which one.
