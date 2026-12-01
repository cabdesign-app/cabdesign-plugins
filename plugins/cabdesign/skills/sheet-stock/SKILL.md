---
name: sheet-stock
description: "Read and change the Shop Sheet Stock and the Shop Edgebanding that CabDesign's cut list cuts from: what is stocked now, add a full sheet from the shop's Materials Library, add a leftover offcut (a remnant) at its own size and count, change a stocked row's count, price or a remnant's size, remove a row, and add or remove an edgebanding, each change a request the person approves on the Cut List page. Use when the person invokes /sheet-stock, says they have sheets or offcuts on hand, asks to stock a material for the cut list, to put an offcut or remnant on the rack, asks what is in their sheet stock or their edgebanding, or asks to change, correct or remove a stocked row or an edgebanding. For laying out the sheets use cut-list; for a board the library does not have yet use set-materials."
---

# Shop sheet stock

Keep the sheets and offcuts the shop has on hand in the Shop Sheet Stock, and the edgebanding it orders in Shop Edgebanding, so the cut list cuts from them. The person answers each request on the Cut List page.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `cutlist_get_stock`, `materials_get_materials_state`, `cabdesign_proposal_status`
- Changing the sheet stock: `cutlist_add_stock`, `cutlist_add_remnant`, `cutlist_update_stock`, `cutlist_delete_stock`
- Changing the edgebanding: `cutlist_add_banding`, `cutlist_delete_banding`

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What the Shop Sheet Stock is

- **One stock for the whole shop.** Every cut list project in the shop cuts from the same Shop Sheet Stock, on the Cut List page's Shop Sheet Stock tab. Shop Edgebanding, the next tab, is the same: one list for the shop.
- **Every row comes from the Materials Library.** A row's name, thickness, sheet size and grain are the library's. The shop's own facts on a row are how many they have on hand and what they paid.
- **A full sheet** is a sheet the layout cuts from, and buys more of when the job needs more.
- **A remnant** is a leftover offcut of a library material, at its own size. Remnants are cut from before any full sheet and are never topped up. Two offcuts of the same material at the same size are one row with a higher count.
- **Only sheet goods.** Only a library row whose `type` is `sheet` can be stocked. Hardwood and edgebanding are not sheet stock. An edgebanding (a library row whose `type` is `banding`) goes in Shop Edgebanding.
- **Stock is read with `cutlist_get_stock`.** Its `stock` rows are what is stocked and its `banding` rows are the stocked edgebanding. Its `library_sheets` and `library_banding` are only what the library can add: never report one as stocked, and never report a Materials Library row as stocked.

## Steps

### 1. Find a cut list project

Call `list_projects`. Each request is filed with the `id` of a saved cut list project (its `module` reads `cut-list-project`), never a Designer design or a StackDesign job. The Cut List page opens that project when the person answers. The stock is the shop's, so any cut list project will do: use the one for the job the person named, otherwise the newest. While `next_offset` is not null and no cut list project has come yet, call again with it.

With no cut list project at all, say Sheet Stock is reached through a cut list: offer to send a design to the cut list first (`cut-list`), or the person adds the sheet on the Cut List page's Shop Sheet Stock tab.

### 2. Read what is stocked

For "what is in my sheet stock", for a change to a row, for removing one, and for any edgebanding, call `cutlist_get_stock` with the cut list project's `id`. Each answer holds:

- `stock`: each row's `stock_id`, `material`, `thickness`, `size`, `qty` (how many), `remnant`, `cost` (what was paid, as text), `buy_more` (a full sheet only) and, for a remnant, its own `length` and `width`.
- `banding`: each stocked edgebanding's `banding_id`, `name`, `type`, `thickness` (millimeters, as text), `width` and `roll`.
- `library_sheets` and `library_banding`: what the library can add, each with the `library_material_id` an add takes. `library_loaded` false means the library has not been read: say so once.

Say sizes as the read gives them, in the page's unit. Match the row the person means by its material, thickness and size (a remnant by its own size). When two fit, ask which, naming each with its size and count. Never pick one yourself.

### 3. Find the material in the library

To add a sheet or a remnant, call `materials_get_materials_state` with the cut list project's `id`, `type` `"sheet"`, and `search` with the person's words for the material. Keep each row's `id`, `name`, its thickness (`thickness_display`, else `thickness_mm`) and its sheet size (`sheet_size_display`, else `sheet_l_mm` by `sheet_w_mm`).

