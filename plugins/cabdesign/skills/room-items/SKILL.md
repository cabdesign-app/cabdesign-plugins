---
name: room-items
description: "Put what stands in a room onto its walls in CabDesign, each as a request the person approves: windows and doors (place, size, kind and hinge side), bought appliances (fridge, range, dishwasher, wall oven stack, range hood or a custom one) and the sink and faucet on a base cabinet; change or remove a window or a door. Use when the person invokes /room-items, or asks to add, move, resize, change or remove a window, door or doorway, add an appliance, or make a base the sink base or put on or take off its sink or faucet. Columns, posts and decorative items (plant, rug, table, stool, picture, person) have no tool yet: this skill sends the person to Room Items on the Designer for them. For walls and cabinets use design-room."
---

# Room items

Windows, doors, appliances and sinks are what the cabinets fit around. Put them on the walls first, then build the cabinets (`design-room`).

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_proposal_status`
- Windows and doors: `designer_add_opening`, `designer_update_opening`, `designer_delete_opening`
- Appliances: `designer_add_appliance`
- Sinks and faucets: `designer_set_sink_base`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What CabDesign does with each item

### Windows and doors

- A window or a door is an opening in a wall. Its place counts from the left end of its wall, seen from inside the room facing that wall: `x0_mm` is the opening's left edge. `width_mm` and `height_mm` are the opening in the wall.
- A window takes `sill_mm`, the height of its bottom from the floor. A door stands on the floor and takes no sill.
- `subtype` is its kind. A door: `""` (a plain door), french, bifold, sliding, pocket or doorless (a doorway with no door). A window: `""` (a plain window), single-hung, double-hung, casement, awning, slider, picture or transom. Leave it out when the person named no kind.
- A hinged door's hinge side goes in only when the person said it or a drawing shows it, and one way only: `hinge_near_wall_id`, the wall that meets this one at the corner nearer the hinges (use it whenever they name the side by a wall or a corner, as "hinged on the closet wall side"), or `hinge`, left or right seen from the room facing the wall. A window and a doorless opening take no hinge.
- CabDesign refuses an opening whose top would be above the wall's height (a window's sill plus its height, a door's height). An opening that runs past the wall's end is pulled back to the end, and the answer says what it came to: tell the person.
- Cabinets are not placed across an opening, so a wall's windows and doors go on before its cabinets.
- The read lists each wall's `openings`, each with its `index` on that wall, its type, kind, place and size, and a door's hinge side. `designer_update_opening` and `designer_delete_opening` name an opening by `wall_id` and that `index`.

### Appliances

- An appliance is bought, never built: it takes its width in the run, the cabinets beside it fit to it and cannot cross it, and it is never on the cut list.
- `kind` is fridge, range, dishwasher, oven-stack (a wall oven stack), hood (a range hood, hung in the upper row) or custom (any other bought appliance).
- `wall_id` is the wall, or an island side's `ref` from the read. The appliance goes at the end of that run as it stands now (a hood at the end of the upper run), so add it in its turn as the run is built from the wall's left end.
- Left out, its size starts at its kind's usual size. Give `width_mm`, `height_mm` and `depth_mm` only from the person or from the maker's own spec sheet for the model they named.
- A hood may take `vent`: ducted or recirculating. No other kind has a vent.
- The read lists a placed appliance among the cabinets, with type `appliance`, and counts it under `summary.parts`, not as a cabinet.

### Sinks and faucets

- A sink and its faucet sit on a base cabinet and never change its size. Only a base cabinet takes one; anything else is refused.
- `designer_set_sink_base` takes the cabinet's id and what to change: `sink_base` true marks it as the sink base (named SB); `sink` true drops the starting sink into the countertop over it and its top becomes open rails, which is how a sink base is built (false takes the sink off and leaves the rails); `faucet` true adds a faucet lined up on the sink (false takes it off).
- When the person asks for "the sink base", send `sink_base`, `sink` and `faucet` all true, the way a sink base comes in CabDesign's catalog, unless they said no sink or no faucet. Say once that its top becomes open rails.
- One of the person's own sinks or faucets goes on with `sink_appliance_id` or `faucet_appliance_id`, the row's id exactly as a CabDesign answer gave it. Never guess one. With no id given, the person picks it on the Designer, in the Catalog's Sinks and faucets.
- The read lists each sink and faucet under `appliances`, with `hostCabinetId`, the cabinet it sits on.
- A new sink base cabinet is a cabinet: the `design-room` job adds it.

## What has no tool yet

Say it plainly, name the place in CabDesign, and never stand in for the item with something else (a custom appliance, a filler or a doorway), because each of those is a different thing on the drawings and the lists.

- **A column, a post or a decorative item** (Plant, Rug, Table And Chairs, Stool, Wall Picture, Person For Scale): no tool adds, moves, turns, resizes, locks or removes one from here yet. Say: "I can't add a column from here yet. In CabDesign, open the Designer, open Room Items (under Designer in the left menu), and click Column under Columns And Posts for that wall (the panel asks which wall when none is picked). Type its real size and its place (From The Wall Start) in its panel on the right, then press Lock Size." A column or a post holds its width floor to ceiling, so the cabinets beside it fit to it. A decorative item is For Looks Only: it never changes a cabinet, a cut or a price. Turn It and Remove are in the same panel.
- What is already there can still be read: `designer_get_design_state` lists columns, posts and decorative items under `roomObjects`, each with its kind, wall, place and size. Read them before planning cabinets on that wall.
- **A placed appliance** is resized, moved, removed or changed to another kind on the Designer: select it and use its panel (its Appliance type for the kind).
- **A sink or a faucet** is resized or moved on the Designer, from the cabinet's own panel (its Sink and faucet section).
- **A project of more than one room**: a read without `room_id` names the rooms; read again with the one the person means. A change on such a project is refused from here for now: say the person makes it in CabDesign on that room's Designer (Room Items), and stop.

## Steps

### 1. Read the design first

Call `list_projects` when the design's id is not known yet, then `designer_get_design_state`. Keep the `unit`, each wall's id, name, length and height, each wall's `openings`, the cabinets with their `displayName` and type, `roomObjects` and `appliances`.

### 2. Match the words to real things

- The wall by its name in the read. Two that could fit, or none: ask which, naming the real ones.
- An opening to change or remove by its type, place and size in the read. Two that could fit: ask which, describing each in the project's unit ("the 36 in window 42 in from the left end"). Never guess an `index`.
- The cabinet for a sink by its `displayName` or tag. It has to be a base.

### 3. Get every size, then ask once

- **A window**: its place, width, height and sill. **A door**: its place, width and height, its kind, and for a hinged door its hinge side.
- **An appliance**: its kind, its wall, and its width, since it holds that width in the run. Offer the kind's starting size as a choice when they have no width yet. Height and depth only when the person or the maker's sheet gives them.
- **A sink**: which base cabinet, and whether it gets the sink, the faucet or both.
- A place given another way is worked out, with the sum said: "centered on the 120 in wall: 120 less 36, halved, is 42 in from the left end".
- Before sending, check a window's sill plus its height, and a door's height, against the wall's height from the read.

Ask for everything missing in one short numbered list, each question with lettered choices and your recommendation first, at most six. A photo prints no sizes: every size seen only in a picture is asked for. End the turn.

When the person already gave every value and asked you to send it, skip the question and send: their Yes in CabDesign is the check.

### 4. Send the requests

1. Convert every length to millimeters exactly (inches times 25.4).
2. A wall's windows and doors go before its cabinets. Requests that do not need each other's answers go out together in one reply.
3. Removing a door or a window: say which one, by its place and size, in the same reply.
4. Each change answers with a `proposal_id`: say "waiting for your Yes in CabDesign, on the Designer", and end the turn.

A refused request comes back with a sentence and no `proposal_id`: nothing was asked. Say the reason in plain words and offer one fix (a window too tall for the wall: check its sill and height).

### 5. Read it back

When the person says they answered: `cabdesign_proposal_status` once for each `proposal_id`.

- `applied`: `designer_get_design_state` once. Check each item is on its wall at the place and size asked; say what an opening pulled back to the wall's end came to. Where a cabinet on that wall now crosses a window or door, say which.
- `declined`: nothing changed; ask what to change.
- `failed`: say which step stopped and why.
- An answer that the design changed after the request: read the design again and send that step again on the version it is at now.

Then one sentence on what is now on the wall, in the project's unit, and offer one next job, usually the cabinets on that wall (`design-room`).
