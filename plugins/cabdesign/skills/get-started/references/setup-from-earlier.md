# Set a project up like earlier projects (reference of the `get-started` skill)

Formerly the `setup-from-earlier` skill; its command /cabdesign:setup-from-earlier is now /cabdesign:get-started. When to read this file: Set a CabDesign project up the way the person's earlier projects were set up: read what their own saved projects agree on (the box board, box joinery, toe kick and the other Project Setup choices), or what one project they name was set up with, show it row by row, and make the rows in CabDesign in one call. Use when the person invokes /setup-from-earlier, says set it up like my last project, like the Smith kitchen, the way I usually do, the same as before, or asks how they usually set up a project. For one board use set-materials; for walls and cabinets use design-room.

Other tasks this file names, and where each one is now: `design-room` is `design-room`, references/design-room.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_account_setup` | `find_tools` with `designer_get_account_setup`, then `run_read` |
| `designer_apply_setup_changes` | `find_tools` with `designer_apply_setup_changes`, then `run_change` |
| `designer_copy_standards` | `find_tools` with `designer_copy_standards`, then `run_change` |

Read how the person's own projects were set up, show them the settings in their words, and make the ones that can go in ONE call.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_account_setup`
- The change: `designer_apply_setup_changes`
- One named project's construction standards, copied: `designer_copy_standards` (its steps are in the `edit-cabinets` skill, references/setup-construction.md)

Both Designer tools take `id`, the saved design's id from `list_projects`, and `project_id`, the project being set up. `designer_apply_setup_changes` changes a project, so it always names it, never the one open on screen; `designer_get_account_setup`, a read, left without it reads the account's last saved project.

## House rules

The house rules in SKILL.md apply.

## What the setup read answers

`designer_get_account_setup` reads only the person's own saved projects and changes nothing.

- **With `id` only:** what their earlier projects agree on. A setting counts only when two or more projects chose the same value; `rule` gives the exact bar. `projects` names the earlier projects it read, newest first, each with its `design_id`, title, last saved day and cabinets. `left_out` names projects it skipped and why. The project being set up is never one of its own examples.
- **With `from_design_id`:** what ONE project was set up with that this project does not hold yet. `source` names that project. The `design_id` comes from the `projects` list of the read with `id` only; the `id` that `list_projects` gives is a different id.
- **Each row of `offers`:** `id` (what the call takes), `what` and `value` (in the person's words and unit), `from` and `agree` (the projects behind it), `ready`, `pre_checked`, and when they apply: `why_not`, `this_project_now` (the value this project holds now, which the row would replace), `needs_kind` (depends on the kind of project), `set_by_hand`, `other_projects`, shop_standard_says.
- **`note`** says when there is nothing to learn from: no other projects, none with cabinets yet, or a named project left as it started.

## What can be made from here

- `designer_apply_setup_changes` makes every row in ONE call. From outside CabDesign, the change is always worked out with what the earlier projects agree on (the read with `id` only), whatever was read last.
- **A row of the read with `id` only** can be sent when it is `ready`.
- **A row of one named project** can be sent only when the read with `id` only holds a `ready` row with the same `id` and the same `value`. Any other row of that project would be refused ("no row called ...") or would set the value the other projects agree on instead. Never send it from here.
- **A row that is not `ready`** is never sent: its `why_not` says why.
- CabDesign's own AI Designer asks "Set this project up like your earlier projects?" and lists each row with its value and the projects it came from. From here the rows go in one call, with the values you showed the person.
- The call changes exactly the rows you send, as one change with one Undo. It never changes the shop's saved standards or any other project. A row the project already holds is skipped. A board row moves only the parts it names, and the answer says which parts that followed it were set back.

## What is not done from here yet

Say these plainly, naming the page:

- **A named project's row that cannot be sent from here:** CabDesign's own AI Designer sets a project up like one named project, on one card that names it. Tell the person: open this project on the Designer page in CabDesign, ask the AI Designer "set this project up like <title>", and answer its card. A named project's construction standards (its project defaults, and on cabinets of the same kind its slide and foot picks, top fillers, filler face and glued ends' band) are copied from here with `designer_copy_standards`, `dry_run` first: offer that for those rows.
- **A `set_by_hand` row** (its `why_not` says no chat tool sets it yet): the person sets that setting by hand in Project Setup on the Designer page.
- **A board row the library does not hold for certain** (its `why_not` starts "the board is not certain in your library"): name the board and the library boards the row names, and offer `set-materials` as the next task.
- **A project of several rooms** (the read asks for `room_id`): setting up a project of several rooms from outside CabDesign is not ready yet. The AI Designer on the Designer page does it. Stop.
- **An earlier project the read does not list** (`projects` holds only projects with cabinets, from the last 10 projects or the last 12 months): say which projects you can see. The AI Designer on the Designer page can read the older ones.

