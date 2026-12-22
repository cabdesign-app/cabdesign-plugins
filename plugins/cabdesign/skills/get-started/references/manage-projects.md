# Manage projects (reference of the `get-started` skill)

Formerly the `manage-projects` skill; its command /cabdesign:manage-projects is now /cabdesign:get-started. When to read this file: Start, rename, copy or delete a project in CabDesign, each made at once: a Designer project started, renamed, copied, deleted or saved as a version, or a StackDesign project started, renamed, copied or deleted. For what has no tool yet (opening another Designer project, and a StackDesign project's versions) it says where in CabDesign to do it. Use when the person invokes /manage-projects, asks for a new project, asks to rename, copy (duplicate), open or delete one, or asks to save, list or restore a version. To lay out the room use design-room; for the boxes in a Systainer cabinet use stack-cabinet. Also here: set a Designer project's customer, its project, contract and order numbers, its site address and the customer's phone and email (Project Setup, Name And Customer), made at once.

Other tasks this file names, and where each one is now: `design-room` is `design-room`, references/design-room.md; `stack-cabinet` is `stackdesign`, references/stack-cabinet.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `stack_get_stack_state` | `find_tools` with `stack_get_stack_state`, then `run_read` |
| `designer_new_project` | `find_tools` with `designer_new_project`, then `run_change` |
| `designer_rename_project` | `find_tools` with `designer_rename_project`, then `run_add` |
| `designer_duplicate_project` | `find_tools` with `designer_duplicate_project`, then `run_add` |
| `designer_delete_project` | `find_tools` with `designer_delete_project`, then `run_change` |
| `designer_save_version` | `find_tools` with `designer_save_version`, then `run_add` |
| `designer_list_versions` | `find_tools` with `designer_list_versions`, then `run_read` |
| `designer_restore_version` | `find_tools` with `designer_restore_version`, then `run_add` |
| `designer_set_job_details` | `find_tools` with `designer_set_job_details`, then `run_add` |
| `stack_new_project` | `find_tools` with `stack_new_project`, then `run_change` |
| `stack_rename_project` | `find_tools` with `stack_rename_project`, then `run_change` |
| `stack_duplicate_project` | `find_tools` with `stack_duplicate_project`, then `run_change` |
| `stack_delete_project` | `find_tools` with `stack_delete_project`, then `run_change` |
| `cabdesign_run_steps` | directly (on your list) |
| `quotes_list_quotes` | `find_tools` with `quotes_list_quotes`, then `run_read` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `quotes_price_again` | `find_tools` with `quotes_price_again`, then `run_add` |

A shop keeps two kinds of saved work in CabDesign: Designer projects (cabinets) and StackDesign projects (Systainer cabinets). From here you can start, rename, copy or delete a Designer project and save a version of it, and start, rename, copy or delete a StackDesign project. The rest is done in CabDesign for now, and this skill says exactly where.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `stack_get_stack_state`
- The Designer: `designer_new_project`, `designer_rename_project`, `designer_duplicate_project`, `designer_delete_project`, `designer_save_version`, `designer_list_versions`, `designer_restore_version`, `designer_set_job_details`
- StackDesign: `stack_new_project`, `stack_rename_project`, `stack_duplicate_project`, `stack_delete_project`

Each row of `list_projects` says which tool it belongs to. A Designer row holds the person's Designer projects; its `id` is the `id` every Designer tool takes. Each StackDesign project is a row of its own, and every StackDesign tool takes that project's `id`: the project the change is for.

`stack_get_stack_state` with a project's `id` reads that saved project the way StackDesign opens it, and changes nothing. Its `title` is the project's name, and `answer.state.lower_cabinets` and `answer.state.upper_cabinets` are its cabinets, with the boxes in each.

## House rules

The house rules in SKILL.md apply.

## What CabDesign checks

- A StackDesign change is checked against its project before anything is changed. One it refuses comes back at once with its reason (`status` `failed`, `written` false): nothing was changed. Pass the reason on in plain words.
- Making, copying, renaming or deleting a StackDesign project or a cut list project needs the connection's `projects:manage` permission, on top of `designs:write` for changes in general. A 403 with `insufficient_scope` means the person has to connect CabDesign again and tick that permission: say so, and stop.
- A new or copied StackDesign project counts against the plan's project limit, the same as the button does. A refusal says so.
- StackDesign never deletes a person's only project.
- In the Designer, a new project given a name the person already uses is saved with a number added, and the answer says the name it was saved under.
- A name is only words. A new name changes no wall, cabinet or size.
- The customer, the project, contract and order numbers, the site address and the customer's phone and email are only words too: setting them changes no wall, cabinet, size or price.

## Steps

### 1. Check that a tool does it

| The person asks to | Do it with |
| --- | --- |
| Start a new Designer project | `designer_new_project` |
| Rename a Designer project | `designer_rename_project` |
| Copy a Designer project | `designer_duplicate_project` |
| Delete a Designer project | `designer_delete_project` |
| Save a version of a Designer project | `designer_save_version` |
| Set the customer, the project number, the contract number, the order number, the site address or the customer's phone or email of a Designer project | `designer_set_job_details` |
| Start a new StackDesign project | `stack_new_project` |
| Rename a StackDesign project | `stack_rename_project` |
| Copy a StackDesign project | `stack_duplicate_project` |
| Have StackDesign show another project | No tool: every StackDesign tool names its project, so nothing needs opening to read or change one. |
| Delete a StackDesign project | `stack_delete_project` |
| Open another Designer project in the Designer | No tool yet. In the Designer, click the project's name at the top to open the project menu, and pick it there. |
| See the saved versions of a Designer project | `designer_list_versions` |
| Restore a saved version of a Designer project | `designer_restore_version`: puts the version back in place, keeps the project as it is now as a safety copy first, and one Undo puts it back. Restoring it as a new design, beside the project, stays on the project menu: **Version History**. |
| Save or restore a version of a StackDesign project | No tool yet. The **Versions** button at the top of StackDesign. |

For a row with no tool yet, say in one sentence that you cannot do it from here yet and where they do it in CabDesign, as the table says, then stop. Send nothing in its place: never start a new project or copy a project to stand in for a rename, a copy or a version.

### 2. Find the project

Call `list_projects` with `limit: 50`, and again with `next_offset` while it is not null and you have not found the one the person named. Match their words to a real row by its title. Two rows that could fit, or none: ask which, naming the real ones. Never guess an id.

### 3. Make the change

When the person named the project and gave every name the change needs, make it without asking first: the read back is the check, and Undo is one call. A delete is the exception (below).

- **A new Designer project:** `designer_new_project` with the Designer row's `id` and `name`. More than one Designer row: ask which, by title. With no Designer row yet, call it anyway: a workspace with no Designer document gets its first one. No name given: ask once what to call it; if they want none, leave `name` out and CabDesign names it with the date, the way the New project dialog does. It starts from the shop's standards. The project open now stays saved in their projects, and the new one becomes the project open in the Designer, so every Designer tool works on it from then on. When the person also wants something built in it (walls, cabinets, a room), make the new project the first step of that one `cabdesign_run_steps` call (`design-room`), so the build goes into the new project and never into the one that was open.
- **Rename, copy or delete a Designer project, or save a version of it:** each takes the Designer row's `id` and works on the project last open in the Designer, or the one `project_id` names.
  - Rename: `designer_rename_project` with the new `name`. A name is only words.
  - Copy: `designer_duplicate_project` with the copy's `name` (no name given: ask once; if they want none, leave it out and it is named with (copy)). The copy becomes the project open in the Designer; saved versions stay with the original.
  - Delete: `designer_delete_project`, only for a project the person named. The last project of a design cannot be deleted. Read it first with `designer_get_design_state`, send it, and say in the same reply how many cabinets went with it. It happens the moment you call it, with no Yes step. Deleting a project sets it aside, it is not erased: its saved quotes stay (`quotes_list_quotes` names them, each with its project), so name them in the same reply. Deleting a design does not delete a Cut List project already made from it: tell the person to delete that project in the Cut List if they want it gone, and it will not come back on a later load.
  - Save a version: `designer_save_version` with the version's `name` (none given: it takes the next Version number). Version History in the project menu lists it.
  - See the versions: `designer_list_versions` (the same `id`, and `project_id` or `room_id` as the others). It reads, and changes nothing: newest first, each with `rev` (a version Version History keeps) or `version_id` (one kept inside the project), its name, its origin (named, or safety, the one CabDesign keeps by itself) and when it was saved. Say them by name and date. A project that was never saved as a version answers an empty list: say so.
  - Restore a version: `designer_restore_version` with the Designer row's `id` and the one version to put back, `rev` or `version_id` from `designer_list_versions` (exactly one, never both; it works on the project last open in the Designer, or the one `project_id` names, as the others do). Read the list first and match the person's words (a name, a date, "the one before I changed the doors") to one real row; two that could fit, or none: ask which, naming the real ones. It is a call of its own, never a step of a `cabdesign_run_steps` call. CabDesign keeps the project as it is now as a safety copy first (a named version in Version History, called Before restoring and the version's name), then puts the saved version back over the project; the project's saved versions stay. It is made at once, with no Yes step. The answer gives `version` (its `name`, and its `rev` or `version_id`), `safety_copy` (its `name` and `rev`) and the `change_id`. Say in the same reply which version came back (by name and date), that the project as it was a moment ago is kept as the safety copy (by its `safety_copy.name`), and that `cabdesign_undo_change` with the `change_id` puts it back in one call. When `written` is false the project was already just as that version had it: nothing changed, there is no `change_id` and nothing to undo, and the safety copy is still kept; say exactly that. When `safety_copy.already` is true, Version History already held the project just as it is now, so that version is the safety copy: name it from `safety_copy.name`. Never send `designer_save_version`, a copy of the project or any change of your own in its place. A version restored as a new design, beside the project as it is now, is not this tool: say it is done in the project menu at the top of the Designer, Version History. A StackDesign project has no restore tool: the Versions button at the top of StackDesign.
  - Set the project's details: `designer_set_job_details` with only what the person said: `customer`, `job_number`, `contract_number`, `order_number`, `site_address` (Name And Customer's Site address box), `customer_phone` or `customer_email`, each exactly as they said it. An empty string clears one, only when they ask for it cleared. A name is not changed by it: renaming the project is `designer_rename_project`. A customer picked from the customer list is changed in that list, not here, and so are its phone and email (Update This Project in Project Setup, Name And Customer then copies them to the project): the refusal says so, so pass it on and send the person to it. The site address is the project's own and is always set here. A newly typed customer clears the old phone and email unless they are given in the same call. A quote reads the customer, the phone, the email and the site address from the project when it is priced, so a working quote priced before them carries them once `quotes_price_again` prices it again (the `quote-and-reports` skill).
- **A new StackDesign project:** `stack_new_project` with the `title` only: it takes no project `id` (the server refuses an argument it does not list). It starts from the shop's own defaults. If CabDesign refuses, say to start the first one at the top of StackDesign, **Project** menu, **+ New project**.
- **Rename a StackDesign project:** `stack_rename_project` with that project's `id` and the new `title`.
- **Copy a StackDesign project:** `stack_duplicate_project` with the `id` of the project to copy and the copy's `title` (no title given: ask once). It copies every wall, cabinet and placed Systainer into a new project. The original is not touched.
- **Delete a StackDesign project:** `stack_delete_project` with that project's `id`, and only for a project the person named. It deletes the project with all its cabinets and placed Systainers and takes it off their project list; the Systainers the shop owns stay in its inventory. When `list_projects` shows it is their only StackDesign project, do not send it: say StackDesign keeps at least one project, so they start another one first. Otherwise read the project first with `stack_get_stack_state` and its `id`, send it, and in your reply say how many cabinets go with it (the lower and upper cabinets counted together).

The call makes the change at once: read the answer next (step 4).

### 4. Read it back

Check the answer against what was asked.

- `applied`: for a Designer rename, copy, delete, version or restore, say what the answer's step `note` reports (a restore also says its `version`, its `safety_copy` and its `change_id`, as the step above says; the project's name is the one the answer's `changes` or `result` reads as `projectName`). For a new Designer project, say the name it was saved under from the `note`, then confirm its `projectName` in the answer's `changes` or `result` (one `designer_get_design_state` read with the same `id` when it has none). For a StackDesign change, call `list_projects` once and say the project's title as it reads now; a new project or a copy is a new row with its own `id`. When the answer gives the project (its `rows`: `id` and `title`), say the title from it and do not call `list_projects` to find it again. For a copy, also read it with `stack_get_stack_state` and that new `id`, and say how many cabinets it holds. When the answer's `rows` already give its cabinet count, say that and skip the read.
- `failed`: nothing was written; say the step and its `error.message`, and give one next action.
- A project details change (`applied`): say what the step `note` reports, with the customer or number as the person gave it.

## Done

One sentence: the project by its name as CabDesign reads it, and what happened to it. Say it was made in CabDesign (a StackDesign project is part of CabDesign). Asked to switch StackDesign to another project, say you cannot change what is open on their screen and that nothing needs opening: every StackDesign tool names its project, so you can read or change it by its title straight away. Never tell them to open it. Offer one next task: for a new Designer project, the room (`design-room`); for a new or copied StackDesign project, its cabinets (`stack-cabinet`).
