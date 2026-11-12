---
name: design-room
description: "Design or change a room of cabinets in CabDesign from the person's pictures (photo, floor plan, elevation, sketch) and words: read the pictures, say what is printed, ask once for the sizes no picture or word gives, show the plan, then send the walls and cabinets to CabDesign as requests and read the design back. Use when the person invokes /design-room, sends a picture of a room or a drawing, or asks to design, lay out, add or resize walls, cabinets, islands, uppers, fillers or end panels. For materials use set-materials; for the cut list use cut-list."
---

# Design a room

Turn the person's pictures and words into walls and cabinets in their CabDesign project, the way a careful designer reads a client's drawings: read first, separate what is printed from what is worked out or missing, ask once, show the plan, build, then read it back and compare.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_proposal_status`
- Walls and the room: `designer_add_wall`, `designer_set_wall_dim`, `designer_set_wall_turn`, `designer_apply_room_preset`, `designer_set_wall_anchor`, `designer_set_project_defaults`
- Cabinets: `designer_add_cabinet`, `designer_add_cabinet_to_each_wall`, `designer_update_cabinet_dim`, `designer_set_drawer_count`, `designer_delete_cabinet`
- Islands: `designer_add_island`, `designer_set_island_dim`, `designer_move_island`
- A sketch already waiting in CabDesign (`sketchQuestions` in the read): `designer_answer_open_question`, `designer_accept_proposal`, `designer_discard_sketch`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## Steps

### 1. Read the design first

Call `designer_get_design_state`. Keep the `unit`, each wall's id and length, each cabinet's id, `displayName` and sizes, the islands and their `sides`, the `defaults` block (the project's own settings, such as the toe kick and heights) and any `sketchQuestions`. This read is the only trustworthy source of what is there now; never re-total the cabinets yourself.

If it answers that the project has more than one room, say the Designer tools can only work on a single-room project from outside CabDesign yet, and stop.

### 2. Read the pictures

Before you ask anything, say what kind each picture is: a photo, a floor plan, an elevation, a sketch or a design render, and read each as what it is.

- **A photo prints no sizes.** Describe what it shows (the pieces, their fronts, the walls, openings and obstacles); every size the build needs from it is the person's to give.
- **A drawing** is read in a few short lines under one heading, **What is printed**: each picture on one line (its kind and the units printed on it), the printed numbers the build uses, each chain along a wall once with its sum, and any chain that disagrees with another or with the person's words.
- Only printed numbers and the person's answers are measurements. Never measure a length off a picture or estimate a drawn ratio. A sheet is to scale only when it prints a scale. A dimension runs between the faces its extension lines land on.
- Never write back a size the person already gave in words. Say only where a picture and their words disagree, and what is missing.

### 3. Mark every size, then ask once

For each size the build needs that the person has not given, decide where it comes from: **READ** (printed), **GIVEN** (their words), **SETTING** (a project setting from `defaults`; name it), **WORKED OUT** (the one unknown of a chain; give the sum), **INFERRED** (from what a picture shows; give the basis), **ASSUMED** (a standard; give the basis) or **MISSING**.

Ask in one short numbered list, each question with lettered choices and your recommendation first: every MISSING size, and each WORKED OUT, INFERRED or ASSUMED one that decides a cut. At most six, grouped (a door's place, size and swing are one question). Where a project setting holds the size, ask whether to use it before offering a standard of your own. Name every conflict between views; never settle one silently. End the turn.

### 4. Show the plan and ask once

In a few lines, in the project's unit: the walls, then each run from the left end of its wall (type, width, height, depth, fronts), then the uppers and fillers. Ask one question: "Send these to CabDesign as requests?" End the turn.

When the person already gave every size and asked you to send it, skip the question and send: their Yes in CabDesign is the check. Skip steps 2 to 4 the same way for one small change whose every value they gave ("make the sink base 36 inches wide").

### 5. Send the requests, in order

A request can only name an id that already exists, so build in rounds and wait for the person between them:

1. **Walls** (`designer_add_wall`, `designer_set_wall_dim`, `designer_set_wall_turn` or `designer_apply_room_preset`). Then tell the person to answer the requests in CabDesign on the Designer, and end the turn.
2. When they say they answered: `cabdesign_proposal_status` once for each `proposal_id`, then `designer_get_design_state` for the new wall ids.
3. **Floor units** on each wall from its left end, then **uppers and top boxes** with `above_cabinet_id`, then **fillers and end panels**. Requests that do not need each other's answers go out together in one reply.

`declined`: nothing changed; ask what to change. `failed`: say which step stopped and why. An answer that the design changed after the request: read the design again and send that step again on the version it is at now.

### 6. Read it back

When the last requests read `applied`, call `designer_get_design_state` and compare it piece by piece with the plan. Fix only the piece that differs, with its own request. Then a few short sentences: what differs from the plan and why, and only what truly needs the person. Offer one next job, usually the job's materials (`set-materials`).

## What the Designer does

Read [references/designer-facts.md](references/designer-facts.md) before the first request of a build. It says how the Designer's tools behave so a build is right the first time.
