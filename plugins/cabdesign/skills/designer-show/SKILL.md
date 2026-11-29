---
name: designer-show
description: "Change what the CabDesign Designer shows: switch the view (Floor Plan, Elevation, 3D), set the room's look in 3D (floor color and style, the room's door, door frame and window frame colors), and add, move or remove measurements on a wall's elevation, each as a request the person approves in CabDesign. Use when the person invokes /designer-show, asks to see a view, to change the floor or door colors in 3D, to add a dimension or measurement to an elevation, to move a dimension row or to take one off. Cabinet Colors, the grid size and the dimension line style have no tool yet: this skill sends the person to the Designer's Show menu for them."
---

# Show the design

Change how the design is drawn, never what is built. Every tool here is look only: no size, part, cut list, price or buy list changes.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_proposal_status`
- The view: `designer_set_view_mode`
- The room's look in 3D: `designer_set_room_look`
- Measurements on a wall's elevation: `designer_add_dimension`, `designer_move_dimension`, `designer_remove_dimension`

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

Call `list_projects` for the design's `id` if you do not have it, then `designer_get_design_state`. Keep the `unit`, each wall's id, name, `length_display` and `height_display`, each wall's `openings` (a door's or window's `x0_mm`, `width_mm`, `height_mm` and `sill_mm`), the cabinets' sizes, and `room_look` (the 3D look set now; `all` is every room in the job, each color with its menu name).

If it answers that the project has more than one room, say these tools can only work on a single-room project from outside CabDesign yet, tell the person where to do it on the Designer (the Views switch at the top, the 3D view's Room Look menu, or Add measurement in a wall tag's + Add cabinet menu), and stop.

### 2. Switch the view

"Show me the floor plan", "go to 3D": `designer_set_view_mode` with `mode` `plan` (Floor Plan), `elevation` (Elevation) or `three` (3D). On the person's Yes the Designer switches to that view; nothing in the design changes. Say once that the Views switch at the top of the Designer (Floor Plan, Elevation, 3D) does the same in one click.

### 3. Set the room's look in 3D

`designer_set_room_look` does what the 3D view's Room Look menu does. Only the 3D picture changes: the floor plan, the elevation, the cut list and the prices stay the same.

- **The fields:** `floor_color`, `floor_style` (`tile` is Tile Pattern, `plain` is Plain Color), `door_color`, `door_frame_color` and `window_frame_color`. Send only the fields the person named, all in one request.
- **Doors here are the room's doors**, the doorways in the walls. A cabinet door's look comes from its material: use `set-materials` for that.
- **`scope` is `all`**, every room in the job, which on a one-room project is the room.
- **A color is `#rrggbb` in lower case.** The menu's named colors: Warm White `#f3f1ec`, White `#fafafa`, Light Gray `#d9dbdd`, Gray `#9a9ea3`, Charcoal `#4a4e54`, Black `#1f2124`, Sage Green `#b7c4b0`, Soft Blue `#b8c9d6`, Navy `#2f4560`. Any other color goes only by the code the person gives. A color they name that is none of these (oak, walnut, a paint brand's name) and has no code: ask once, offering the nearest named colors as lettered choices, or tell them Room Look's Pick Another Color takes any color.
- **Back to the standard look:** `""` puts one field back to Standard; `reset` `true`, sent alone, puts the whole look back.

### 4. Measurements on a wall's elevation

- **Add one:** `designer_add_dimension` with `wall_id` and two points in millimeters: `x1_mm` and `x2_mm` across from the wall's left end seen facing it, `z1_mm` and `z2_mm` up from the floor. It reads the longer way between the two points, across or up and down, never a diagonal. Each point stays on the wall: 0 to its length across, 0 to its height up. A wall holds at most 24 added measurements.
- **Where the points come from:** the person's words, or a size the read gives (the wall's length and height, an opening's left edge, width, sill and height, a cabinet's sizes). A point you would have to guess is asked for, once, with lettered choices. Before you send, say in one line what it measures, in the project's unit: from where to where, and what it will read.
- **Move a row:** `designer_move_dimension` moves a row of measurements, as dragging it does; no number changes. `row` is `lower` (the base cabinets' row), `upper` (the uppers' row), `wall` (the wall length line), or `redLower` and `redUpper` (the base cabinets' and the uppers' Gaps and joins rows in the all walls view). `offset_mm` is how far below its own place the row is drawn; a minus number draws it above. `reset` `true` puts it back in its own place. Give one of the two, never both. A row goes at most 1500 mm either way, and the request's note says when it was held at that limit.
- **Take one off:** `designer_remove_dimension` with `wall_id` and the measurement's `number`. Use a number only from a wall's `measurements` in the read or from the note of the request that added it ("Added measurement 2 to the elevation of ..."). A read from outside CabDesign does not list the measurements on a wall yet, so without that note never guess a number: tell the person to take it off on that wall's Elevation in CabDesign, with the circled x beside the measurement. The other measurements keep their numbers, and Undo brings a removed one back.

### 5. Send, then read the answer

Send the request. Requests that do not need each other's answers go out together in one reply. Say "waiting for your Yes in CabDesign", on the Designer, and end the turn.

When the person says they answered: `cabdesign_proposal_status` once for each `proposal_id`. `applied`: say what the step's note says in one sentence (for a measurement, its number and what it reads). `declined`: nothing changed; ask what to change. `failed`: say which step stopped and why.

## What has no tool yet

No tool does these from outside CabDesign yet. Say so in one sentence and send the person to the place. Never send another tool in its place: a material is not a color on the plan, and the Room Look is not the cabinets.

- **Cabinet Colors** (the color of each kind of cabinet on the floor plan and the elevation, saved with the project): the Designer's Show menu (the eye in the left rail, or press D), Cabinet Colors.
- **The floor plan grid's size:** the Show menu, Grid Size (a size from the list, or Your Own Size in the project's unit).
- **The dimension line style** (the end marks Slash, Arrow or Dot, the weight Thin, Normal or Thick, and the color): the Show menu, Dimension line style.
- **Every other switch of the Show menu** (showing the uppers or the grid on the floor plan, how much of the measurements to show): the same menu.
- **A picture of the view:** no tool draws one from here; the person looks at it in the Designer.

## Done

One sentence: what the drawing will show on their Yes. Offer one next job, usually the next room change (`design-room`) or the job's materials (`set-materials`).
