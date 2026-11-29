---
name: setup-construction
description: "Set how a CabDesign job is built and how tall its room is: the ceiling height, the toe kick, frameless or face frame, the back, the door gaps and every other construction setting of the job, a saved construction method of the shop, one cabinet's own box (how it is built, its back, its mounting cleats), and which cabinet group a cabinet is in. Use when the person invokes /setup-construction, gives a ceiling height, asks to change how the cabinets are built for the whole job or for one cabinet, names a saved construction method, or asks to put cabinets in a group or make a new group. For the job's materials use set-materials; for walls and cabinets use design-room."
---

# Set up how the job is built

The job's build rules, the way a shop sets them up: how tall the room is, how every cabinet is built, then the exceptions on one cabinet or one group.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_proposal_status`
- The whole job: `designer_set_project_defaults`, `designer_use_construction_method`
- One cabinet: `designer_set_cabinet_construction`, `designer_set_cabinet_group`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What CabDesign does

- **The job's settings are the `defaults` block** of `designer_get_design_state`, each under its own key. Every cabinet without a value of its own follows them, and so does every cabinet added later. They change this project only, never the shop's standards.
- **A setting goes by its key in `defaults`.** Never send a key the read does not show, and send a choice exactly as the read writes it. To the person, say the setting in plain words ("the toe kick height"), never its key. The ones people ask for most:
  - `ceilingHeight_mm`: floor to ceiling. Every wall runs to it unless that wall has its own height.
  - `toeKickHeight`: how tall the toe kick is.
  - `construction`: `frameless` or `face-frame`.
  - `backMethod`: how the back goes on (`dado`, `rabbet` or `applied`).
  - `revealTop`, `revealBottom`, `revealLeft`, `revealRight`, `betweenReveal`: the gaps around the doors and drawer fronts, and between them.
- **Lengths go in millimeters.** A number outside its safe range is moved into the range: when the answer says so, tell the person the number it will be.
- **A part is as thick as its board.** When the read has `thickness_from_boards`, the parts it names are cut at their board's thickness. To make them thicker or thinner, change the board (`set-materials`); never send a thickness setting to match a board.
- **A saved construction method** is a named set of the shop's build rules. The read lists the shop's methods by name in `constructionMethods`. Using one makes every construction setting of the job follow it, which can change cut sizes across the whole job; what is set on one cabinet stays.
- **One cabinet's own box.** `designer_set_cabinet_construction` takes `cabinet_id` and only what the person asked for:
  - `construction`: `frameless`, `face-frame`, or `inherit` to follow the job again.
  - `back`: `full` (held in the sides), `applied` (screwed to the outside, so it comes off to reach the plumbing behind a sink) or `none`.
  - `nailers`, the mounting cleats: 0 none, 1 top only, 2 top and bottom.
  - `settings`: this cabinet's own value for any job setting, by its `defaults` key and in millimeters; `null` puts one back to what the cabinet follows.
  - A filler, an end panel and an appliance have no box, so they take none of this. The read shows a cabinet's own build as `back`, `nailers` and `construction_settings`.
- **Cabinet groups** share construction settings: a cabinet in a group follows the group's settings unless it has its own. The read lists the groups in `cabinetGroups`, each with its id, and shows each cabinet's group as `group_id`.
- **A job of several rooms** shares its construction settings, but each room keeps its own ceiling height and its own height for the upper cabinets.

## Not from here yet

No connector tool does these yet. Say so in one sentence and tell the person where in CabDesign to do it. Never stand in for one with another change (setting the whole job when they asked for a new group, for example).

- **Make, rename or delete a cabinet group, or change a group's own settings**: Project Setup, Cabinet Groups, Manage Groups (+ New group). Once the group exists, you can put cabinets in it from here.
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
- **One cabinet, or a few named ones** ("an applied back on the sink base", "no nailers on the pantry"): `designer_set_cabinet_construction`, one request per cabinet. Find each cabinet by its tag or `displayName` in the read. No cabinet matches: say what the read has and ask; never guess an id.
- **A cabinet into a group**: `designer_set_cabinet_group` with a `group_id` from `cabinetGroups`, or `""` for the Default group. A group that is not in the list has to be made first (see Not from here yet).

When the words could mean the whole job or a few cabinets ("make the backs applied"), ask which, once.

### 3. Ask once for what is missing

A number the person did not give is asked for, never picked. Ask in one short numbered list, each question with lettered choices, the job's value now first. End the turn.

When the person gave every value and asked you to send it, skip this step: their Yes in CabDesign is the check.

### 4. Send the request

- **The whole job**: ONE `designer_set_project_defaults` with every setting the person named in one `defaults` object, lengths in millimeters.
- **A method**: `designer_use_construction_method` with `method_name` exactly as the read lists it. Say once that every construction setting of the job will follow it, that cut sizes can change across the job, and that what is set on one cabinet stays.
- **One cabinet**: `designer_set_cabinet_construction` with `cabinet_id` and only the fields asked for. Several cabinets: one request each, all in one reply.
- **A group**: `designer_set_cabinet_group` with `cabinet_id` and `group_id`.

Say "waiting for your Yes in CabDesign" on the Designer, with every length in the project's unit, and end the turn. A refused request comes back with its reason: say the reason and offer a change that fits.

### 5. Read it back

When the person says they answered: `cabdesign_proposal_status` once for each `proposal_id`, then `designer_get_design_state`. Check that the `defaults` key, or the cabinet's `back`, `nailers`, `construction_settings` or `group_id`, now reads what was asked.

`declined`: nothing changed; ask what to change. `failed`: say which change stopped and why. An answer that the design changed after the request: read the design again and send that change again on the design as it is now.

## Done

One sentence: how the job or the cabinet is built now. Offer one next job, usually the job's materials (`set-materials`) or the cut list (`cut-list`).