- **Several rows fit** and differ in thickness, core, faces or maker: ask which, naming them.
- **None fits**: say the library has no such sheet and that stock comes only from the library. Offer to add it to the library first (`set-materials`), then stock it after that Yes. Never stock another board in its place.
- **The row has no thickness**: CabDesign refuses to stock it. Do not send; tell the person to set its thickness in that material's drawer on the Materials page first.
- **A full sheet and the row has no sheet size** (no `sheet_l_mm` and `sheet_w_mm`): CabDesign refuses a full sheet with no sheet size. Do not send; tell the person to set its sheet size in that material's drawer on the Materials page first, or offer `set-materials`. A remnant needs no sheet size, since its size is its own.

### 4. Send the request

- **A full sheet**: `cutlist_add_stock` with `id` (the cut list project) and `library_material_id` (the library row's `id`). The row comes in with the library's thickness, sheet size and grain, ready to buy more as the job needs. If that sheet is already stocked, its row is brought up to date from the library instead of being added twice: that is also how a stocked sheet takes a new size or name after it changed in the library. One request per material; send several together in one reply.
- **A remnant**: `cutlist_add_remnant` with `id`, `library_material_id`, `length` and `width`. Write each size as text with its unit on it, the way the person said it (`30 in`, `24 1/2"`, `762 mm`), never a bare number: a bare number is read in the Cut List page's own unit, which cannot be read from here. The length is the side the grain runs along; when the person gave two sizes and did not say, take the first as the length and say so. `qty` only when there is more than one of that size. `cost` only when the person gave a price, their number as text. One request per size; send several together in one reply.
- **How many are on hand, what was paid, or a remnant's size** on a row already stocked: `cutlist_update_stock` with `id`, the row's `stock_id` from the read, and only the fields that change. `qty` is how many are on hand, a whole number of 1 or more; `cost` is what was paid, the person's own number as text; `buy_more` (a full sheet only) is true to let the layout count more sheets to buy and false when none are coming; a remnant's `length` and `width` are text with their unit, as above. A full sheet's own size is the library's and is not changed here. Say each change from what to what, using the row as read. To have none left, offer to remove the row.
- **A count with a new full sheet** ("I've got 6 sheets of maple ply"): read `cutlist_get_stock` first. When the sheet already has a `stock` row, send `cutlist_update_stock` for it. When it has none, send `cutlist_add_stock` on its own and end the turn, and say the 6 follows once the row is in. The count cannot go with the add: the row has no `stock_id` until the person says Yes. When they say they answered, `cabdesign_proposal_status` once, read `cutlist_get_stock` again, and send `cutlist_update_stock` with the new row's `stock_id` and `qty`.
- **Remove a row**: `cutlist_delete_stock` with `id` and `stock_id`. Name the row (material, size and how many) in your reply: it cannot be undone from here. Removing it from the stock leaves the material in the Materials Library.
- **An edgebanding in**: `cutlist_add_banding` with `id` and `library_material_id`, taken from `library_banding` in the read. Its name, type, thickness and width are the library's. When the person's edgebanding is not in `library_banding`, the library does not hold it: offer `set-materials` first, and never add another one in its place.
- **An edgebanding out**: `cutlist_delete_banding` with `id` and `banding_id`, taken from `banding`. Name the edgebanding in your reply, and say every part in every cut list project that uses it falls back to no edgebanding, and that it cannot be undone from here.

### 5. Wait for the Yes

Say "waiting for your Yes in CabDesign" on the Cut List page. When the answer gives an address to open, pass it on. End the turn.

When they say they answered, `cabdesign_proposal_status` once for each `proposal_id`. On `applied`, call `cutlist_get_stock` once and say the row as it now reads on the Shop Sheet Stock or Shop Edgebanding tab. On a refusal, pass on CabDesign's reason in its own words.

The layout does not change by itself: the new stock is used the next time the sheets are laid out.

## Not done from here yet

No tool does these. Say so in one sentence and name the place in CabDesign where the person does it:

- **A sheet typed in by hand**: every row comes from the Materials Library. Add the material to the library first (`set-materials`, or Manage library on the Shop Sheet Stock tab), then stock it here.
- **A full sheet's own size, thickness or grain, or an edgebanding's size**: the library's. Change it in that material's drawer on the Materials page.

## Done

One sentence: what was sent to the Shop Sheet Stock or Shop Edgebanding, and what waits for the person on the page. Offer one next job: lay out the sheets again with the new stock (`cut-list`).
