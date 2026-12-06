# Edit a cabinet (reference of the `edit-cabinets` skill)

Formerly the `edit-cabinet` skill; its command /cabdesign:edit-cabinet is now /cabdesign:edit-cabinets. When to read this file: Change a cabinet that is already in a CabDesign design, the way its panel and the Cabinet Editor do: the front (doors, drawers, open, a door and a drawer, a lift-up or bi-fold door), how many drawers and how tall each front is, drawers below and doors above in one box, shelves and their heights, closet rods, a corner cabinet's shape, finished ends and applied panels, the 32 mm holes, handles on one cabinet or on every cabinet, the door style, hinges and slides, a filler's scribe, the sink base with its sink and faucet, and how the box itself is built (frameless or face frame, the back, the nailers). Use when the person invokes /edit-cabinet, or names a cabinet and asks to change any of these. To add, resize, move or delete a cabinet use design-room; for the whole job's materials use set-materials.

Other jobs this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `design-room` is `design-room`, references/design-room.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `cabdesign_get_change` | directly (on your list) |
| `designer_set_cabinet_front` | `find_tools` with `designer_set_cabinet_front`, then `run_add` |
| `designer_set_drawer_count` | `find_tools` with `designer_set_drawer_count`, then `run_add` |
| `designer_set_drawer_heights` | `find_tools` with `designer_set_drawer_heights`, then `run_add` |
| `designer_set_shelves` | `find_tools` with `designer_set_shelves`, then `run_add` |
| `designer_set_closet_rod` | `find_tools` with `designer_set_closet_rod`, then `run_add` |
| `designer_set_line_boring` | `find_tools` with `designer_set_line_boring`, then `run_add` |
| `designer_set_exposed_sides` | `find_tools` with `designer_set_exposed_sides`, then `run_add` |
| `designer_set_applied_panels` | `find_tools` with `designer_set_applied_panels`, then `run_add` |
| `designer_set_corner_shape` | `find_tools` with `designer_set_corner_shape`, then `run_add` |
| `designer_set_all_handle_type` | `find_tools` with `designer_set_all_handle_type`, then `run_change` |
| `designer_set_cabinet_field` | directly (on your list) |
| `designer_set_cabinet_construction` | `find_tools` with `designer_set_cabinet_construction`, then `run_add` |
| `designer_set_sink_base` | `find_tools` with `designer_set_sink_base`, then `run_add` |
| `designer_set_mount_height` | `find_tools` with `designer_set_mount_height`, then `run_add` |
| `designer_split_filler` | `find_tools` with `designer_split_filler`, then `run_add` |
| `designer_set_filler_return` | `find_tools` with `designer_set_filler_return`, then `run_add` |
| `designer_apply_hardware` | `find_tools` with `designer_apply_hardware`, then `run_add` |
| `hardware_search_hardware` | `find_tools` with `hardware_search_hardware`, then `run_read` |
| `designer_set_cabinet_joint` | `find_tools` with `designer_set_cabinet_joint`, then `run_add` |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `cabdesign_run_steps` | directly (on your list) |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_update_cabinet_dim` | directly (on your list) |
| `designer_restore_version` | `find_tools` with `designer_restore_version`, then `run_add` |

Change what a cabinet is and how it is built, the way the person would in CabDesign: select the cabinet on the Designer, then **Open editor** on its panel. Its size and its place on the wall belong to `design-room`.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_get_change`
- Fronts and drawers: `designer_set_cabinet_front`, `designer_set_drawer_count`, `designer_set_drawer_heights`
- Inside the box: `designer_set_shelves`, `designer_set_closet_rod`, `designer_set_line_boring`
- Ends and corners: `designer_set_exposed_sides`, `designer_set_applied_panels`, `designer_set_corner_shape`
- Handles on every cabinet, or on every cabinet of one kind: `designer_set_all_handle_type`
- One cabinet's own settings and build: `designer_set_cabinet_field`, `designer_set_cabinet_construction`, `designer_set_sink_base`
- A filler or end panel hung in the upper row, and a floor filler split in two: `designer_set_mount_height`, `designer_split_filler`
- A return behind a filler's end: `designer_set_filler_return`
- A maker's part on cabinets, and a cabinet's hardware markup: `designer_apply_hardware`, with `hardware_search_hardware` to find the part
- A drawer box joint and where its connectors go: `designer_set_cabinet_joint`
- What every new cabinet of the job starts from: `designer_set_project_defaults`
- Several changes as one job, and putting one back: `cabdesign_run_steps`, `cabdesign_undo_change`

