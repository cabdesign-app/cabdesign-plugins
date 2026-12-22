# Show the design (reference of the `design-room` skill)

Formerly the `designer-show` skill; its command /cabdesign:designer-show is now /cabdesign:design-room. When to read this file: Change what the CabDesign Designer shows: point the person to the view they ask for (Floor Plan, Elevation, 3D), set the room's look in 3D (the floor and its direction, the room's door, door frame and window frame colors, the ceiling and solid walls), and add, move or remove measurements on a wall's elevation, each made in CabDesign by its own call. Use when the person invokes /designer-show, asks to see a view, to change the floor or door colors in 3D, to add a dimension or measurement to an elevation, to move a dimension row or to take one off. Cabinet Colors, the grid size and the dimension line style are each set by their own call; the other switches of the Show menu stay on the person's screen.

Other tasks this file names, and where each one is now: `design-room` is `design-room`, references/design-room.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_set_room_look` | `find_tools` with `designer_set_room_look`, then `run_add` |
| `designer_add_dimension` | `find_tools` with `designer_add_dimension`, then `run_add` |
| `designer_move_dimension` | `find_tools` with `designer_move_dimension`, then `run_add` |
| `designer_remove_dimension` | `find_tools` with `designer_remove_dimension`, then `run_change` |
| `designer_set_cabinet_colors` | `find_tools` with `designer_set_cabinet_colors`, then `run_add` |
| `designer_set_plan_grid` | `find_tools` with `designer_set_plan_grid`, then `run_add` |
| `designer_set_dimension_style` | `find_tools` with `designer_set_dimension_style`, then `run_add` |
| `designer_add_line` | `find_tools` with `designer_add_line`, then `run_add` |
| `designer_print_drawings` | `find_tools` with `designer_print_drawings`, then `run_read` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `cabdesign_run_steps` | directly (on your list) |

Change how the design is drawn, never what is built. Every tool here is look only: no size, part, cut list, price or buy list changes.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`
- The view: no tool; it is the person's own screen (step 2)
- The room's look in 3D: `designer_set_room_look`
- Measurements on a wall's elevation: `designer_add_dimension`, `designer_move_dimension`, `designer_remove_dimension`
- The plan's colors, the grid and the dimension line style: `designer_set_cabinet_colors`, `designer_set_plan_grid`, `designer_set_dimension_style`
- A line to lay out against, or an island line: `designer_add_line`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and `project_id`. On a project of more than one room, every change takes `room_id`, as the read does.

## House rules

The house rules in SKILL.md apply.

## Steps

### 1. Read the design first

Call `list_projects` for the design's `id` if you do not have it, then `designer_get_design_state`. Keep the `unit`, each wall's id, name, `length_display` and `height_display`, each wall's `openings` (a door's or window's `x0_mm`, `width_mm`, `height_mm` and `sill_mm`), the cabinets' sizes, and `room_look` (the 3D look set now; `all` is every room in the project, each color with its menu name).

On a project of more than one room, read again with the `room_id` the person means (references/design-room.md, step 1) and give it with every change here (references/job-rooms.md).

### 2. Switch the view

"Show me the floor plan", "go to 3D": which view is showing is the person's own screen, not part of the design, so no CabDesign tool changes it from outside and nothing is saved for it. Say that the Views switch at the top of the Designer (Floor Plan, Elevation, 3D) changes it in one click.

In the Elevation, the person shows one wall or one island side on its own by clicking its title in the All walls stack (its hover-over says Show <name> on its own), or by picking it in the select beside the view buttons. The one-wall view's tag starts with All walls, which brings every wall back. The pick stays while they work (Floor Plan or 3D and back, the Cabinet Editor and back). Print follows the pick: the sheet shows that one, titled "Elevation: <name>", and Add To Drawings keeps it. One wall's sheet from outside CabDesign is `designer_print_drawings` with `wall_id` (the `quote-and-reports` skill).

