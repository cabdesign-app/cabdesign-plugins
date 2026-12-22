# Manage the library (reference of the `materials` skill)

Formerly the `manage-library` skill; its command /cabdesign:manage-library is now /cabdesign:materials. When to read this file: Tidy the shop's material library in CabDesign, each change made at once: delete a material, copy one as the start of a new one like it, delete a manufacturer's swatch picture (a 3D look), save the whole library as a CSV or as a JSON backup file, and add the materials of a JSON backup file back in. For what has no tool yet (Replace everything from a backup, Export XLSX or PDF, a picture uploaded from a file, going back to an earlier version of the library) it says where on the Materials Library page to do it. Use when the person invokes /manage-library, asks to delete, remove, copy or duplicate a material in their library, asks to delete or remove a swatch, picture or look, asks to export, download or back up their materials, or hands over a materials backup file to bring back in. To add a new board, change one or put a board on a project, use set-materials; for a supplier's price list, a spreadsheet or a CSV of new materials, use import-supplier-pricing.

Other tasks this file names, and where each one is now: `import-supplier-pricing` is `materials`, references/import-supplier-pricing.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |
| `cabdesign_get_change` | directly (on your list) |
| `materials_delete_material` | `find_tools` with `materials_delete_material`, then `run_change` |
| `materials_duplicate_material` | `find_tools` with `materials_duplicate_material`, then `run_change` |
| `materials_delete_material_look` | `find_tools` with `materials_delete_material_look`, then `run_change` |
| `materials_export_materials_csv` | `find_tools` with `materials_export_materials_csv`, then `run_add` |
| `materials_export_materials_json` | `find_tools` with `materials_export_materials_json`, then `run_add` |
| `materials_add_materials_from_json` | `find_tools` with `materials_add_materials_from_json`, then `run_change` |
| `materials_update_material` | `find_tools` with `materials_update_material`, then `run_change` |
| `materials_add_material` | `find_tools` with `materials_add_material`, then `run_change` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_set_room_look` | `find_tools` with `designer_set_room_look`, then `run_add` |
| `cabdesign_run_steps` | directly (on your list) |

The shop's material library is one list that every project in the account picks from. From here you can delete a material, copy one, delete a manufacturer's swatch picture, save the library as a file, and add the materials of a backup file. Each one is made at once. The rest is done on the Materials Library page for now, and this skill says exactly where.

## Tools

Call only these CabDesign tools:

- Reading: `materials_get_materials_state`, `cabdesign_get_change`
- Delete or copy a material: `materials_delete_material`, `materials_duplicate_material`
- Delete a swatch picture: `materials_delete_material_look`
- Save the library as a file: `materials_export_materials_csv`, `materials_export_materials_json`
- Add the materials of a backup file: `materials_add_materials_from_json`

`material_id` is a row's `id` from `materials_get_materials_state`, never a project's id.

## House rules

The house rules in SKILL.md apply.

## What CabDesign does

- **The library is shared.** A deleted material leaves the library for every project in the account. A project that used it moves to the next material it has, so that project's cut list and price can change.
- **A copy** keeps every size, price and setting of the original and is named after it with " (copy)" on the end. The original is not touched.
- **A swatch picture** is deleted only when it is one of the shop's own looks (a picture saved for the shop's library, such as a manufacturer's swatch attached from here or on the page). A look from the shared catalog (the page's Browse Manufacturer Looks) is kept for everybody and is never deleted. A deleted look cannot be brought back. The call clears it from every material that uses it, so they draw in their own color.
- **A saved file changes nothing in the library.** The answer gives the file itself: its text when it is short enough (up to 40 KB), or a link to download it, a `url` that works for one hour. Give the person the link; nothing opens on their page. The JSON file is the backup that keeps every field; the CSV opens in a spreadsheet.
- **Adding from a backup** adds only the materials whose name and id are not in the library yet. The rest are skipped, and nothing already in the library changes or goes. Every price in the file goes in exactly as written.
- **A call CabDesign cannot carry out** (an id that is no longer in the library, a board with no swatch of its own to delete, a file that is not a library backup) answers `failed`, with the reason in `error.message`, and nothing is written. Pass the reason on in plain words.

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
| The parts a material may build, or its own markup or tax | `materials_update_material` with `fields` holding `roles`, `markup_pct` or `tax_rate_pct` (below) |
| Add one new material, change one, or give one a new swatch | Use `set-materials`. |
| Add a supplier's price list, a spreadsheet or a CSV of materials | Use `import-supplier-pricing`. |

For a row with no tool yet, say in one sentence that you cannot do it from here yet and where they do it in CabDesign, as the table says, then stop. Send nothing in its place: never delete materials and add a backup to stand in for Replace everything. When it fits, offer once what this skill can do instead (for a backup: add only the materials the library does not have).

### 1b. The parts a material may build, its markup and its tax

`materials_update_material` changes these three the way a material's drawer does, inside its `fields` (`materials_add_material` takes the same names on a new row). The row is the library's, so every project using it follows.

- `roles`: every part this material may build, as the drawer's Roles boxes. A list of carcass, back, applied, drawerbox, drawerbottom, faceframe and door (up to 7). The list you send replaces the roles the row has, so read `materials_get_materials_state` first and send the whole list the person wants. A row takes only the roles its own kind offers: the answer refuses the others in words, so pass that on.
- `markup_pct`: this material's own markup in percent (0 to 1000), used in place of the shop's markup. `tax_rate_pct`: its own tax rate in percent (0 to 100), used in place of the shop's tax rate. The number is the person's own: never one you suggest.
- Say what the answer says changed, from what to what, and that `cabdesign_undo_change` puts it back.

### 1c. Flooring

Flooring is its own kind of material (`type` `flooring`). It dresses a room's floor in the 3D view and nothing else: it is never a cabinet part, never on the cut list, never priced and never on the buy list. Add the shop's own floor with `materials_add_material` (`type` `flooring`, a name) and give it its swatch picture with `swatch_url`. The starter floors are in the catalog, so the shop does not need to add them to pick one for a room. In the Designer, the Room Look menu's Floor opens the floor picker, and Add Your Own Flooring there takes a picture, a name and the width of floor it shows. Setting a room's floor is the `design-room` skill (`designer_set_room_look` `floor`).

### 2. Find the material

For a delete, a copy or a swatch picture, call `materials_get_materials_state` and find the row the person named by its `name`, its `type` and its `thickness_display`. When the answer says more rows are left than it lists, call it again with `search` set to the words the person used. Two rows that could fit, or none: ask which, naming the real rows with their thickness. Never guess an id.

When the person names a group ("all the old melamine"), list the rows that match by name and thickness and ask them to confirm that list before you send anything. Each material is then its own step of one `cabdesign_run_steps` call, with a new `idempotency_key`.

### 3. Make the change

A copy or a file is made as soon as the person has named it. A delete is made the moment you call it, with no Yes step: send it, and name what it removed in the same reply.

- **Delete a material:** `materials_delete_material` with its `material_id`. Name it as the library does and say that every project that used it moves to the next material it has. If they have no backup, offer once to save one first (`materials_export_materials_json`); never hold the delete for it.
- **Copy a material:** `materials_duplicate_material` with its `material_id`. Say the copy will be named the original's name with " (copy)" on the end, with the same sizes and price. When the person wants the copy to differ (a new name, thickness, price or finish), make the copy alone. Take the copy's id from the answer (or read it by its name), and make the change with `set-materials`. A size or a price for the copy is always the person's own number.
- **Delete a swatch picture:** `materials_delete_material_look` with the `material_id` of a material that wears it. Add `side: "back"` only when the person means the picture on the back of a one-sided board. Leave `clear_from_materials` out, so the call clears the picture from every material that uses it. Send it, and say in the same reply that the picture cannot be brought back, that those materials now draw in their own color and that the material itself stays in the library.
- **Save the library as a file:** `materials_export_materials_json` for a backup, `materials_export_materials_csv` for a spreadsheet. Each takes nothing. When the person only says "export" or "download", ask once which one. Give the person the answer's link to the file, or its text.
- A backup or an export is said in the reply as a file that changes nothing in the library (the library is exactly as it was).
- **Add the materials of a backup file:** the person pastes the file, attaches it or points you to it. Read it and check it is the library's own backup: JSON with a `"materials"` list (the page's Export JSON writes `"format": "materials-library-export"`). A CSV, a spreadsheet or a supplier's price list is not one: use `import-supplier-pricing` instead. Send `materials_add_materials_from_json` with `json_text` set to the whole file text exactly as they gave it. Never write, fix, trim or reorder any of it yourself. Say how many materials the file holds, that one whose name or id is already in the library is skipped, and that every price goes in as written.

Then say what the answer says was made.

### 4. Read it back

Read each answer's `status`.

- `applied`: a delete, a copy or an added backup: say in one sentence what the library holds now, from the answer's rows (the copy by its name, how many materials were added), with one `materials_get_materials_state` read when the answer does not show it. A swatch picture: say it is gone, and that the materials that wore it now draw in their own color. A saved file: give the link, or the text.
- `failed`: nothing was written. Say what stopped and why, from `error.message`, and give one next action.

## Done

One sentence: what happened to the material, the picture or the file, by its name as CabDesign reads it. Offer one next task: after a copy, change what differs (`set-materials`); after a delete, put another board on a project that used it (`set-materials`).
