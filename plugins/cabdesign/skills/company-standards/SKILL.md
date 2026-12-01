---
name: company-standards
description: "Read the shop's Company Standards on CabDesign's Shop Details page and change them as requests the person approves: Cabinet Defaults (how high new projects hang the uppers), StackDesign Defaults (where every new StackDesign job starts), Rounding, Countertops (the countertop kept around a sink or cooktop cutout), Glue-Ups and Label Templates (add or change a label, make it the default), and say where on Shop Details the few things no tool does are done (the unit sizes show in; deleting, hiding or showing a label). Use when the person invokes /company-standards, asks what their shop's standards or defaults are, how high new projects hang the uppers, how much countertop the shop keeps around a cutout, or asks to change where new projects or new StackDesign jobs start, the shop's rounding, the width a board loses before a glue-up, or the shop's label template. For one job's own heights use setup-construction; for the shop's name, contact, logo or pricing defaults use quote."
---

# Company standards

The shop's standing settings are on the Shop Details page in CabDesign, in six sections: Cabinet Defaults, StackDesign Defaults, Rounding, Countertops, Glue-Ups and Label Templates. From here you read all six and change each of them: the height for uppers, the countertop kept around a cutout, the width a board loses before a glue-up, how finely sizes round, where new StackDesign jobs start, and the shop's label templates. Every change goes to CabDesign as a request, and the person says yes on Shop Details. Two things stay on the page, named under "Not done from here".

## Tools

Call only these CabDesign tools:

- Reading: `shop_get_shop_state` (the shop's saved standards; leave `id` out to read the person's own shop), `cabdesign_proposal_status`, and `materials_get_materials_state` only to find a library board's id for the StackDesign boards
- Changing: `shop_set_cabinet_defaults`, `shop_set_stackdesign_defaults`, `shop_set_rounding`, `shop_set_countertop_standards`, `shop_set_glue_ups`, `shop_set_label_template`

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What the read holds

`shop_get_shop_state` answers with the shop's `unit` and its standards in `answer.state`. Every length in it is already written in the shop's unit:

