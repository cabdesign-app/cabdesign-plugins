# A StackDesign cabinet (reference of the `stackdesign` skill)

Formerly the `stack-cabinet` skill; its command /cabdesign:stack-cabinet is now /cabdesign:stackdesign. When to read this file: Plan the cabinets of a StackDesign job and the Systainers in them: what is in each cabinet, a new cabinet, putting boxes in or taking one out, copying, renaming or deleting a cabinet, letting StackDesign place what the shop owns, undo, how many of each box the shop owns, and sending the job to the cut list. StackDesign sizes every cabinet from its contents. Use when the person invokes /stack-cabinet or asks about Systainers, a Systainer cabinet or wall, what is in a StackDesign cabinet, adding, emptying, copying, renaming or deleting one, undoing a StackDesign change, their Systainer inventory, or sends a photo of their Systainer stack.

Other jobs this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `stack-inventory-report` is `stackdesign`, references/stack-inventory-report.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `stack_get_stack_state` | `find_tools` with `stack_get_stack_state`, then `run_read` |
| `stack_search_catalog` | `find_tools` with `stack_search_catalog`, then `run_read` |
| `cabdesign_proposal_status` | directly (on your list) |
| `stack_propose_cabinet` | `find_tools` with `stack_propose_cabinet`, then `run_add` |
| `stack_add_cabinet` | `find_tools` with `stack_add_cabinet`, then `run_change` |
| `stack_place_systainers` | `find_tools` with `stack_place_systainers`, then `run_change` |
| `stack_add_boxes_to_cabinet` | `find_tools` with `stack_add_boxes_to_cabinet`, then `run_change` |
| `stack_remove_box_from_cabinet` | `find_tools` with `stack_remove_box_from_cabinet`, then `run_change` |
| `stack_duplicate_cabinet` | `find_tools` with `stack_duplicate_cabinet`, then `run_change` |
| `stack_rename_cabinet` | `find_tools` with `stack_rename_cabinet`, then `run_change` |
| `stack_remove_cabinet` | `find_tools` with `stack_remove_cabinet`, then `run_change` |
| `stack_accept_proposal` | `find_tools` with `stack_accept_proposal`, then `run_change` |
| `stack_discard_proposal` | `find_tools` with `stack_discard_proposal`, then `run_change` |
| `stack_undo_change` | `find_tools` with `stack_undo_change`, then `run_change` |
| `stack_redo_change` | `find_tools` with `stack_redo_change`, then `run_change` |
| `stack_set_inventory_qty` | `find_tools` with `stack_set_inventory_qty`, then `run_change` |
| `stack_set_inventory_quantities` | `find_tools` with `stack_set_inventory_quantities`, then `run_change` |
| `stack_propose_inventory` | `find_tools` with `stack_propose_inventory`, then `run_add` |
| `stack_send_to_cut_list` | `find_tools` with `stack_send_to_cut_list`, then `run_change` |

StackDesign sizes every cabinet from what goes in it. You choose the boxes and their order; its engine works out the cabinet height, the tray positions and whether the stack fits. You never send a dimension.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `stack_get_stack_state`, `stack_search_catalog`, `cabdesign_proposal_status`
- A new cabinet: `stack_propose_cabinet`, `stack_add_cabinet`, `stack_place_systainers`
- What is in a cabinet: `stack_add_boxes_to_cabinet`, `stack_remove_box_from_cabinet`
- One cabinet: `stack_duplicate_cabinet`, `stack_rename_cabinet`, `stack_remove_cabinet`
- Suggestions on the StackDesign planner: `stack_accept_proposal`, `stack_discard_proposal`
- Undo and redo: `stack_undo_change`, `stack_redo_change`
- The Systainers the shop owns: `stack_set_inventory_qty`, `stack_set_inventory_quantities`, `stack_propose_inventory`
- The cut list: `stack_send_to_cut_list`

