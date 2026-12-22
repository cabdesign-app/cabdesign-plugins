# Shop sheet stock (reference of the `materials` skill)

Formerly the `sheet-stock` skill; its command /cabdesign:sheet-stock is now /cabdesign:materials. When to read this file: Read and change the Shop Sheet Stock and the Shop Edgebanding that CabDesign's cut list cuts from: what is stocked now, add a full sheet from the shop's Materials Library, add a leftover offcut (a remnant) at its own size and count, change a stocked row's count, price or a remnant's size, remove a row, and add or remove an edgebanding, each change made at once. Use when the person invokes /sheet-stock, says they have sheets or offcuts on hand, asks to stock a material for the cut list, to put an offcut or remnant on the rack, asks what is in their sheet stock or their edgebanding, or asks to change, correct or remove a stocked row or an edgebanding. For laying out the sheets use cut-list; for a board the library does not have yet use set-materials.

Other tasks this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `cutlist_get_stock` | `find_tools` with `cutlist_get_stock`, then `run_read` |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |
| `cabdesign_get_change` | directly (on your list) |
| `cutlist_add_stock` | `find_tools` with `cutlist_add_stock`, then `run_change` |
| `cutlist_add_remnant` | `find_tools` with `cutlist_add_remnant`, then `run_change` |
| `cutlist_update_stock` | `find_tools` with `cutlist_update_stock`, then `run_change` |
| `cutlist_delete_stock` | `find_tools` with `cutlist_delete_stock`, then `run_change` |
| `cutlist_add_banding` | `find_tools` with `cutlist_add_banding`, then `run_change` |
| `cutlist_delete_banding` | `find_tools` with `cutlist_delete_banding`, then `run_change` |
| `materials_update_material` | `find_tools` with `materials_update_material`, then `run_change` |
| `cabdesign_run_steps` | directly (on your list) |

Keep the sheets and offcuts the shop has on hand in the Shop Sheet Stock, and the edgebanding it orders in Shop Edgebanding, so the cut list cuts from them. An open Cut List page shows each change within seconds.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `cutlist_get_stock`, `materials_get_materials_state`, `cabdesign_get_change`
- Changing the sheet stock: `cutlist_add_stock`, `cutlist_add_remnant`, `cutlist_update_stock`, `cutlist_delete_stock`
- Changing the edgebanding: `cutlist_add_banding`, `cutlist_delete_banding`
- Changing a library row's thickness or size: `materials_update_material`

## House rules

The house rules in SKILL.md apply.

## What the Shop Sheet Stock is

- **One stock for the whole shop.** Every cut list project in the shop cuts from the same Shop Sheet Stock, on the Cut List page's Shop Sheet Stock tab. Shop Edgebanding, the next tab, is the same: one list for the shop.
- **Every row comes from the Materials Library.** A row's name, thickness, sheet size and grain are the library's. The shop's own facts on a row are how many they have on hand and what they paid.
- **A full sheet** is a sheet the layout cuts from, and buys more of when the project needs more.
- **A remnant** is a leftover offcut of a library material, at its own size. Remnants are cut from before any full sheet and are never topped up. Two offcuts of the same material at the same size are one row with a higher count.
- **Only sheet goods.** Only a library row whose `type` is `sheet` can be stocked. Hardwood and edgebanding are not sheet stock. An edgebanding (a library row whose `type` is `banding`) goes in Shop Edgebanding.
- **Stock is read with `cutlist_get_stock`, sent with the cut list project's `id`.** Call `list_projects` first even for a plain question, and never send the read with no `id`. Its `stock` rows are what is stocked and its `banding` rows are the stocked edgebanding. Its `library_sheets` and `library_banding` are only what the library can add: never report one as stocked, and never report a Materials Library row as stocked.

## Steps

### 1. Find a cut list project

Call `list_projects`. Each change is made with the `id` of a saved cut list project (its `module` reads `cut-list-project`), never a Designer design or a StackDesign project. The stock is the shop's, so any cut list project will do: use the one for the project the person named, otherwise the newest. Send that `id` with every stock call, the read too: never leave it out. While `next_offset` is not null and no cut list project has come yet, call again with it.

With no cut list project at all, say Sheet Stock is reached through a cut list: offer to send a design to the cut list first (`cut-list`), or the person adds the sheet on the Cut List page's Shop Sheet Stock tab.

### 2. Read what is stocked

For "what is in my sheet stock", for a change to a row, for removing one, and for any edgebanding, call `cutlist_get_stock` with the cut list project's `id` from step 1, on every read as well as every change (left out, the read takes the person's newest cut list project, which may not be the project they mean). Each answer holds:

- `stock`: each row's `stock_id`, `material`, `thickness`, `size`, `qty` (how many), `remnant`, `cost` (what was paid, as text), `buy_more` (a full sheet only) and, for a remnant, its own `length` and `width`.
- `banding`: each stocked edgebanding's `banding_id`, `name`, `type`, `thickness` (millimeters, as text), `width` and `roll`.
- `library_sheets` and `library_banding`: what the library can add, each with the `library_material_id` an add takes. `library_loaded` false means the library has not been read: say so once.

Say sizes as the read gives them, in the page's unit. Match the row the person means by its material, thickness and size (a remnant by its own size). When two fit, ask which, naming each with its size and count. Never pick one yourself.

### 3. Find the material in the library