- `cabinetDefaults.upperMountHeight`: the Default Cabinet Elevation For Uppers, how high the bottom of the upper cabinets hangs above the floor in every new project. It comes without its unit mark, so add the shop's: 54 in an inch shop is 54". `isShopOverride` false means the shop never typed its own, and new projects use the standard height in `industryFloor`.
- `countertop.cutoutEdgeMin`: the Countertop Kept Around A Sink Or Cooktop Cutout. `isShopOverride` false means the shop uses the usual one, `usualDefault`. `ceiling` is the most the box takes.
- `stackdesign`: `lengths`, the six starting lengths (each with its `name`, its `value`, `isShopOverride` and `startsAt`, the planner's own value that stands while `value` is empty), `slideType` (`side` or `under`), `nailer` (`on` or `off`) and `boards`, the library id of each of the four boards (`carcass_material_id`, `back_material_id`, `tray_material_id`, `upper_back_material_id`); an empty board is asked on each job.
- `rounding.rows`: one row for each kind of document, with its `id` (`cutlist`, `thickness`, `cnc` or `account`), its `name`, `inUse`, `isShopOverride`, its `denominator` and the `defaultDenominator`; `choices` lists the denominators a row takes.
- `glueUp`: `jointLoss`, `isShopOverride` and `usualDefault`.
- `labelTemplates`: each label's `id`, `name`, `hidden`, `isDefault`, `width`, `height`, `margin`, `clearance`, `layout` (`sheet` or `roll`), its `blocks` (each row's `kind`, and the words of a text row) and `smallTemplateId`.
- `identity` and `pricing` (the shop's name and contact, and its pricing defaults) belong to the `quote` job. From here `pricing` comes back empty, and the answer's `not_read` says why: empty does not mean not set.
- `says`, when the answer has it: the shop has never saved standards of its own, so every design follows the factory settings. Pass it on in its own words.
- `loaded` false: the standards were not read. Say so once and send the person to Shop Details. A section that comes back empty (null) was not available in this read: say so once and name where it is on Shop Details; never guess it.

## The six sections

| Section | What it sets | What follows it |
| --- | --- | --- |
| Cabinet Defaults | Default Cabinet Elevation For Uppers: how high the bottom of the uppers hangs above the floor. Show Sizes In: the unit sizes show in, in every CabDesign tool. | Every new project starts from it. A project, or one cabinet, can change it for itself, and a project already built keeps its own. |
| StackDesign Defaults | Where every new StackDesign job starts: the vertical gap of the lower cabinets and of the upper cabinets, the toe kick, the drawer box side height, the tray side and shelf thickness, the tray fit gap on each side, the drawer slides (side-mount or undermount), the back nailer (on or off), and the boards for the cabinet boxes, the pull-out tray sides and the lower and upper back boards, from the shop's own library. A blank box starts new jobs from the value shown under it; a blank board is asked on each job. | New jobs only. A job changes any of them for itself on its Build Parameters panel in StackDesign. |
| Rounding | How finely each kind of document rounds a size: Cut Lists And Bills Of Materials, Material Thickness, Machine Numbers, and Everywhere Else. It changes how a size is written, never the size. It is used only while sizes show in fractional inches. | Every project, on every screen and print of that kind. |
| Countertops | Countertop Kept Around A Sink Or Cooktop Cutout: the strip of top left on every side of the hole. The Designer uses it to work out whether a sink or a cooktop fits the cabinet under it. Apron-front (farmhouse) sinks are not measured this way. | Every project, at once. A project has no setting of its own for it. |
| Glue-Ups | Width Each Board Loses When You Joint And Rip Its Edges Clean: the width taken off each hardwood board before boards are glued edge to edge into a wider part. 0 is allowed, for boards bought with straight, glue-ready edges. Blank uses the usual one the page shows. | Every project's price and Lumber List in the Designer, and the Cut List Optimizer's board count. StackDesign jobs do not read it. |
| Label Templates | The stick-on labels for cut parts: each label's name, its label stock (size, margin, clearance from the board edge, sheets or a roll) and what is on it (lines of text, a barcode, a QR code, the edgebanding color key). The label marked Your default is the one projects print. | Every project that has not picked its own label. |

## Changing a standard

Each change is one request. Send only what the person said, exactly as they said it, and never a number you suggested or worked out.

| The person wants | The tool and what it takes |
| --- | --- |
| How high the uppers hang in new projects | `shop_set_cabinet_defaults` with `upper_mount_height` |
| Where new StackDesign jobs start | `shop_set_stackdesign_defaults` with only the fields that change: `gap_lower`, `gap_upper`, `toe_kick`, `tray_wall` (the drawer box side height), `tray_bottom` (the tray side and shelf thickness), `tray_fit_gap`, `slide_type` (`side` or `under`), `nailer` (`on` or `off`), and the boards `carcass_board_id`, `back_board_id`, `tray_board_id`, `upper_back_board_id` |
| How finely sizes round | `shop_set_rounding` with `row` (`cutlist`, `thickness`, `cnc` or `account`) and `denominator` (8, 16, 32 or 64), or `use_default` true |
| The countertop kept around a sink or cooktop cutout | `shop_set_countertop_standards` with `cutout_edge_min` |
| The width a board loses before a glue-up | `shop_set_glue_ups` with `joint_loss` |
| A new label, a change to one, or the shop's default label | `shop_set_label_template` (below) |

- **A length** is the person's own words with the unit written: `4"`, `4 in` or `102 mm`. A bare number is read in the shop's unit; when the person gave none, ask once. Send it as text, never as millimeters. A size the page cannot read, or one past its ceiling, is refused in the page's own words: pass that on.
- **Empty text** clears the shop's own standard, so designs and new jobs use the usual one. It is not 0. `0` is a real answer for a glue-up.
- **Rounding** is the person's own unit setting, not the Company Standards document, and a row that is not in use under their unit is refused with the page's own reason: pass it on. Say the row by its name from the read ("Cut Lists And Bills Of Materials"), and the denominator as a fraction of an inch (16 is 1/16").
- **The StackDesign boards** are library board ids, never a name the person typed. Read `materials_get_materials_state` once and take the `id` of the sheet board they named; when none matches, say so and ask which. All the lengths are checked before anything is saved: one refusal and nothing changes.
- **A label.** To change one, give its `template_id` from the read; to add one, leave `template_id` out and give a `name`. Give only what changes: `name`, `width`, `height`, `margin`, `clearance` (lengths), `layout` (`sheet` or `roll`), `blocks`, `small_template_id` and `make_default`. The `blocks` you send replace the old rows, so read the label's current `blocks` first and send them all with the change. A block is `text` (with its `text`, `size` s, m or l, `weight` normal or bold, and `align`), `barcode`, `qr`, `edgeband-key` or `rule`. A label must name the cabinet, the part and something that identifies the part, or the page refuses it: pass that on in its words.
- **Several standards** go as one request each, in one reply (the StackDesign fields are one request). Say how many are waiting.

## Not done from here

Two things have no tool. Say so in one sentence and name the place in CabDesign where the person does it:

| The person wants | Where in CabDesign |
| --- | --- |
| The unit sizes show in | Shop Details, Cabinet Defaults, Show Sizes In |
| To delete, hide or show a label | Shop Details, Label Templates, on that label |
| A different label on one project | The Designer, Project Setup, Name And Customer, Label for this project |

## Steps

### 1. What a standard is now

Call `shop_get_shop_state` once. Give the value in the shop's unit, say whether it is the shop's own or the usual one, and add one line from "The six sections" on what it does. For a section the read does not hold, say it is not read from here and name where it is on Shop Details.

### 2. A change to a standard

Never stand in for a shop standard with a change to one project, one cabinet, one StackDesign job, the shop's rates or its name: a value set on one job is a different setting, and the next new project would not start from it.

1. Call `shop_get_shop_state` once so you can say what it is now. For a label change, it also gives the label's `blocks` and its `template_id`.
2. Send the tool for that standard ("Changing a standard"), with only what the person said.
3. Say what is waiting, from what to what in the shop's unit: "waiting for your Yes in CabDesign" on Shop Details, with the `approve_url` the answer carries. Say what follows the change ("The six sections"): Cabinet Defaults and StackDesign Defaults reach new projects and new jobs only. End the turn.
4. When they say they answered, `cabdesign_proposal_status` once. On `applied`, call `shop_get_shop_state` once and say the standard as it now reads. A request that did not apply says why: pass that on.

### 3. A job that is already built

Cabinet Defaults and StackDesign Defaults set only where a brand-new project or job starts. They never reach back into one already built. To change that job, change its own setting:

- **How high the uppers hang in that whole job**: the Designer, Project Setup, Rooms And Heights, Default cabinet elevation for uppers. One upper at a time is the `design-room` job.
- **A StackDesign job's own settings**: that job's Build Parameters panel in StackDesign.

Countertops, Glue-Ups and Rounding are the same on every project, so a change on Shop Details already reaches that job. A label default reaches every project that has not picked its own label.

## Done

One sentence: the standard as the read gives it, or what is waiting for their Yes on Shop Details and what follows the change. Offer one next job, usually setting up the job itself (`setup-construction`).
