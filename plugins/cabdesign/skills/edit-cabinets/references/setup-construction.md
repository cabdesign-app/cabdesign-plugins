# Set up how the job is built (reference of the `edit-cabinets` skill)

Formerly the `setup-construction` skill; its command /cabdesign:setup-construction is now /cabdesign:edit-cabinets. When to read this file: Set how a CabDesign job is built and how tall its room is: the ceiling height, the toe kick, frameless or face frame, the back, the door gaps and every other construction setting of the job, a saved construction method of the shop, one cabinet's own box (how it is built, its back, its mounting cleats), and which cabinet group a cabinet is in. Use when the person invokes /setup-construction, gives a ceiling height, asks to change how the cabinets are built for the whole job or for one cabinet, names a saved construction method, or asks to put cabinets in a group or make a new group. For the job's materials use set-materials; for walls and cabinets use design-room.

Other jobs this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `design-room` is `design-room`, references/design-room.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `cabdesign_get_change` | directly (on your list) |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `designer_use_construction_method` | `find_tools` with `designer_use_construction_method`, then `run_change` |
| `designer_set_cabinet_construction` | `find_tools` with `designer_set_cabinet_construction`, then `run_add` |
| `designer_set_cabinet_group` | `find_tools` with `designer_set_cabinet_group`, then `run_add` |
| `designer_add_cabinet_group` | `find_tools` with `designer_add_cabinet_group`, then `run_add` |
| `cabdesign_run_steps` | directly (on your list) |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |

The job's build rules, the way a shop sets them up: how tall the room is, how every cabinet is built, then the exceptions on one cabinet or one group.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_get_change`
- The whole job: `designer_set_project_defaults`, `designer_use_construction_method`
- One cabinet: `designer_set_cabinet_construction`, `designer_set_cabinet_group`
- A new cabinet group: `designer_add_cabinet_group`
- Several changes as one job, and putting one back: `cabdesign_run_steps`, `cabdesign_undo_change`

Every Designer tool takes `id`, the saved design's id from `list_projects`, an optional `project_id`, and `room_id` on a project of several rooms.

## House rules

The house rules in SKILL.md apply.

## What CabDesign does

