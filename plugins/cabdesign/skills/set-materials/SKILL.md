---
name: set-materials
description: "Set the materials of a CabDesign job by part (carcass, doors, back, end panels, drawer boxes, face frame) and its edgebanding, or add a supplier's quote or price list (a picture or a PDF) to the shop's material library as one request, with matching edgebanding and the maker's swatch pictures. Use when the person invokes /set-materials, names a material for the boxes or doors, asks to change the job's material or edgebanding, or hands over a supplier quote, price sheet or material list to add."
---

# Set materials

Two jobs: put the right board on each part of the job, and bring a supplier's materials into the shop's library.

## Tools

Call only these CabDesign tools:

- Reading: `designer_get_design_state`, `materials_get_materials_state`, `cabdesign_proposal_status`
- The job's materials: `designer_set_project_default_material`, `designer_assign_all_material`, `designer_set_project_banding_default`, `designer_band_all_edges`, `designer_set_grain_direction`
- The shop's library: `materials_propose_batch`, `materials_add_material`, `materials_update_material`, `materials_attach_material_look`

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What CabDesign enforces

- **Cabinet boxes (carcass) and backs are sheet goods.** A hardwood is refused for `carcass` and `back`.
- **Face frames are hardwood.** A sheet good is refused for `faceframe`.
- Doors, drawer fronts, drawer boxes, drawer bottoms and applied end panels take either.
- A refused pick comes back with its reason: tell the person the reason and offer a board that fits.
- Edgebanding, countertops and hardware finishes are not cut stock and are never a part's board.

## Job: the job's materials

1. Call `designer_get_design_state`. Its `materials` list gives each project material's `id`, name and type, and which parts it is already the job's default for (`defaultFor`). Its `library` lists the shop's materials beyond the project.
2. Match the person's words to a real material by name. Two that could fit, or none: ask which, naming the real ones. Never guess an id.
3. Pick the right tool:
   - **The whole job** ("all the boxes in white melamine", "make the doors walnut"): `designer_set_project_default_material` with `role`, or `roles` for several parts at once. Every cabinet that has no hand-picked board follows it, and so does every cabinet added later. It also takes a `library` id and adds that material to the project. Its answer names every part the board now sets; read it rather than guess.
   - **An exception on existing cabinets only** ("just the uppers in a contrasting door"): `designer_assign_all_material` with `role` and `scope`. Say once that a stamped cabinet stops following the job's material from then on.
   - **The job's edgebanding**: `designer_set_project_banding_default` with an edgebanding id; `""` clears it.
   - **Edgebanding stamped on existing cabinets**: `designer_band_all_edges` with a `zone`. An id bands that zone; `"none"` means a bare edge the person asked for on purpose; `""` clears the zone so it follows the job. Use `"none"` only when the person asks for no edgebanding.
   - **Grain direction** is the designer's choice: `designer_set_grain_direction` only when the person asks for a direction, with the parts and scope they named.
4. Send the request, say "waiting for your Yes in CabDesign" on the Designer, and end the turn. When they say they answered, `cabdesign_proposal_status` once, then `designer_get_design_state` to confirm the parts now follow the board.

## Job: a supplier's quote into the library

A whole price list, several quotes, prices that depend on the collection, group or tier, or laminate (HPL) sheets: use `import-supplier-pricing` instead.

1. Call `materials_get_materials_state`. Keep its `unit`, its `naming` (how this person names their own rows, kind by kind, with each one's thickness or width) and its `fields` (where every fact goes).
2. Read the quote yourself: one material per color, and one per version (1-sided and 2-sided, two grades), each with the price exactly as printed. A cell you cannot read is asked about, never guessed. The price sheet tools in CabDesign read only a sheet attached inside CabDesign; from here you read the quote and send the rows.
3. Name each row the way this person names theirs: where the thickness goes and how it is written, how long a name runs, how faces are written (for example 1S or 2S). The maker's or product code goes in `sku`, never in the name. Only when they have no rows of that kind to learn from: thickness first in their unit, then a short product and color, then the faces.
4. Matching edgebanding only when the person asks for it, of the kind, thickness and width they said, with the price left out unless they gave one.
5. A maker's swatch picture goes in each row's `look` by the picture file's own address (a JPEG, PNG or WebP file), never a web page's address.
6. Send everything as ONE `materials_propose_batch` with a one-line `summary`. Compare each row's name with its `nearest_rows` in the answer; if a name does not read like theirs, say so before they answer.
7. Say "waiting for your Yes in CabDesign" on the Materials page. When they say they answered: `cabdesign_proposal_status` once, then `materials_get_materials_state` to read the new rows back, and say what was added in one sentence.

One material only: `materials_add_material`. A change to a row already in the library: `materials_update_material` (every price change asks the person, every time). A picture for a row already in the library: `materials_attach_material_look`.

## Done

One sentence: what now follows which board, or what was added. Offer one next job, usually the cut list (`cut-list`).
