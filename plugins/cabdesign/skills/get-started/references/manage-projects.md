# Manage projects (reference of the `get-started` skill)

Formerly the `manage-projects` skill; its command /cabdesign:manage-projects is now /cabdesign:get-started. When to read this file: Start, rename, copy, open or delete a project in CabDesign, each as a request the person approves in CabDesign: a Designer project started, renamed, copied, deleted or saved as a version, or a StackDesign job started, renamed, copied, opened or deleted. For what has no tool yet (opening another Designer project, and seeing or restoring a version) it says where in CabDesign to do it. Use when the person invokes /manage-projects, asks for a new project or job, asks to rename, copy (duplicate), open or delete one, or asks to save, list or restore a version. To lay out the room use design-room; for the boxes in a Systainer cabinet use stack-cabinet.

Other jobs this file names, and where each one is now: `design-room` is `design-room`, references/design-room.md; `stack-cabinet` is `stackdesign`, references/stack-cabinet.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `stack_get_stack_state` | `find_tools` with `stack_get_stack_state`, then `run_read` |
| `cabdesign_proposal_status` | directly (on your list) |
| `designer_new_project` | `find_tools` with `designer_new_project`, then `run_change` |
| `designer_rename_project` | `find_tools` with `designer_rename_project`, then `run_add` |
| `designer_duplicate_project` | `find_tools` with `designer_duplicate_project`, then `run_add` |
| `designer_delete_project` | `find_tools` with `designer_delete_project`, then `run_change` |
| `designer_save_version` | `find_tools` with `designer_save_version`, then `run_add` |
| `stack_new_project` | `find_tools` with `stack_new_project`, then `run_change` |
| `stack_rename_project` | `find_tools` with `stack_rename_project`, then `run_change` |
| `stack_duplicate_project` | `find_tools` with `stack_duplicate_project`, then `run_change` |
| `stack_open_project` | `find_tools` with `stack_open_project`, then `run_change` |
| `stack_delete_project` | `find_tools` with `stack_delete_project`, then `run_change` |

A shop keeps two kinds of saved work in CabDesign: Designer projects (cabinets) and StackDesign jobs (Systainer cabinets). From here you can start, rename, copy or delete a Designer project and save a version of it, and start, rename, copy, open or delete a StackDesign job. The rest is done in CabDesign for now, and this skill says exactly where.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `stack_get_stack_state`, `cabdesign_proposal_status`
- The Designer: `designer_new_project`, `designer_rename_project`, `designer_duplicate_project`, `designer_delete_project`, `designer_save_version`
- StackDesign: `stack_new_project`, `stack_rename_project`, `stack_duplicate_project`, `stack_open_project`, `stack_delete_project`

Each row of `list_projects` says which tool it belongs to. A Designer row holds the person's Designer projects; its `id` is the `id` every Designer tool takes. Each StackDesign job is a row of its own, and every StackDesign tool takes that job's `id`: the job the change is for.

`stack_get_stack_state` with a job's `id` reads that saved job the way StackDesign opens it, and changes nothing. Its `title` is the job's name, and `answer.state.lower_cabinets` and `answer.state.upper_cabinets` are its cabinets, with the boxes in each.

## House rules

The house rules in SKILL.md apply.

## What CabDesign checks

- A StackDesign change is checked against its job before the person is asked. One it refuses comes back at once with its reason and no `proposal_id`: nothing was sent. Pass the reason on in plain words.
- A new or copied StackDesign job counts against the plan's project limit, the same as the button does. A refusal says so.
- StackDesign never deletes a person's only job.
- In the Designer, a new project given a name the person already uses is saved with a number added, and the answer says the name it was saved under.
- A name is only words. A new name changes no wall, cabinet or size.

## Steps

### 1. Check that a tool does it

| The person asks to | Do it with |
| --- | --- |
| Start a new Designer project | `designer_new_project` |
| Rename a Designer project | `designer_rename_project` |
| Copy a Designer project | `designer_duplicate_project` |
| Delete a Designer project | `designer_delete_project` |
| Save a version of a Designer project | `designer_save_version` |
| Start a new StackDesign job | `stack_new_project` |
| Rename a StackDesign job | `stack_rename_project` |
| Copy a StackDesign job | `stack_duplicate_project` |
| Have StackDesign show another job | `stack_open_project` |
| Delete a StackDesign job | `stack_delete_project` |
| Open another Designer project in the Designer | No tool yet. In the Designer, click the project's name at the top to open the project menu, and pick it there. |
| See the saved versions of a Designer project, or restore one | No tool yet. The same project menu: **Version history** restores one, as a new design or in place. |
| Save or restore a version of a StackDesign job | No tool yet. The **Versions** button at the top of StackDesign. |