Every StackDesign tool takes `id`, the job's id from `list_projects` (a row whose `tool` is `stackdesign`). A change is refused without it; `stack_get_stack_state` without it reads the person's newest job. `stack_search_catalog` takes no `id`: the catalog is the same for every shop.

## House rules

The house rules in SKILL.md apply.

## What StackDesign enforces

- A box is named by its catalog code: the `code` beside each box's `model_name` in `stack_get_stack_state` or in a `stack_search_catalog` match. Never guess a code: take it from one of those reads or from the person.
- A cabinet has no size of its own; the engine sizes it from the boxes in it, and no tool makes a cabinet taller, wider or deeper. Each cabinet in the read carries the engine's sizes in millimeters (`exact_height_mm`, `buildable_height_mm`, `exterior_width_mm`, `headroom_mm`) and `fits`: say them in the job's `unit`.
- A locked cabinet (it has `locked_height_mm`) takes no box in or out until the person unlocks it on the StackDesign planner.
- Taking a box out is refused when it would change the cabinet's built height or width. Pass the words on: the person takes it out on the StackDesign planner with the x on that Systainer.
- A reading taken from a photo is a suggested inventory (`stack_propose_inventory`), with only the boxes whose label you actually read; anything you could not read is a question to the person. A number the person tells you directly is `stack_set_inventory_qty`, or one `stack_set_inventory_quantities` for several.
- `stack_send_to_cut_list` refuses while any suggestion is still waiting to be accepted; a cut list is never built from a guess. Pass its words on.

## Steps

### 1. Read the job

Find the StackDesign job with `list_projects` and confirm which one. Call `stack_get_stack_state` with its `id`. Keep the `unit`, each cabinet in `lower_cabinets` and `upper_cabinets` (its `id`, its `label`, the boxes in it by `code` and `model_name`, `fits`, and `locked_height_mm` when it is locked), `owned_systainers`, and `page.walls` (a new cabinet goes on the wall marked `active`).

### 2. Turn the person's words into boxes and cabinets

- **A box**: match their words to a `model_name` in the read and use that row's `code` ("the M 187" is `M187` when the read lists Systainer³ M 187). Two that could fit: ask which. When their words match nothing in the read ("my Domino case"), search the catalog ("Finding a box's code" below): never guess a code.
- **A cabinet**: by its `label` in the read ("Lower 2", or a name the shop gave it). Its `id` is the `cabinet_id`. Two that could fit: ask which.
- **Free copies**: a code's free copies are its `qty_owned` less the copies in the job's cabinets. Work them out before any change that puts boxes in.

#### Finding a box's code

Call `stack_search_catalog` with `query`, the distinctive part of the person's words (the tool name, model, Festool order number or brand: "DF 700", not "my Domino case"), and `footprint` (`S`, `M`, `L` or `XXL`) only when they gave a size. Leave `limit` out unless you need more than 15. The answer's `matches` each give `code`, `model_name`, `footprint`, `height_mm`, `brand` and `is_tool`; `total_in_catalog` is how many boxes the catalog holds.

- **One match**: use its `code`, and say its `model_name` back so the person can see it is the box they meant.
- **Several**: ask which, naming up to five by `model_name`, footprint and height in the job's `unit` ("the DF 700 EQ-Plus case, M, 437 mm, or an assortment"). Never pick one yourself.
- **None**: try once with fewer words. When it still finds nothing, say the catalog has no such box, and never guess a code: StackDesign counts only the boxes in its catalog, so it cannot be added anywhere in StackDesign yet. Offer to ask for the box's catalog code if the person has it.
- **A match is not what the shop owns.** Owned counts come from `stack_get_stack_state`'s `owned_systainers`; a box that is not listed there is owned 0 until a count is set.

### 3. Ask for the change

One request per change. Every one waits for the person's Yes on the StackDesign planner (its `approve_url` opens it).

