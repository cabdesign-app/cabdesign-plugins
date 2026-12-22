# Company standards (reference of the `shop-standards` skill)

Formerly the `company-standards` skill; its command /cabdesign:company-standards is now /cabdesign:shop-standards. When to read this file: Read the shop's Company Standards on CabDesign's Shop Details page and change them at once: Cabinet Defaults (how high new projects hang the uppers), StackDesign Defaults (where every new StackDesign project starts), Rounding, Countertops (the countertop kept around a sink or cooktop cutout), Glue-Ups and Label Templates (add or change a label, make it the default), set the unit sizes show in, and say where on Shop Details the few things no tool does are done (deleting, hiding or showing a label). Use when the person invokes /company-standards, asks what their shop's standards or defaults are, how high new projects hang the uppers, how much countertop the shop keeps around a cutout, or asks to change where new projects or new StackDesign projects start, the shop's rounding, the width a board loses before a glue-up, or the shop's label template. For one project's own heights use setup-construction; for the shop's name, contact, logo or pricing defaults use quote.

Other tasks this file names, and where each one is now: `design-room` is `design-room`, references/design-room.md; `quote` is `quote-and-reports`, references/quote.md; `setup-construction` is `edit-cabinets`, references/setup-construction.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `shop_get_shop_state` | `find_tools` with `shop_get_shop_state`, then `run_read` |
| `cabdesign_get_change` | directly (on your list) |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |
| `shop_set_cabinet_defaults` | `find_tools` with `shop_set_cabinet_defaults`, then `run_change` |
| `shop_set_stackdesign_defaults` | `find_tools` with `shop_set_stackdesign_defaults`, then `run_change` |
| `shop_set_units` | `find_tools` with `shop_set_units`, then `run_change` |
| `shop_set_rounding` | `find_tools` with `shop_set_rounding`, then `run_change` |
| `shop_set_countertop_standards` | `find_tools` with `shop_set_countertop_standards`, then `run_change` |
| `shop_set_glue_ups` | `find_tools` with `shop_set_glue_ups`, then `run_change` |
| `shop_set_label_template` | `find_tools` with `shop_set_label_template`, then `run_change` |
| `cabdesign_run_steps` | directly (on your list) |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `designer_get_design_state` | directly (on your list) |
| `cutlist_get_part_drilling` | `find_tools` with `cutlist_get_part_drilling`, then `run_read` |
| `designer_get_part_drilling` | `find_tools` with `designer_get_part_drilling`, then `run_read` |
| `designer_use_construction_method` | `find_tools` with `designer_use_construction_method`, then `run_change` |
| `designer_copy_standards` | `find_tools` with `designer_copy_standards`, then `run_change` |

The shop's standing settings are on the Shop Details page in CabDesign, in six sections: Cabinet Defaults, StackDesign Defaults, Rounding, Countertops, Glue-Ups and Label Templates. From here you read all six and change each of them: the height for uppers, the countertop kept around a cutout, the width a board loses before a glue-up, how finely sizes round, where new StackDesign projects start, and the shop's label templates. Every change is made at once, on the server, and Undo writes the document back as it was. Two things stay on the page, named under "Not done from here".

## Tools

Call only these CabDesign tools:

- Reading: `shop_get_shop_state` (the shop's saved standards; leave `id` out to read the person's own shop), `cabdesign_get_change`, and `materials_get_materials_state` only to find a library board's id for the StackDesign boards
- Changing: `shop_set_cabinet_defaults`, `shop_set_stackdesign_defaults`, `shop_set_units`, `shop_set_rounding`, `shop_set_countertop_standards`, `shop_set_glue_ups`, `shop_set_label_template`
- Several changes as one call, and putting one back: `cabdesign_run_steps`, `cabdesign_undo_change`

## House rules

The house rules in SKILL.md apply.

## What the read holds

`shop_get_shop_state` answers with the shop's `unit` and its standards in `answer.state`. Every length in it is already written in the shop's unit:

