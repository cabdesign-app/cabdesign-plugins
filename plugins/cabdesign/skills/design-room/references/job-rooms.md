# Rooms of a job (reference of the `design-room` skill)

Formerly the `job-rooms` skill; its command /cabdesign:job-rooms is now /cabdesign:design-room. When to read this file: Add, switch, rename or delete the rooms of a CabDesign job (a kitchen, a pantry and a laundry in one job), each as a request the person approves in CabDesign: a new empty room or a copy of the room they have, the room CabDesign works in, a room's name, or a room taken out with its walls and cabinets. Use when the person invokes /job-rooms, or asks to add a room or a copy of a room to a job, to work in another room, to rename a room, or to delete or remove one. For the walls and cabinets inside a room use design-room.

Other jobs this file names, and where each one is now: `design-room` is `design-room`, references/design-room.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `cabdesign_proposal_status` | directly (on your list) |
| `designer_add_room` | `find_tools` with `designer_add_room`, then `run_add` |
| `designer_switch_room` | `find_tools` with `designer_switch_room`, then `run_add` |
| `designer_rename_room` | `find_tools` with `designer_rename_room`, then `run_add` |
| `designer_delete_room` | `find_tools` with `designer_delete_room`, then `run_change` |
| `designer_rename_project` | `find_tools` with `designer_rename_project`, then `run_add` |

One CabDesign job can hold several rooms, as the Designer's Rooms list (Rooms in this job) does. Each room has its own walls, cabinets, islands and room items. The job's materials, project settings and pricing are shared by every room.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_proposal_status`
- Rooms: `designer_add_room`, `designer_switch_room`, `designer_rename_room`, `designer_delete_room`
- The project's name: `designer_rename_project`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`.

## House rules

The house rules in SKILL.md apply.

## How CabDesign keeps rooms

- **A job of one room has no room names.** Its room is named by the project. `designer_switch_room`, `designer_rename_room` and `designer_delete_room` are refused on it ("This job has one room") and nothing is filed.
- **The second room names the first.** When a room is added to a job of one room, the room that was there becomes "Main room", the new room takes the name given, and CabDesign opens the new room.
- **Names.** A room name is at most 80 characters. A name the job already uses gets a number ("Pantry 2"). Capitals do not matter when a room is named in a request.
- **A new room starts empty**, with the ceiling and upper heights of the room it was added from. With `copy_current` true it starts as a copy of the room open in CabDesign: its walls, cabinets, islands and room items, with new ids.
- **Deleting a room removes its walls and cabinets, and it cannot be undone.** The only room cannot be removed. When one room is left, the job is a job of one room again and that room is named by the project.
- **Undo.** Adding, switching or deleting a room clears Undo in CabDesign.
- **No preview.** A room request's card in CabDesign says "CabDesign works this out when you say yes".
- **Which room is open.** From here you cannot tell which room is open in CabDesign. A change for a job of several rooms is made in the room open in CabDesign when the person says Yes.
- **Walls and cabinets inside a room.** `design-room` builds in a job of several rooms too. Send `designer_switch_room` for the room first and wait for that Yes, read the room with `designer_get_design_state` and its `room_id`, then send the changes. A room just added is already the open one after its Yes.

## Steps

### 1. Find the job and read its rooms

Use the project the person named. When they named none, call `list_projects` and ask which, naming the real titles. Then call `designer_get_design_state` once with its `id`:

- **It answers the design.** An empty `rooms` list, or none, means the job has one room. A list of two or more names the rooms.
- **It answers "This project has more than one room, so say which one: ..."**. That is the room list: it names every room. Keep the names. A room change needs nothing more, so do not read again.

### 2. Match the person's words to a real room

Switch, rename and delete take a room's name exactly as the list gives it. Match the person's words to that list. Two rooms that could fit, or none: ask which, naming the real rooms. Never guess a name.

On a job of one room, a rename, switch or delete has nothing to work on. Send nothing. Say the job has one room, which is named by the project, and that nothing was sent or changed. Then offer what fits: add a room, or rename the project (`designer_rename_project`, below).

### 3. Send the request

- **Add a room** ("add a pantry"): `designer_add_room` with `name` in the person's words. It starts empty, as the Rooms list's + Add room does. Send `copy_current` true only when they ask for a copy of the room they have ("copy this room", "same layout", "try another layout").
- **Work in another room** ("switch to the laundry"): `designer_switch_room` with `name`. CabDesign then opens that room, and the changes the person approves after it are made there.
- **Rename a room**: `designer_rename_room` with `name` (its name now) and `new_name`.
- **Delete a room**: `designer_delete_room` with `name`. In the same reply, say that their Yes takes out that room's walls and cabinets for good.
- **Rename the project, and so the room of a job of one room**: `designer_rename_project` with `name`, the project's new name. The room of a job of one room is named by the project, so its name follows.

Requests that do not depend on each other go out together in one reply. One that does waits for the one before it to read `applied`: on a job of one room, renaming the first room ("call the first one Kitchen") waits for the added room, because the first room is "Main room" only from then.

Say "waiting for your Yes in CabDesign" on the Designer. When the answer carries an `approve_url`, give it as the link to answer. End the turn.

### 4. Read the outcome

When they say they answered, call `cabdesign_proposal_status` once for each `proposal_id`:

- `applied`: call `designer_get_design_state` once and say the job's rooms by name. A name the job already used got a number, so say the name it has now.
- `declined`: nothing changed. Ask what to change.
- `failed`: say why from `outcome` (for example "There is no room called ..."), and give one next action.
- An answer that the design changed after the request: read it again and send the request again on the version it is at now.

## Not from here yet

Say in one sentence that it cannot be done from here yet and where to do it in CabDesign, then stop. Send nothing in its place.

- **A room's own ceiling or upper height**: in CabDesign, Project Setup, Rooms And Heights.

## Done

One sentence: the job's rooms by name. Offer one next job: in a job of one room, its walls and cabinets (`design-room`); in a job of several rooms, the new room's walls and cabinets too (`design-room`; the room just added is the one open after its Yes, and another is opened first with `designer_switch_room`).