- **A new cabinet with its boxes** ("a cabinet with two M 237s and an M 137"): `stack_propose_cabinet` with `band` (`lower` or `upper`), the `boxes` in the order the person gave them (each `code`, with `qty` for several), their `label` when they named it, and a one-line `summary`. On their Yes it lands as a suggestion under "Waiting for you" on the StackDesign planner, and it is built only when they press Accept there.
- **An empty cabinet**: `stack_add_cabinet` with `band` and their `label` when they named it. It has no size until boxes go in. After the Yes, the outcome's note names the new cabinet's id; then put boxes in with `stack_add_boxes_to_cabinet`.
- **Boxes into a cabinet on the job**: `stack_add_boxes_to_cabinet` with `cabinet_id` and `boxes` (each `code`, with `qty` for several). When a code has no free copy, say so in the same reply: on the Yes, StackDesign places it anyway and raises the owned count to cover it (see "Counts StackDesign raised itself").
- **One box out**: `stack_remove_box_from_cabinet` with `cabinet_id` and `code`. The last one of that code in the cabinet comes out and goes back to the shop's free boxes; what the shop owns does not change. One request per box.
- **Let StackDesign fill cabinets with what the shop owns**: `stack_place_systainers`, with `band` `upper` for the uppers (left out, it fills the lowers). The arrangement is StackDesign's; report what it did from the read afterwards.
- **A copy of a cabinet**: `stack_duplicate_cabinet` with `cabinet_id`. The copy lands beside it, named "<name> copy". It carries the same Systainers only when the shop has enough free copies of every box in it; otherwise it starts empty and the outcome names the boxes that ran short. Say which it will be before they answer.
- **A new name**: `stack_rename_cabinet` with `cabinet_id` and `label`; an empty `label` puts back its automatic name (Lower 1, Upper 2). A name moves, resizes and refills nothing.
- **Delete a cabinet** and everything in it: `stack_remove_cabinet` with `cabinet_id`. Name the cabinet and how many boxes are in it; it cannot be undone from here.

Say "waiting for your Yes in CabDesign" and end the turn. When they say they answered, `cabdesign_proposal_status` once for each request, then `stack_get_stack_state` again. Pass on each step's `note` in the outcome (a raised count, the boxes a copy ran short of, a stack that no longer fits). A `failed` request names its reason in `error`: say it and give one next action.

### 4. Take a change back

- **A request still waiting**: nothing has changed yet. The person answers No on it in CabDesign; send no undo and no opposite request.
- **Undo or redo** ("undo that", "put it back"): `stack_undo_change`, or `stack_redo_change`, once. The undo history is kept by the StackDesign tab the person has open, so from here it answers "Nothing left to undo" (or "Nothing to redo"). Pass that on and tell them to press Cmd+Z (Ctrl+Z on Windows) on the StackDesign planner, or Cmd+Shift+Z (Ctrl+Shift+Z) to redo. If it files a request instead, say "waiting for your Yes in CabDesign".
- **A change of yours that was made**: offer its opposite as a question. A box put in: `stack_remove_box_from_cabinet`. A box taken out: `stack_add_boxes_to_cabinet`. A new name: `stack_rename_cabinet` with the old one. A cabinet added or copied: `stack_remove_cabinet`.

### 5. The cut list

When no suggestion is waiting and the person asks, `stack_send_to_cut_list`. Then the `cut-list` skill reports it.

## What only the open StackDesign planner holds

`stack_get_stack_state`, and the check CabDesign runs on every request before it files it, open the saved job the way a new StackDesign tab does. Its `not_read` names what that leaves out:

- **Suggestions waiting** (`unconfirmed_proposals` reads empty here). A suggested cabinet or inventory reading waits under "Waiting for you", below the chat on the StackDesign planner, with Accept and Throw away buttons, and the person presses one there. `stack_accept_proposal` and `stack_discard_proposal` take the suggestion's `proposal_id` (in the outcome of the request that made it, never that request's own id), and from here they answer that no such suggestion is waiting. Call one only when the person asks you to, once, and pass its words on.
- **The undo history** (`page.next_undo` and `page.next_redo` read null here): see step 4.

