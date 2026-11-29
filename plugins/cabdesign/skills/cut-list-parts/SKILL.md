---
name: cut-list-parts
description: "Add, change and delete parts on a CabDesign cut list by hand, and set the board for a group of parts (every part, every door, every cabinet side), as requests the person approves on the Cut List page. Use when the person invokes /cut-list-parts, or asks to add a part or a list of parts to a cut list, change a part's size, quantity, name, type, grain or board, swap its width and length, delete a part, or cut a group of parts from another board. To send a design to the cut list or lay out the sheets use cut-list; to change what a Designer design is made of use set-materials."
---

# Cut list parts

Change the parts on a saved cut list project the way the Parts tab of the Cut List page does: add one part or many, change or delete one part, and put a group of parts on another board. Every change goes to CabDesign as a request, and the person says yes on the Cut List page. The change is made to the cut list only: the Designer design it came from stays as it was.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `get_project`, `cabdesign_proposal_status`
- Changing parts: `cutlist_add_part`, `cutlist_add_parts`, `cutlist_edit_part`, `cutlist_delete_part`, `cutlist_assign_material`

Every one of the five changes takes `id`: the saved cut list project's id from `list_projects`, the row whose `module` is `cut-list-project`. Never send a Designer design's id there.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What you can read and what stays on the page

`get_project` reads the saved cut list project. Its `parts` list holds every part, and each part gives:

| Field | What it is |
| --- | --- |
| `id` | The part's id: the `part_id` that `cutlist_edit_part` and `cutlist_delete_part` take |
| `label` | The part's name |
| `type` | `panel`, `door`, `drawer`, `shelf`, `back` or `other` |
| `w`, `h` | The finished width and the finished length, in millimeters |
| `qty` | How many of the part |
| `material` | The board it is cut from: its name, `@` and its thickness in millimeters, such as `white melamine@19`. Empty when it has no board yet |
| `grain` | `h` runs along the length, `w` runs along the width, `none` no grain |
| `cabinet`, `role` | The cabinet it belongs to, and what it is in that cabinet (such as `carcass_side`), when the part came from a design |

Read only the `parts` at the top of the document. The `versions` list holds older saved copies, never the parts as they are now. A part marked `hardware` true is a bought item, not a cut part: leave it alone.

The read gives no unit and no Sheet Stock. So:

- **Sizes you say.** Say each size in the unit the person writes in, converted exactly from millimeters; until you know their unit, give inches and millimeters both.
- **Sizes you send.** The five changes take a length as text, read the way the page reads its own box: a bare number is in the page's unit, which cannot be read from here. Always write the unit: `17 1/2"`, `17 1/2 in` or `445 mm`. When the person gave a size with no unit, ask once.
- **Boards.** Which boards the project is stocked with is not readable from here. CabDesign checks a board against the project's Sheet Stock when the person says yes, and says so if it is not stocked.

## Steps

### 1. Find the cut list project

Call `list_projects` and take the row whose `module` is `cut-list-project` and whose `title` is the name the person gave. A Designer design and its cut list are two rows and often share a name: use the cut list's row. When two cut list rows fit, ask which, naming each with the day it last changed. When none fits, the design has not been sent to the cut list yet: offer `cut-list` to send it.

### 2. Read the parts

Call `get_project` with that `id`. While `next_cursor` is not null, call again with it and join the pages. Find the part the person means by its label, cabinet, type and size. When two parts fit, ask which, naming each with its cabinet and size. Never pick one yourself.

### 3. Send the change

| The job | The tool and what it takes |
| --- | --- |
| Change one part: its size, quantity, name, type, grain, board or cabinet | `cutlist_edit_part` with `id`, `part_id` and only the fields that change (`label`, `width`, `length`, `qty`, `material_id`, `type`, `grain`, `cabinet`). Every field left out stays exactly as saved. |
| Swap a part's width and length | `cutlist_edit_part` with both: the old length as `width` and the old width as `length` |
| Add one part | `cutlist_add_part` with `width`, `length` and `material_id` (all three needed), and `label`, `qty`, `type`, `cabinet` when the person gave them |
| Add several parts | ONE `cutlist_add_parts` (below) |
| Delete a part | `cutlist_delete_part` with `id` and `part_id` |
| Put a group of parts on one board | `cutlist_assign_material` with `id`, `group_id` and `material_id` (below) |