Every Designer tool takes `id`, the saved design's id from `list_projects`, an optional `project_id`, and `room_id` on a project of several rooms. Every one but `designer_set_all_handle_type`, `designer_apply_hardware` and `designer_set_project_defaults` also takes `cabinet_id`, the cabinet's `id` from the read. `designer_apply_hardware` takes `cabinet_ids`, a list, or `every_cabinet` true. `designer_set_project_defaults` takes `defaults`. `hardware_search_hardware` takes `query`.

## House rules

The house rules in SKILL.md apply.

## What CabDesign enforces

- **Only a cabinet has these.** A filler, an end panel and an appliance have no front, drawers, shelves, rod, handle, holes or box to build. A filler takes only its scribe, its board and its hidden mounting panel (`designer_set_cabinet_field`: `scribe_mm`, a material, `filler_mount_panel` `left` or `right` with `filler_mount_panel_depth_mm`). Say so instead of making a change.
- **A hung filler or end panel moves like an upper.** One hung in the upper row (the read gives it `run` `upper` and `mount_height_mm`) moves with `designer_set_mount_height` and `value_mm`, its bottom from the floor; one standing on the floor has no mount height and is refused. A floor filler that should stop below a window and start again above it is split with `designer_split_filler` (`to_neighbours` true, `lower_top_mm` with `upper_bottom_mm`, or `at_mm`): the filler keeps its id as the lower piece and the upper piece is a new filler with its own id, each its own filler from then on. The `design-room` skill (references/design-room.md) has the steps.
- **A filler's return is a strip, not an applied panel.** `designer_set_filler_return` takes `cabinet_id` and `ends` (`none`, `bottom`, `top` or `both`): a flat strip of the filler's own board behind that end, as wide as the filler, back to the wall. `bottom` closes the gap under a hung filler, flush with the upper beside it; `top` is for a floor filler, which takes only `top`. The upper never gets an applied bottom instead. Read `filler_return` back from `designer_get_design_state`. The `design-room` skill (references/design-room.md) has the steps. Its depth is the filler's face less its board; a filler with no typed depth follows the door face beside it, and setting the return writes that face as the filler's Depth. A face 60 mm or less from the wall is refused, so set the filler's Depth (`designer_update_cabinet_dim` key `depth`) first.
- **A refused change comes back at once.** CabDesign works most changes out on the saved design before it makes them. A change it refuses comes back right away in its own words, and nothing is written: pass the reason on.
- **Doors.** Left out, `door_count` is the Designer's starting count for the width, and the answer says it. An opening takes one door or a pair, so `door_count` is 1 or 2 (his FD1381 A); three or more doors come from splitting the box into openings (a vertical partition, or sections), never from a higher `door_count`. One door is built as asked on any width, and a door can be any size. Nothing is refused for a door's size and nothing needs the person's yes or a box ticked. A door note comes from only two places, each a Worth Knowing note that changes nothing: a Door Max Width or Door Max Height the shop typed on Shop Details or in Project Defaults, Size Checks (with none typed, no note), and the hinge count notes (`design-room` skill, check-design: the picked hinge maker's own chart, or Salice's stand-in where the maker prints none). Pass on a note as given, and never say a door is too tall or too wide.
- **Doors that lift.** A lift-up is one door that flips up; a bi-fold is one front of two panels that fold up. Neither has a hinge side or a door count, and neither goes on a corner cabinet or on a front that shares a drawer. A box outside its lift's range is still built, with an Out Of Spec warning in the maker's words: pass it on.
- **Drawer fronts fill the face they share.** Heights go top drawer first, each above 0, and together they must add up to that face. Fronts that do not add up, or a front that leaves the others no height, are refused with the arithmetic (their sum, the face, the difference). A typed height is stored as typed: no front is raised to a minimum, and a project saved before 12/05/2026 keeps its automatic drawer fronts at their old 40 mm floor, which the Problems list says as a Worth Knowing row (`drawer_fronts_floor`). The person's fronts are theirs: show the arithmetic and ask which front, or the box, gives. Never change one on your own.
- **Heights are from the floor.** A shelf's height is to its top; a rod's height is to its center. A height that does not fit is refused in words. A rod that comes close under the shelf above is still built, and the answer says so: pass it on. The room 3D, the Cabinet Editor's 3D and the elevation draw every shelf and closet rod at the height the cut list uses.
- **A closet rod's finish**: `designer_set_closet_rod` with `on` true takes `rod_finish` and `flange_color`. `rod_finish` is a hardware finish from the person's material library (Brushed Nickel, Matte Black, Brass, Chrome, or their own), a hardwood from the library (a solid wooden rod, such as White Oak), or a color as `#rrggbb`; `flange_color` is a hardware finish or a color `#rrggbb`, never a wood. Give either by its library name or id; `""` takes the box's own value away, so its rods follow the project's closet rod finish again (or the standard steel when the project has none). A call that gives only `rod_finish` or `flange_color` on a box that already hangs rods leaves the rods where they are and changes only the finish. An unknown name (the refusal lists the library's rows that fit), a sheet good, a wood flange or a bad color is refused in words and nothing changes. Every rod in the box takes the finish; the room 3D and the Cabinet Editor 3D draw it, and the buy list and the vendor order name it ("Closet rod, White Oak, Matte Black Flanges"). The customer quote names it under Closet Rods: in the Specification on a quote priced from the design, or in Included With Your Cabinets with its count on a quote priced by a rate, never with a cut length. The project's own default goes through `designer_set_project_defaults` `defaults.closetRodFinish` (the `hardware` skill). `designer_get_design_state` also gives each cabinet with shelves `shelf_places`, one per shelf bottom to top, stated or spaced evenly: `top_from_floor_mm` and `top_above_inside_bottom_mm` (above the box's inside bottom, or the divider under its section; `section` on a box built in sections), each with its `_display` twin in the person's unit. Use them to confirm where a shelf or a rod sits; `shelf_heights_mm` still lists only the heights a person stated. Read the finish back with `designer_get_design_state`: on the cabinet `closet_rod_finish` and `closet_rod_flange_color` name the box's own values by their library names or the color, and `closet_rod_finish_words` says what its rods are drawn and bought in, its own over the project's ("White Oak, Matte Black Flanges"); a box with no finish of its own carries no `closet_rod_finish`, only the words it takes from the project; on the job `closet_rod_finish_default` is `{ rod_finish, flange_color }`, by name.
- **Closet rods**: any number in a box, one over the other (two for a double hang). Rods closer than a rod are built and said, unless the hardware set's Closet Rod prints a Rod Diameter they would overlap at; two at one height are refused. None in a box split by a partition, a corner cabinet or a drawer section.
- **Sections** (drawers below and doors above in one box): 2 or more, listed bottom up, each divider with room under and over it, in a frameless base or tall only, never with a partition. A drawer over a door is two sections. A box in sections builds only its sections' shelves; its own box-wide shelves stay stored and come back when a front `type` takes the sections off. A section's placed shelf heights are kept when the list is sent again with that section's front and shelf count unchanged.
- **Suggested finished ends.** The Designer reads the layout and marks a cabinet end that faces the room as finished, and a notice says so ("We marked 2 cabinet ends as finished: T1 left and T3 right") with Show Me, which opens that cabinet's Finished Sides And End Treatments. A suggested finished end gets a finished face and its edgebanding and adds a shop note; it never changes a cut size. When the person asks about that notice, say this; a side they want set is `designer_set_exposed_sides`.
- **"Subside panel" means two things.** In CabDesign the Subside Panel is the hidden inner side under an applied panel, not the finished panel itself. When the person says "subside panel", or words that could mean either, ask which they mean before you change anything.
- **Applied panels** never go on a corner cabinet. A thicker side panel makes the box between the panels narrower, unless the project keeps the box size. A top or bottom panel never changes the cabinet's height, so the box and its fronts get shorter. Boards add up in their exact sizes: say the thickness the answer gives. A top or bottom panel can run past either end of the cabinet (B1's top 36 mm past its right end, over the filler to the wall): `extend_left_mm` or `extend_right_mm` (0 takes it off; left out, it stays) or `extend_to_wall` (`left`, `right` or `both`, worked out once and stored as the number). It works only at an end the joint leaves open (a top `over`, a bottom `under`) or with no side panel there; the cabinet's width never changes, and the cut list, its edgebanding and the 3D follow. A filler under it is fine; a filler that rises through it is allowed and the answer says so (split or lower the filler); a cabinet or appliance in the way is refused by name with the most that fits: pass that on. A side panel has no extension: its reach below, in front of and behind the box is `designer_set_cabinet_construction` `settings` `sidePanelBottomDatum`, `sidePanelBottomAdjust`, `sidePanelFrontAdjust` and `sidePanelBackAdjust` (millimeters forward of the case back: a positive number stops the side short of the back, a negative one runs it past the back to scribe to a wall).
- **32 mm holes** go only in a box side (or the Subside Panels under an applied panel) and a vertical partition. A side turned off keeps the holes its hinge plates or drawer runners need. 32 mm and 5 mm stay millimeters in every unit.
- **Use The 32 mm System is not the holes.** The holes say whether a side is drilled; the system says whether an adjustable shelf rests on those holes. Off keeps a shelf at the height typed or given (asked 1907, it stays 1907) and every hole still drills, in the cut list and the CNC files. On rests the shelf on a hole row, and `designer_set_shelves` says so for each shelf it moved ("asked 1907 mm, set 1892.5 mm, on hole 7 from the top: the shelf rests on the pin, 2.5 mm above the hole center"): pass that sentence on, never a different number. The shop sets it for new projects, and a cabinet can set its own (project, on, off).
- **Handles.** Gola, J-pull and edge-pull shorten the door face at the grip edge (the top on base and tall cabinets, the bottom on uppers for Gola). Say so once.
- **Boards.** A box (carcass) and its back are sheet goods; a face frame is hardwood. A refused board comes back with its reason: pass it on and offer one that fits.
- **Sinks.** Only a base cabinet carries a sink. With a sink, its top becomes open rails and takes no full top. A sink and faucet never change the cabinet's size.
- **Corners.** A corner cabinet's new shape takes that shape's usual size; the answer says the size now.

## Steps

### 1. Read the design and find the cabinet

Find the design with `list_projects` (with several, confirm which), then call `designer_get_design_state`. On a project of several rooms the read names the rooms: read again with `room_id` for the room the cabinet is in.

The person names a cabinet by its tag (B2) or by the name they see (its `displayName`). Match it and keep its `id`, its `type`, its sizes and what it has now. Each cabinet reads back under the same names the tools take: `door_count`, `drawer_count`, `drawer_heights_mm` (top first), `shelves_adjustable`, `shelves_fixed`, `closet_rod`, `exposed_sides`, `applied_panels`, `line_boring`, `zones`, `sink_base`, `top_filler` and the rest. A box in sections reads its shelves on its `zones`, each section's own, and no box-wide `shelves_adjustable` or `shelves_fixed`. A picked part in `front.hardware` is a short ref (id, name, `sku`, `manufacturer`); its whole spec is once under the read's hardware_specs. Two cabinets that could fit, or none: ask which, naming the real ones. Never guess an id.

### 2. Pick the change

| The person asks for | Call |
| --- | --- |
| Doors, drawers, open, a door over a drawer, a drawer over a door | `designer_set_cabinet_front` with `type`; `door_count` only when they named a count |
| A lift-up or bi-fold door, Tip-On, SERVO-DRIVE | `designer_set_cabinet_front` with `door_type`, and `lift_opener` or `servo_drive` when they asked; `lift_part` only with a part number the person gave |
| A number of drawers | `designer_set_drawer_count` with `count` (1 or more; a count whose fronts do not fit the face is refused with the most that fit); it makes the front a drawer bank. With heights as well, send the count first, read its answer, and then send the heights as a call of their own: the heights need the new count |
| How tall each drawer front is | `designer_set_drawer_heights` with `heights_mm`, top first, one per drawer |
| Drawers below and doors above in one box | `designer_set_cabinet_front` with `zones`, bottom up: each section's `front` (open, doors or drawers), its `drawer_count` or `door_count`, any `drawer_heights_mm`, `shelves_adjustable` and `shelves_fixed`, and `top_mm`, the height from the floor to the center of the divider over it (the top section has none; it has no smallest height, only higher than the divider under it and inside the box). To change one section, send the whole list again |
| Shelves | `designer_set_shelves` with both `adjustable` and `fixed`; add `positions_mm`, bottom to top, for heights they gave. In a box with sections: `section` (1 is the bottom) with `positions_mm` and no counts |
| A shelf level with the upper beside it ("line the pantry's top shelf up with the upper") | `designer_set_shelves` with `align_to_cabinet_id`, the upper's id, and `align_shelf` (1 is the bottom shelf; left out, the top one, of the box or of `section`). The shelf's top is kept level with that upper's inside floor (its hang height plus its bottom panel) and follows it: when the upper moves or changes height, the shelf moves with it. Only an upper (a hanging cabinet) can be the target. `align_to_cabinet_id` `""` unlinks; a height typed for that shelf unlinks it too, and the answer says so |
| A closet rod, or a double hang | `designer_set_closet_rod` with `on`, and `heights_mm` for heights they gave. By rule instead: `place` `below_shelf` with `below_mm` puts the top rod's center that far under the underside of the shelf over it (left out, the project's last distance, else 67.45 mm); `double_hang` true hangs two rods, the top one below the shelf and the lower one splitting the hanging space evenly. Rods by rule follow the shelf (and a linked shelf follows its upper); a rod height typed later drops its rule, and the answer says so |
| A finished end of one board | `designer_set_exposed_sides` with `sides`: none, left, right or both. It sets both ends at once, so keep an end that already has one: left already on and right asked is `both` |
| A thicker built-up end, its core board or its edgebanding, or a top or bottom panel | `designer_set_applied_panels` with `faces`. Each panel you give is set whole (`on`, `layers`, `core_material_id`, `edgebanding_material_id`, `joined`, and `joint` on a top or bottom, with `extend_left_mm`, `extend_right_mm` or `extend_to_wall` to run it past the cabinet's end); a panel you leave out stays as it is. `joined` true bands the stack with one strip, so that edgebanding must be wider than the stack: say so in the same reply; the full steps are in the `materials` skill, references/laminated-panel.md |
| A side panel that stops short of the back, runs past it, or reaches lower or further forward | `designer_set_cabinet_construction` with `settings`: `sidePanelBackAdjust` (millimeters forward of the case back; a 590 deep end set 490 is cut 100 deep at the front), `sidePanelFrontAdjust`, `sidePanelBottomDatum` and `sidePanelBottomAdjust`. A back edge that leaves less than 1 mm of panel is refused with the most it takes: pass that on |
| A corner cabinet's shape | `designer_set_corner_shape`: `corner_type` blind, diagonal or diagonalClipped; for a blind corner `door_wall`, `blind_width_mm` and `filler_mm`; for a diagonal `lazy_susan`, `lazy_susan_size_mm` (the shop's own tray size from the maker's catalog; 0 or blank is "size not chosen" and the bought line says so) and `back_chamfer_mm` with a clipped back. A tray wider than the corner's clear leg is a Worth Knowing row and the susan stays. A project saved before 12/05/2026 keeps its old automatic size and its fixed-shelf swap, and the Problems list says when the swap happens |
| 32 mm holes (line boring, shelf-pin holes) on one cabinet | `designer_set_line_boring` with `holes` (project, auto, on or off), `panels` for one side or the partitions, `pattern` ("shop", or the numbers in millimeters), and `system` (Use The 32 mm System: `project` follows the job, `on` rests each adjustable shelf on a hole row, `off` keeps each shelf at the height given and stops the 32 mm height note; the holes still drill either way). The read shows it back as `line_boring.system` |
| Handles on every cabinet, or on every base, upper, tall or shelving unit | `designer_set_all_handle_type` with `handle_type` and `scope` (`wall` is the uppers) |
| One cabinet's handle, door style, hinges, slides, grain, the board of one part, a filler's scribe, its top | `designer_set_cabinet_field`, with every setting they asked for in one call: `handle_type` (`inherit` follows the job), `panel_style`, `hinge_side` and `hinge_count` (0 is the automatic count), `slide_type` and `slide_length_mm` (0 is the automatic length), `compartment` for one half of a box split by a partition, `grain_part` with `grain_direction`, `role` with `material_id` (an id from the read's materials or library), `scribe_mm`, `base_top`, `top_front` and `top_setback_mm`, `vent` for a range hood |
| Frameless or face frame, the back, the nailers, one of the box's construction settings | `designer_set_cabinet_construction`: `construction` (`inherit` follows the job), `back` (full, applied so it comes off for the plumbing, or none), `nailers` (0, 1 for the top only, 2 for top and bottom), `settings` by the names in the read's `defaults` block with lengths in millimeters (`null` puts one back to the job's). A face frame door's style goes here too: `ffDoorStyle` (`full`, `partial` or `inset`). The finished end's own settings go here too: `sidePanelPlinthFront` (`as-set`, or `door-front` to bring the applied end flush with the door front and cut the toe kick between the ends), `sidePanelFrontDatum`, `sidePanelFrontAdjust`, `sidePanelBottomDatum`, `sidePanelBottomAdjust` (adjusts in millimeters, -300 to 300), `sidePanelBackAdjust` (millimeters forward of the case back), `sidePanelToeKickNotch`. A face frame cabinet's runner mount goes here too: `ffRunnerMount` (`filler`, Filler Behind The Frame, or `rear-socket`); the whole job's go through `designer_set_project_defaults` (the `edit-cabinets` setup reference lists their values) |
| A top filler, the strip on top of an upper or tall | `designer_set_cabinet_field` with `top_filler`: `flush` (flush with the door fronts), `box` (flush with the box front), `setback` (set back from the door fronts by `top_filler_setback_mm`) or `none`; and only what the person gave of `top_filler_height_mm`, `top_filler_scribe_mm` and `top_filler_material` (a board id; left out, the fronts' board). A height, setback, scribe or board on a cabinet with no top filler needs `top_filler` in the same call. The read shows them back under the same names. One band along the whole run, across cabinets and side fillers, is a wall part, not this: the `design-room` skill, references/wall-parts.md |
| The sink base, its sink, its faucet | `designer_set_sink_base` with `sink_base`, `sink` and `faucet`, each true or false |
| The person's own sink or faucet | `designer_set_sink_base` with `sink_appliance_id` or `faucet_appliance_id`: a sink or faucet row's `library_id` in the person's own appliances. The answer gives the cutout and any fit note: pass it on. Any other id is refused with the ids held: say so and offer those |
| A particular maker's hinge, hinge plate, drawer slide, pull, knob or leg on cabinets | `designer_apply_hardware` with `slot` (`hinge`, `hinge_plate`, `slide`, `pull` for a pull or a knob, `leg`), `item_id` (the part's id, or its maker and part number, from `hardware_search_hardware`; `""` follows the hardware set again) and `cabinet_ids` or `every_cabinet` true. `door` (1 is the leftmost) picks one door's hinge on one cabinet; `compartment` (`left` or `right`) one side of a split cabinet. A leg also takes `base` (`legs` or `toe-kick-legs`), `leg_height_mm` and `own_leg`, the Add Your Own Leg form. A cabinet's hinge plate pick decides its sides' plate holes as well as the plate bought: a BAP pick drills two holes on the hinge center line at 21 and 53 mm, a BAR or BAV pick the 37 x 32 pair. K, the cups and the hinge count do not change. `slot` `hinge_accessory` picks an opening limiter, which moves nothing and is bought one per hinge. The `hardware` skill (references/cabinet-hardware.md) has the rules and the steps |
| A cabinet's hardware markup | `designer_apply_hardware` with `slot`, `cabinet_ids` and `markup_pct` (a percent, 0 or more; `null` clears it); with `door`, it is that door's hinge. `item_id` can be left out. Never in the same call as `base`, `leg_height_mm` or `own_leg` |
| A drawer box joint, or where its connectors go | `designer_set_cabinet_joint` with `cabinet_id`, `place`, `joint_name` and the connector fields. The joinery job (references/set-joinery.md) has the places, the fields and what to say |
| A setting every new cabinet of the job starts from (its construction, its 32 mm holes, its handle) | `designer_set_project_defaults` with `defaults`, by the names in the read's `defaults` block: `construction`, `lineBoring` (`auto`, `on` or `off`), `lineBoreDepthMm`, `lineBorePattern` (`{ pitchMm, holeDiaMm, depthMm, frontMm, rearMm }`, or `{}` for the shop's own), `use32mmSystem` (`on` or `off`), `lineBoreGrid` (`cabinet` lines each partition's holes up with the side holes) and `handleType`, lengths in millimeters. A cabinet with its own value keeps it. references/setup-construction.md has the rules |

### 3. Ask once for what is missing

Ask only for what the change needs and the person did not give: which cabinet, which end, a drawer front's, shelf's or rod's height, a blind corner's width. One short numbered list, lettered choices with your recommendation first, at most six. Where the read holds a value (the cabinet's own, or a project setting in `defaults`), offer it first, by name. A height given without saying where it was measured from: ask once whether it is from the floor. End the turn.

When the person gave every value and asked you to go ahead, skip this and make the change: the read back is the check, and Undo is one call.

### 4. Make the changes

Each call makes one change in the person's account at once, on the server, whether or not CabDesign is open. An open Designer shows it within seconds. Say what the answer says was made, in the project's unit.

- Two or more changes go as ONE `cabdesign_run_steps` job, with a new `idempotency_key`, so they are made together and undone together.
- A change that needs another one made first comes after it. Drawer heights come after the new drawer count, and a section's shelf heights after its sections: send the first, read its answer, then send the next as a call of its own.
- Fronts worked out from the face ("the top one 6 inches, the rest even"): once the count is made, check the answer's `changes` or `result` (or read the design). The fronts the Designer spaced add up to the face; work each front out exactly from that sum and make the change.

### 5. Read it back

The call answers at once with what it made.

- `applied`: check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none) and compare the cabinet with what was asked, field by field. Then one sentence on what the cabinet has now, in the project's unit.
- `failed`: nothing was written; say the step and `error.message`, fix that step and send the whole job again with a new key.
- `conflict`: nothing changed, because the design was saved at the same moment; send the same call again (same key).
- To put a change back, call `cabdesign_undo_change` with its `change_id`. When it answers `changed_since`, say the work was edited since and name the saved version it gives, which `designer_restore_version` brings back for a Designer project (a StackDesign job's version comes back on its Versions button).

Pass on every line of `warnings` and every note an answer carried: a door note from the shop's own Door Max number or the hinge maker's chart, an Out Of Spec lift, a rod close under a shelf, an applied panel's thickness and the box's new width, a handle that shortens the door.

## Not here yet: do it in CabDesign

These Cabinet Editor settings have no tool here yet. Say this job cannot make that change from here yet, and tell the person where to make it in CabDesign: select the cabinet on the Designer, then **Open editor** on its panel.

| The person asks for | Where in CabDesign |
| --- | --- |
| Roll-out shelves or trays | Cabinet Editor, **Shelves, roll-outs & top** |
| A partition (a door on one side, drawers on the other) | Cabinet Editor, **Fronts**: Split into two compartments |
| Moving or resizing the sink or faucet | The cabinet's panel on the Designer, **Sink and faucet** |

The cabinet's size, its place, a new cabinet or deleting one: `design-room`. The whole job's boards and edgebanding: `set-materials`.

## Done

One sentence: the cabinet and what it has now, as the design reads. Offer one next job, usually the cut list (`cut-list`).