To add a sheet or a remnant, call `materials_get_materials_state` with the cut list project's `id`, `type` `"sheet"`, and `search` with the person's words for the material. Keep each row's `id`, `name`, its thickness (`thickness_display`, else `thickness_mm`) and its sheet size (`sheet_size_display`, else `sheet_l_mm` by `sheet_w_mm`).

- **Several rows fit** and differ in thickness, core, faces or manufacturer: ask which, naming them.
- **None fits**: say the library has no such sheet and that stock comes only from the library. Offer to add it to the library first (`set-materials`), then stock it once it is added. Make the offer in one sentence and ask for its size and price only when they say yes; never suggest a size, a price or a thickness of your own (the shop's numbers are theirs). Never stock another board in its place.
- **The row has no thickness**: CabDesign refuses to stock it. Do not stock it yet. Ask for the thickness, then call `materials_update_material` as step 4 says, and stock the sheet after it.
- **A full sheet and the row has no sheet size** (no `sheet_l_mm` and `sheet_w_mm`): CabDesign refuses a full sheet with no sheet size. Do not stock it yet. Ask for the sheet size, then call `materials_update_material` as step 4 says, and stock the sheet after it. A remnant needs no sheet size, since its size is its own.

### 4. Make the change

- **A full sheet**: `cutlist_add_stock` with `id` (the cut list project) and `library_material_id` (the library row's `id`). The row comes in with the library's thickness, sheet size and grain, ready to buy more as the project needs. If that sheet is already stocked, its row is brought up to date from the library instead of being added twice: that is also how a stocked sheet takes a new size or name after it changed in the library. Make several together as one `cabdesign_run_steps` call, one step per material.
- **A remnant**: `cutlist_add_remnant` with `id`, `library_material_id`, `length` and `width`. Write each size as text with its unit on it, the way the person said it (`30 in`, `24 1/2"`, `762 mm`), never a bare number: a bare number is read in the Cut List page's own unit, which cannot be read from here. The length is the side the grain runs along; when the person gave two sizes and did not say, take the first as the length and say so. `qty` only when there is more than one of that size. `cost` only when the person gave a price, their number as text. Make several together as one `cabdesign_run_steps` call, one step per size.
- **How many are on hand, what was paid, or a remnant's size** on a row already stocked: `cutlist_update_stock` with `id`, the row's `stock_id` from the read, and only the fields that change. `qty` is how many are on hand, a whole number of 1 or more; `cost` is what was paid, the person's own number as text; `buy_more` (a full sheet only) is true to let the layout count more sheets to buy and false when none are coming; a remnant's `length` and `width` are text with their unit, as above. A full sheet's own size is the library's and is not changed here. Say each change from what to what, using the row as read. To have none left, offer to remove the row.
- **A library row's own thickness or sheet size, or an edgebanding's thickness or width**: these are the library's, so `cutlist_update_stock` never changes them. Call `materials_update_material` with `material_id` (the library row's `id`) and `fields`: `thickness_mm`, `sheet_w_mm` and `sheet_l_mm` for a sheet, `thickness_mm` and `edgebanding_width_mm` for an edgebanding, each in millimeters (inches times 25.4). Only the numbers the person gave. Say once that the row is the shop's, so every project using it follows. When that sheet is already stocked, call `cutlist_add_stock` for it after the update: its row is brought up to date from the library.
- **A count with a new full sheet** ("I've got 6 sheets of maple ply"): read `cutlist_get_stock` first. When the sheet already has a `stock` row, call `cutlist_update_stock` for it. When it has none, call `cutlist_add_stock` on its own first. The count cannot go with the add: the row has no `stock_id` until it is made. Then take the new row's `stock_id` from the answer (or read `cutlist_get_stock` again), and call `cutlist_update_stock` with it and `qty`.
- **Remove a row**: `cutlist_delete_stock` with `id` and `stock_id`. Send it, and name the row (material, size and how many) in the same reply, with no Yes step. Removing it from the stock leaves the material in the Materials Library.
- **An edgebanding in**: `cutlist_add_banding` with `id` and `library_material_id`, taken from `library_banding` in the read. Its name, type, thickness and width are the library's. When the person's edgebanding is not in `library_banding`, the library does not hold it: offer `set-materials` first, and never add another one in its place.
- **An edgebanding out**: `cutlist_delete_banding` with `id` and `banding_id`, taken from `banding`. Send it, and in the same reply name the edgebanding and say every part in every cut list project that uses it falls back to no edgebanding.

### 5. Say what was made

Say what the answer says was made, in the page's unit.

Check each answer's `status`. On `applied`, say the row as it now reads on the Shop Sheet Stock or Shop Edgebanding tab, from the answer (one `cutlist_get_stock` read when it does not show it). On a refusal, nothing was written: pass on CabDesign's reason in its own words.

The layout does not change by itself: the new stock is used the next time the sheets are laid out.

## Not done from here yet

No tool does these. Say so in one sentence and name the place in CabDesign where the person does it:

- **A sheet typed in by hand**: every row comes from the Materials Library. Add the material to the library first (`set-materials`, or Manage library on the Shop Sheet Stock tab), then stock it here.
- **A full sheet's own grain**: the library's. Change it in that material's drawer on the Materials page.

## Done

One sentence: what was added to or changed in the Shop Sheet Stock or Shop Edgebanding. Offer one next task: lay out the sheets again with the new stock (`cut-list`).