For a row with no tool yet, say in one sentence that you cannot do it from here yet and where they do it in CabDesign, as the table says, then stop. Send nothing in its place: never start a new project or copy a job to stand in for a rename, a copy or a version.

### 2. Find the project

Call `list_projects` with `limit: 50`, and again with `next_offset` while it is not null and you have not found the one the person named. Match their words to a real row by its title. Two rows that could fit, or none: ask which, naming the real ones. Never guess an id.

### 3. Send the request

When the person named the project and gave every name the request needs, send it without asking first: their Yes in CabDesign is the check.

- **A new Designer project:** `designer_new_project` with the Designer row's `id` and `name`. More than one Designer row: ask which, by title. No name given: ask once what to call it; if they want none, leave `name` out and CabDesign names it with the date, the way the New project dialog does. It starts from the shop's standards. The project open now stays saved in their projects, and the new one becomes the project open in the Designer, so every Designer tool works on it from then on.
- **Rename, copy or delete a Designer project, or save a version of it:** each takes the Designer row's `id` and works on the project last open in the Designer, or the one `project_id` names.
  - Rename: `designer_rename_project` with the new `name`. A name is only words.
  - Copy: `designer_duplicate_project` with the copy's `name` (no name given: ask once; if they want none, leave it out and it is named with (copy)). The copy becomes the project open in the Designer; saved versions stay with the original.
  - Delete: `designer_delete_project`, only for a project the person named. The last project of a design cannot be deleted. Read it first with `designer_get_design_state` and say in your reply how many cabinets go with it; the card names them too.
  - Save a version: `designer_save_version` with the version's `name` (none given: it takes the next Version number). Version history in the project menu lists it.
- **A new StackDesign job:** `stack_new_project` with the `title` and the `id` of any one of their StackDesign jobs (StackDesign opens that one first, and it stays saved). It starts from the shop's own defaults, and its setup guide opens. With no StackDesign job yet this cannot be sent from here: say to start the first one at the top of StackDesign, **Project** menu, **+ New project**.
- **Rename a StackDesign job:** `stack_rename_project` with that job's `id` and the new `title`.
- **Copy a StackDesign job:** `stack_duplicate_project` with the `id` of the job to copy and the copy's `title` (no title given: ask once). It copies every wall, cabinet and placed Systainer into a new job and opens the copy. The original is not touched.
- **Have StackDesign show another job:** nothing needs opening to read or change a job from here, because every StackDesign tool names its job. Send `stack_open_project` only when the person wants StackDesign itself to show another job: `project_id` is the job to show, and `id` is any other of their StackDesign jobs, both from `list_projects`. Everything saved on the job open before stays saved.
- **Delete a StackDesign job:** `stack_delete_project` with that job's `id`, and only for a job the person named. It deletes the job with all its cabinets and placed Systainers and takes it off their project list; the Systainers the shop owns stay in its inventory. When `list_projects` shows it is their only StackDesign job, do not send it: say StackDesign keeps at least one job, so they start another one first. Otherwise read the job first with `stack_get_stack_state` and its `id`, and in your reply say how many cabinets go with it: the lower and upper cabinets counted together.

Then say "waiting for your Yes in CabDesign", give the `approve_url` the answer carries when there is one (the page where they answer it: the Designer or StackDesign), and end the turn.

### 4. Read it back

When they say they answered, call `cabdesign_proposal_status` once for each `proposal_id`.

- `applied`: for a Designer rename, copy, delete or version, say what `outcome` reports. For a new Designer project, say the name it was saved under from `outcome`, then call `designer_get_design_state` with the same `id` (it reads the project open now) and confirm its `projectName`. For a StackDesign change, call `list_projects` once and say the job's title as it reads now; a new job or a copy is a new row with its own `id`. For a copy, also read it with `stack_get_stack_state` and that new `id`, and say how many cabinets it holds.
- `declined`: nothing changed. Ask what to change.
- `failed`: say which step stopped and why, from `outcome`, and give one next action.
- `waiting`: still waiting for their Yes in CabDesign, and nothing has changed.

## Done

One sentence: the project or job by its name as CabDesign reads it, and what happened to it. Offer one next job: for a new Designer project, the room (`design-room`); for a new or copied StackDesign job, its cabinets (`stack-cabinet`).