- `cabinetDefaults.upperMountHeight`: the Default Cabinet Elevation For Uppers, how high the bottom of the upper cabinets hangs above the floor in every new project. It comes without its unit mark, so add the shop's: 54 in an inch shop is 54". `isShopOverride` false means the shop never typed its own, and new projects use the standard height in `industryFloor`.
- `countertop.cutoutEdgeMin`: the Countertop Kept Around A Sink Or Cooktop Cutout. `cutoutEdgeMin` reading no check means the shop turned the check off (0, or the box cleared); `isShopOverride` false means the shop never set one and the Designer's starting value, `usualDefault`, 1 1/2 in (38 mm), applies. The box takes any number: it is saved as given, with no most.
- `stackdesign`: `lengths`, the six starting lengths (each with its `name`, its `value`, `isShopOverride` and `startsAt`, the planner's own value that stands while `value` is empty), `slideType` (`side` or `under`), `nailer` (`on` or `off`) and `boards`, the library id of each of the four boards (`carcass_material_id`, `back_material_id`, `tray_material_id`, `upper_back_material_id`); an empty board is asked on each project.
- `rounding.rows`: one row for each kind of document, with its `id` (`cutlist`, `thickness`, `cnc` or `account`), its `name`, `inUse`, `isShopOverride`, its `denominator` and the `defaultDenominator`; `choices` lists the denominators a row takes.
- `glueUp`: `jointLoss`, `isShopOverride` and `usualDefault`.
- `labelTemplates`: each label's `id`, `name`, `hidden`, `isDefault`, `width`, `height`, `margin`, `clearance`, `layout` (`sheet` or `roll`), its `blocks` (each row's `kind`, and the words of a text row) and `smallTemplateId`.
- `drilling`: how the shop drills, each setting with its value, whether it is the shop's own and its choices (the section "How the shop drills" below).
- `identity` and `pricing` (the shop's name and contact, and its pricing defaults, which are kept in Pricing, never on Shop Details) belong to the `quote` task. `pricing` gives the four pricing defaults as Pricing shows them, and one the shop never set reads as not set: CabDesign never fills one in.
- `says`, when the answer has it: the shop has never saved standards of its own, so every design follows the factory settings. Pass it on in its own words.
- `loaded` false: the standards were not read. Say so once and send the person to Shop Details. A section that comes back empty (null) was not available in this read: say so once and name where it is on Shop Details; never guess it.

## The six sections

| Section | What it sets | What follows it |
| --- | --- | --- |
| Cabinet Defaults | Default Cabinet Elevation For Uppers: how high the bottom of the uppers hangs above the floor. Show Sizes In: the unit sizes show in, in every CabDesign tool. | Every new project starts from it. A project, or one cabinet, can change it for itself, and a project already built keeps its own. |
| StackDesign Defaults | Where every new StackDesign project starts: the vertical gap of the lower cabinets and of the upper cabinets, the toe kick, the drawer box side height, the tray side and shelf thickness, the tray fit gap on each side, the drawer slides (side-mount or undermount), the back nailer (on or off), and the boards for the cabinet boxes, the pull-out tray sides and the lower and upper back boards, from the shop's own library. A blank box starts new projects from the value shown under it; a blank board is asked on each project. | New projects only. A project changes any of them for itself on its Build Parameters panel in StackDesign. |
| Rounding | How finely each kind of document rounds a size: Cut Lists And Bills Of Materials, Material Thickness, Machine Numbers, and Everywhere Else. It changes how a size is written, never the size. It is used only while sizes show in fractional inches. | Every project, on every screen and print of that kind. |
| Countertops | Countertop Kept Around A Sink Or Cooktop Cutout: the strip of top left on every side of the hole. The Designer uses it to work out whether a sink fits the cabinet under it; a cooktop is judged by its own manufacturer's figures instead (the `edit-cabinets` skill). Apron-front (farmhouse) sinks are not measured this way. | Every project, at once. A project has no setting of its own for it. |
| Glue-Ups | Width Each Board Loses When You Joint And Rip Its Edges Clean: the width taken off each hardwood board before boards are glued edge to edge into a wider part. 0 is allowed, for boards bought with straight, glue-ready edges. Blank uses the usual one the page shows. | Every project's price and Lumber List in the Designer, and the Cut List Optimizer's board count. StackDesign projects do not read it. |
| Label Templates | The stick-on labels for cut parts: each label's name, its label stock (size, margin, clearance from the board edge, sheets or a roll) and what is on it (lines of text, a barcode, a QR code, the edgebanding color key). The label marked Your default is the one projects print. | Every project that has not picked its own label. |

## Changing a standard

Each change is one call. Send only what the person said, exactly as they said it, and never a number you suggested or worked out.

| The person wants | The tool and what it takes |
| --- | --- |
| How high the uppers hang in new projects | `shop_set_cabinet_defaults` with `upper_mount_height` |
| The shop's own size checks: Door Max Width and Door Max Height (a hinged door), and the usual cabinet sizes the cut list's size notes read | `shop_set_cabinet_defaults` with `door_max_width`, `door_max_height`, `usual_height_min`, `usual_width_max`, `usual_height_max`, `usual_depth_max`, each a length exactly as the person said it; empty or `none` is no check on a Door Max or on Usual Cabinet Height At Least, and the three usual tops left empty read the cut list's own usual size (Shop Details shows Cut list size). These are the shop's own numbers: with no Door Max typed a door of any size gets no note, with no Usual Cabinet Height At Least typed a short box gets no note, and none of them refuses or changes a cut. A cabinet box's size note sits on both of its side panels. A typed Door Max only adds a Worth Knowing note on a door past it, and the shop changes or clears it here. `shop_get_shop_state` reads them back |
| Whether adjustable shelves rest on the 32 mm holes in new projects (Use The 32 mm System) | `shop_set_cabinet_defaults` with `use_32mm_system`: `on` (adjustable shelves rest on a hole row) or `off` (a shelf keeps the height it is given; the holes still drill). New projects start from it; a project already built keeps its own. `shop_get_shop_state` reads it back |
| Whether an overlay door stands off the box by its hinge manufacturer's printed gap in new projects (Door Gap From Hinge) | `shop_set_cabinet_defaults` with `door_gap_from_hinge`: `on` (the door face, fillers flush with it, a plinth set from the door front and a finished end following it move out by the gap: Salice Silentia+ 1.5 mm) or `off` (doors tight to the box). New projects start from it (on when the shop never chose); a project already built keeps its own, changed in its Project Defaults. `shop_get_shop_state` reads it back |
| Where the screws that fasten a filler's mounting panel go, and which screw, in new projects (Mounting Panel Screws; Mounting Panel Screw; Mounting Panel Screw Clearance) | `shop_set_cabinet_defaults` with `filler_mount_screw_place`: `behind` (Behind The Hinge Plates And Drawer Slides: one screw at each hinge plate and at each drawer runner's Hidden Screw Spots on that side, driven from inside the cabinet where the plate or runner hides it; the factory setting) or `spaced` (Count And Spacing, below; the screws show inside the cabinet). `filler_mount_screw_dia` and `filler_mount_screw_length` (the flat head screw, lengths as the person said them) are Not Set until the shop sets them: never pick a screw size for the person. `filler_mount_screw_clearance` (Mounting Panel Screw Clearance) is the room a second screw keeps from the panel's back edge and from a runner's own holes when a runner's back spot misses a short panel; Not Set places no second screw, and the side's drilling says so. The screw's two lengths and the clearance each take a length as said or `none` (Not Set). New projects start from these; a project already built keeps its own (`designer_set_project_defaults` with `fillerMountScrewPlace`, `fillerMountScrewDiaMm`, `fillerMountScrewLengthMm` and `fillerMountScrewClearanceMm`). `shop_get_shop_state` reads them back |
| How many screws fasten a filler's mounting panel to the cabinet's side, and how far apart, under Count And Spacing, in new projects (Mounting Panel Screws, Mounting Panel Screw Spacing) | `shop_set_cabinet_defaults` with `filler_mount_screw_count` (a whole number of 1 or more) and `filler_mount_screw_spacing` (a length as the person said it, center to center, more than 0, no top); `none` clears either back to Not Set. Both are Not Set until the shop sets them: nothing is preset, and a panel then gets no screw holes and says where to set them. One screw needs no spacing. Each screw is the shop's own screw and hole (Screws Into Hardware Holes). New projects start from them; a project already built keeps its own, changed in its Project Defaults (`designer_set_project_defaults` with `fillerMountScrewCount` and `fillerMountScrewSpacingMm`, in millimeters). `shop_get_shop_state` reads them back |
| The screws down through a Top Filler's mounting strip into each cabinet top, in new projects (Mounting Strip Screws, At Least (each cabinet); Mounting Strip Screw Spacing, At Most; Mounting Strip Screw In From Each End) | `shop_set_cabinet_defaults` with `mount_strip_screw_min_count` (the fewest screws into each cabinet top, a whole number of 1 or more), `mount_strip_screw_spacing` (the most space between two screws, a length as the person said it, more than 0) and `mount_strip_screw_end_inset` (how far in from each end of the strip over a cabinet, a length as the person said it, 0 or more); `none` clears one back to Not Set. All three are Not Set until the shop sets them: nothing is preset, and a strip then gets no screw holes and its cut row says which setting is missing. New projects start from them; a project already built keeps its own, changed in its Project Defaults (`designer_set_project_defaults` with `mountStripScrewMinCount`, `mountStripScrewSpacingMm` and `mountStripScrewEndInsetMm`, in millimeters). `shop_get_shop_state` reads them back (`mountStripScrewMinCount`, `mountStripScrewSpacing`, `mountStripScrewEndInset`) |
| Where new StackDesign projects start | `shop_set_stackdesign_defaults` with only the fields that change: `gap_lower`, `gap_upper`, `toe_kick`, `tray_wall` (the drawer box side height), `tray_bottom` (the tray side and shelf thickness), `tray_fit_gap`, `slide_type` (`side` or `under`), `nailer` (`on` or `off`), and the boards `carcass_board_id`, `back_board_id`, `tray_board_id`, `upper_back_board_id` |
| The unit sizes show in (Show Sizes In) | `shop_set_units` with `unit`: `mm`, `cm`, `in` (decimal inches) or `in_frac` (fractional inches) |
| How finely sizes round | `shop_set_rounding` with `row` (`cutlist`, `thickness`, `cnc` or `account`) and `denominator` (8, 16, 32 or 64), or `use_default` true |
| The countertop kept around a sink or cooktop cutout | `shop_set_countertop_standards` with `cutout_edge_min` |
| The width a board loses before a glue-up | `shop_set_glue_ups` with `joint_loss` |
| A new label, a change to one, or the shop's default label | `shop_set_label_template` (below) |

