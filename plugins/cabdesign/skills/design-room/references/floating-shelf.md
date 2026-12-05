# Floating shelves (reference of the `design-room` skill)

When to read this file: Design a floating shelf in a CabDesign project (the shelf and the brackets it takes), save it to the person's catalog, hang a saved shelf on a wall, see which floating shelves the person has saved, and bring a placed shelf up to its newest saved version. Use when the person asks for a floating shelf, a shelf on brackets or a shelf over a counter, asks where their saved shelves are, to save a shelf, to hang one on a wall, or to update a placed shelf to its newest version.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_shelf_catalog_list` | `find_tools` with `designer_shelf_catalog_list`, then `run_read` |
| `designer_shelf_design_preview` | `find_tools` with `designer_shelf_design_preview`, then `run_read` |
| `designer_shelf_catalog_save` | `find_tools` with `designer_shelf_catalog_save`, then `run_change` |
| `designer_shelf_place` | `find_tools` with `designer_shelf_place`, then `run_add` |
| `designer_shelf_update_version` | `find_tools` with `designer_shelf_update_version`, then `run_add` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_update_room_object` | `find_tools` with `designer_update_room_object`, then `run_add` |
| `designer_delete_room_object` | `find_tools` with `designer_delete_room_object`, then `run_change` |

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `designer_shelf_catalog_list`, `designer_shelf_design_preview`
- Saving a shelf to the catalog: `designer_shelf_catalog_save`
- Hanging a saved shelf, and updating a placed one: `designer_shelf_place`, `designer_shelf_update_version`
- Putting a change back: `cabdesign_undo_change`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`. On a project of more than one room, every change takes `room_id`, as the read does (`references/job-rooms.md`).

## House rules

The house rules in SKILL.md apply.

## What it is

- **The Floating Shelf Designer** is on the Tools menu in CabDesign. The person designs a shelf there, and it works out the parts and the brackets the shelf takes.
- **A saved shelf** is kept in the person's catalog, in versions. The Designer's Catalog, on its left rail, lists it under Floating Shelves, beside the cabinets, appliances, windows and doors, and sinks and faucets. A **starter** is a shelf design CabDesign ships to begin from.
- **A placed shelf** is on a wall of the project, put there from the Catalog. Its boards join the cut list, and it keeps the version it was placed at until it is updated.

## What the tools do

- **`designer_shelf_catalog_list`** lists the catalog's floating shelves, each one's newest version (its `id`, `version`, size and notes), and the starters. Read it before saving or placing, and take a shelf's catalog id or a starter only from its rows.
- **`designer_shelf_design_preview`** builds a shelf as the Floating Shelf Designer does and saves nothing: a shelf's catalog id or a `starter`, with any new `length_mm`, `depth_mm` or `thickness_mm`. It answers the shelf's parts, its hardware and notes, and what stops a build. Use it to tell the person what a size takes before it is saved, and to say why a size cannot be built. Say only what it answers.
- **`designer_shelf_catalog_save`** saves a shelf to the catalog, made at once: a `starter` as version 1 of a new shelf (with a `name`, and the `length_mm`, `depth_mm` and `thickness_mm` the person gave), or a shelf's catalog id as that shelf's next version, with a `change_note` of what changed. A `code` and `notes` only when the person gave them. Placed shelves keep their version. A size or a name never comes from you: the person's own words, or ask once.
- **`designer_shelf_place`** hangs a saved shelf on a wall, as picking it in the Catalog panel does: the row's catalog id from the list and `wall_id` from the design read. Its boards join the cut list. It takes no place along the wall: it lands where the panel's pick lands.
- **`designer_shelf_update_version`** brings a placed shelf, `shelf_id` from `roomObjects` in the design read, and the other placed shelves of the same design in this room, to the newest saved version, as Update To Version N does.
- Say what the answer says was made, with the sizes in the project's unit, and that `cabdesign_undo_change` puts it back.

## What is not a tool

- **Move a placed shelf along the wall, resize it, turn it or take it off**: a placed shelf is a room object, so `references/room-items.md` has `designer_update_room_object` and `designer_delete_room_object` for it. A shelf designed in the Floating Shelf Designer keeps its designed size: a size change is refused, and the answer says so.
- Never stand in for a shelf with a cabinet or a filler, and never invent a shelf's size, its brackets or its parts.

## Steps

1. **Read first.** `list_projects` when the design's id is not known, then `designer_get_design_state` (the wall's id, and `roomObjects` for a placed shelf), then `designer_shelf_catalog_list`.
2. **Match the words.** The shelf by its name in the list, the wall by its name in the read. Two that could fit, or none: ask which, naming the real ones. No saved shelf yet: say so, and offer to design one from a starter (`designer_shelf_catalog_save`).
3. **Make it.** `designer_shelf_catalog_save` to save one, `designer_shelf_place` with the row's id and the `wall_id` to hang one, or `designer_shelf_update_version` with the `shelf_id`. A person who only asks what a shelf size takes gets `designer_shelf_design_preview` and no change.
4. **Read it back.** `applied`: check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none) holds the shelf on that wall, or at the newest version. `failed`: nothing was written; say `error.message` in plain words (a shelf that cannot be built says what stops it). `conflict`: nothing changed; send the same call again with the same key.
5. When what they want is a cabinet on the wall, a window or an appliance, that is a different job: read `references/design-room.md` or `references/room-items.md`.

## Done

One sentence: the shelf now saved, or on its wall, or at its newest version, in the project's unit. Offer one next job.