- **The job's settings are the `defaults` block** of `designer_get_design_state`, each under its own key. Every cabinet without a value of its own follows them, and so does every cabinet added later. They change this project only, never the shop's standards.
- **A setting goes by its key in `defaults`.** Never send a key the read does not show, and send a choice exactly as the read writes it. To the person, say the setting in plain words ("the toe kick height"), never its key. The ones people ask for most:
  - `ceilingHeight_mm`: floor to ceiling. Every wall runs to it unless that wall has its own height.
  - `toeKickHeight`: how tall the toe kick is.
  - `construction`: `frameless` or `face-frame`.
  - `ffDoorStyle`: how a face frame door sits, `full` (Full Overlay, it covers the frame), `partial` (Partial Overlay, it laps the frame edge by the `ffOverlay` amount) or `inset` (inside the frame opening). A new project starts on `full` unless the shop's Shop Standard sets another style. A project saved without a style keeps `inset`, the style it was always cut with: never change a saved job's door style unless the person asks, since it changes the doors, drawer fronts, hinges and price. One cabinet takes its own through `settings`.
  - `backMethod`: how the back goes on (`dado`, `rabbet` or `applied`).
  - `revealTop`, `revealBottom`, `revealLeft`, `revealRight`, `betweenReveal`: the gaps around the doors and drawer fronts, and between them.
  - The finished end (the applied end panel), six keys, all also settable on one cabinet:
    - `sidePanelPlinthFront`: `as-set` (the end stays where the settings above put it) or `door-front` (the end comes forward flush with the door front by that cabinet's own door thickness, and the toe kick is cut to fit between the ends). It acts only when the plinth setback is flush with the door front on a toe kick and legs base and the end runs down to the floor.
    - `sidePanelFrontDatum`: where the end stops at the front, `cabinet-front` or `subside` (set back to the box side behind it).
    - `sidePanelFrontAdjust`: moves that front edge, in millimeters from -300 to 300; positive pushes it forward, negative sets it back.
    - `sidePanelBottomDatum`: where the end stops at the bottom, `floor`, `case-bottom` (level with the underside of the box) or `subside` (as long as the box side behind it).
    - `sidePanelBottomAdjust`: moves that bottom edge, in millimeters from -300 to 300; positive lifts it and shortens the end, negative drops it.
    - `sidePanelToeKickNotch`: `auto` (notched when the cabinet has a toe kick recess the end runs down past), `notch` or `full` (never notched).
    A value outside its choices or its range is refused in words and nothing is written. Never clamp it yourself; say the range and ask.
- **Lengths go in millimeters.** A number outside its safe range is moved into the range: when the answer says so, tell the person the number it will be.
- **A part is as thick as its board.** When the read has `thickness_from_boards`, the parts it names are cut at their board's thickness. To make them thicker or thinner, change the board (`set-materials`); never send a thickness setting to match a board.
- **A saved construction method** is a named set of the shop's build rules. The read lists the shop's methods by name in `constructionMethods`. Using one makes every construction setting of the job follow it, which can change cut sizes across the whole job; what is set on one cabinet stays.
- **One cabinet's own box.** `designer_set_cabinet_construction` takes `cabinet_id` and only what the person asked for:
  - `construction`: `frameless`, `face-frame`, or `inherit` to follow the job again.
  - `back`: `full` (held in the sides), `applied` (screwed to the outside, so it comes off to reach the plumbing behind a sink) or `none`.
  - `nailers`, the mounting cleats: 0 none, 1 top only, 2 top and bottom.
  - `settings`: this cabinet's own value for any job setting, by its `defaults` key and in millimeters (a choice as the read writes it, for example `sidePanelPlinthFront` `door-front` on this cabinet only); `null` puts one back to what the cabinet follows.
  - A filler, an end panel and an appliance have no box, so they take none of this. The read shows a cabinet's own build as `back`, `nailers` and `construction_settings`.
- **Cabinet groups** share construction settings: a cabinet in a group follows the group's settings unless it has its own. The read lists the groups in `cabinetGroups`, each with its id, and shows each cabinet's group as `group_id`.
- **A job of several rooms** shares its construction settings, but each room keeps its own ceiling height and its own height for the upper cabinets.

## Not from here yet

No connector tool does these yet. Say so in one sentence and tell the person where in CabDesign to do it. Never stand in for one with another change (setting the whole job when they asked to change one group's settings, for example).

- **Rename or delete a cabinet group, or change the settings of a group that exists**: Project Setup, Cabinet Groups, Manage Groups. A new group is made from here (`designer_add_cabinet_group`), and so is putting a cabinet in a group.
- **How high the upper cabinets hang, for the whole job**: Project Setup, Rooms And Heights, Default cabinet elevation for uppers.
- **One room's heights in a job of several rooms**: Project Setup, Rooms And Heights, Every Room In This Job.
- **Make a new construction method or change a saved one**: Project Setup, Saved Construction Methods (New method; Save this project as a method keeps this job's build for later jobs).
- **Put every setting back** to the shop's standard or the factory values: Project Setup, Construction Method, Reset construction defaults.

## Steps

### 1. Read the job

Call `list_projects` for the design's id when you do not have it, then `designer_get_design_state`. Keep the `unit`, the `defaults` block, `constructionMethods`, `cabinetGroups`, `thickness_from_boards` when it is there, and each cabinet's id, `displayName`, `group_id`, `back`, `nailers` and `construction_settings`. On a project of several rooms the answer names the rooms: read again with the `room_id` of the room the person means.

### 2. Find where the change goes

- **The whole job** ("a 3 1/2 inch toe kick", "the ceiling is 9 feet", "build it face frame"): `designer_set_project_defaults`. In a job of several rooms the ceiling height is each room's own, so it is set on the page (see Not from here yet).
- **A saved method** ("use my frameless method"): `designer_use_construction_method`. Match the person's words to a name in `constructionMethods`. Two that could fit, or none: name the real ones and ask. An empty list: say the read names no saved method, and the person picks or makes one on Project Setup, Saved Construction Methods.
- **One cabinet, or a few named ones** ("an applied back on the sink base", "no nailers on the pantry"): `designer_set_cabinet_construction`, one change per cabinet. Find each cabinet by its tag or `displayName` in the read. No cabinet matches: say what the read has and ask; never guess an id.
- **A cabinet into a group**: `designer_set_cabinet_group` with a `group_id` from `cabinetGroups`, or `""` for the Default group. A group that is not in the list is made first with `designer_add_cabinet_group`.
- **A new group** ("make a group for the uppers"): `designer_add_cabinet_group`.

When the words could mean the whole job or a few cabinets ("make the backs applied"), ask which, once.

### 3. Ask once for what is missing

A number the person did not give is asked for, never picked. Ask in one short numbered list, each question with lettered choices, the job's value now first. End the turn.

When the person gave every value and asked you to make it, skip this step: the read back is the check, and Undo is one call.

### 4. Make the change

- **The whole job**: ONE `designer_set_project_defaults` with every setting the person named in one `defaults` object, lengths in millimeters.
- **A method**: `designer_use_construction_method` with `method_name` exactly as the read lists it. Say once that every construction setting of the job follows it now, that cut sizes can change across the job, and that what is set on one cabinet stays. `cabdesign_undo_change` puts it back.
- **One cabinet**: `designer_set_cabinet_construction` with `cabinet_id` and only the fields asked for. Several cabinets: one change each, all in one `cabdesign_run_steps` job with a new `idempotency_key`.
- **A group**: `designer_set_cabinet_group` with `cabinet_id` and `group_id`.
- **A new group**: `designer_add_cabinet_group` with `name` (80 characters or fewer, one the project does not have yet) and, only when the person gave them, `settings`: the construction values its cabinets share, by `designer_set_project_defaults`' names, lengths in millimeters, only what the group's editor offers. Putting a cabinet in the new group comes after it, because `designer_set_cabinet_group` needs the new group's `group_id`: take it from `cabinetGroups` in the answer's `changes` (its `added` row) or `result` (or the read).

Say what the answer says was made, with every length in the project's unit. A refused change comes back with its reason and nothing is written: say the reason and offer a change that fits.

### 5. Read it back

Check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none). Check that the `defaults` key, or the cabinet's `back`, `nailers`, `construction_settings` or `group_id`, now reads what was asked, or that `cabinetGroups` lists the new group.

`failed`: nothing was written; say the step and `error.message`, fix that step and send the whole job again with a new key. `conflict`: nothing changed, because the design was saved at the same moment; send the same call again (same key). Pass on every line of `warnings`.

## Done

One sentence: how the job or the cabinet is built now. Offer one next job, usually the job's materials (`set-materials`) or the cut list (`cut-list`).
