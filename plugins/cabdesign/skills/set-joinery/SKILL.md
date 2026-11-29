---
name: set-joinery
description: "Read the joinery of a CabDesign job and say where to change it: the shop's joinery types, the type the project, each cabinet group and each cabinet uses and where that comes from, and one cabinet's drawer box joints with where the connectors go, how many and the buy lines. No tool changes a joinery type or a joint from outside CabDesign yet, so this skill reads first and then names the exact page and control in CabDesign. Use when the person invokes /set-joinery, asks what joinery a job, a group or a cabinet uses, asks to use a joinery type (Butt Joint, Domino, Dowel, Confirmat, Tongue And Groove or one of the shop's own) for the project, a group or a cabinet, asks how many connectors or dowels a cabinet's drawer boxes take, or asks to change a drawer box joint or where its connectors go. For the job's materials use set-materials; for the cut list use cut-list."
---

# Joinery

A joinery type is the set of joints a job is built with: one joint at each place where two parts meet. Read what the job uses here, in plain words. Every change to a joinery type or a joint is made in CabDesign for now: say exactly where.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `designer_get_cabinet_joints`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`. A read also takes `room_id` on a project of more than one room.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What the reads say

### The joinery in the design read

`designer_get_design_state` answers a `joinery` block:

- `library`: the shop's joinery types by name, hidden ones left out. The shop's own come first, then the five starters (`starter` true): Butt Joint, Domino, Tongue And Groove, Dowel and Confirmat. Each type lists its `joints` (each joint by name, with the `places` it is used at) and its `note`.
- `project`: the type the whole project uses and its `level`. Type `Shop Standard` at level `shop` means the project has no joinery type of its own: it follows the joints of its construction method.
- `rooms`: one row per cabinet group of the project (`cabinetGroups` lists the groups). A room here is a cabinet group, not a room of a job of several rooms. Level `room` is the group's own type; level `project` means it follows the project.
- `cabinets`: one row per cabinet by `cabinet_id`, with the type it ends up on and the level it comes from: `cabinet` (its own), `room` (its group's), `project` or `shop`.
- `hidden` true: that type is hidden in the shop's library. `missing` true (type `Not In The Shop Library`): the type it points at is gone from the library.

The most specific choice wins: a cabinet's own type, then its group's, then the project's, then the construction method's joints.

A type sets a joint at 13 places: eight in the case (side-top, side-bottom, side-fixed-shelf, side-partition, side-nailer, stretcher-end, toekick-case, faceframe-box) and five in the drawer boxes (drawer-side-front, drawer-side-back, drawer-bottom-side, drawer-bottom-front, drawer-bottom-back). Say a place in plain words, never its code: a drawer box place by the `label` the joints read gives it.

### One cabinet's drawer box joints

`designer_get_cabinet_joints` with the cabinet's `cabinet_id` reads the drawer box places of that one cabinet:

- `cabinet_name`, `drawer_boxes` (how many boxes it has) and `library` (the shop's own joints by name).
- `places`: one row per drawer box place, with its `label`, the `joint_name`, `set_at` (where that joint comes from), where its connectors go (`front` and `rear`, each with `setback`, `quantity` and `spacing`; `middle` with `how_many` or `no_further_apart_than`, lengths already in the project's unit), the counts (`count_per_edge`, `per_box`, and `total` across its `boxes`; `by_box` when the boxes differ), `warnings` (an Out Of Spec warning) and `notes`.
- `connectors`: the cabinet's buy lines, each connector by name with its count.
- `explain`: one plain sentence per place. Say these as given. Never count or add up connectors yourself.

A cabinet with no drawer box has no drawer box places, and `explain` says so. A filler, an end panel or an appliance has no joints, and the read refuses it. The case joints of one cabinet are not read from here: the type's `joints` in the library say what it puts at the case places.

## What has no tool yet

No tool changes joinery from outside CabDesign yet: not the project's type, a group's, a cabinet's, a drawer box joint, or a new type. Say it plainly and name the place. Never stand in for it with another change (`designer_use_construction_method`, `designer_set_project_defaults`, `designer_set_cabinet_construction`, `designer_set_cabinet_field` or a material), because each of those changes something else, and never say a joinery change was sent or is waiting for a Yes.

- **The whole project's type.** "I can't change the joinery type from here yet. In CabDesign, open Project Setup in the left menu, then Joinery Type (under How It Is Built), and choose it in Pick A Joinery Type." Name the type exactly as the library gives it. Follow The Method, in the same pick, hands the project back to its construction method's joints.
- **One cabinet group's type.** Project Setup, then Cabinet Groups: that group's Change Joinery Type pick. Back To Project hands it back. Manage Groups, in the same section, puts cabinets in a group.
- **One cabinet's type.** On the Designer, open the cabinet in the Cabinet Editor: its Joinery Type section, Change. Back To Project (or Back To Group) hands it back. A joint already set at one place of that cabinet stays as it is.
- **A joint at one drawer box place, or where its connectors go and how many.** On the Designer, select the cabinet, then Project Setup, Saved Connections, Joints By Place: click that place's cell in the Cabinet column, pick the joint, and set the front, rear and middle connectors. In the Cabinet Editor, with Show Connectors on, a drawer box's Connector Hardware (or one connector's own card) has the same way in: Change In Joints By Place.
- **A new joinery type of the shop's own.** The Joinery Library page (Joinery Library in the left menu). Then give it to the project, a group or a cabinet as above.

CabDesign's own AI Designer chat, on the Designer, can make each of these changes too, after the person's Yes on its card. Offer it as the other way.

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
3. Say plainly that it cannot be changed from here yet, and give the exact place from **What has no tool yet**, or the AI Designer chat in CabDesign.
4. When they say they changed it, call `designer_get_design_state` once and confirm the new type and its level. The read is of the saved design, so a change that is not saved yet does not show.

## Done

One sentence: what the job, the group or the cabinet uses now, or where to change it. Offer one next job, usually the cut list (`cut-list`).
