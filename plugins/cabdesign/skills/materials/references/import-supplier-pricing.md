# Import supplier pricing (reference of the `materials` skill)

Formerly the `import-supplier-pricing` skill; its command /cabdesign:import-supplier-pricing is now /cabdesign:materials. When to read this file: Turn any supplier's price list or quote (a PDF, a picture, a spreadsheet or an email's text, from any manufacturer, priced by collection, group, series or tier) into materials in the shop's CabDesign library: one row per product, thickness, faces, core and edgebanding width, each with its printed price, named the way this person names their own rows, checked against the library for duplicates, with the manufacturer's swatch found by its code, and laminate (HPL) sheets kept out of cut stock. Use when the person invokes /import-supplier-pricing, hands over a whole price list or several quotes, says prices depend on the collection or group, or asks to load TFL, melamine, HPL or edgebanding pricing. For one or two boards, or for a project's materials, use set-materials.

Other tasks this file names, and where each one is now: `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |
| `cabdesign_get_change` | directly (on your list) |
| `materials_add_batch` | `find_tools` with `materials_add_batch`, then `run_add` |
| `materials_add_materials_from_csv` | `find_tools` with `materials_add_materials_from_csv`, then `run_change` |
| `materials_update_material` | `find_tools` with `materials_update_material`, then `run_change` |
| `materials_attach_material_look` | `find_tools` with `materials_attach_material_look`, then `run_change` |
| `materials_set_price_sheet_lines` | `find_tools` with `materials_set_price_sheet_lines`, then `run_add` |
| `materials_add_matching_edgebanding` | `find_tools` with `materials_add_matching_edgebanding`, then `run_add` |
| `materials_add_materials_from_price_sheet` | `find_tools` with `materials_add_materials_from_price_sheet`, then `run_change` |

Bring a supplier's whole price list into the shop's material library, every product at its own printed price, each batch made in CabDesign at once. Every price, code and size comes from the sheet or from the person. Nothing here assumes a manufacturer, a supplier or a tier layout: read the sheet you were given.

## Tools

Call only these CabDesign tools:

- Reading: `materials_get_materials_state`, `cabdesign_get_change`
- Changing: `materials_add_batch`, `materials_add_materials_from_csv`, `materials_update_material`, `materials_attach_material_look`

## House rules

The house rules in SKILL.md apply.

## What CabDesign enforces

- A material's `type` decides which parts it can build. A `sheet` can be a cabinet box, a back, a door or a drawer part. Edgebanding (`banding`), a `countertop` and a `hardware` finish are never a part's board.
- A price goes in only as the sheet prints it, and you ask the person before you change a price.
- The price sheet tools inside CabDesign read only a sheet attached inside CabDesign. From here you read the sheet yourself and add the rows.
- Three tools act on a price sheet that is open in CabDesign: `materials_set_price_sheet_lines` (the name, SKU and thickness a line goes into the library with), `materials_add_matching_edgebanding` (a matching edgebanding line for each panel) and `materials_add_materials_from_price_sheet` (adds the sheet's ready lines). Over this connection no price sheet is attached, so each answers that in the page's words and changes nothing. Do not call them to get a sheet into the library: you read the sheet yourself and send its rows as one `materials_add_batch`, each row named as the person's own rows are named (the `naming` of `materials_get_materials_state`), never with the thickness in the name, a supplier's item number in `sku`.

## Steps

### 1. Read the library first

Call `materials_get_materials_state`. Keep its `unit`, its `naming` (how this person names their rows, kind by kind), its `fields` (where each fact goes) and every row, which you need for the duplicate check. Read the `type` values that `materials_add_batch` accepts, and the number of rows one batch takes.

### 2. Read the sheet

- Read every page and every tab. If a price grid's columns run together as text, read that page as a picture. Copy each cell exactly as printed.
- For each source, note who sells it (`supplier`), who makes it (`manufacturer`), the quote number or file name (`quote_ref`), and the date printed or given (`quote_date`, YYYY-MM-DD). Note also any line such as "prices subject to change".
- If you cannot read a cell, ask about it. Never guess.

### 3. Work out the rows

- **Tiered pricing.** Many lists group products under a collection, group, series or tier, then print one price grid per tier, with a price for each thickness, size, faces and edgebanding width. Join the two parts: each product gets one row for every format its own tier is priced in. Never take a price from another tier's column.
- **One row per version.** Each thickness, each face option (1-sided or 2-sided, G1S or G2S), each core and each edgebanding width is its own row with its own price.
- **Price as printed.** Use the per-sheet price for a sheet and the per-roll price for edgebanding. If the list prints only a per-square-foot or per-foot price, ask whether to leave the price blank. Never multiply it out yourself.
- **Blank stays blank.** A blank cell, "call" or "special order" with no figure gets no price. The `note` says what is missing.
- If the list does not say which product comes in which format, ask once whether to add every format of its tier or only the ones they buy.
- Before you add anything, ask one grouped set of questions for the facts the sheet leaves out: actual thickness, core, faces, edgebanding material. Say how many rows you will add, by manufacturer and kind, and how many have a price.

### 4. Name the rows their way

- Follow `naming`: where the thickness goes and how it is written, how long a name runs, and how faces are written (for example 1S or 2S). If they have no rows of that kind yet, write the thickness first in their unit, then a short manufacturer, product and color, then the faces.
- The manufacturer's or product code goes in `sku`, never in the name.
- If one product comes in more than one core, the name says which core (for example, Plywood Core). The `core_type` and `core_name` fields carry it too, but only when the sheet or the person names the core.
- A 1-sided board's back (a phenolic or melamine backer, kraft, raw) is a fact about the board. Put it where `fields` says it goes, or in the `note`. Never put it in the name.
- Use the thickness printed on the line, never a rounded size.

### 5. Laminate sheets are not cut stock

- HPL, a bare laminate sheet, a veneer sheet and any facing under about 3 mm with no core are glued onto a core (MDF, particleboard or plywood). Nobody cuts a cabinet part from one alone. **Never send one as a `sheet`**: CabDesign would offer it for cabinet boxes.
- If the `type` list offers a laminate kind, use it. If it does not, say CabDesign has no laminate kind yet and offer two choices. Either hold those lines (list them in your reply), or add them as `countertop`, which keeps them out of every part, with the thickness set and the printed price and sheet size in the `note` (a countertop row keeps no sheet price). Let the person choose.
- A panel the laminate is already pressed onto (TFL, melamine, laminate on MDF or plywood) is a `sheet`, and so is a solid compact laminate.

### 6. Swatches, found by code

- With your own web tools, find each product on its **manufacturer's own site** by its code. Use a picture only when the page names that same code. Never use a near match by color name.
- Put the picture file's own address (a JPEG, PNG or WebP) in the row's `look.image_url`, with the page in `look.source_page`. Every row of the same product shares that picture: each thickness, its edgebanding and its laminate. CabDesign resizes and stores the picture in the same call.
- If you find no swatch, leave `look` out and list the product. A picture for a row already in the library goes through `materials_attach_material_look`.

### 7. Duplicates

Check each row against the library. A row is a duplicate when it has the same name, the same `sku`, or the same manufacturer, product, thickness, faces and core under another name. Leave each duplicate out of the batch and name it. Ask whether their row should take the new price. If yes, use `materials_update_material` (they have just said yes to that price).

### 8. Add in batches, smallest first

- One `materials_add_batch` per manufacturer or per kind. Each gets a one-line `summary` naming the supplier and the quote, a new `idempotency_key`, and holds no more rows than a batch takes. Each row carries a `ref`, its `type`, its `thickness_mm` (always), its sizes in millimeters, its `sku`, `manufacturer`, `supplier`, `quote_ref`, `quote_date`, its price as printed, and a `note` with the tier, the size as printed and anything still missing.
- Add the smallest batch first. The answer gives each row written, with its id and its `nearest_rows`: compare each name with them, correct a name that does not read like theirs with `materials_update_material`, then add the rest the same way, each batch with its own new key.
- If the person hands you a CSV already in CabDesign's own Export CSV columns, send its text unchanged with `materials_add_materials_from_csv`.

### 9. Read it back

After the last batch answers `applied`, call `materials_get_materials_state` once. Check that the counts match what you sent. Say in one sentence what was added, what is waiting on a price, and which swatches are missing.

## Done

Offer one next task, usually putting the new boards on a project (`set-materials`).
