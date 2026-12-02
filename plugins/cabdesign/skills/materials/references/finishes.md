# Finishes and paint colors (reference of the `materials` skill)

When to read this file: The finish the client sees on a CabDesign job in 3D (the cabinet boxes, the doors and drawer fronts, the interiors) and the shop's named finish collections (a set of swatches, or a paint color). A finish is a look: it changes no material, no price and no cut. `shop_save_finish_collection` makes or changes a finish collection at once. No tool picks the finish for a job yet, so that part says where in CabDesign the person does it. Use when the person asks to add or change a finish, a stain, a paint color or a swatch collection, to pick one for a job, or what color the cabinets show in 3D.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `shop_save_finish_collection` | `find_tools` with `shop_save_finish_collection`, then `run_change` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `materials_attach_material_look` | `find_tools` with `materials_attach_material_look`, then `run_change` |

## Tools

Call only these CabDesign tools:

- Making or changing a finish collection: `shop_save_finish_collection`
- Putting one back: `cabdesign_undo_change`

## House rules

The house rules in SKILL.md apply.

## What it is

- **A finish** is picked for three places on a job: the cabinet boxes, the doors and drawer fronts, and the interiors. It is the color the client sees in the 3D view.
- **A finish collection** is a named set of swatches, or a paint color, that the shop keeps to pick from. It belongs to the shop, so every job can pick from it.
- **A finish is not a material.** The board a part is cut from, its edgebanding and its price are the job's materials (`references/set-materials.md`). A finish changes none of them and no cut.

## Make or change a finish collection

`shop_save_finish_collection` with `collection_id` to change one, or a `name` to make one, and `finishes`: each finish a `name`, a `color` as #rrggbb, and an optional `code` and `description` (and `look_id`, a look of the materials catalog). Give a `finish_id` to change a saved finish, whose fields left out keep their values. A new finish needs a color or a `look_id`. Use only the names, colors and codes the person gave: never pick a color yourself, and when the person names a paint color without its #rrggbb value, ask for the value once. Say what the answer says was made; `cabdesign_undo_change` takes it back.

## What no tool does yet

Say in one sentence that it cannot be done from here yet and name the place. Never stand in for it with another change: not a different board, not a swatch picture on a library material (`materials_attach_material_look` changes that material's picture, which every job using the board shows), and not a countertop or hardware finish.

- **Pick the finish for the boxes, the doors and drawer fronts, or the interiors of a job**: Project Setup, What It Is Made Of, Finishes.

## Steps

1. Say what the person asked for in a sentence, using the words above: a finish is a look and changes no material, no price and no cut.
2. A collection or a finish to add or change: make it as above and read the answer back.
3. Picking a finish on a job: say where in CabDesign they do it, as the list above names it.
4. When what they want is a different board or edgebanding on the parts, that is a material change: read `references/set-materials.md`.

## Done

One sentence: the collection or finish as the answer gives it, or where to pick the finish. Offer one next job.
