# Joinery (reference of the `edit-cabinets` skill)

Formerly the `set-joinery` skill; its command /cabdesign:set-joinery is now /cabdesign:edit-cabinets. When to read this file: Read the joinery of a CabDesign project and change it: the shop's joinery types, the type the project, each cabinet group and each cabinet uses and where that comes from, and one cabinet's drawer box joints with where the connectors go, how many and the buy lines. Tools give the project, a cabinet group or a cabinet a joinery type and set a drawer box joint with where its connectors go, each made at once. A new joinery type of the shop's own is made on the Joinery Library page, so this skill reads first, then makes the change or names that page. Use when the person invokes /set-joinery, asks what joinery a project, a group or a cabinet uses, asks to use a joinery type (Butt Joint, Domino, Dowel, Confirmat, Tongue And Groove or one of the shop's own) for the project, a group or a cabinet, asks how many connectors or dowels a cabinet's drawer boxes take, or asks to change a drawer box joint or where its connectors go. For the project's materials use set-materials; for the cut list use cut-list.

Other tasks this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_get_cabinet_joints` | `find_tools` with `designer_get_cabinet_joints`, then `run_read` |
| `cabdesign_get_change` | directly (on your list) |
| `designer_set_project_joinery_type` | `find_tools` with `designer_set_project_joinery_type`, then `run_add` |
| `designer_set_room_joinery_type` | `find_tools` with `designer_set_room_joinery_type`, then `run_add` |
| `designer_set_cabinet_joinery_type` | `find_tools` with `designer_set_cabinet_joinery_type`, then `run_add` |
| `designer_set_cabinet_joint` | `find_tools` with `designer_set_cabinet_joint`, then `run_add` |
| `cabdesign_run_steps` | directly (on your list) |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `shop_save_joinery_type` | `find_tools` with `shop_save_joinery_type`, then `run_change` |
| `shop_set_cabinet_defaults` | `find_tools` with `shop_set_cabinet_defaults`, then `run_change` |
| `designer_get_problems` | `find_tools` with `designer_get_problems`, then `run_read` |
| `designer_check_design` | directly (on your list) |
| `shop_get_joinery_library` | `find_tools` with `shop_get_joinery_library`, then `run_read` |
| `designer_use_construction_method` | `find_tools` with `designer_use_construction_method`, then `run_change` |
| `designer_set_cabinet_construction` | `find_tools` with `designer_set_cabinet_construction`, then `run_add` |
| `designer_set_cabinet_field` | directly (on your list) |

A joinery type is the set of joints a project is built with: one joint at each place where two parts meet. Read what the project uses here, in plain words. A change to the type a project, a group or a cabinet uses, or to a drawer box joint, is made with a tool below. Making a new joinery type is done in CabDesign: say exactly where.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `designer_get_cabinet_joints`, `cabdesign_get_change`
- The type the whole project uses: `designer_set_project_joinery_type`
- The type one cabinet group uses: `designer_set_room_joinery_type`
- The type one cabinet uses: `designer_set_cabinet_joinery_type`
- One cabinet's drawer box joint and where its connectors go: `designer_set_cabinet_joint`
- Several changes as one call, and putting one back: `cabdesign_run_steps`, `cabdesign_undo_change`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and `project_id`. A read or a change also takes `room_id` on a project of more than one room.

## House rules

The house rules in SKILL.md apply.

## What the reads say

### The joinery in the design read

`designer_get_design_state` answers a `joinery` block:

- `library`: the shop's joinery types by name, hidden ones left out. The shop's own come first, then the five starters (`starter` true): Butt Joint, Domino, Tongue And Groove, Dowel and Confirmat. Each type lists its `joints` (each joint by name, with the `places` it is used at) and its `note`.
- `project`: the type the whole project uses and its `level`. Type `Shop Standard` at level `shop` means the project has no joinery type of its own: it follows the joints of its construction method.
- `rooms`: one row per cabinet group of the project (`cabinetGroups` lists the groups). A room here is a cabinet group, not a room of a project of several rooms. Level `room` is the group's own type; level `project` means it follows the project.
- `cabinets`: one row per cabinet by `cabinet_id`, with the type it ends up on and the level it comes from: `cabinet` (its own), `room` (its group's), `project` or `shop`.
- `hidden` true: that type is hidden in the shop's library. `missing` true (type `Not In The Shop Library`): the type it points at is gone from the library.

The most specific choice wins: a cabinet's own type, then its group's, then the project's, then the construction method's joints.

A type sets a joint at 15 places: ten in the case (side-top, side-bottom, side-fixed-shelf, side-partition, side-nailer, stretcher-end, toekick-case, faceframe-box, filler-mounting-panel, the joint between a filler and its hidden mounting panel, and side-divider, Side To Divider, the joint at each end of a box in sections' Fixed Divider Shelf) and five in the drawer boxes (drawer-side-front, drawer-side-back, drawer-bottom-side, drawer-bottom-front, drawer-bottom-back). Say a place in plain words, never its code: a drawer box place by the `label` the joints read gives it.

Side To Fixed Shelf places nothing on a project unless Fixed Shelves Held By Their Joint reads Served in Project Setup, Drilling And Screws (a Lamello row excepted): `designer_set_project_defaults` with `fixedShelfJoints` `served` sets it. The project's own joint there is Fixed Shelves Held By, the row under it (`fixedShelfHeldBy`, a joint's name; `null` is Not Set, and the joinery type's joint holds). references/joinery-library.md says what each joint places there. A box in sections' Fixed Divider Shelf takes its own place, Side To Divider (`side-divider`), never the Side To Fixed Shelf joint: `designer_set_cabinet_joint` with `place` `side-divider` sets it on one cabinet (a cabinet with no divider is refused), `designer_get_cabinet_joints` lists its Side To Divider row (the joint, where it is set, served, each divider's height, the connectors and counts), and `shop_save_joinery_type` sets it on a joinery type. It is placed under the same Fixed Shelves Held By Their Joint switch as Side To Fixed Shelf. A starter type fills it with its own case joint; a shop's own type reads the Butt Joint there until the shop names one. Divario P-18 is for fixed shelves only: set at Side To Divider it is refused in words and nothing is changed. Each fixed shelf and each divider of a box takes its joint at its own height on both sides, however many the box has.

### One cabinet's drawer box joints

`designer_get_cabinet_joints` with the cabinet's `cabinet_id` reads the drawer box places of that one cabinet:

- `cabinet_name`, `drawer_boxes` (how many boxes it has) and `library` (the shop's own joints by name).
- `places`: one row per drawer box place, with its `label`, the `joint_name`, `set_at` (where that joint comes from), where its connectors go (`front` and `rear`, each with `setback`, `quantity` and `spacing`; `middle` with `how_many` or `no_further_apart_than`, lengths already in the project's unit), the counts (`count_per_edge`, `per_box`, and `total` across its `boxes`; `by_box` when the boxes differ), `warnings` (an Out Of Spec warning) and `notes`.
- `connectors`: the cabinet's buy lines, each connector by name with its count.
- `explain`: one plain sentence per place. Say these as given. Never count or add up connectors yourself.

A cabinet with no drawer box has no drawer box places, and `explain` says so. A filler, an end panel or an appliance has no joints, and the read refuses it. A filler takes no joinery type of its own either: `designer_set_cabinet_joinery_type` on a filler answers that it is one board and that its joint with its mounting panel is the Filler To Mounting Panel place of the project's or the room's type, set there with `designer_set_project_joinery_type` or `designer_set_room_joinery_type` (the type is made with `shop_save_joinery_type`; `joinery-library` has the Lamello rows). On a cabinet with a fixed shelf the read also gives its Side To Fixed Shelf row: the joint, where it was set, `served` (true or false), each shelf's height from the side's bottom end, each connector's centre from the shelf's front edge, the counts and the buy lines; a joint that places nothing says why. The other case joints of one cabinet are not read from here: the type's `joints` in the library say what it puts at the case places.

### The Domino Wall

Project Defaults' Domino Wall (`designer_set_project_defaults` with `dominoWallMm`, millimeters more than 0; 0 takes it off) is the wood kept beside and behind each Domino mortise; the shop's own length starts every new project with it (`shop_set_cabinet_defaults` with `new_projects_domino_wall`, a length or `none`). Not Set, a project started after 12/05/2026 judges each mortise by Festool's depth rule behind it and the board itself beside it. Where the wall rules a Domino size out on a part, no Domino tenons are placed there and the Buy List counts none, and the Problems list (`designer_get_problems`) has a Worth Knowing row for that part, as `designer_get_cabinet_joints` does in `domino_refused`, in one sentence that names the setting; the Outputs Buy List's hardware notes and the Designer's price popover say the same sentence, also when it is the project's Domino joinery type that the wall rules out, and they go when Domino Wall is Not Set (P5383), for example, in a project in inches, "No Domino tenons for Base, 3 drawers, Left Side Panel. Your Domino Wall setting keeps 3/16" of wood beside and behind each mortise, so an 8 mm Domino needs at least 11/16" material and this panel is 5/8". Choose a smaller Domino, or change Domino Wall in Project Defaults." Say it as given, and never pick a smaller Domino or a new wall yourself. `designer_check_design` does not repeat these rows.

## What each change takes

Each of these makes the change at once. Name a type exactly as `joinery.library` gives it (a hidden type is not offered). `joinery_type` `""` hands the level back to the one above it.

- **The whole project's type:** `designer_set_project_joinery_type` with `joinery_type`. A group or a cabinet with its own type keeps it. `""` hands the project back to Shop Standard, the joints of its construction method.
- **One cabinet group's type:** `designer_set_room_joinery_type` with `room`, the group's name or id from `cabinetGroups` (a group, not a room of a project of several rooms), and `joinery_type`. `""` hands the group back to the project's type.
- **One cabinet's type:** `designer_set_cabinet_joinery_type` with `cabinet_id` and `joinery_type`. It goes over the group's and the project's. `""` hands the cabinet back. A joint already set at one place of that cabinet stays as it is.
- **A joint at one drawer box place, or where its connectors go and how many:** `designer_set_cabinet_joint` with `cabinet_id`, `place` (`drawer-side-front`, `drawer-side-back`, `drawer-bottom-side`, `drawer-bottom-front` or `drawer-bottom-back`: match the person's words to a place by its `label` in the joints read; or `side-fixed-shelf`, Side To Fixed Shelf, on a cabinet with a fixed shelf) and only what they asked for:
  - `joint_name`: a library joint by name, as `library` in the joints read gives it (at `side-fixed-shelf`, on a cabinet with a fixed shelf only, also a starter joint or a Lamello row, by the name `shop_get_joinery_library` lists; a family other than a Lamello row is kept and places nothing until the project's Fixed Shelves Held By Their Joint reads Served, and the answer says so; the answer's note says where the connectors go and how many, as the Joints dialog does, and a cabinet with no fixed shelf is refused with nothing changed). `""` hands the place back to the level above.
  - `front_setback_mm`, `front_qty`, `front_pitch_mm`, `rear_setback_mm`, `rear_qty`, `rear_pitch_mm`: where the front and rear connectors go and how many. Lengths in millimeters.
  - `middle_qty` (How Many) or `middle_max_spacing_mm` (No Further Apart Than), never both.
  - `reset`: takes the fields it names back to the level above, or all of them.
  - A number is kept as asked, with its Out Of Spec warning. The answer states the counts: pass the warning and the counts on as given.

Say what each one made in one line, from what the answer gives. A change CabDesign refuses comes back at once in its own words and nothing is written: pass the reason on and offer the real names.

## What has no tool yet

`shop_save_joinery_type` makes or changes a joinery type of the shop's own (references/joinery-library.md has its arguments). No tool renames, hides, shows or deletes a type, or makes or changes a joint in the Joinery Library: say it plainly and name the place. Never stand in for it with another change (`designer_use_construction_method`, `designer_set_project_defaults`, `designer_set_cabinet_construction`, `designer_set_cabinet_field` or a material), because each of those changes something else, and never say a library change was made.

- **A new joinery type of the shop's own.** `shop_save_joinery_type`. Then give it to the project, a group or a cabinet with the tools above.

## Steps

### 1. Read the design

Call `list_projects` when the design's id is not known yet, then `designer_get_design_state`. Keep the `joinery` block, `cabinetGroups`, and each cabinet's `id`, tag and `displayName`.

On a project of more than one room, the read without `room_id` names the rooms: ask which one and read again with its `room_id`. A read with no `joinery` block: say the joinery could not be read from here and send the person to Project Setup, Joinery Type to see it.

### 2. Say what it uses

- **The project:** its type and where it comes from: "It uses Shop Standard: the project has no joinery type of its own, so it follows its construction method's joints."
- **A group or a cabinet:** match the person's words to the read: a group by its name in `rooms`, a cabinet by its tag or `displayName`, then its row in `joinery.cabinets` by `cabinet_id`. Two that could fit, or none: ask which, naming the real ones. Say the type and the level it comes from.
- **What a type does:** its `joints` from the library, each joint and the places it is used at, in plain words.
- **Which types the shop has:** the library by name, the shop's own first. A new one of their own is made on the Joinery Library page.

### 3. Drawer box joints and connector counts

Find the cabinet's `id` by its tag or `displayName`, then call `designer_get_cabinet_joints` with that `cabinet_id`. Answer from its `explain` sentences and `connectors`: the joint at each place, where the connectors go, how many in the cabinet, the buy lines, and any Out Of Spec warning in its own words. For several cabinets, read each one (the reads go out together in one reply) and give each cabinet's own numbers.

### 4. A change the person asks for

1. Read first (step 1), so you can say what it is now and what it would become ("from Shop Standard to Dowel").
2. Match the type they named to `joinery.library` by name. Not there: say the shop has no type of that name, list the real ones, and offer a new type on the Joinery Library page. Hidden: say it is hidden in the library and is shown again on the Joinery Library page.
3. Pick the level from their words: the whole project, a group by its name in `cabinetGroups`, one cabinet by its tag or `displayName`, or a drawer box place of one cabinet. Words that could mean more than one level ("use Dowel in the kitchen"): ask which, once, naming the real ones. Then make the change that level takes (**What each change takes**). Two or more changes go as ONE `cabdesign_run_steps` call, with a new `idempotency_key`.
4. The call answers at once with what it made.
   - `applied`: check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none) and confirm the new type and its level, or call `designer_get_cabinet_joints` once for a joint and its counts. The read is of the saved design.
   - `failed`: nothing was written; say the step and `error.message`, fix that step and send the whole call again with a new key.
   - To put a change back, call `cabdesign_undo_change` with its `change_id`.
5. A new type of the shop's own: make it with `shop_save_joinery_type`, then give it to the project with a change.

## Done

One sentence: what the project, the group or the cabinet uses now, or what was just made, or where to make a new type. Offer one next task, usually the cut list (`cut-list`).
