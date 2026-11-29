---
name: manage-library
description: "Tidy the shop's material library in CabDesign, each as a request the person approves on the Materials Library page: delete a material, copy one as the start of a new one like it, delete a maker's swatch picture (a 3D look), save the whole library to their computer as a CSV or as a JSON backup file, and add the materials of a JSON backup file back in. For what has no tool yet (Replace everything from a backup, Export XLSX or PDF, a picture uploaded from a file, going back to an earlier version of the library) it says where on the Materials Library page to do it. Use when the person invokes /manage-library, asks to delete, remove, copy or duplicate a material in their library, asks to delete or remove a swatch, picture or look, asks to export, download or back up their materials, or hands over a materials backup file to bring back in. To add a new board, change one or put a board on a job, use set-materials; for a supplier's price list, a spreadsheet or a CSV of new materials, use import-supplier-pricing."
---

# Manage the library

The shop's material library is one list that every project in the account picks from. From here you can delete a material, copy one, delete a maker's swatch picture, save the library as a file, and add the materials of a backup file. Each one is a request the person answers on the Materials Library page in CabDesign. The rest is done on that page for now, and this skill says exactly where.

## Tools

Call only these CabDesign tools:

- Reading: `materials_get_materials_state`, `cabdesign_proposal_status`
- Delete or copy a material: `materials_delete_material`, `materials_duplicate_material`
- Delete a swatch picture: `materials_delete_material_look`
- Save the library as a file: `materials_export_materials_csv`, `materials_export_materials_json`
- Add the materials of a backup file: `materials_add_materials_from_json`

`material_id` is a row's `id` from `materials_get_materials_state`, never a project's id.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What CabDesign does

- **The library is shared.** A deleted material leaves the library for every project in the account. A project that used it moves to the next material it has, so that project's cut list and price can change.
- **A copy** keeps every size, price and setting of the original and is named after it with " (copy)" on the end. The original is not touched.
- **A swatch picture** is deleted only when it is one of the shop's own looks (a picture saved for the shop's library, such as a maker's swatch attached from here or on the page). A look from the shared catalog (the page's Browse Maker Looks) is kept for everybody and is never deleted. A deleted look cannot be brought back. The request's card names every material that uses the look, and the Yes clears it from them, so they draw in their own color.
- **A saved file changes nothing in the library.** It is saved on the computer where the person clicks Yes, where that browser saves downloads, the same as the page's Export buttons. You never see the file. The JSON file is the backup that keeps every field; the CSV opens in a spreadsheet.
- **Adding from a backup** adds only the materials whose name and id are not in the library yet. The rest are skipped, and nothing already in the library changes or goes. Every price in the file goes in exactly as written.
- **A request CabDesign cannot carry out** (an id that is no longer in the library, a board with no swatch of its own to delete, a file that is not a library backup) comes back from `cabdesign_proposal_status` as `failed`, with the reason in `outcome`. Pass the reason on in plain words.

## Steps

### 1. Check that a tool does it

| The person asks to | Do it with |
| --- | --- |
| Delete a material | `materials_delete_material` |
| Copy a material | `materials_duplicate_material` |
| Delete a material's swatch picture (its 3D look) | `materials_delete_material_look` |
| Save the library as a spreadsheet file | `materials_export_materials_csv` |
| Back up the library to a file | `materials_export_materials_json` |
| Add the materials of a backup file | `materials_add_materials_from_json` |
| Replace the whole library with a backup file | No tool yet. On the Materials Library page: **Import**, **Import JSON**, pick the file, then **Replace everything**. It deletes every material that is not in the file. |
| Save the library as an Excel or PDF file | No tool yet. On the Materials Library page: **More**, then **Export XLSX** or **Export PDF**. |
| Take off a picture they uploaded from their computer | No tool yet. Open that material's drawer on the Materials Library page and click **Clear** beside **Picture**. |
| Go back to an earlier version of the library | No tool yet. On the Materials Library page: **More**, then **Versions**. |
| Add one new material, change one, or give one a new swatch | Use `set-materials`. |
| Add a supplier's price list, a spreadsheet or a CSV of materials | Use `import-supplier-pricing`. |

For a row with no tool yet, say in one sentence that you cannot do it from here yet and where they do it in CabDesign, as the table says, then stop. Send nothing in its place: never delete materials and add a backup to stand in for Replace everything. When it fits, offer once what this skill can do instead (for a backup: add only the materials the library does not have).

### 2. Find the material

For a delete, a copy or a swatch picture, call `materials_get_materials_state` and find the row the person named by its `name`, its `type` and its `thickness_display`. When the answer says more rows are left than it lists, call it again with `search` set to the words the person used. Two rows that could fit, or none: ask which, naming the real rows with their thickness. Never guess an id.

When the person names a group ("all the old melamine"), list the rows that match by name and thickness and ask them to confirm that list before you send anything. Each material is then its own request.

### 3. Send the request

When the person named the material, send it without asking first: their Yes in CabDesign is the check.

- **Delete a material:** `materials_delete_material` with its `material_id`. In the same reply, name it as the library does and say that every project that used it moves to the next material it has. If they have no backup, offer once to save one first (`materials_export_materials_json`); never hold the delete for it.
- **Copy a material:** `materials_duplicate_material` with its `material_id`. Say the copy will be named the original's name with " (copy)" on the end, with the same sizes and price. When the person wants the copy to differ (a new name, thickness, price or finish), send the copy alone and end the turn. After their Yes, take the copy's id from `outcome` (or read it by its name), and make the change with `set-materials`. A size or a price for the copy is always the person's own number.
- **Delete a swatch picture:** `materials_delete_material_look` with the `material_id` of a material that wears it. Add `side: "back"` only when the person means the picture on the back of a one-sided board. Leave `clear_from_materials` out, so the Yes clears the picture from every material that uses it. In the same reply, say the picture cannot be brought back and that those materials will draw in their own color.
- **Save the library as a file:** `materials_export_materials_json` for a backup, `materials_export_materials_csv` for a spreadsheet. Each takes nothing. When the person only says "export" or "download", ask once which one. Say the file is saved on the computer where they click Yes.
- **Add the materials of a backup file:** the person pastes the file, attaches it or points you to it. Read it and check it is the library's own backup: JSON with a `"materials"` list (the page's Export JSON writes `"format": "materials-library-export"`). A CSV, a spreadsheet or a supplier's price list is not one: use `import-supplier-pricing` instead. Send `materials_add_materials_from_json` with `json_text` set to the whole file text exactly as they gave it. Never write, fix, trim or reorder any of it yourself. Say how many materials the file holds, that one whose name or id is already in the library is skipped, and that every price goes in as written.

Then say "waiting for your Yes in CabDesign" on the Materials Library page, give the `approve_url` the answer carries when there is one, and end the turn.

### 4. Read it back

When they say they answered, call `cabdesign_proposal_status` once for each `proposal_id`.

- `applied`: a delete, a copy or an added backup: call `materials_get_materials_state` once and say in one sentence what the library holds now (the copy by its name, how many materials were added). A swatch picture: say it is gone, and that the materials its card named now draw in their own color. A saved file: say it went to the computer where they clicked Yes.
- `declined`: nothing changed. Ask what to change.
- `failed`: say what stopped and why, from `outcome`, and give one next action.
- `waiting`: still waiting for their Yes in CabDesign, and nothing has changed.

## Done

One sentence: what happened to the material, the picture or the file, by its name as CabDesign reads it. Offer one next job: after a copy, change what differs (`set-materials`); after a delete, put another board on a job that used it (`set-materials`).