**Appliances on the Floor Plan.** Each appliance draws what it is and its short name inside its own footprint: a range its burners as circles (4 on a 24 or 30 in range, 6 on a 36 in, 6 and a griddle on a 48 in) and RANGE; a refrigerator its door swing toward the room (two leaves for a French door or side-by-side, one for a single door) and REF; a dishwasher DW; a wall oven stack the drop of its door toward the room and OVEN; a range hood a dashed outline of its whole footprint over the range below it, and HOOD; an over-the-range microwave the same dashed outline, and MICRO. A custom appliance shows its own name. A cooktop is drawn inside its countertop cutout as four rings, with its model's name in the cutout where the cutout is wide enough for it. The hood's name stands inside its dashed outline: on screen it moves within that outline to a spot clear of the cabinet labels, so no label, tag or measurement is hidden for it, and every other appliance name also stays inside its own footprint. At Fit every appliance name shows, on screen and on the plan sheet of `designer_print_drawings`, with no name over another name or under a badge; the connector's plan read and Dex's render view carry them too. A name that would meet a badge (a stack badge or a cabinet's warning badge) moves to another spot inside its own footprint, and a range name that fits nowhere along the wall (a 610 range under its hood) is turned 90 degrees and read upright inside the range. RANGE and HOOD share the floor under the hood's outline, and one gives up its spot for the other.

**A cabinet in sections** is drawn section by section: the Elevation shows each divider, the shelves of an open section as solid lines and the shelves behind doors as dashed hidden lines, each at its set height; the Cabinet Editor's Inside Section shows every section's shelves and its 32 mm holes section by section.

### 3. Set the room's look in 3D

`designer_set_room_look` does what the 3D view's Room Look pop-up does. Only the 3D picture changes: the floor plan, the elevation, the cut list and the prices stay the same.

- **The fields:** `floor`, `floor_angle_deg`, `door_color`, `door_frame_color`, `window_frame_color`, `ceiling` and `solid_walls`. Send only the fields the person named, all in one call. `floor_color` and `floor_style` are gone: a floor color is a `floor` choice.
- **Doors here are the room's doors**, the doorways in the walls. A cabinet door's look comes from its material: use `set-materials` for that.
- **`scope`** is `room` for the open room or `all`. Scope `room` changes the open room; scope `all` changes every room that has no look of its own, and the answer names each room that keeps its own (on a one-room project that is the room). A room's own value wins over every room's. `reset` true clears the scope's whole look; every change is one undo step.
- **The floor** (`floor`) is one choice: a starter floor or the shop's own Flooring, by name or id; `standard` (Standard Floor); `plain` (Plain Color in the standard color); `plain:#rrggbb` (Plain Color) or `tile:#rrggbb` (Tile Pattern) in that color. `""` takes it back to the default: Standard for every room, the every-room floor for one room. The starter floors are White Oak Plank, Light Oak Plank, Natural Oak Plank, Honey Oak Plank, Dark Walnut Plank, Oak Herringbone and Whitewashed Plank (wood), Rustic Oak Laminate (laminate plank), White Stacked Tile and Charcoal Slab Tile (tile), Beige Marble Tile (stone) and Gray Concrete (concrete). The shop's own floors are its Flooring rows in the Materials Library (`materials` skill), offered after the starters. A picture is drawn at its real size.
- **The floor's direction** (`floor_angle_deg`): 0 to 359 whole degrees, clockwise as seen on the floor plan; 0 is the floor as drawn before, 90 a quarter turn. It stays when the floor changes.
- **The ceiling** (`ceiling`): `on` closes the room over the cabinets at its ceiling height; `off` keeps one room open when every room's ceiling is on; `""` goes back to the default, off. Seen from above, the room stays open.
- **Solid walls** (`solid_walls`): `on` draws the walls, the floor and the ceiling solid from every side, so the walls nearest the camera no longer fade; `off` keeps one room's walls fading when every room's are solid; `""` goes back to the default, fading.
- **Read it back** with `designer_get_design_state`: `room_look` lists for each scope the `floor` (its choice, as above) with `floor_name`, `floor_angle_deg`, the ceiling, `solid_walls` and each color with its name.
- **A color is `#rrggbb` in lower case.** Room Look's named colors: Warm White `#f3f1ec`, White `#fafafa`, Light Gray `#d9dbdd`, Gray `#9a9ea3`, Charcoal `#4a4e54`, Black `#1f2124`, Sage Green `#b7c4b0`, Soft Blue `#b8c9d6`, Navy `#2f4560`. Any other color goes only by the code the person gives. A color they name that is none of these (oak, walnut, a paint brand's name) and has no code: ask once, offering the nearest named colors as lettered choices, or tell them Room Look's Pick Another Color takes any color.
- **Back to the standard look:** `""` puts one field back to Standard; `reset` `true`, sent alone, puts the whole look back.

### 4. Measurements on a wall's elevation