- **A length** is the person's own words with the unit written: `4"`, `4 in` or `102 mm`. A bare number is read in the shop's unit; when the person gave none, ask once. Send it as text, never as millimeters. A size the page cannot read, or one outside what the page takes, is refused in the page's own words: pass that on. A shop's standard has no top of ours: a number is saved as given.
- **Empty text** clears the shop's own standard, so designs and new projects use the usual one. It is not 0. `0` is a real answer for a glue-up. For the countertop cutout margin, empty text or 0 is no check.
- **The unit** (`shop_set_units`) is the person's own setting, saved to their account and used by every tool, not the Company Standards document. It changes how sizes read, never a size: nothing built changes. Read `shop_get_shop_state` first, change it only when the person named the unit, and from the next read say every length in the new unit. A unit that is none of the four is not sent: say which four there are. Rounding below applies only while sizes show in fractional inches.
- **Rounding** is the person's own unit setting, not the Company Standards document, and a row that is not in use under their unit is refused with the page's own reason: pass it on. Say the row by its name from the read ("Cut Lists And Bills Of Materials"), and the denominator as a fraction of an inch (16 is 1/16").
- **The StackDesign boards** are library board ids, never a name the person typed. Read `materials_get_materials_state` once and take the `id` of the sheet board they named; when none matches, say so and ask which. All the lengths are checked before anything is saved: one refusal and nothing changes.
- **A label.** To change one, give its `template_id` from the read; to add one, leave `template_id` out and give a `name`. Give only what changes: `name`, `width`, `height`, `margin`, `clearance` (lengths), `layout` (`sheet` or `roll`), `blocks`, `small_template_id` and `make_default`. The `blocks` you send replace the old rows, so read the label's current `blocks` first and send them all with the change. A block is `text` (with its `text`, `size` s, m or l, `weight` normal or bold, and `align`), `barcode`, `qr`, `edgeband-key` or `rule`. A label must name the cabinet, the part and something that identifies the part, or the page refuses it: pass that on in its words.
- **Lamello on a label.** The Lamello field (`{lamello}`, Part group, label Lamello) prints a board's Lamello P-System marks, on the Outputs page's labels and the Cut List's. The shipped Standard 4 x 2, Small part and Text Only templates carry it. A label library the shop saved before the field existed gains one Lamello line on those templates, once: after Grain Run, before Sheet (on the Small part template, after Edges and before Sheet). Every edit the shop made is kept: a template the shop made itself is never changed, a template already at the block limit is left as it is, and a Lamello line the shop removes afterwards stays removed. On a sticker too small for the full words, the line keeps the manufacturer's word and the part code, drops the name and keeps the end, for example "Lamello 145415S: 2 Grooves, Back Face, From Bottom End"; the type size never shrinks and no other row is dropped. The shipped Small part template is now the number and cabinet, the part name, "Edgebanding: {edges}", the Lamello line and the sheet line; a shop's library gains the part name row once, a template the shop made itself is never touched, and a row the shop removes stays removed. Where the part name would run past a small sticker, it is left off and the label report says so. A Clamex lever board with access holes that takes the Small part sticker still runs past it ("Lamello Clamex P-14: 2 Grooves And 2 Holes, Front Edge, Holes In Free Face"); a larger small label fixes that.
- **Several standards** go as ONE `cabdesign_run_steps` call (`surface` `shop`), with a new `idempotency_key` (the StackDesign fields are one change). Say how many were made.

## How the shop drills

The shop's own drilling settings are read in `shop_get_shop_state` (`drilling`) and set with `shop_set_cabinet_defaults`, in the same call as any other Cabinet Defaults field. Every value below is one the product offers; none is preset for a shop that never chose, and a choice the person did not name is never sent.

| Setting | Field (`shop_set_cabinet_defaults`) | Values | Notes |
| --- | --- | --- | --- |
| Screws Into Hardware Holes | `screw_hole_type` | `system5`, `wood`, `woodMark`, `custom` | System Screws (5 mm Hole), Wood Screws (Pilot Hole), Wood Screws (Marked, No Hole), Other Hole; today's print is System Screws (5 mm Hole) |
| Screw Hole Size, Screw Hole Depth | `screw_hole_diameter`, `screw_hole_depth` | a length as the person said it, more than zero | today's print: 5 mm, 12 mm deep |
| Measure Up From | `measure_up_from` | `bottom`, `top` | one pair of measuring edges per shop |
| Measure In From | `measure_in_from` | `front`, `back` | |
| Holes Are Drilled | `holes_drilled` | `after`, `before`, `both` | after or before edgebanding, or both shown |
| 32 mm Holes Drilled With | `tool_32mm` | `imeasure`, `lr32`, `kreg`, `rockler` | I Measure, Festool LR32, Kreg Shelf Pin Jig, Rockler Jig-It |
| LR32 Stop | `lr32_stop` | 9.5, 16, 32 or `none` (`none` puts it back to Not Set) | Festool's own stops; none is preset |
| Kreg Jig: Its End To The First Guide Hole | `kreg_first_hole` | a length, or `none` (`none` puts it back to Not Set) | the shop's own jig, measured once by the shop; never copied into a project |
| Hinge Cups, Hinge Plates, Drawer Runners | `tool_hinge_cups`, `tool_hinge_plates`, `tool_runners` | `imeasure`, `template`, `lr32` | I Measure, The Manufacturer's Template, Festool LR32 |
| Measure Holes From (new projects) | `new_projects_measure_holes_from` | `top`, `bottom` or `none` (`none` puts it back to Not Set, and new projects then start with none chosen) | a new project starts from this end; with the LR32 at a stop, its first hole is that stop plus whole 32 mm steps past the 37 mm end margin (stop 16 gives 48 mm) |
| Drawer Runners On The 32 mm Holes (new projects) | `new_projects_runners_on_grid` | `on`, `off` or `none` (`none` puts it back to Not Set, and new projects then start with none chosen) | |

A project already built keeps its own. For one project, use `designer_set_project_defaults` with `screwHoleType`, `screwHoleDiaMm`, `screwHoleDepthMm`, `handMeasureVertical`, `handMeasureDepth`, `holesDrilledWhen`, `handTool32`, `lr32StopMm`, `handToolCup`, `handToolPlate`, `handToolSlide`, `lineBoreFrom`, `lineBoreFirstMm` and `runnersOnGrid`. `designer_get_design_state`'s `drilling` line says them in words, and a saved project reads Not Set for the last three. The hand prints read the screw, the measuring edges and the tools: the Cut List's bench sheet prints by them once the room is sent, and `cutlist_get_part_drilling` and `designer_get_part_drilling` read each hole by them. `lineBoreFrom`, `lineBoreFirstMm` and `runnersOnGrid` move the holes of that project at once (where the 32 mm column starts, and whether a frameless runner sits on its holes). One Undo (`cabdesign_undo_change` with its `change_id`) puts them back. A change to the shop's `new_projects_measure_holes_from`, `lr32_stop` or `new_projects_runners_on_grid` moves no hole of a saved project: they seed new projects only. `screwHoleDiaMm`, `screwHoleDepthMm` and `lineBoreFirstMm` refuse 0 or less in the words "must be a number of millimeters more than zero", and nothing is saved.

Two more Drilling And Screws rows: Hold Fixed Shelves With Their Joint (New Projects) and Domino First Tenon From The Edge (New Projects). `shop_get_shop_state`'s `drilling` block reads them (`new_projects_fixed_shelves_held`, `new_projects_domino_first_tenon`), and `shop_set_cabinet_defaults` sets them: `new_projects_fixed_shelves_held` `served` or `none`, and `new_projects_domino_first_tenon` one of the stops the drilling block lists, in millimeters, or `none` (`none` puts either back to Not Set). Nothing is chosen for a shop until it picks one, and a project already made keeps its own (one project's own are `fixedShelfJoints` and `dominoFirstMm` on `designer_set_project_defaults`, in Project Setup, Drilling And Screws). The joint a fixed shelf is held by is not a Shop Details row: it is the joinery type's joint at Side To Fixed Shelf (the Joinery page), and each project can name its own in Project Setup, Drilling And Screws, Fixed Shelves Held By (`fixedShelfHeldBy`).
- Hold Fixed Shelves With Their Joint: every new project's fixed shelves are held by the joint its joinery type sets at Side To Fixed Shelf (edit-cabinets says what each joint places).
- Domino First Tenon From The Edge: the stop every Domino row of a new project starts at: 37 (the DF 500 stop pin, and the DF 700's), 20 (the DF 500 Q with the ZA-DF 500 stop, and the DF 700's short pin), 22 (the DF 500 R short pin) or 50 (the DF 700 long pin). Not Set keeps the engine's own first distance.

