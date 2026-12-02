# Finishes and paint colors (reference of the `materials` skill)

When to read this file: The finish the client sees on a CabDesign job in 3D (the cabinet boxes, the doors and drawer fronts, the interiors) and the shop's named finish collections (a set of swatches, or a paint color). A finish is a look: it changes no material and no cut. No tool picks a finish or saves a collection from outside CabDesign yet, so this file says what the job is and where in CabDesign the person does it. Use when the person asks to pick, change or add a finish, a stain, a paint color or a swatch collection, or what color the cabinets show in 3D.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `materials_attach_material_look` | `find_tools` with `materials_attach_material_look`, then `run_change` |

## House rules

The house rules in SKILL.md apply.

## What it is

- **A finish** is picked for three places on a job: the cabinet boxes, the doors and drawer fronts, and the interiors. It is the color the client sees in the 3D view.
- **A finish collection** is a named set of swatches, or a paint color, that the shop keeps to pick from.
- **A finish is not a material.** The board a part is cut from, its edgebanding and its price are the job's materials (`references/set-materials.md`). A finish changes none of them and no cut.

## What no tool does yet

Say in one sentence that it cannot be done from here yet and name the place. Never stand in for it with another change: not a different board, not a swatch picture on a library material (`materials_attach_material_look` changes that material's picture, which every job using the board shows), and not a countertop or hardware finish.

- **Pick the finish for the boxes, the doors and drawer fronts, or the interiors**: Project Setup, What It Is Made Of, Finishes.
- **Add a finish collection or a paint color**: Project Setup, What It Is Made Of, Finishes or Paint Colors.

## Steps

1. Say what the person asked for, in a sentence, using the words above: a finish is a look and changes no material and no cut.
2. Say where in CabDesign they do it, as the list above names it.
3. When what they want is a different board or edgebanding on the parts, that is a material change: read `references/set-materials.md`.

## Done

One sentence: where to pick the finish, and that it changes no material and no cut. Offer one next job.
