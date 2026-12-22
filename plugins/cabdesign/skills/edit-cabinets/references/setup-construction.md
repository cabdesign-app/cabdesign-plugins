# Set up how the project is built (reference of the `edit-cabinets` skill)

Formerly the `setup-construction` skill; its command /cabdesign:setup-construction is now /cabdesign:edit-cabinets. When to read this file: Set how a CabDesign project is built and how tall its room is: the ceiling height, the toe kick, frameless or face frame, the back, the door gaps and every other construction setting of the project, a saved construction method of the shop, one cabinet's own box (how it is built, its back, its mounting cleats), and which cabinet group a cabinet is in. Use when the person invokes /setup-construction, gives a ceiling height, asks to change how the cabinets are built for the whole project or for one cabinet, names a saved construction method, or asks to put cabinets in a group or make a new group. For the project's materials use set-materials; for walls and cabinets use design-room.

Other tasks this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `design-room` is `design-room`, references/design-room.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `cabdesign_get_change` | directly (on your list) |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `designer_use_construction_method` | `find_tools` with `designer_use_construction_method`, then `run_change` |
| `designer_copy_standards` | `find_tools` with `designer_copy_standards`, then `run_change` |
| `designer_set_cabinet_construction` | `find_tools` with `designer_set_cabinet_construction`, then `run_add` |
| `designer_set_cabinet_group` | `find_tools` with `designer_set_cabinet_group`, then `run_add` |
| `designer_add_cabinet_group` | `find_tools` with `designer_add_cabinet_group`, then `run_add` |
| `cabdesign_run_steps` | directly (on your list) |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_get_parts` | directly (on your list) |
| `shop_set_cabinet_defaults` | `find_tools` with `shop_set_cabinet_defaults`, then `run_change` |
| `designer_set_line_boring` | `find_tools` with `designer_set_line_boring`, then `run_add` |
| `shop_save_construction_method` | `find_tools` with `shop_save_construction_method`, then `run_change` |

The project's build rules, the way a shop sets them up: how tall the room is, how every cabinet is built, then the exceptions on one cabinet or one group.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_get_change`
- The whole project: `designer_set_project_defaults`, `designer_use_construction_method`
- Another project's standards, copied once: `designer_copy_standards`
- One cabinet: `designer_set_cabinet_construction`, `designer_set_cabinet_group`
- A new cabinet group: `designer_add_cabinet_group`
- Several changes as one call, and putting one back: `cabdesign_run_steps`, `cabdesign_undo_change`

Every Designer tool takes `id`, the saved design's id from `list_projects`, `project_id`, and `room_id` on a project of several rooms.

## House rules

The house rules in SKILL.md apply.

## What CabDesign does

