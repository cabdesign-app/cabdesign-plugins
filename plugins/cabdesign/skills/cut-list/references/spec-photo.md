# Spec photo to cut list (reference of the `cut-list` skill)

Formerly the `spec-photo` skill; its command /cabdesign:spec-photo is now /cabdesign:cut-list. When to read this file: Turn photos or sketches of cabinet door and drawer fronts, with their sizes written on them, into parts on a saved CabDesign cut list, added as one change in CabDesign, the way Tools, Spec Photo to Cut List does. Use when the person invokes /spec-photo, or sends a photo, a sketch or an order sheet of doors and drawer fronts (or types out what one says) and asks to put the fronts on a cut list, turn them into parts or read the sizes off it. To type parts in by hand, change or delete a part, or put parts on a board use cut-list-parts; to lay out the sheets use cut-list; a photo or drawing of a room goes to design-room.

Other tasks this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `cut-list-parts` is `cut-list`, references/cut-list-parts.md; `design-room` is `design-room`, references/design-room.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `cutlist_add_parts` | `find_tools` with `cutlist_add_parts`, then `run_change` |
| `cutlist_edit_part` | `find_tools` with `cutlist_edit_part`, then `run_change` |
| `cutlist_assign_material` | `find_tools` with `cutlist_assign_material`, then `run_change` |
| `cutlist_bulk_edit_parts` | `find_tools` with `cutlist_bulk_edit_parts`, then `run_change` |
| `cutlist_get_parts` | `find_tools` with `cutlist_get_parts`, then `run_read` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |

Read the door and drawer front sizes written on the person's photos and add each front as a part of a saved cut list project, the way Tools, Spec Photo to Cut List does in CabDesign. You read the photos yourself: CabDesign never sees them. All the fronts go to CabDesign as one change, made at once. Nothing is measured off a photo: only the numbers written on it and what the person says are sizes.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`
- Adding the fronts: `cutlist_add_parts`
- Once the fronts are added, their board and edges, and the parts as they now read: `cutlist_edit_part`, `cutlist_assign_material`, `cutlist_bulk_edit_parts`, `cutlist_get_parts` (the steps are in `cut-list-parts`)
- Taking the add back when a front is wrong: `cabdesign_undo_change`

`cutlist_add_parts` takes `id`: the saved cut list project's id from `list_projects`, the row whose `module` is `cut-list-project`. Never send a Designer design's id there.

## House rules

The house rules in SKILL.md apply.

## What a photo gives

A size written on a photo or a sheet is the person's own number: read it exactly. A front drawn or shown with no number written on it has no size yet, and that size is asked for (the house rule above). Each front becomes one row of the call:

| On the photo | In the row |
| --- | --- |
| A label or a room note, such as "Upper L" or "Sink" | Label: that text. With none, a plain name such as `Upper door L` or `Drawer front`. Never a comma in a label: the row is split at each comma |
| A door, or a drawer front | Type: `door` or `drawer`. Anything else (an end panel, a filler) is `panel` |
| The size side to side | Width |
| The size up and down | Length |
| Several fronts of one size and one type | One row, with Qty the count |
| Wood grain plainly running one way | Grain: `length` when it runs up and down, `width` when it runs side to side. Painted, melamine, or not plain: leave it blank, and the part takes its type's usual way. When the person says which way the grain runs, that wins |

- **The size written is the finished size.** Send each number exactly as written. Never add or take off anything for edgebanding: CabDesign works the cut size out from the edgebanding set on the part.
- **Which number is the width.** On a drawn front, the number along the top or the bottom edge is the width and the number up the side is the length. When a photo writes only two numbers (30 x 15) and nothing shows which runs across, ask once which comes first; one answer covers the whole sheet.
- **The unit on every size.** Write it: `14 3/4"` or `453 mm`. A bare number is read in the Cut List page's own unit, which cannot be read from here. A fraction is inches. When the photos carry no unit mark and the person has not said one, ask once.
- **Never guess a number.** A number you cannot read for sure (a smudge, an edge cut off, 1 or 7, 3 or 5, 6 or 8) is asked about, naming the photo and the front. Never correct a number that looks wrong and never fill one in from the usual cabinet sizes: ask.

Two things a front may show that a row cannot carry:

