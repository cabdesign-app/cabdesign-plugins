# Rooms of a project (reference of the `design-room` skill)

Formerly the `job-rooms` skill; its command /cabdesign:job-rooms is now /cabdesign:design-room. When to read this file: Add, rename or delete the rooms of a CabDesign project (a kitchen, a pantry and a laundry in one project), and work in one room of several, each change made in CabDesign by its own call: a new empty room or a copy of the room they have, a room's name, or a room taken out with its walls and cabinets. Use when the person invokes /job-rooms, or asks to add a room or a copy of a room to a project, to work in another room, to rename a room, or to delete or remove one. For the walls and cabinets inside a room use design-room.

Other tasks this file names, and where each one is now: `design-room` is `design-room`, references/design-room.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_add_room` | `find_tools` with `designer_add_room`, then `run_add` |
| `designer_rename_room` | `find_tools` with `designer_rename_room`, then `run_add` |
| `designer_delete_room` | `find_tools` with `designer_delete_room`, then `run_change` |
| `designer_rename_project` | `find_tools` with `designer_rename_project`, then `run_add` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `cabdesign_list_changes` | `find_tools` with `cabdesign_list_changes`, then `run_read` |
| `designer_restore_version` | `find_tools` with `designer_restore_version`, then `run_add` |
| `cabdesign_run_steps` | directly (on your list) |

One CabDesign project can hold several rooms, as the Designer's Rooms list (Rooms in this project) does. Each room has its own walls, cabinets, islands and room items. The project's materials, project settings and pricing are shared by every room.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`
- Rooms: `designer_add_room`, `designer_rename_room`, `designer_delete_room`
- The project's name: `designer_rename_project`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and `project_id`. On a project of more than one room, every change takes `room_id`, as the read does.

A project of one room takes no `room_id`: leave it out. A person's "rooms" are often separate projects of one design (a Baby Room and an Isabella Room, each a project of one room): name one with `project_id`, never `room_id`. A `room_id` that is another project of the design is refused with "room_id <id> is the project "<name>" of this design, not a room: send it as project_id.", and any other `room_id` on a project of one room with "There is no such room in this project. This project has one room, so leave room_id out." Nothing is read or changed then: call again as the answer says.

## House rules

The house rules in SKILL.md apply.

## How CabDesign keeps rooms

- **A project of one room has no room names.** Its room is named by the project. `designer_rename_room` and `designer_delete_room` are refused on it ("This project has one room") and nothing is written.
- **The second room names the first.** When a room is added to a project of one room, the room that was there becomes "Main room" and the new room takes the name given. The next read lists both rooms, each with its `room_id`.
- **Names.** A room name is at most 80 characters. A name the project already uses gets a number ("Pantry 2"). Capitals do not matter when a room is named in a call.
- **A new room starts empty**, with the ceiling and upper heights of the room it was added from. With `copy_current` true it starts as a copy of the room the design has open: its walls, cabinets, islands and room items, with new ids.
- **Deleting a room removes its walls and cabinets.** `cabdesign_undo_change` puts them back until the work is edited. The only room cannot be removed. When one room is left, the project is a project of one room again and that room is named by the project.
- **Undo.** `cabdesign_undo_change` with a change's `change_id` takes back adding, renaming or deleting a room (`cabdesign_list_changes` lists the changes). When the work was edited since, it answers `changed_since` and names the saved version from before, which `designer_restore_version` brings back (the project as it is now is kept first as a safety copy).
- **Which room a change is for.** Every change takes the room's `room_id`, as the read does, and is made in that room, whichever room is open in CabDesign.
- **Walls and cabinets inside a room.** `design-room` builds in a project of several rooms too. Read the room with `designer_get_design_state` and its `room_id`, then give that `room_id` with every change. A room just added is listed, with its `room_id`, by the next read.

## Steps

### 1. Find the project and read its rooms

Use the project the person named. When they named none, call `list_projects` and ask which, naming the real titles. Then call `designer_get_design_state` once with its `id`:

- **It answers the design.** An empty `rooms` list, or none, means the project has one room. A list of two or more names the rooms.
- **It answers "This project has more than one room, so say which one: ..."**. That is the room list: it names every room. Keep the names and ids. A room change needs nothing more, so do not read again.

### 2. Match the person's words to a real room

Rename and delete take a room's name exactly as the list gives it. Match the person's words to that list. Two rooms that could fit, or none: ask which, naming the real rooms. Never guess a name.

On a project of one room, a rename or delete has nothing to work on. Send nothing. Say the project has one room, which is named by the project, and that nothing was changed. Then offer what fits: add a room, or rename the project (`designer_rename_project`, below).

### 3. Make the change

- **Add a room** ("add a pantry"): `designer_add_room` with `name` in the person's words. It starts empty, as the Rooms list's + Add room does. Send `copy_current` true only when they ask for a copy of the room they have ("copy this room", "same layout", "try another layout").
- **Work in another room** ("switch to the laundry"): no call is needed. Read that room with `designer_get_design_state` and its `room_id`, and give that `room_id` with each change for it.
- **Rename a room**: `designer_rename_room` with `name` (its name now) and `new_name`.
- **Delete a room**: `designer_delete_room` with `name`. Send it, and in the same reply name the room and say its walls and cabinets went with it. `cabdesign_undo_change` puts them back until the work is edited.
- **Rename the project, and so the room of a project of one room**: `designer_rename_project` with `name`, the project's new name. The room of a project of one room is named by the project, so its name follows.

Changes that do not depend on each other go as one `cabdesign_run_steps` call with a new `idempotency_key`. One that does waits for the one before it to read `applied`: on a project of one room, renaming the first room ("call the first one Kitchen") waits for the added room, because the first room is "Main room" only from then.

Say what the answer says was made, by room name.

### 4. Read the outcome

Each answer says `applied` or `failed`:

- `applied`: call `designer_get_design_state` once and say the project's rooms by name. A name the project already used got a number, so say the name it has now.
- `failed`: nothing was written; say why from `error.message` (for example "There is no room called ..."), and give one next action.
- `conflict`: nothing changed; send the same call again with the same key.

## Not from here yet

Say in one sentence that it cannot be done from here yet and where to do it in CabDesign, then stop. Send nothing in its place.

- **A room's own ceiling or upper height**: in CabDesign, Project Setup, Rooms And Heights.

## Done

One sentence: the project's rooms by name. Offer one next task: in a project of one room, its walls and cabinets (`design-room`); in a project of several rooms, the new room's walls and cabinets too (`design-room`, with the new room's `room_id`).
