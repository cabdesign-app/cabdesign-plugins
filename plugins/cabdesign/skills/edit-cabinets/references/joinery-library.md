# Joinery Library (reference of the `edit-cabinets` skill)

Formerly the `joinery-library` skill; its command /cabdesign:joinery-library is now /cabdesign:edit-cabinets. When to read this file: Read the shop's Joinery Library in CabDesign: every joinery type the shop has (its own and the five locked starters), the joint each type puts at each of the 13 places, the shop's own joints, and which projects use a type; then say exactly where on the Joinery Library page to make, copy, change, rename, hide, show or delete a type or a joint. No tool changes the library from outside CabDesign yet, so this skill reads first and then names the page and the control. Use when the person invokes /joinery-library, asks what joints a joinery type puts where, asks which joints the shop has, asks which projects use a type, or asks to make a new joinery type, copy a starter, change a type's joints, rename, hide, show or delete a type, or make, change or import a joint. For the type one project, one cabinet group or one cabinet uses, and one cabinet's drawer box connectors, use set-joinery.

Other tasks this file names, and where each one is now: `set-joinery` is `edit-cabinets`, references/set-joinery.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_get_cabinet_joints` | `find_tools` with `designer_get_cabinet_joints`, then `run_read` |
| `shop_get_joinery_library` | `find_tools` with `shop_get_joinery_library`, then `run_read` |
| `shop_save_joinery_type` | `find_tools` with `shop_save_joinery_type`, then `run_change` |
| `shop_save_connection` | `find_tools` with `shop_save_connection`, then `run_change` |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `shop_set_cabinet_defaults` | `find_tools` with `shop_set_cabinet_defaults`, then `run_change` |
| `cutlist_get_part_drilling` | `find_tools` with `cutlist_get_part_drilling`, then `run_read` |
| `designer_get_part_drilling` | `find_tools` with `designer_get_part_drilling`, then `run_read` |
| `designer_get_drilling_problems` | `find_tools` with `designer_get_drilling_problems`, then `run_read` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_use_construction_method` | `find_tools` with `designer_use_construction_method`, then `run_change` |
| `designer_set_cabinet_construction` | `find_tools` with `designer_set_cabinet_construction`, then `run_add` |
| `designer_set_cabinet_field` | directly (on your list) |