## Steps

### 1. Find the design

Call `list_projects`. The person's Designer projects are in a row whose `tool` is `cabinet-designer`. Use the one whose title the person named; with several and none named, ask which, naming them, and end the turn.

### 2. Read what the earlier projects agree on

Call `designer_get_account_setup` with `id` only. Make this read first even when the person names one project: it lists the projects with their `design_id`, and it is the read a call from here is worked out with. Do not pass `job_kind` or `job_kinds`: a call from here is worked out without them, so rows read with them may not match it.

- The project the person wants set up is named in `projects` or `left_out`: the read was made on another project. Ask them to open the project they mean in CabDesign, then say again. End the turn.
- `note` says there is nothing to learn from: say so in one sentence. Offer `set-materials` for the project's boards; the rest is set in Project Setup on the Designer page. Stop.
- `offers` is empty and `projects` names one project or more: no setting is chosen the same way in two projects yet. Say so, and offer to set it up like one of the projects listed (step 3).

### 3. One named project ("like my last job", "like the Smith kitchen")

Skip this step when the person asked for the way they usually set up.

1. Find the project in `projects` by its title. "My last job" is the first one (the newest); name it in the reply. Two that could fit, or none: ask which, naming the ones listed. Never guess a `design_id`.
2. Call `designer_get_account_setup` with `id` and `from_design_id` set to that project's `design_id`.
3. Its `note` says there is nothing to take (this project already holds it all, or the named project was left as it started): say so and stop.
4. Sort its ready rows: the ones that can be sent from here (the same `id` and the same `value` are ready in step 2's read), and the ones that cannot.

### 4. Show the rows

One short line per row, in the person's unit: `what`: `value`, and where it came from (`agree`, or the projects in `from`). Then:

- **The way they usually set up:** the rows to send are the ready rows marked `pre_checked`. A ready row that is not pre-checked is listed with its reason in a few words (`needs_kind`: depends on the kind of project; shop_standard_says: the shop standard says something else) and sent only when the person asks for it, or for a `needs_kind` row, when the projects in `from` are the same kind of project as this one.
- **One named project:** the rows that can be sent from here, then the rest with where to do them. When none can be sent from here, send nothing: give the AI Designer steps (above) and end the turn.
- **Rows that are not ready:** `what` and `why_not`, and where to do them (above).
- A row with `this_project_now` replaces a value this project already has: say both values.

If the person only asked how they usually set up, stop here and offer to make the rows. If they asked to set the project up, make them in the same turn, and in the same reply say both values of a row that replaces a value this project already holds (Undo puts it back).

### 5. Make the change

Call `designer_apply_setup_changes` once, with `id` and `rows`: the `id` of every row to send. Read the answer and check every value in it is the one you meant. A value that differs: say so, and offer to put it back with Undo. A refusal names each row and why, and nothing was written: say it and give one next action.

Say what the answer says was set. Then name, in one line, anything left for the person to do in CabDesign.

### 6. After it is made

Check the answer against what the person asked.

- `applied`: one sentence on what this project is now set up with.
- `failed`: nothing was written; say the step and its `error.message`, and give one next action.

Offer one next task, usually the walls and cabinets (`design-room`) or the project's boards (`set-materials`).