- **The board (`material_id`).** Copy a `material` value exactly as a part of this project carries it, the whole text. A board no part of the project uses yet cannot be named from here: say so, and the person picks it in the Material box on the Parts tab (adding the sheet on the Shop Sheet Stock tab first when it is not stocked). When CabDesign answers that a board is not in the project's Sheet Stock, pass that on in its words.
- **The grain.** `length`, `width` or `none`, only when the person asks for it. On a new part it is left out, and the part takes its type's usual way.
- **Several parts.** `rows` is the text the person would paste into Bulk add: one part per line, `Label, Width, Length, Qty, Type, Grain`, each size with its unit. Qty, Type and Grain may be left blank. `material_id` puts every new part on that board; without it they arrive with no board, and the person picks one on the Parts tab. Parts on two boards go as one `cutlist_add_parts` per board. One part with no board known goes this way too, as a single row. Lines the page cannot read are skipped and named: pass that on.
- **A delete** takes the whole row, every copy of it. To take off one copy, lower `qty` with `cutlist_edit_part` instead. It cannot be undone from here, so name the part (label, cabinet, size and how many) in your reply. A deleted part can be added again with `cutlist_add_part`.
- **A group (`group_id`).**
  - `all`: every part in the project.
  - `cat:type:` and a `type` from the read, such as `cat:type:door` for every door. It exists only when the project holds parts of two or more types.
  - `cat:role:` and a `role` from the read, such as `cat:role:carcass_side` for every cabinet side. It exists only when the parts carry two or more roles.
  - CabDesign checks the group before it asks the person, and refuses one the project does not have, naming it; nothing is sent then. Every part of one cabinet is not a group you can name from here: a few parts go as one `cutlist_edit_part` each, and for more the person uses the Parts tab's command bar.
- **A refusal that names a part or a group id** means the parts may have changed: read `get_project` once more and use what it gives. When the refusal says to call get_parts or get_cutlist_state, those two reads are not offered from outside CabDesign; `get_project` is the read.

One request per call. When the person asked for several changes, send them all in one reply and say how many are waiting. Say "waiting for your Yes in CabDesign" on the Cut List page, give the `approve_url` each answer carries, and end the turn.

### 4. Read it back

When the person says they answered, `cabdesign_proposal_status` once for each request. On `applied`, call `get_project` again and say the part as it now reads, in their unit. A request that did not apply says why: pass that on.

The sheets are not laid out again on their own. Offer `cut-list` to lay out the sheets again. A change the design itself should build goes on the Designer design (`design-room`, `set-materials`), and the design is sent to the cut list again.

## Not done from here yet

No tool does these yet. Say so in one sentence and name the place on the Cut List page where the person does it:

- **The parts as the Parts tab lists them, sizes in the page's unit**: the Parts tab. From here, `get_project` reads the saved parts in millimeters.
- **Copy a part**: the Copy button on its row, Parts tab. When the person wants it from here, `cutlist_add_part` with the part's own label, size, quantity, board, type, grain and cabinet makes a part like it, but its edgebanding is not copied: say so before you send.
- **The grain or the edgebanding of many parts at once**: the Parts tab's command bar (choose the group, then Grain or Edgebanding, then Apply). The grain of one part is `cutlist_edit_part`.
- **The edgebanding of any part**: the Edgebanding box on its row, or its Edit dialog, Parts tab.
- **Which boards the project is stocked with, or a new sheet in stock**: the Shop Sheet Stock tab.
- **Undo, or bring back a deleted part as it was**: not from here; a deleted part can be added again with `cutlist_add_part`.

## Done

One sentence: which parts changed and how, or what is waiting for their Yes. Offer one next job, usually laying out the sheets again (`cut-list`).
