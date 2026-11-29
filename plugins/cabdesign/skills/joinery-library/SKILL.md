---
name: joinery-library
description: "Read the shop's Joinery Library in CabDesign: every joinery type the shop has (its own and the five locked starters), the joint each type puts at each of the 13 places, the shop's own joints, and which jobs use a type; then say exactly where on the Joinery Library page to make, copy, change, rename, hide, show or delete a type or a joint. No tool changes the library from outside CabDesign yet, so this skill reads first and then names the page and the control. Use when the person invokes /joinery-library, asks what joints a joinery type puts where, asks which joints the shop has, asks which jobs use a type, or asks to make a new joinery type, copy a starter, change a type's joints, rename, hide, show or delete a type, or make, change or import a joint. For the type one job, one cabinet group or one cabinet uses, and one cabinet's drawer box connectors, use set-joinery."
---

# Joinery Library

The Joinery Library (Joinery Library in CabDesign's left menu) is the shop's own list of joinery types and joints, there in every project. A joinery type puts one joint at each of 13 places where two parts meet. Read the library here and say it in plain words. Every change to a type or a joint is made on the Joinery Library page for now: say exactly where.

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

### The shop's types, read through a job

No tool reads the Joinery Library page itself. The library belongs to the shop, so any one of the person's CabDesign designs shows the same types: `designer_get_design_state` answers them in its `joinery` block.

- `joinery.library`: the shop's joinery types by `name`, the shop's own first, then the five starters (`starter` true): Butt Joint, Domino, Tongue And Groove, Dowel and Confirmat. Each type lists its `joints` (each joint by name, with the `places` it is put at) and its `note`.
- A hidden type is left out of this list. A joint named "A joint not in the shop library" means the type points at a joint that is gone from the library.
- A starter is locked: it is CabDesign's own and cannot be changed, renamed, hidden or deleted. A type of the shop's own can.

### The 13 places, in plain words

Say a place by its name here, never by its code. The page shows them in two tables, Case and Drawer Box.

| Table | The place (code in the read) |
| --- | --- |
| Case | Side To Top (`side-top`), Side To Bottom (`side-bottom`), Side To Fixed Shelf (`side-fixed-shelf`), Side To Partition (`side-partition`), Side To Nailer (`side-nailer`), Stretcher Ends (`stretcher-end`), Toe Kick To Case (`toekick-case`), Face Frame To Box (`faceframe-box`) |
| Drawer Box | Drawer Side To Front (`drawer-side-front`), Drawer Side To Back (`drawer-side-back`), Drawer Bottom To Side (`drawer-bottom-side`), Drawer Bottom To Front (`drawer-bottom-front`), Drawer Bottom To Back (`drawer-bottom-back`) |

### The shop's own joints

`designer_get_cabinet_joints`, on any one cabinet of the job (its `cabinet_id` from the design read), answers `library`: the shop's own joints by `name` with their `family` (say it in plain words: `dowel` is Dowel), hidden ones left out, at most 60 (`library_total` gives the count when there are more). The starter joints are not in it: they are the joints the starter types name. A filler, an end panel or an appliance has no joints and the read refuses it; a job with no cabinet has no joints read, so say only the joint names the types give.

A joint's own numbers (its connector, where the connectors go, how far apart) are not read from here: they are on that joint's card on the Joints tab. For one cabinet's drawer boxes, set-joinery reads them.

### Which jobs use a type

- **One job:** the same `joinery` block says the type the project (`project`), each cabinet group (`rooms`) and each cabinet (`cabinets`) ends up on. That job uses the type when any of them names it.
- **Every job at once:** the Used By card on the Joinery Library page lists every project that uses the type. No tool reads it from here, and reading every design one by one does not stand in for it.

## What has no tool yet

Nothing in this skill files a request. No tool makes, changes, renames, hides, shows or deletes a joinery type or a joint from outside CabDesign yet. Say it plainly and name the place. Never stand in for it with another change (`designer_use_construction_method`, `designer_set_project_defaults`, `designer_set_cabinet_construction`, `designer_set_cabinet_field` or a material), because each of those changes something else, and never say a library change was sent or is waiting for a Yes.

All of these are on the Joinery Library page (Joinery Library in the left menu), Joinery Types tab, unless it says the Joints tab:

- **A new type.** New Type, then From Butt Joint, From Domino, or Copy This Type (a copy of the type that is open). To start from another starter, open it and click Copy To Edit. Name it in the name box (80 characters or fewer, and a name no other type has: starters and hidden types count), pick the joint at each place in the Joint column of the Case and Drawer Box tables, then Save.
- **A type's joints.** Open the type, click the joint at that place in the Joint column, pick another, then Save. When projects use the type, Save names them first (Save And Update, with how many projects), and every one of them follows the change. A starter is locked: Copy To Edit first, then change the copy.
- **Rename, Duplicate, Hide or Show, Delete.** Type Actions (the three-dot button beside the type's name). A hidden type is left out of the library list; Show Hidden, at the foot of the type list, shows it again. Delete is held while any project uses the type: give those projects another type first (set-joinery says where), or hide it. Undo, beside the tabs, brings a deleted type back.
- **How many connectors a type takes.** The On A Sample Cabinet card counts them on a sample Base, 3 Drawers or Tower, 2 Shelves. For a real cabinet's drawer boxes, set-joinery reads the counts.
- **A joint of the shop's own** (Joints tab). New Joint: name it, pick what it Starts From, then Create Joint. A starter joint is locked: open its card and click Copy To Edit. Open a joint's card to change its connector and where the connectors go in the drawer that opens, then Save: every type and place that uses it follows its last save. More (the three-dot button at the top of that drawer): Rename, Duplicate, Hide or Show, Delete; Delete says first what each construction method, type and project that uses the joint falls back to. Import Joints reads a joints file (.json).

CabDesign's own AI Designer chat, on the Designer, can also make a new type for the shop's library, a copy of a type with the joints the person names at any places, after their Yes on its card. It does not change, rename, hide or delete a type, and it does not make a joint. Offer it as the other way for a new type only.

## Steps

### 1. Read the library

Call `list_projects` when no design's id is known yet. Use the CabDesign design the person named; when they named none, the newest CabDesign one (`tool` cabinet-designer, never a StackDesign job). Then call `designer_get_design_state` and keep its `joinery` block, `cabinetGroups`, and each cabinet's `id`, tag and `displayName`.

- On a project of more than one room, the read without `room_id` names the rooms. For the library alone any room gives the same types: read again with the first room's `room_id`. For which jobs use a type, ask which room.
- No CabDesign design at all, or a read with no `joinery` block: say the library could not be read from here and send the person to the Joinery Library page to see it.

### 2. Say what it has

- **Which types the shop has:** the library by name, the shop's own first, the starters said as locked starters.
- **What a type does:** its `joints` in plain words, grouped Case then Drawer Box, the joint most places use said last as "everywhere else": "Kitchen Domino puts Kitchen Domino at Side To Top and Side To Bottom, Drawer Dowel at Drawer Side To Front and Drawer Side To Back, and a butt joint everywhere else." Add its `note` when it has one.
- **Two types side by side:** only the places where their joints differ.
- **Which joints the shop has:** read `designer_get_cabinet_joints` on one cabinet of the job and say its `library` by name and family, then the starter joints the starter types name.
- **A type or a joint the person named that is not there:** say the library has none of that name, list the real ones, and say a hidden one shows with Show Hidden on the Joinery Library page.

### 3. Which jobs use a type

For a job the person names, read it (step 1) and say whether the project, which groups and which cabinets use the type, by group name and cabinet tag. For every job, send them to the type's Used By card on the Joinery Library page.

### 4. A change the person asks for

1. Read first (step 1), so you can say what the type has now and what it would become ("Side To Fixed Shelf goes from Butt Joint to Domino").
2. Match the type and the joints they named to the library by name. A starter: say it is locked and the change goes on a copy (Copy To Edit). A delete of a type a job uses: name that job and say Delete is held until it has another type, or hide the type instead.
3. Say plainly it cannot be done from here yet, and give the exact place from **What has no tool yet**. For a new type, offer the AI Designer chat in CabDesign as the other way.
4. When they say they made it, call `designer_get_design_state` once and confirm the type and its joints as the library now gives them. A type they hid is left out of that read, so say that is expected.

## Done

One sentence: what the type puts where, which jobs use it, or where to make the change. Offer one next job, usually giving the type to the job (`set-joinery`).