- **The board.** Spec Photo to Cut List leaves the board off, and so do you: send no `material_id`, even when the person names one, because the exact board name is not read here. The new parts arrive with no board. Once the fronts are added, the person picks it in the Material box on the Parts tab, or `cut-list-parts` puts the new fronts on it.
- **Edgebanding.** Which edges are banded is not part of a row. Once the fronts are added, `cut-list-parts` sets it with `cutlist_bulk_edit_parts`, or the person sets it on the Parts tab: the Edgebanding box on a part's row, or for many parts the Parts tab's command bar (choose the group, then Edgebanding, then Apply).

## Steps

### 1. Get the photos

Count the photos and sketches the person gave (pictures attached here, or image files in a folder they name when this app can open files) and read every one. When the person types out what a photo says, those typed numbers are theirs: use them, and no photo is needed.

- **No photo came through** and nothing is typed out: ask the person to attach it again, and stop. Nothing is sent.
- **A photo will not open** (an iPhone's .heic picture often will not): ask for it again as a JPEG or a PNG.
- **A photo of a room**, not of fronts with sizes: that is a design task. Offer `design-room`.

### 2. Find the cut list project

Call `list_projects`. While `next_offset` is not null, call again with it. Take the row whose `module` is `cut-list-project` and whose `title` is the name the person gave. A Designer design and its cut list are two rows and often share a name: use the cut list's row.

- **Two cut list rows fit:** ask which, naming each with the day it last changed.
- **The person named no project:** ask which, naming their cut list projects, newest first.
- **No cut list project fits:** no tool starts one from here. When a Designer design has that name, offer `cut-list` to send it to the cut list first; otherwise the person makes one with + New project in the Projects dialog on the Cut List page. Nothing is sent.

### 3. Read the fronts

Read in two passes, the way Spec Photo to Cut List does:

1. For each photo, list every front and copy its sizes exactly as written, with any fraction and any unit mark.
2. Build the rows from that list (the table above), then check them: count the fronts on each photo against the rows, check any count or total written on the sheet, and read again any size you are not sure of. Say where a written total and the rows disagree.

When anything needs asking (a number you cannot read, a front with no size, which number is the width, the unit), ask all of it in one message, with the fronts you have read so far, and send nothing until the person answers. Then all the fronts go in one call.

### 4. Send the fronts

Send ONE `cutlist_add_parts` with `id` and `rows`, and no `material_id`. `rows` is the text the person would paste into Bulk add on the Parts tab: one row per line, `Label, Width, Length, Qty, Type, Grain`, each size with its unit:

```
Upper door L, 14 3/4", 30 1/4", 2, door, length
Drawer front, 23 3/8", 6", 3, drawer, width
```

Fronts from several photos still go as one call. When CabDesign names lines it cannot read, those lines are skipped: pass that on in its words, and offer to send them again, fixed.

In the reply, put each front on one line (its name, its width by its length as written, how many, and the grain when you set one), so the person can check them against the photos, and offer to take the add back with Undo if one is wrong.

### 5. Read it back

Say from the answer how many fronts were added to which cut list. A change that failed wrote nothing and says why: pass that on.

The new fronts have no board and no edgebanding yet, and the sheets are not laid out again on their own. In the same reply say the fronts are now on the cut list in CabDesign and that the board and the edgebanding are picked next, on the Cut List page's Parts tab or with `cut-list-parts`. Offer one next task: put the fronts on a board with `cut-list-parts`, or lay out the sheets with `cut-list`.

## Not done from here yet

Not on this list, because they are tools now, each its own change once the fronts are added (`cut-list-parts` has the steps):

- **The board for the new fronts**: `cutlist_edit_part` with `id`, `part_id` and `material_id` for one front, or `cutlist_assign_material` with `id`, `group_id` and `material_id` when a group of parts is exactly the new fronts.
- **Which edges are banded**: `cutlist_bulk_edit_parts` with `id`, `part_ids` and `edgebanding` (`edges` and `banding_id`).
- **The parts as they now read**: `cutlist_get_parts` with `id`.

No tool does these yet. Say so in one sentence and name the place in CabDesign where the person does it:

- **A new cut list project**: + New project in the Projects dialog on the Cut List page.
- **A size measured off a photo**: never, here or in CabDesign. A size is written on the photo or said by the person.

## Done

One sentence: how many fronts were added to which cut list. Offer one next task, usually putting the fronts on a board (`cut-list-parts`).