- **The project's settings are the `defaults` block** of `designer_get_design_state`, each under its own key. Every cabinet without a value of its own follows them, and so does every cabinet added later. They change this project only, never the shop's standards.
- **A setting goes by its key in `defaults`.** Never send a key the read does not show, and send a choice exactly as the read writes it. To the person, say the setting in plain words ("the toe kick height"), never its key. The ones people ask for most:
  - `ceilingHeight_mm`: floor to ceiling. Every wall runs to it unless that wall has its own height. A project started after 12/05/2026 starts with no ceiling (blank): nothing is lowered, refused or flagged for it until one is set. A saved project keeps reading a blank ceiling as 96 in.
  - `toeKickHeight`: how tall the toe kick is. A project started after 12/05/2026 cuts its toe kick as set: a box on a separate base or on legs is the cabinet height less the kick, held only where its fronts need more face, and no minimum box height is forced. A project saved earlier keeps the toe kick, plinth setback and base it was always cut with until a toe kick setting is changed in it (or `toeKickCutAsSet` true is sent), and is then cut as set: never change a saved project's toe kick unless the person asks, since it changes the box sides, fronts and base parts.
  - `toeKickRecess` and `toeKickRecessFrom` (`carcass-front` or `door-front`): the plinth setback. A plinth built into the box (every face frame and corner, and a frameless Toe-Kick) stands between the box sides, so it goes from flush with the carcass front to as deep as the side still holds the plinth's own board; a setback past that is held there and the part says so. A separate base can also stand flush with the door and drawer fronts, as deep as its two rails allow. A face flush with the doors is Toe-Kick And Legs or a separate base.
  - `construction`: `frameless` or `face-frame`.
  - `ffDoorStyle`: how a face frame door sits, `full` (Full Overlay, it covers the frame), `partial` (Partial Overlay, it laps the frame edge by the `ffOverlay` amount) or `inset` (inside the frame opening). A new project starts on `full` unless the shop's Shop Standard sets another style. A project saved without a style keeps `inset`, the style it was always cut with: never change a saved project's door style unless the person asks, since it changes the doors, drawer fronts, hinges and price. One cabinet takes its own through `settings`.
  - `ffRunnerMount`: how a face frame cabinet hangs an undermount drawer runner, `filler` (Filler Behind The Frame, the factory answer, the one mount Salice allows for every Progressa runner) or `rear-socket` (Rear Socket). It also sets where the runner's screws go: with a filler, each screw past the frame goes into the side when the side is flush with the opening, else the filler or blocking behind the frame; with a rear socket, the runner's front is fixed to the frame and its back hangs in the socket. The cut list and the pack say each on its board; they are not drilled yet. On a rear socket only the runners the manufacturer allows on a socket are sized by the socket's range; a cabinet deeper than every socket range gets the longest socket length with a line that the socket will not reach the back, and filler takes a longer runner. A short member or a push to open runner on a socket is kept and sized by its filler figures, with a line that it needs filler behind the frame. One cabinet takes its own through `settings` (the Cabinet Editor's Face Frame Runner Mount overrides Project Setup and Shop Details for that cabinet).
  - `doorGapFromHinge`: whether an overlay door stands off the box by the gap its hinge manufacturer prints between the back of the door and the cabinet front (Salice Silentia+ prints 1.5 mm, "Constant L"; Blum and a hinge row with no printed gap add nothing; an inset door never moves), `on` or `off`. On, the door face, a filler set flush with the doors, a plinth set from the door front and a finished end following it all move out by that gap. A new project starts `on`; a project saved before the setting reads `off` and keeps its doors, fillers, plinth and cut list exactly: never turn it on for a saved project unless the person asks, since it moves the fillers' faces and the toe kick and finished end depths. A shop row of its own sets the gap in the hinge's Door Gap From Cabinet (`door_gap_mm`). On, every overlay front of a run stands at the run's deepest hinge gap, drawer fronts included (a run: one wall face, one band, talls with the lowers; an island lane is its own). A drawer front is set out on its runner's own depth adjustment (Touch: ±4.5 mm, Undermount catalog 2026-10 p5) and a Blum or Grass door beside a Salice one the same way, with no drilling, runner or cut size moved; fillers, end panels and appliances read the plane and never set it. `designer_get_design_state` gives each cabinet with an overlay front its `door_face_mm` (its door face from the wall) and `door_gap_mm` (the gap used) when the setting is on, and `door_gap_from` (the tag of the cabinet whose hinge sets the plane) when that is not its own.
  - `backMethod`: how the back goes on (`dado`, `rabbet` or `applied`).
  - `revealTop`, `revealBottom`, `revealLeft`, `revealRight`, `betweenReveal`: the gaps around the doors and drawer fronts, and between them.
  - `cornerFrontGapMm` (the Corner Front Gap) and `insetClearance`: 0 or more, with no top. Each is rounded to 0.1 mm, because a diagonal corner's two gaps cancel exactly only on a 0.1 mm grid, and the answer says so when it rounds (3.25 is stored as 3.3).
  - `hingeCleatWidthMm` (Diagonal Corner Hinge-Block Width): the width to the long point of a diagonal corner's hinge block. In a project started after 12/05/2026 a hinge plate on the block is refused only when its screw holes do not land on it: at 40 mm the plate is marked and the Hinge Block row's note (`designer_get_parts`) says "The hinge plate's screw line leaves 3 mm of wood behind it on this part. Check that the plate body seats on it."; at 38 mm no plate is marked, in words that name this setting. Say either as given.
  - The finished end (the applied end panel), seven keys, all also settable on one cabinet:
    - `sidePanelPlinthFront`: `as-set` (the end stays where the settings above put it) or `door-front` (the end comes forward flush with the door front by that cabinet's own door thickness, and the toe kick is cut to fit between the ends). It acts only when the plinth setback is flush with the door front on a toe kick and legs base and the end runs down to the floor.
    - `sidePanelFrontDatum`: where the end stops at the front, `cabinet-front` or `subside` (set back to the box side behind it).
    - `sidePanelFrontAdjust`: moves that front edge, in millimeters from -300 to 300; positive pushes it forward, negative sets it back.
    - `sidePanelBottomDatum`: where the end stops at the bottom, `floor`, `case-bottom` (level with the underside of the box) or `subside` (as long as the box side behind it).
    - `sidePanelBottomAdjust`: moves that bottom edge, in millimeters from -300 to 300; positive lifts it and shortens the end, negative drops it.
    - `sidePanelBackAdjust`: where the end stops at the back, in millimeters forward of the case back: a positive number stops the end short of the back, a negative one runs it past the back to scribe to a wall. One that leaves the end less than 1 mm deep is refused with the most it takes.
    - `sidePanelToeKickNotch`: `auto` (notched when the cabinet has a toe kick recess the end runs down past), `notch` or `full` (never notched).
    A value outside its choices or its range is refused in words and nothing is written. Never clamp it yourself; say the range and ask.
- **Lengths go in millimeters, and are kept as given.** A shop's or a project's setting has no top and a number is never moved into a range. A negative number or a non-number is refused in words, and a setting that is a part's own size (a stile, a rail, a board's width) must be more than 0; the others are 0 or more. Where the cut list will not cut a size, the answer quotes the cut list's own sentence: pass it on. A kept number that is rounded (the corner front gap above) is said in the answer.
- **A part is as thick as its board.** When the read has `thickness_from_boards`, the parts it names are cut at their board's thickness. To make them thicker or thinner, change the board (`set-materials`); never send a thickness setting to match a board.
- **A saved construction method** is a named set of the shop's build rules. The read lists the shop's methods by name in `constructionMethods`. Using one makes every construction setting of the project follow it, which can change cut sizes across the whole project; what is set on one cabinet stays.
- **Use The 32 mm System** is set for a project over the connector (`designer_set_project_defaults` `defaults.use32mmSystem`, `on` or `off`; on the page it is the Use The 32 mm System row, On or Off, in Project Setup, Construction Method, the construction editor, Shelves, right after 32 mm Holes On New Cabinets); new projects take it from the shop's (`shop_set_cabinet_defaults` `use_32mm_system`), and each cabinet follows the project unless it sets its own (`designer_set_line_boring` `system`). It never turns the 32 mm holes on or off: that is `lineBoring`. `lineBoreGrid` `cabinet` lines the partition holes up with the side holes. `designer_set_cabinet_construction` refuses `use32mmSystem` and the hole fields (`lineBoring`, `lineBoringPanels`, `lineBorePattern`) and names the route: `designer_set_line_boring` for one cabinet, `designer_set_project_defaults` for the project.
- **A project's fixed shelves held by their joint** are three Project Setup rows under Drilling And Screws, each set with `designer_set_project_defaults`: Fixed Shelves Held By Their Joint (`fixedShelfJoints`: `served`, or `null` for Not Set), Fixed Shelves Held By (`fixedShelfHeldBy`: the joint's name; `null` is Not Set, which keeps the joint the project's joinery type sets at Side To Fixed Shelf, and the row says which one that is) and Domino First Tenon From The Edge (`dominoFirstMm`: the Domino stop the first tenon sits on, 37, 20, 22 or 50, each a Festool stop; `null` is Not Set). Fixed Shelves Held By takes a starter joint, a Lamello P-System row or one of the shop's own joints of a family served there (screws through the side, Confirmat, dowel, Domino, biscuit, pocket screw, dado); a name it does not take is refused, and the answer lists the names it takes. Until Fixed Shelves Held By Their Joint reads Served, a fixed shelf gets nothing placed for it, except a Lamello row, which is placed either way. A room or a cabinet with its own joinery type keeps its own joint at Side To Fixed Shelf. A new project starts from the shop's own choice (`shop-standards`). references/joinery-library.md says what each joint places.
- **Copying another project's standards is not a method.** `designer_copy_standards` copies the groups the person picks once, and the project does not follow the source afterwards. A saved method copies the whole set and keeps the project following it.
- **One cabinet's own box.** `designer_set_cabinet_construction` takes `cabinet_id` and only what the person asked for:
  - `construction`: `frameless`, `face-frame`, or `inherit` to follow the project again.
  - `back`: `full` (held in the sides), `applied` (screwed to the outside, so it comes off to reach the plumbing behind a sink) or `none`.
  - `nailers`, the mounting cleats: 0 none, 1 top only, 2 top and bottom.
  - `settings`: this cabinet's own value for any project setting, by its `defaults` key and in millimeters (a choice as the read writes it, for example `sidePanelPlinthFront` `door-front` on this cabinet only); `null` puts one back to what the cabinet follows.
  - A filler, an end panel and an appliance have no box, so they take none of this. The read shows a cabinet's own build as `back`, `nailers` and `construction_settings`.
