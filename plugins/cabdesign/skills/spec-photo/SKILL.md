---
name: spec-photo
description: "Turn photos or sketches of cabinet door and drawer fronts, with their sizes written on them, into parts on a saved CabDesign cut list, sent as one request the person approves on the Cut List page, the way Tools, Spec Photo to Cut List does. Use when the person invokes /spec-photo, or sends a photo, a sketch or an order sheet of doors and drawer fronts (or types out what one says) and asks to put the fronts on a cut list, turn them into parts or read the sizes off it. To type parts in by hand, change or delete a part, or put parts on a board use cut-list-parts; to lay out the sheets use cut-list; a photo or drawing of a room goes to design-room."
---

# Spec photo to cut list

Read the door and drawer front sizes written on the person's photos and add each front as a part of a saved cut list project, the way Tools, Spec Photo to Cut List does in CabDesign. You read the photos yourself: CabDesign never sees them. All the fronts go to CabDesign as one request, and the person says yes on the Cut List page. Nothing is measured off a photo: only the numbers written on it and what the person says are sizes.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `cabdesign_proposal_status`
- Adding the fronts: `cutlist_add_parts`

`cutlist_add_parts` takes `id`: the saved cut list project's id from `list_projects`, the row whose `module` is `cut-list-project`. Never send a Designer design's id there.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What a photo gives

A size written on a photo or a sheet is the person's own number: read it exactly. A front drawn or shown with no number written on it has no size yet, and that size is asked for (the house rule above). Each front becomes one row of the request:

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

- **The board.** Spec Photo to Cut List leaves the board off, and so do you: send no `material_id`, even when the person names one, because the exact board name is not read here. The new parts arrive with no board. After the Yes, the person picks it in the Material box on the Parts tab, or `cut-list-parts` puts the new fronts on it.
- **Edgebanding.** Which edges are banded is not part of a row. After the Yes, the person sets it on the Parts tab: the Edgebanding box on a part's row, or for many parts the Parts tab's command bar (choose the group, then Edgebanding, then Apply).

## Steps

### 1. Get the photos

Count the photos and sketches the person gave (pictures attached here, or image files in a folder they name when this app can open files) and read every one. When the person types out what a photo says, those typed numbers are theirs: use them, and no photo is needed.

- **No photo came through** and nothing is typed out: ask the person to attach it again, and stop. Nothing is sent.
- **A photo will not open** (an iPhone's .heic picture often will not): ask for it again as a JPEG or a PNG.
- **A photo of a room**, not of fronts with sizes: that is a design job. Offer `design-room`.

### 2. Find the cut list project

Call `list_projects`. While `next_offset` is not null, call again with it. Take the row whose `module` is `cut-list-project` and whose `title` is the name the person gave. A Designer design and its cut list are two rows and often share a name: use the cut list's row.

- **Two cut list rows fit:** ask which, naming each with the day it last changed.
- **The person named no project:** ask which, naming their cut list projects, newest first.
- **No cut list project fits:** no tool starts one from here. When a Designer design has that name, offer `cut-list` to send it to the cut list first; otherwise the person makes one with + New project in the Projects dialog on the Cut List page. Nothing is sent.

### 3. Read the fronts

Read in two passes, the way Spec Photo to Cut List does:

1. For each photo, list every front and copy its sizes exactly as written, with any fraction and any unit mark.
2. Build the rows from that list (the table above), then check them: count the fronts on each photo against the rows, check any count or total written on the sheet, and read again any size you are not sure of. Say where a written total and the rows disagree.

When anything needs asking (a number you cannot read, a front with no size, which number is the width, the unit), ask all of it in one message, with the fronts you have read so far, and send nothing until the person answers. Then all the fronts go in one request.

### 4. Send the fronts

Send ONE `cutlist_add_parts` with `id` and `rows`, and no `material_id`. `rows` is the text the person would paste into Bulk add on the Parts tab: one row per line, `Label, Width, Length, Qty, Type, Grain`, each size with its unit:

```
Upper door L, 14 3/4", 30 1/4", 2, door, length
Drawer front, 23 3/8", 6", 3, drawer, width
```

Fronts from several photos still go as one request. When CabDesign names lines it cannot read, those lines are skipped: pass that on in its words, and offer to send them again, fixed.

In the reply, put each front on one line (its name, its width by its length as written, how many, and the grain when you set one), so the person checks them against the photos before they answer. Say "waiting for your Yes in CabDesign" on the Cut List page, give the `approve_url` the answer carries, and end the turn.

### 5. Read it back

When the person says they answered, call `cabdesign_proposal_status` once. On `applied`, say how many fronts were added to which cut list. A request that did not apply says why: pass that on.

The new fronts have no board and no edgebanding yet, and the sheets are not laid out again on their own. Offer one next job: put the fronts on a board with `cut-list-parts`, or lay out the sheets with `cut-list`.

## Not done from here yet

No tool does these yet. Say so in one sentence and name the place in CabDesign where the person does it:

- **A new cut list project**: + New project in the Projects dialog on the Cut List page.
- **The board for the new fronts**: the Material box on the Parts tab, or `cut-list-parts` after the Yes.
- **Which edges are banded**: the Edgebanding box on a part's row, or the Parts tab's command bar for many parts.
- **The parts as they now read**: the Parts tab, or `cut-list-parts`, which reads them.
- **A size measured off a photo**: never, here or in CabDesign. A size is written on the photo or said by the person.

## Done

One sentence: how many fronts are waiting for their Yes on which cut list, or were added. Offer one next job, usually putting the fronts on a board (`cut-list-parts`).
