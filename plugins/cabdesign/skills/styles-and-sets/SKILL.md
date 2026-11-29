---
name: styles-and-sets
description: "Put a CabDesign job on the shop's saved Styles and Sets, one request each: a construction method, a front style for the whole job or only the uppers (slab, shaker, raised panel, five-piece, glass), and a hardware set. Say where in CabDesign to save, copy or change a construction method, front style, material assignment, hardware set or saved connection, which no tool does from outside CabDesign yet. Use when the person invokes /styles-and-sets, names a door or drawer front style, asks for glass uppers, asks to set a job up with their saved method, fronts or hardware set, or asks to save or change a method, front style, material assignment, hardware set or connection. For one part's board use set-materials."
---

# Styles and Sets

A shop names its building blocks once, on its CabDesign account, and points any job at them: construction methods, front styles, material assignments, hardware sets and saved connections. From here you can point a job at a saved construction method, front style or hardware set. Saving, copying or changing one is done in CabDesign.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_proposal_status`
- Point the job at a saved set: `designer_use_construction_method`, `designer_set_project_front_style`, `designer_set_project_surfaces`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What a saved set does to the job

- **A construction method** sets every construction setting of the job: how the box goes together, the gaps around the doors and drawer fronts, the drawer boxes and the trim. Cut sizes can change across the whole job. A setting made on one cabinet stays.
- **A front style** is how the doors and drawer fronts are built (slab, shaker, raised panel, five-piece or glass) with its frame sizes. Every cabinet that was not given its own style follows it, cabinets added later too, and the uppers can follow a style of their own. The drawing and the cut list change with it.
- **A hardware set** names the hinges, drawer guides and pulls the job orders. Its hinge bores the doors and its drawer guide sizes each drawer box, so the cut list can change. A cabinet or a door given its own pick keeps it.
- **A material assignment** names which material each part is made from. No tool puts a job on one from here yet.
- **A saved connection** is a named way of joining the case corners. A construction method points at one, and naming a connection changes no cut until a method does. No tool works on connections from here yet.

## Steps

### 1. Read the job

Call `list_projects` for the design's id when you do not have it, then `designer_get_design_state`. On a project of several rooms the answer names the rooms: read again with the `room_id` of the room the person means. Keep:

- `constructionMethods`: the shop's saved methods, by name.
- `frontStyles`: each saved front style's `id`, `name` and `panelStyle` (`slab`, `shaker`, `raised-panel`, `5-piece` or `glass`). In `defaults`, `frontStyleId` is the style the job follows (empty: none) and `frontStyleIdUpper` is the uppers' own (empty: they follow the job).
- `hardwareSets`: the shop's saved hardware sets, by name.

The read does not say which method or hardware set the job follows now. When the person asks, say so: on the Designer in CabDesign, Styles and Sets, This job's assignments shows everything the job follows on one sheet.

### 2. Match their words to a saved one

Match by name, and a front style also by its kind ("shaker doors" is the shop's one shaker style). One clear match: use it. Two that could fit, or none: name the real ones and ask which. Never guess a name or an id. An empty list means the shop has none saved yet: say where to make one (step 5) and stop. When the job already follows what they asked for, say so and send nothing.

### 3. Send the requests

- **A construction method**: `designer_use_construction_method` with `method_name` exactly as the read lists it. Say once that every construction setting of the job will follow it, that cut sizes can change across the job, and that what is set on one cabinet stays.
- **A front style for the whole job**: `designer_set_project_front_style` with the style's `front_style_id`, and `applies_to` left out.
- **A front style for the uppers only**: the same with `applies_to` `"uppers"`. "Glass uppers over shaker bases" is two requests, the job's style and the uppers' style, and neither changes the other. When the job already follows the base style, the uppers' request alone does it.
- **Stop following a front style**: `front_style_id` `""`. On the job, it goes back to its own front settings; on the uppers, they follow the rest of the job again.
- **A hardware set**: `designer_set_project_surfaces` with only the hardware_set field: the set's name as the read lists it, or `""` to follow no set. Leave out the countertop and the hardware finish, so they stay as they are.

When the person named what they want, send without asking first: their Yes in CabDesign is the check. Requests that do not need each other's answers go out together in one reply. Say "waiting for your Yes in CabDesign" on the Designer, pass on any link the answer gives, and end the turn.

A name or an id that is not one of the shop's comes back refused with the real ones, and a hidden front style comes back saying it is hidden: pass the reason on and offer the real ones.

### 4. Read it back

When they say they answered: `cabdesign_proposal_status` once for each `proposal_id`.

- `applied`: say what the outcome says each step did. For a front style, call `designer_get_design_state` once and check that `frontStyleId` or `frontStyleIdUpper` holds the style's id.
- `declined`: nothing changed; ask what to change.
- `failed`: say which step stopped and why.
- An answer that the design changed after the request: read the design again and send that step again.

### 5. Saving or changing a saved set: done in CabDesign

No tool saves, copies or changes a construction method, front style, material assignment, hardware set or saved connection from outside CabDesign yet, and none puts a job on a material assignment. Say so in one sentence and name the place below. For a method, a front style or a hardware set, offer to point this job at it once it is saved. Never send another change in its place.

| They want to | Where in CabDesign, on the Designer |
| --- | --- |
| Save this job's construction as a method, start a new one, or copy or change one | Project Setup, Saved Construction Methods: Save this project as a method, New method, or the method's own row |
| Add or change a front style | Project Setup, Front Styles: New front style, or the style's own row |
| Save which part gets which material as a set, change one, or put the job on one | Project Setup, Material Assignments: + New assignment, the set's own row, or Follow an assignment |
| Make, copy or change a hardware set | Project Setup, Hardware Sets: + New Hardware Set. CabDesign's own AI chat on the Designer can also change the part one row of a saved set holds. |
| Add or change a saved connection | Project Setup, Saved Connections: New connection, or the connection's own row |

Construction methods and fronts, material assignments and hardware sets are also under Styles and Sets in the Designer's left menu. To put boards on this job's parts now, without a saved set, use `set-materials`.

## Done

One sentence: what the job follows now. A method, a front style or a hardware set can change cut sizes, so offer the cut list next (`cut-list`).