- **Add one:** `designer_add_dimension` with `wall_id` and two points in millimeters: `x1_mm` and `x2_mm` across from the wall's left end seen facing it, `z1_mm` and `z2_mm` up from the floor. It reads the longer way between the two points, across or up and down, never a diagonal. Each point stays on the wall: 0 to its length across, 0 to its height up. A wall holds at most 24 added measurements.
- **Where the points come from:** the person's words, or a size the read gives (the wall's length and height, an opening's left edge, width, sill and height, a cabinet's sizes). A point you would have to guess is asked for, once, with lettered choices. Before you send, say in one line what it measures, in the project's unit: from where to where, and what it will read.
- **Move a row:** `designer_move_dimension` moves a row of measurements, as dragging it does; no number changes. `row` is `lower` (the base cabinets' row), `upper` (the uppers' row), `wall` (the wall length line), `wallParts` (the Wall parts row: the wall start, each wall part's two ends and the wall end), or `redLower` and `redUpper` (the base cabinets' and the uppers' Gaps and joins rows in the all walls view). `offset_mm` is how far below its own place the row is drawn; a minus number draws it above. `reset` `true` puts it back in its own place. Give one of the two, never both. A row goes at most 1500 mm either way, and the answer's note says when it was held at that limit.
- **Take one off:** `designer_remove_dimension` with `wall_id` and the measurement's `number`. Use a number only from a wall's `measurements` in the read or from the note of the change that added it ("Added measurement 2 to the elevation of ..."). A read from outside CabDesign does not list the measurements on a wall yet, so without that note never guess a number: tell the person to take it off on that wall's Elevation in CabDesign, with the circled x beside the measurement. The other measurements keep their numbers, and `cabdesign_undo_change` brings a removed one back.

### 4b. The plan's colors, the grid and the dimension lines

Each of these is saved with the project and changes only how the drawing looks: no size, part, cut list or price. Send only what the person named.

- **Cabinet colors on the plan:** `designer_set_cabinet_colors` with `colors`: any of `upper`, `base`, `tall`, `island`, `appliance` and `accessory`, each a `#rrggbb` code in lower case (the one the person gave, or a named color of step 3 when they named it), or `""` to put one kind back to the theme color. `reset` `true`, sent alone, puts all six back. A color named with no code and none of the named colors (blue): ask once, offering the nearest named colors as lettered choices.
- **The grid:** `designer_set_plan_grid` with `grid_mm`, the size of one square in millimeters, 10 to 10000 (6 inches is 152.4). The project keeps one size for metric units and one for inch units, and this sets the one for the person's units. It never snaps or moves anything. Whether the grid shows is the person's own screen, in the Show menu.
- **The dimension lines:** `designer_set_dimension_style` with any of `marks` (`slash`, `arrow` or `dot`), `weight` (0.5 to 2.5 times the usual line, so 1 is the usual and 2 is twice as heavy) and `color` (`#rrggbb`, or `""` for the theme's inks). A weight said only in words (thick): ask once for the number, offering 1.5 and 2.
- Two or more of these go as one `cabdesign_run_steps` call. Say what the answer says was set, with the grid in the person's unit (a square of 152.4 mm in a project in inches is 6").

### 4c. A line to lay out against

`designer_add_line` adds a line with no thickness, as the Designer's guide and island lines do. It cuts nothing and changes no size, part or price.

- **`kind`** is `guide` (no side takes cabinets: a line to lay out against) or `island` (cabinets sit on it).
- **From a wall:** `wall_id` and `distance_mm` (how far into the room, in millimeters). The line runs parallel to that wall and as long as it, as that wall's Add Guide Line does; an `island` line turns the island's Front on.
- **In the room:** with no `wall_id`, the line is the Build menu's island line across the middle of the room, or, with `x_mm`, `y_mm`, `heading_deg` and `length_mm`, the Island line tool's line from that point, that long, at that heading. Give these only as the person gave them or as a size the read gives.
- A distance said in inches is converted exactly (inches times 25.4). Say what was made in the project's unit: which wall the line is parallel to and how far into the room.

### 5. Make it, then read the answer

Make the change. Two or more changes go as one `cabdesign_run_steps` call with a new `idempotency_key`.

The answer says `applied` (say what the step's note says in one sentence; for a measurement, its number and what it reads) or `failed` (nothing was written: say the step and `error.message`, and fix that step). `conflict`: nothing changed; send the same call again with the same key.

## What has no tool yet

The first three below are set by their own tool (step 4b). For the others no tool does it from outside CabDesign yet: say so in one sentence and send the person to the place. Never send another tool in its place: a material is not a color on the plan, and the Room Look is not the cabinets.

- **Cabinet Colors** (the color of each kind of cabinet on the floor plan and the elevation, saved with the project) are set with `designer_set_cabinet_colors`; their menu is the Designer's Show menu (the eye in the left rail, or press D), Cabinet Colors.
- **The floor plan grid's size** is set with `designer_set_plan_grid`; its menu is the Show menu, Grid Size (a size from the list, or Your Own Size in the project's unit).
- **The dimension line style** (the end marks Slash, Arrow or Dot, the weight, and the color) is set with `designer_set_dimension_style`; its menu is the Show menu, Dimension line style.
- **Every other switch of the Show menu** (showing the uppers or the grid on the floor plan, how much of the measurements to show): the same menu.
- **A picture of the view:** no tool draws one from here; the person looks at it in the Designer.

## Done

One sentence: what the drawing shows now. Offer one next task, usually the next room change (`design-room`) or the project's materials (`set-materials`).