The Joinery Library (Joinery Library in CabDesign's left menu) is the shop's own list of joinery types and joints, there in every project. A joinery type puts one joint at each of 15 places where two parts meet. Read the library here and say it in plain words. Every change to a type or a joint in the library is made on the Joinery Library page for now: say exactly where.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `designer_get_cabinet_joints`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and `project_id`. A read also takes `room_id` on a project of more than one room.

## House rules

The house rules in SKILL.md apply.

## What the reads say

### The shop's types, read through a project

`shop_get_joinery_library` reads the Joinery Library as the page shows it: each type (the shop's own, hidden ones marked, then the five locked starters) with its joint and where and how many at every place, in millimeters, and the type ids `shop_save_joinery_type` and the Designer take. The library belongs to the shop, so any one of the person's CabDesign designs shows the same types: `designer_get_design_state` answers them too, in its `joinery` block.

- `joinery.library`: the shop's joinery types by `name`, the shop's own first, then the five starters (`starter` true): Butt Joint, Domino, Tongue And Groove, Dowel and Confirmat. Each type lists its `joints` (each joint by name, with the `places` it is put at) and its `note`.
- A hidden type is left out of this list. A joint named "A joint not in the shop library" means the type points at a joint that is gone from the library.
- A starter is locked: it is CabDesign's own and cannot be changed, renamed, hidden or deleted. A type of the shop's own can.

### The 15 places, in plain words

Say a place by its name here, never by its code. The page shows them in two tables, Case and Drawer Box.

| Table | The place (code in the read) |
| --- | --- |
| Case | Side To Top (`side-top`), Side To Bottom (`side-bottom`), Side To Fixed Shelf (`side-fixed-shelf`), Side To Partition (`side-partition`), Side To Nailer (`side-nailer`), Stretcher Ends (`stretcher-end`), Toe Kick To Case (`toekick-case`), Face Frame To Box (`faceframe-box`), Filler To Mounting Panel (`filler-mounting-panel`, a filler and its hidden mounting panel), Side To Divider (`side-divider`, each end of a box in sections' Fixed Divider Shelf; Divario P-18 is refused there) |
| Drawer Box | Drawer Side To Front (`drawer-side-front`), Drawer Side To Back (`drawer-side-back`), Drawer Bottom To Side (`drawer-bottom-side`), Drawer Bottom To Front (`drawer-bottom-front`), Drawer Bottom To Back (`drawer-bottom-back`) |

### The Lamello P-System rows

- Lamello's P-System connectors are nine locked rows in the joint library, beside the starter joints (the Joints tab shows them in a Lamello P-System group after the Starters; ids `starter_lamello_<type>`): Lamello Clamex P-14, Clamex P-14 CNC, Clamex P-10, Tenso P-14, Tenso P-14 With Preload Clip, Tenso P-10, Bisco P-14, Bisco P-10 and Divario P-18. Every figure on them is Lamello's own. `shop_get_joinery_library` lists each row with its halves, depths, minimums, article numbers and packs, and its price line. Clamex P-14/10 Medius, Clamex P-14/10 Flexus and LC P-16 are data only, not rows.
- A type picks a Lamello row at Side To Top, Side To Bottom, Side To Fixed Shelf or Filler To Mounting Panel. Any other place set to a Lamello row draws and counts nothing there, and the cabinet says so. Without Fixed Shelves Held By Their Joint (below), Side To Fixed Shelf is served only for a Lamello row: one joint per end of each fixed shelf, the half with the lever (or the groove element) in the shelf's end with its access hole in the shelf's underside, the half without the lever in the side's inside face at the shelf's height. Divario P-18 differs: per connector one groove 18 mm deep in the shelf's end, centred in its thickness, and two 8 mm bores 10 mm deep, 32 mm apart, in the side's inside face at the shelf's mid-thickness, no access hole; each shelf end also takes one 7 mm guide groove 8.5 mm deep from its front edge to 10 mm short of its back. Fit the elements, assemble the carcass, then slide the shelf in from the front (Lamello Catalogue p.52). Divario's connectors are laid out on the shelf's finished depth (its cut depth plus the front and back bands), 60 mm from each end and no more than 300 mm apart (Lamello Catalogue PDF page 27, printed 53), the side's two bores 16 mm each side of each connector's centre. Divario draws at Side To Fixed Shelf only; at another place it counts and buys but draws nothing, and `shop_get_joinery_library`'s `marks_not_set` says so. A Lamello row at Side To Fixed Shelf reaches the cut list, the bench sheet, the labels and the CNC pack whether or not Fixed Shelves Held By Their Joint is on.
- Filler To Mounting Panel reads Lamello Tenso P-14 With Preload Clip in every type until the type sets another joint there; its labels and the mounting panel's note name it with its part code, "Lamello Tenso P-14 With Preload Clip (145415S)". A joint there that is not a Lamello row places nothing between the filler and its panel, and the cabinet says so in one sentence. Join the filler and its mounting panel on the bench first, then screw the pair to the cabinet side. The panel's cut list row names the joint and its count, the bench sheet prints each groove and both labels count them (`cut-list`). A filler takes no joinery type of its own: set this place on a type (`shop_save_joinery_type` with the joint `starter_lamello_<type>`, or a shop copy), then give the type to the project or the room (`set-joinery`).
- A Top Filler with its mounting strip on (the `design-room` skill) is joined to each strip's front edge with the same joint, Filler To Mounting Panel: grooves in the Top Filler's back face and in the strip's front edge, each measured from that part's left end (seen from the front), counted on both parts' labels, the bench sheet, the CNC pack and the buy list; the Top Filler's cut rows say it is fixed to its strips.
- To make a shop copy of a Lamello row, call `shop_save_connection` with `based_on` (a Lamello row id or a shop joint), a `name`, and any of `lamello_type`, `lever_half` (P-14, P-14 CNC, P-10), `plain_half` (P-14, P-10, P-10 Medius), `preload_clip` (a Tenso only; Tenso P-10 is sold with its clip) and `spacing`. Any Clamex half with the lever fits any half without it; a pair or a half Lamello does not make is refused in its words. On the Joints tab, Copy To Edit on a Lamello row makes the same copy. A copy's drawer shows Lamello Choices (the halves, the Preload Clip on a Tenso P-14, and Spacing) and the row's Lamello Data, read only.
- Spacing is `lamello-layout` by default, Lamello's own layout: about 60 mm from each end and never more than 300 mm apart, one centred on a short joint. `four-inch` is a shop standard a shop can switch to (front and rear at 37 mm or 1 1/2 in, middle at most 4 in), and it changes the counts in the Designer. Out Of Spec warnings (a centre nearer an end than the type's minimum, a gap over 300 mm, a board under the type's minimum) inform and never move a connector; each is also a Worth Knowing row on the Problems list, and a cabinet with no Lamello joint adds none.
- The Cabinet Editor lists a filler pair under its mounting panel's row, one row per pair and read only, in the shop's unit: "Connector Hardware: Lamello Tenso P-14 With Preload Clip, Filler To Mounting Panel, 2 at <distances> from the panel end".

### Fixed shelves held by their joint

- Side To Fixed Shelf places the joint named in Project Setup, Drilling And Screws, Fixed Shelves Held By (else the one the cabinet's joinery type sets there; a room or a cabinet with its own joinery type keeps its own) only on a project whose Fixed Shelves Held By Their Joint reads Served (Project Setup, Drilling And Screws; a new project of a shop that chose Hold Fixed Shelves With Their Joint on Shop Details starts with it). Every other project places nothing there, as before, except a Lamello row (above). Set it with `designer_set_project_defaults` `fixedShelfJoints` `served` (one project) or `shop_set_cabinet_defaults` `new_projects_fixed_shelves_held` `served` (new projects); the project's own joint there is `fixedShelfHeldBy` (`setup-construction`).
- On a served project each fixed shelf gets one row of connectors at each end, the centres measured along the shelf's depth from its front edge, and both faces of the shelf drawn as lines on each side, measured from the side's bottom end. Four starter types hold a joint there: Domino, Dowel, Confirmat, and Tongue And Groove (a dado with no depth). Butt Joint places nothing.
  - **Domino**: the first mortise at the project's Domino First Tenon From The Edge stop (`dominoFirstMm`, or `new_projects_domino_first_tenon` for new projects: 37, 20, 22 or 50, each a Festool machine's own pin; any other number is refused), else 40 mm from the end (a quarter of a shorter member). The mortise sits 10 mm (DF 500) or 15 mm (DF 700) above the shelf's underside on the side, and the same distance from the underside in the shelf's end.
  - **Dowel**: a hole in the side's inside face and one in the shelf's end, drilled by hand.
  - **Confirmat**: the 7 mm hole through the side from its outside face, the 5 mm pilot in the shelf's end (drilled by hand), the 10 mm countersink optional.
  - **Pocket Screw**: a pocket in the shelf's underside at each end, with Kreg's screw length for the shelf's thickness; no hole in the side.
  - **Biscuits**: one 60 mm from each end (Lamello's figure), 10 mm above the shelf's underside. Lamello prints no spacing between biscuits, so the ones between are Not Set.
  - **Screws Through The Side**: no manufacturer prints a spacing or an end distance, so no screw is placed (Not Set).
  - **A dado**: the side gets the groove, the shelf's thickness wide and the joint's own depth deep, and the Fixed Shelf is cut longer by that depth at each end. A dado joint with no depth keeps the shelf's length and says Not Set.
- Biscuits (`biscuit`) and Screws Through The Side (`screw`) are joint families, each a starter joint on the Joints tab. Their spacing is the shop's own number on the joint, and no page or tool sets it yet.
- `designer_get_cabinet_joints` reads a cabinet's Side To Fixed Shelf row on a cabinet with a fixed shelf: the joint, where it was set, `served` true or false, each shelf's height from the side's bottom end, each connector's centre from the shelf's front edge, the counts and the buy lines.
- Once the room is sent to the Cut List, the bench sheet's Drilling block (and the Part Notes page) prints each fixed shelf's joint: the shelf face line (underside and top) from the end the shop measures from, then each connector (Confirmat through hole, dowel face hole, Domino mortise, biscuit slot, screw through the side, dado) with its centre from the front edge. Work in a fixed shelf's end (a Confirmat pilot, a dowel end hole, a Domino or biscuit slot in the end) is named "by hand", and a size the shop has not typed (biscuit spacing, screw spacing) prints its Not Set words; nothing is guessed. `cutlist_get_part_drilling` and `designer_get_part_drilling` read the joint's holes in the side (family `shelf_joint`), and each part's `lines` gives every line the bench sheet prints for it, word for word. The CNC pack draws each shelf face line on `MARK_SHELF_LINE` (never cut) and a biscuit slot's centre on `SLOT_W<width>_Z<depth>`, lists the work in a shelf's end in its README under FIXED SHELF JOINTS BY HAND (never on a DXF), and says every Not Set under CHECK BEFORE DRILLING (`cut-list`). A dado's longer Fixed Shelf reaches the cut list as its size.
- **Where a served shelf joint is measured, and what it says.** Every served Side To Fixed Shelf and Side To Divider joint (Dowel, Confirmat, Pocket) is spaced on the shelf's finished depth, its cut depth plus its front and back edgebanding, so the positions the Cut List, the CNC pack, the labels and `designer_get_part_drilling` give are the positions `designer_get_cabinet_joints` gives, measured from the finished front edge. Each board's hole is drilled from its own sawn front edge, so the sawn figure is the finished figure less that board's front edgebanding: on a side with 1 mm front edgebanding, a hole 50.8 mm from the finished front is 49.8 mm from the sawn front. The bench sheet prints both, and the hole's record carries the edgebanding it took off (`maker.along.bandMm`). The Confirmat hole in the side is a through hole (`through: true`, and `through` 1 in `holes.csv`; the part is not flipped); its countersink is words only, with no depth: "Ø 10 countersink at the outside face, by the step drill (Häfele 105-61 Confirmat Drill Bits, section 5 page 61, item B), optional", with the bracket left out when no sheet is loaded, never guessed. The divider's end holes (the Confirmat pilots, the dowel end holes) are in that part's `holes` in `designer_get_part_drilling`, op `hand`, edge `end`, with their size, depth and the manufacturer's sheet, and are named for the divider ("Fixed Divider Shelf, left end" or "..., right end": each pilot's record carries `shelfEnd`, and a record with no end still reads "its end"; their `print.tool` is `By Hand`). They are drilled by hand into the board's end, so the CNC pack does not put them in `holes.csv`: the README lists them under FIXED SHELF JOINTS BY HAND. A Confirmat pilot says where its depth comes from: "31 mm deep (the 50 mm screw less the 19 mm side)". Every Confirmat hole's `doc` names the manufacturer and the sheet ("Häfele 105-61 Confirmat Drill Bits"), its `page` reads "section 5 page 61, item B" and its `basis` is `shop` (the position is the shop's own spacing; Häfele prints none). A shelf hole whose size or depth is unknown prints Not Set with its reason on its part (`not_set`), the bench line and the README, and is a `not-set` row in `designer_get_drilling_problems`; the shelf face lines and biscuit slots are marks, never left out. `fixedShelfJoints` is a project setting only, never one per cabinet.

### The shop's own joints

`designer_get_cabinet_joints`, on any one cabinet of the project (its `cabinet_id` from the design read), answers `library`: the shop's own joints by `name` with their `family` (say it in plain words: `dowel` is Dowel), hidden ones left out, at most 60 (`library_total` gives the count when there are more). The starter joints are not in it: they are the joints the starter types name. A filler, an end panel or an appliance has no joints and the read refuses it; a project with no cabinet has no joints read, so say only the joint names the types give.

A joint's own numbers (its connector, where the connectors go, how far apart) are not read from here: they are on that joint's card on the Joints tab. For one cabinet's drawer boxes, set-joinery reads them.

### Which projects use a type

- **One project:** the same `joinery` block says the type the project (`project`), each cabinet group (`rooms`) and each cabinet (`cabinets`) ends up on. That project uses the type when any of them names it. A project whose type reads Shop Standard (level `shop`) has no joinery type of its own: it follows the joints of its construction method.
- **Every project at once:** `shop_get_joinery_library` says which projects and how many cabinets use each type, where the designs are read. It is the Used By card of the Joinery Library page; never read every design one by one to stand in for it.

## What has no tool yet

Nothing in this skill changes the library except `shop_save_joinery_type`, which makes or changes a joinery type of the shop's own, at once: give `joinery_type_id` to change one, or a `name` to make one (a new type starts as a copy of `based_on`, a type id from `shop_get_joinery_library`, Butt Joint when left out), and `joints` naming only the places that change, each { joint, connectors }: the joint id (such as starter_domino), and where and how many in millimeters. A place left out keeps its joint, and the five starters are locked. Say the type and the joints as the answer gives them, and never invent a joint id or a size. `cabdesign_undo_change` takes a save back. No tool renames, hides, shows or deletes a type, or makes or changes a joint (the Joints tab): say it plainly and name the place. The one exception is a copy of a Lamello row, which `shop_save_connection` makes (the Lamello P-System rows, above). Never stand in for it with another change (`designer_use_construction_method`, `designer_set_project_defaults`, `designer_set_cabinet_construction`, `designer_set_cabinet_field` or a material), because each of those changes something else, and never say a library change was made. Giving a type to a project, a cabinet group or a cabinet, or setting a drawer box joint on one cabinet, is not a library change: `set-joinery` makes that at once.

All of these are on the Joinery Library page (Joinery Library in the left menu), Joinery Types tab, unless it says the Joints tab:

- **A new type.** New Type, then From Butt Joint, From Domino, or Copy This Type (a copy of the type that is open). To start from another starter, open it and click Copy To Edit. Name it in the name box (80 characters or fewer, and a name no other type has: starters and hidden types count), pick the joint at each place in the Joint column of the Case and Drawer Box tables, then Save.
- **A type's joints.** Open the type, click the joint at that place in the Joint column, pick another, then Save. When projects use the type, Save names them first (Save And Update, with how many projects), and every one of them follows the change. A starter is locked: Copy To Edit first, then change the copy.
- **Rename, Duplicate, Hide or Show, Delete.** Type Actions (the three-dot button beside the type's name). A hidden type is left out of the library list; Show Hidden, at the foot of the type list, shows it again. Delete is held while any project uses the type: give those projects another type first (`set-joinery` makes that), or hide it. Undo, beside the tabs, brings a deleted type back.
- **How many connectors a type takes.** The On A Sample Cabinet card counts them on a sample Base, 3 Drawers or Tower, 2 Shelves. For a real cabinet's drawer boxes, set-joinery reads the counts.
- **A joint of the shop's own** (Joints tab). New Joint: name it, pick what it Starts From, then Create Joint. A starter joint is locked: open its card and click Copy To Edit. Open a joint's card to change its connector and where the connectors go in the drawer that opens, then Save: every type and place that uses it follows its last save. More (the three-dot button at the top of that drawer): Rename, Duplicate, Hide or Show, Delete; Delete says first what each construction method, type and project that uses the joint falls back to. Import Joints reads a joints file (.json).


## Steps

### 1. Read the library

For the shop's own types (which types it has, what a type puts at each place, which projects use a type, whether one can be deleted), call `shop_get_joinery_library` first: it needs no design id, and its `used_by` names the projects and their cabinet counts. For one project's own joinery (the type it uses and where that comes from), read the design as follows.

Call `list_projects` when no design's id is known yet. Use the CabDesign design the person named; when they named none, the newest CabDesign one (`tool` cabinet-designer, never a StackDesign project). Then call `designer_get_design_state` and keep its `joinery` block, `cabinetGroups`, and each cabinet's `id`, tag and `displayName`.

- On a project of more than one room, the read without `room_id` names the rooms. For the library alone any room gives the same types: read again with the first room's `room_id`. For which projects use a type, ask which room.
- No CabDesign design at all, or a read with no `joinery` block: say the library could not be read from here and send the person to the Joinery Library page to see it.

### 2. Say what it has

- **Which types the shop has:** the library by name, the shop's own first, the starters said as locked starters.
- **What a type does:** its `joints` in plain words, grouped Case then Drawer Box, the joint most places use said last as "everywhere else": "Kitchen Domino puts Kitchen Domino at Side To Top and Side To Bottom, Drawer Dowel at Drawer Side To Front and Drawer Side To Back, and a butt joint everywhere else." Add its `note` when it has one.
- **Two types side by side:** only the places where their joints differ.
- **Which joints the shop has:** read `designer_get_cabinet_joints` on one cabinet of the project and say its `library` by name and family, then the starter joints the starter types name.
- **A type or a joint the person named that is not there:** say the library has none of that name, list the real ones, and say a hidden one shows with Show Hidden on the Joinery Library page.

### 3. Which projects use a type

For a project the person names, read it (step 1) and say whether the project, which groups and which cabinets use the type, by group name and cabinet tag. For every project, send them to the type's Used By card on the Joinery Library page.

### 4. A change the person asks for

1. Read first (step 1), so you can say what the type has now and what it would become ("Side To Fixed Shelf goes from Butt Joint to Domino").
2. Match the type and the joints they named to the library by name. A starter: say it is locked and the change goes on a copy (Copy To Edit). A delete of a type a project uses: name that project and say Delete is held until it has another type, or hide the type instead.
3. Make a new type, or a change to a type's joints, with `shop_save_joinery_type` (read first, step 1). A rename, hide, show or delete of a type, and a joint of the shop's own, cannot be done from here: say so plainly and give the exact place from **What has no tool yet**. When they only want a type given to a project, a group or a cabinet, that is `set-joinery`, which makes it at once.
4. After a save, check the answer's rows against what was asked (one `shop_get_joinery_library` read when it shows none) and confirm the type and its joints as the library now gives them. A type they hid is left out of that read, so say that is expected.

## Done

One sentence: what the type puts where, which projects use it, or where to make the change. Offer one next task, usually giving the type to the project (`set-joinery`).