## Not done from here

A few things have no tool. Say so in one sentence and name the place in CabDesign where the person does it:

| The person wants | Where in CabDesign |
| --- | --- |
| To delete, hide or show a label | Shop Details, Label Templates, on that label |
| A different label on one project | The Designer, Project Setup, Name And Customer, Label for this project |
| The shop's face frame door style (Full Overlay, Partial Overlay or Inset) for every new project | The Designer, Project Setup, Save these as my shop standards (it saves the open project's whole setup as the shop's). A new shop starts on Full Overlay; once the shop saves a style, every new project starts on it, Inset included. Saved projects never change. One project's style is `designer_set_project_defaults` with `ffDoorStyle` (`edit-cabinets`) |
| The shop's Face Frame Runner Mount (Filler Behind The Frame or Rear Socket), how a face frame cabinet hangs an undermount drawer runner | Shop Details, the face frame section. Filler Behind The Frame is the factory answer, because it is the one mount Salice allows for every Progressa runner. One project's is `designer_set_project_defaults` with `ffRunnerMount` (`filler` or `rear-socket`), and one cabinet's its own (`edit-cabinets`) |
| The shop's Region (United States, Canada or International) | Shop Details, Company Details, Region. Unset reads United States, so every shop starts there. The Designer's pickers offer only the built-in hardware sold in the shop's region; a shop's own parts are never hidden. A part whose manufacturer does not say whether it sells it in the region is offered and says so (the `hardware` skill) |

