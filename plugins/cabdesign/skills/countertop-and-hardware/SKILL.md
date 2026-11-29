---
name: countertop-and-hardware
description: "Set a CabDesign job's countertop, a different countertop on one wall's run or on the island, a wall's backsplash (on or off, how high, what it is made of), the hardware finish the 3D view shows, and which of the shop's saved hardware sets the job follows. Each change goes to CabDesign as a request the person approves. Use when the person invokes /countertop-and-hardware, names a countertop or a backsplash (quartz, granite, butcher block, a 4 inch splash, full height to the uppers), wants another top on the island or on one run, or names a hardware finish (brushed nickel, matte black) or a hardware set for the job. For the cabinet boards use set-materials."
---

# Countertop and hardware

Put the countertop, the backsplash and the hardware look on a job, the way Project Setup, Countertop And Hardware and each wall's and island's Countertop and Backsplash sections do in CabDesign.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_proposal_status`
- The whole job: `designer_set_project_surfaces`
- One wall's run or one island: `designer_set_countertop`
- One wall's backsplash: `designer_set_backsplash`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`. `designer_set_countertop` takes the wall's or the island's own id as `target_id`, because `id` names the saved design.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What CabDesign does with these

- **A look, never a part.** The countertop, the backsplash and the hardware finish are drawn in the elevation and the 3D view only. CabDesign cuts, counts and prices none of them, so the cut list and the price do not change.
- **The job's top and a run's own.** Every wall run and island uses the job's countertop unless it was given its own. A run's own top wins; an empty `material_id` puts that run back on the job's top.
- **A counter needs cabinets.** A wall with no cabinets shows no countertop and no backsplash. They show once cabinets are on it.
- **The backsplash belongs to a wall.** It is on by default on every wall with cabinets, 100 mm (3 15/16 inches) tall. It is either a set height above the counter, or runs up to the underside of the cabinets hanging above; where nothing hangs above, it rises to where the job's uppers hang by default. Behind a range or a cooktop with a hood above, it runs up to the hood, whatever height is set. It never runs behind a cabinet or across a window. It is made of a countertop material, or matches the countertop when none is picked. An island has no backsplash.
- **The hardware finish** is the metal look of the pulls, appliance handles and door and window hardware in the 3D view.
- **A hardware set** is one of the shop's saved sets of hinges, slides and pulls. The job's cabinets take their hardware from the set the job follows; a cabinet given its own hardware keeps it.

## Steps

### 1. Read the design

Find the project with `list_projects` and confirm which one. Call `designer_get_design_state` with its `id`. Keep:

- the `unit`
- each wall's `id` and `name`, and which walls have cabinets (each cabinet's `wallId` names its wall)
- each island's `id` and `name` (the island's own `id`, never a side's `ref`)
- `countertops`: each countertop material's `id` and `name`, the only ids the countertop and the backsplash take
- `hardwareFinishes` (each `id` and `name`) and `hardwareSets` (by name)
- in `defaults`, `countertopMaterial` and `hardwareMaterial`: the ids the job uses now (empty is the default look)

If the read says the project has more than one room, read it again with `room_id` for the room the person means. Say which room when you send, so they answer with that room open in the Designer.

### 2. Match their words to real rows

- Match the countertop, the finish or the set to a row by its name. Two that could fit, or none: ask which, naming the real ones. Never send a name where an id is asked, and never guess an id. Only the hardware set is sent by its name.
- Nothing fits: say it is not in the shop's library yet, name the ones that are, and say it is added on the Materials page in CabDesign (or with the `set-materials` job). Then carry on once it is there.
- Where it goes: "the countertops", "the whole kitchen", "all the tops" is the job. A wall they name or the island is that run only. When you cannot tell, ask once, recommending the whole job.
- A wall with no cabinets: say it shows no counter or backsplash until cabinets are on it, and send only if they still want it.

### 3. Send the request

- **The job's countertop, hardware finish or hardware set:** `designer_set_project_surfaces` with only what changes. The countertop (`countertop_material_id`) and the finish (the hardware_finish_material_id field) take an id from the read, or `""` for the default look. The set (the hardware_set field) takes a name from `hardwareSets`, or `""` to follow no set. One request can carry all three.
- **One wall's run or one island:** `designer_set_countertop` with `surface` (`wall` or `island`), `target_id` (that wall's or island's id) and `material_id`. `""` puts it back on the job's countertop. One request per run.
- **A wall's backsplash:** `designer_set_backsplash` with `wall_id` and only what changes:
  - off or back on: `on` false or true
  - a height they gave: `mode` `height` and `height_mm` in millimeters (4 inches is 101.6, 6 inches is 152.4)
  - up to the cabinets above: `mode` `to-uppers`, with no `height_mm` (sending a height switches it back to a set height)
  - what it is made of: `material_id` from `countertops`, or `""` to match the countertop

  One request per wall. "Every wall": one request for each wall that has cabinets.

When the person gave every value, send without asking first: their Yes in CabDesign is the check. Requests that do not need each other's answers go out together in one reply. A refusal comes back in the tool's own words (no such countertop, no such set): say it and name the real choices it lists.

Say "waiting for your Yes in CabDesign" on the Designer, pass on any link the answer gives, and end the turn.

### 4. Read it back

When they say they answered, `cabdesign_proposal_status` once for each `proposal_id`.

- `applied`: say what each step's note says. The read's `defaults` show the job's countertop and finish; a run's own top and a wall's backsplash are not in the read, so the step's note is the read-back.
- `declined`: nothing changed; ask what to change.
- `failed`: say which step stopped and why.
- An answer that the design changed after the request: read the design again and send that step again.

## What no tool does yet

Say plainly that it is done in CabDesign, on the page named:

- **Make or change a saved hardware set** (its hinges, slides and pulls): Project Setup, Hardware Sets, with + New Hardware Set.
- **How much countertop stays around a sink or cooktop cutout:** the Shop Details page, Countertops.
- **Charge for a countertop:** CabDesign never prices one. A shop that charges for the top adds it as an extra item in Project Setup, Extra Items And Services.
- **A backsplash on an island, or the slab's height, thickness, overhang or edge:** CabDesign has no setting for these.

## Done

One sentence: what the job's top and each changed run or wall show now, and that nothing is cut or priced. Offer one next job, usually the quote (`quote`).