- **Cabinet groups** share construction settings: a cabinet in a group follows the group's settings unless it has its own. The read lists the groups in `cabinetGroups`, each with its id, and shows each cabinet's group as `group_id`.
- **A project of several rooms** shares its construction settings, but each room keeps its own ceiling height and its own height for the upper cabinets.

## Not from here yet

No connector tool does these yet. Say so in one sentence and tell the person where in CabDesign to do it. Never stand in for one with another change (setting the whole project when they asked to change one group's settings, for example).

- **Rename or delete a cabinet group, or change the settings of a group that exists**: Project Setup, Cabinet Groups, Manage Groups. A new group is made from here (`designer_add_cabinet_group`), and so is putting a cabinet in a group.
- **How high the upper cabinets hang, for the whole project**: Project Setup, Rooms And Heights, Default cabinet elevation for uppers.
- **One room's heights in a project of several rooms**: Project Setup, Rooms And Heights, Every Room In This Project.
- **Save this project's build as a method in one step**: Project Setup, Saved Construction Methods, Save this project as a method keeps this project's build for later projects. A new method, or a change to a saved one, is `shop_save_construction_method` (references/styles-and-sets.md).
- **Put every setting back** to the shop's standard or the factory values: Project Setup, Construction Method, Reset construction defaults.

## Steps

### 1. Read the project

Call `list_projects` for the design's id when you do not have it, then `designer_get_design_state`. Keep the `unit`, the `defaults` block, `constructionMethods`, `cabinetGroups`, `thickness_from_boards` when it is there, and each cabinet's id, `displayName`, `group_id`, `back`, `nailers` and `construction_settings`. On a project of several rooms the answer names the rooms: read again with the `room_id` of the room the person means.

### 2. Find where the change goes

- **The whole project** ("a 3 1/2 inch toe kick", "the ceiling is 9 feet", "build it face frame"): `designer_set_project_defaults`. In a project of several rooms the ceiling height is each room's own, so it is set on the page (see Not from here yet).
- **A saved method** ("use my frameless method"): `designer_use_construction_method`. Match the person's words to a name in `constructionMethods`. Two that could fit, or none: name the real ones and ask. An empty list: say the read names no saved method, and the person picks or makes one on Project Setup, Saved Construction Methods.
- **Another project's standards** ("set this room up like the Smith kitchen", "bring the laundry room to the kitchen's standard"): `designer_copy_standards` with `from_project_id` (the source's design id from `list_projects`, or its project or room id), `groups` and `to_project_id`, the project the copy is made on (left out: `project_id`, which a change always names; a `to_project_id` that is not the `project_id` named is refused). It needs no open Designer page. The groups: the project defaults (nailer, back, subside, the drawer slides' box length, toe kick, the finished end's plinth front) and, on the cabinets of the same kind, the drawer slide picks, the foot picks, the top fillers, the filler face position and the glued ends' band.
- **One cabinet, or a few named ones** ("an applied back on the sink base", "no nailers on the pantry"): `designer_set_cabinet_construction`, one change per cabinet. Find each cabinet by its tag or `displayName` in the read. No cabinet matches: say what the read has and ask; never guess an id.
- **A cabinet into a group**: `designer_set_cabinet_group` with a `group_id` from `cabinetGroups`, or `""` for the Default group. A group that is not in the list is made first with `designer_add_cabinet_group`.
- **A new group** ("make a group for the uppers"): `designer_add_cabinet_group`.

When the words could mean the whole project or a few cabinets ("make the backs applied"), ask which, once.

### 3. Ask once for what is missing

A number the person did not give is asked for, never picked. Ask in one short numbered list, each question with lettered choices, the project's value now first. End the turn.

When the person gave every value and asked you to make it, skip this step: the read back is the check, and Undo is one call.

### 4. Make the change

- **The whole project**: ONE `designer_set_project_defaults` with every setting the person named in one `defaults` object, lengths in millimeters.
- **A method**: `designer_use_construction_method` with `method_name` exactly as the read lists it. Say once that every construction setting of the project follows it now, that cut sizes can change across the project, and that what is set on one cabinet stays. `cabdesign_undo_change` puts it back.
- **A copy of another project's standards**: `designer_copy_standards` first with `dry_run` true and `groups` `["all"]`. The answer lists every group from its value here to the source's, the groups the source's cabinets disagree on (`not_copied`, each with why) and the ones already the same; it changes nothing. Show the person that list (each group from now to new, what is not copied and why) and ask which groups to keep, then end the turn: a copy changes many cabinets at once, and the person chooses. Only when the person already named the groups to copy does the copy follow the dry run in the same turn. Then call it again without `dry_run`, with only the group ids they keep. One call copies them all, in one undo step (`cabdesign_undo_change`). It never changes the shop's standards or the source project.
- **One cabinet**: `designer_set_cabinet_construction` with `cabinet_id` and only the fields asked for. Several cabinets: one change each, all in one `cabdesign_run_steps` call with a new `idempotency_key`.
- **A group**: `designer_set_cabinet_group` with `cabinet_id` and `group_id`.
- **A new group**: `designer_add_cabinet_group` with `name` (80 characters or fewer, one the project does not have yet) and, only when the person gave them, `settings`: the construction values its cabinets share, by `designer_set_project_defaults`' names, lengths in millimeters, only what the group's editor offers. Putting a cabinet in the new group comes after it, because `designer_set_cabinet_group` needs the new group's `group_id`: take it from `cabinetGroups` in the answer's `changes` (its `added` row) or `result` (or the read).

Say what the answer says was made, with every length in the project's unit. A refused change comes back with its reason and nothing is written: say the reason and offer a change that fits.

### 5. Read it back

Check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none). Check that the `defaults` key, or the cabinet's `back`, `nailers`, `construction_settings` or `group_id`, now reads what was asked, or that `cabinetGroups` lists the new group.

`failed`: nothing was written; say the step and `error.message`, fix that step and send the whole call again with a new key. `conflict`: nothing changed, because the design was saved at the same moment; send the same call again (same key). Pass on every line of `warnings`.

## Done

One sentence: how the project or the cabinet is built now. Offer one next task, usually the project's materials (`set-materials`) or the cut list (`cut-list`).