**A standard, a method or a copy.** The shop's Company Standards are where every new project starts. A saved construction method (`designer_use_construction_method`) is a named whole set that a project keeps following. `designer_copy_standards` brings one project to another's standard for the groups the person picks, once, after a `dry_run` that shows each group from now to new; it never changes the shop's standards or the source project (the `edit-cabinets` skill, references/setup-construction.md, has its steps).

## Steps

### 1. What a standard is now

Call `shop_get_shop_state` once. Give the value in the shop's unit, say whether it is the shop's own or the usual one, and add one line from "The six sections" on what it does. For a section the read does not hold, say it is not read from here and name where it is on Shop Details.

### 2. A change to a standard

Never stand in for a shop standard with a change to one project, one cabinet, one StackDesign project, the shop's rates or its name: a value set on one project is a different setting, and the next new project would not start from it.

1. Call `shop_get_shop_state` once so you can say what it is now. For a label change, it also gives the label's `blocks` and its `template_id`.
2. Call the tool for that standard ("Changing a standard"), with only what the person said. Rounding, Countertops, Glue-Ups and a label default reach every project at once: when the person gave the value and asked for the change, make it; when they only wondered about it, say what it would reach and ask first.
3. Say what was made, from what to what in the shop's unit, from the answer's rows. Say what follows the change ("The six sections"): Cabinet Defaults and StackDesign Defaults reach new projects and new projects only.
4. On `applied`, say the standard as the answer's `rows` and step `note` give it; only when they do not show it, call `shop_get_shop_state` once and say the standard as it now reads. A call that came back `failed` wrote nothing and says why: pass that on, fix it and call again. To put a change back, call `cabdesign_undo_change` with its `change_id`; it writes the document back as it was.

### 3. A project that is already built

Cabinet Defaults and StackDesign Defaults set only where a brand-new project or StackDesign project starts. They never reach back into one already built. To change that project, change its own setting:

- **How high the uppers hang in that whole project**: the Designer, Project Setup, Rooms And Heights, Default cabinet elevation for uppers. One upper at a time is the `design-room` task.
- **A StackDesign project's own settings**: that project's Build Parameters panel in StackDesign.

Countertops, Glue-Ups and Rounding are the same on every project, so a change on Shop Details already reaches that project. A label default reaches every project that has not picked its own label.

## Done

One sentence: the standard as the read gives it, or what was just made on Shop Details and what follows the change. Offer one next task, usually setting up the project itself (`setup-construction`).
