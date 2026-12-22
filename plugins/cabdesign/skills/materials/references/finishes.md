# Finishes and paint colors (reference of the `materials` skill)

When to read this file: The finish the client sees on a CabDesign project in 3D (the cabinet boxes, the doors and drawer fronts, the interiors) and the shop's named finish collections (a set of swatches, or a paint color). A finish is a look: it changes no material, no price and no cut. `shop_save_finish_collection` makes or changes a finish collection at once, and `designer_set_finishes` picks the finish for a project's boxes, fronts and interiors at once. Use when the person asks to add or change a finish, a stain, a paint color or a swatch collection, to pick one for a project, or what color the cabinets show in 3D.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `shop_save_finish_collection` | `find_tools` with `shop_save_finish_collection`, then `run_change` |
| `designer_set_finishes` | `find_tools` with `designer_set_finishes`, then `run_add` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `list_projects` | directly (on your list) |
| `intake_find_finishes` | `find_tools` with `intake_find_finishes`, then `run_read` |
| `materials_attach_material_look` | `find_tools` with `materials_attach_material_look`, then `run_change` |
| `designer_set_project_surfaces` | `find_tools` with `designer_set_project_surfaces`, then `run_add` |

## Tools

Call only these CabDesign tools:

- Making or changing a finish collection: `shop_save_finish_collection`
- Picking a project's finishes: `designer_set_finishes`
- Putting one back: `cabdesign_undo_change`

## House rules

The house rules in SKILL.md apply.

## What it is

- **A finish** is picked for three places on a project: the cabinet boxes, the doors and drawer fronts, and the interiors. It is the color the client sees in the 3D view.
- **A finish collection** is a named set of swatches, or a paint color, that the shop keeps to pick from. It belongs to the shop, so every project can pick from it.
- **A finish is not a material.** The board a part is cut from, its edgebanding and its price are the project's materials (`references/set-materials.md`). A finish changes none of them and no cut.

## Make or change a finish collection

`shop_save_finish_collection` with `collection_id` to change one, or a `name` to make one, and `finishes`: each finish a `name`, a `color` as #rrggbb, and an optional `code` and `description` (and `look_id`, a look of the materials catalog). Give a `finish_id` to change a saved finish, whose fields left out keep their values. A new finish needs a color or a `look_id`. Use only the names, colors and codes the person gave: never pick a color yourself, and when the person names a paint color without its #rrggbb value, ask for the value once. Say what the answer says was made; `cabdesign_undo_change` takes it back.

## Pick the finishes of a project

`designer_set_finishes` sets the three finish slots of Materials, the colors the 3D view shows, and changes no board, cut or price. It takes `id` (the saved design's id from `list_projects`), `project_id`, and on a project of more than one room the `room_id`, then any of `boxes`, `fronts` (the doors and drawer fronts) and `interiors`. Each is a Shop Details finish (its id), a finish of the Finish Collections (`collection_id/finish_id`), a paint (its code, such as SW 7008, or its id), or `""` to put that slot back to the theme color. Send only the slots the person named, in one call.

- **Where a finish id comes from:** `intake_find_finishes` finds a finish by the words of its name and gives its id and its collection's id; the answer of `shop_save_finish_collection` lists each finish it saved with its `finish_id`, and the person may have copied one from CabDesign. Never guess an id and never pass a finish's name. A finish the shop has not saved yet: make it first as above (the person's own name and #rrggbb color), then pick it with the id the answer gave.
- Say what the answer says was set, slot by slot, and that `cabdesign_undo_change` puts it back.

## What no tool does

Never stand in for a finish with another change: not a different board, not a swatch picture on a library material (`materials_attach_material_look` changes that material's picture, which every project using the board shows), and not a countertop or hardware finish (`designer_set_project_surfaces` is the project's countertop and hardware finish, a different thing).

## Steps

1. Say what the person asked for in a sentence, using the words above: a finish is a look and changes no material, no price and no cut.
2. A collection or a finish to add or change: make it as above and read the answer back.
3. Picking a finish on a project: `designer_set_finishes` as above, then read the answer back.
4. When what they want is a different board or edgebanding on the parts, that is a material change: read `references/set-materials.md`.

## Done

One sentence: the collection or finish as the answer gives it, or the slots now set. Offer one next task.