## The Systainers the shop owns

The counts are the shop's, not one job's: every StackDesign job on the account reads the same counts. A box in a cabinet still counts as owned; the free copies of a code are its `qty_owned` less the copies in the job's cabinets. That is one job's free copies; for every job at once, use the `stack-inventory-report` job.

### 1. Read what the shop owns

Find the job with `list_projects` and call `stack_get_stack_state` with its `id`. Keep `owned_systainers` (each `code`, `qty_owned` and `model_name`; a code the shop owns none of is not listed) and the boxes in each cabinet. This read opens the job the way a new StackDesign tab does, so it cannot see a suggestion waiting in a tab the person has open (its `not_read` says so): never tell them nothing is waiting because of it.

### 2. Turn their words into codes

Match the person's words to a `model_name` in the read and use that row's `code` ("the M 137" is `M137` when the read lists Systainer³ M 137). When their words match nothing in the read, search the catalog with `stack_search_catalog` as in "Finding a box's code" above; a box the shop owns none of is not in the read, but it is in the catalog, and its count can be set. Never guess a code. Two codes that could fit: ask which.

### 3. Send the counts

A count is the whole number the shop owns of that code, never an amount to add: "I bought 2 more" is the read's `qty_owned` plus 2. When a tool takes `id`, give the job's id from `list_projects`.

- **One count** ("I have 6 of the M 137", "I sold my last M 237"): `stack_set_inventory_qty` with `code` and `qty`. A `qty` of 0 means the shop owns none.
- **Several counts** ("4 of the 137, 2 of the 187"): ONE `stack_set_inventory_quantities` with a row (`code`, `qty`) for each code, each code once. The person sees one card that lists every count from what it is to what it would be.
- **A photo of their Systainers**: `stack_propose_inventory` with a row (`code`, `qty`) only for each box whose label you actually read and whose code you have, a one-line `summary`, and each box you could not read in `unreadable` (`what` and `why`). Ask about those in your reply; never count a box you cannot read. Each row becomes the shop's whole count for that code once it is accepted, so when the read shows the shop owns more of a code than the photo shows, ask before you send it. A count read from a photo never goes through the two set tools.
  - On their Yes in CabDesign the reading waits as a suggestion under "Waiting for you", below the chat on the StackDesign planner, with Accept and Throw away buttons. The counts change only when they accept it there, and `stack_send_to_cut_list` refuses while it waits.
  - When it answers that reading a photo is switched off, pass its words on and offer to set the counts the person tells you.
- **A code StackDesign does not know** comes back refused ("These are not Systainers in the catalog"): pass that on and go back to step 2.

Say "waiting for your Yes in CabDesign" and end the turn. When they say they answered, `cabdesign_proposal_status` once, then `stack_get_stack_state` again, and say in one sentence each count the shop now owns. Offer one next job, usually letting StackDesign fill cabinets with what the shop owns (`stack_place_systainers`).

### 4. Counts StackDesign raised itself

When a box goes into a cabinet and the shop has no free copy of it, StackDesign still places it and raises the owned count to cover it; the answer to that change names each count it raised. Tell the person, and when they do not own that box, `stack_set_inventory_qty` puts the count back.

### Not done from here yet

No tool does these yet. Say so in one sentence and name the place in StackDesign where the person does it:

- **A cabinet's own height, depth or footprint, or locking and unlocking it**: on that cabinet on the StackDesign planner. No tool changes a cut size.
- **A case that is not in the catalog** (`stack_search_catalog` finds nothing): StackDesign counts only the boxes in its catalog, so say it cannot be added anywhere in StackDesign yet.

## Done

One sentence: each cabinet and what is in it, as the saved job reads. Offer one next job.
