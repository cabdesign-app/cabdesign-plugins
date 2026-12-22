# Set materials (reference of the `materials` skill)

Formerly the `set-materials` skill; its command /cabdesign:set-materials is now /cabdesign:materials. When to read this file: Set what a CabDesign project is made of: the board for each part (carcass, doors, back, end panels, drawer boxes, drawer bottoms, face frame), the project's edgebanding and which edges get it, which way the grain runs and which cabinets match grain, and a board or a matching edgebanding the library does not have yet, with the manufacturer's swatch picture; or add a supplier's quote or price list (a picture or a PDF) to the shop's material library in one call. Use when the person invokes /set-materials, names a material for the boxes or doors, asks to change the project's material or edgebanding, asks which edges are banded, which way the grain runs or which cabinets match grain, asks to add, correct or picture a board, or hands over a supplier quote, price sheet or material list to add. Also here: copy another project's materials onto this one (`designer_copy_project_materials`).

Other tasks this file names, and where each one is now: `cut-list` is `cut-list`, references/cut-list.md; `import-supplier-pricing` is `materials`, references/import-supplier-pricing.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `designer_copy_project_materials` | `find_tools` with `designer_copy_project_materials`, then `run_change` |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_find_material` | `find_tools` with `designer_find_material`, then `run_read` |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |
| `cabdesign_get_change` | directly (on your list) |
| `designer_set_project_default_material` | `find_tools` with `designer_set_project_default_material`, then `run_add` |
| `designer_assign_all_material` | `find_tools` with `designer_assign_all_material`, then `run_change` |
| `designer_set_project_banding_default` | `find_tools` with `designer_set_project_banding_default`, then `run_add` |
| `designer_set_project_banded_edges` | `find_tools` with `designer_set_project_banded_edges`, then `run_add` |
| `designer_band_all_edges` | `find_tools` with `designer_band_all_edges`, then `run_change` |
| `designer_set_grain_direction` | `find_tools` with `designer_set_grain_direction`, then `run_change` |
| `designer_set_grain_group` | `find_tools` with `designer_set_grain_group`, then `run_add` |
| `designer_add_material` | `find_tools` with `designer_add_material`, then `run_add` |
| `designer_update_material` | `find_tools` with `designer_update_material`, then `run_add` |
| `designer_add_matching_edgebanding` | `find_tools` with `designer_add_matching_edgebanding`, then `run_add` |
| `designer_attach_material_look` | `find_tools` with `designer_attach_material_look`, then `run_add` |
| `materials_add_batch` | `find_tools` with `materials_add_batch`, then `run_add` |
| `materials_add_material` | `find_tools` with `materials_add_material`, then `run_change` |
| `materials_update_material` | `find_tools` with `materials_update_material`, then `run_change` |
| `materials_attach_material_look` | `find_tools` with `materials_attach_material_look`, then `run_change` |
| `materials_add_matching_edgebanding` | `find_tools` with `materials_add_matching_edgebanding`, then `run_add` |
| `cabdesign_run_steps` | directly (on your list) |
| `get_project` | directly (on your list) |
| `designer_set_finishes` | `find_tools` with `designer_set_finishes`, then `run_add` |

Five tasks: put the right board on each part of the project, band the right edges, run the grain the right way, add a board the project needs that the library does not have, and bring a supplier's materials into the shop's library.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `designer_find_material`, `materials_get_materials_state`, `cabdesign_get_change`
- The project's boards: `designer_set_project_default_material`, `designer_assign_all_material`, `designer_copy_project_materials`
- The project's edgebanding: `designer_set_project_banding_default`, `designer_set_project_banded_edges`, `designer_band_all_edges`
- The grain: `designer_set_grain_direction`, `designer_set_grain_group`
- A board for this project: `designer_add_material`, `designer_update_material`, `designer_add_matching_edgebanding`, `designer_attach_material_look`
- The shop's library: `materials_add_batch`, `materials_add_material`, `materials_update_material`, `materials_attach_material_look`

Every Designer tool takes `id`, the saved design's id from `list_projects`.

## House rules

The house rules in SKILL.md apply.

## What CabDesign enforces

- **Cabinet boxes (carcass) and backs are sheet goods.** A hardwood is refused for `carcass` and `back`.
- **Face frames are hardwood.** A sheet good is refused for `faceframe`.
- Doors, drawer fronts, drawer boxes, drawer bottoms and applied end panels take either.
- A refused pick comes back with its reason: tell the person the reason and offer a board that fits.
- Edgebanding, countertops and hardware finishes are not cut stock and are never a part's board.
- A new edgebanding is added with `designer_add_matching_edgebanding`. `designer_add_material` adds only sheet goods and hardwood.
- Solid wood always has a grain, so it can never be set free to turn.

## A change that needs another one's id

Some tool descriptions name `"$step:N"` for a board an earlier step adds. That works only inside CabDesign's own chat, never from here. Make the first change (the new board or edgebanding) on its own. Take the new id from its answer (the step's `ids`) or from `designer_find_material`, and only then make the change that uses it.

## Task: the project's boards

1. Call `designer_get_design_state`. Keep its `materials` (each project material's `id`, name, type, and the parts it is the project's default for in `defaultFor`), its `library_count` and `edgebanding_count` (how many rows the shop's library holds beyond the project; `designer_find_material` finds those rows and their ids), and each cabinet's id, `displayName` and `materials`.
2. Find the board the person named with `designer_find_material`: their words in `words` with no size in them, the size in `thickness` (`"16 mm"` finds a 5/8" board), and the kind in `type`. Matches that differ only in core, faces or manufacturer are different boards: ask which, naming them. When nothing matches, say so, offer the closest it lists, and never use another board without asking first. When neither the project nor the library has it, go to "Task: a board the library does not have".
3. Pick the right tool:
   - **The whole project** ("all the boxes in white melamine", "make the doors walnut"): `designer_set_project_default_material` with `role`, or `roles` for several parts at once. Every cabinet that has no hand-picked board follows it, and so does every cabinet added later. It also takes a `library` id and adds that material to the project. List every part the person named: a part that follows this board and is not listed is set back to the board it was cut from. Its answer names every part the board now sets; read it rather than guess.
   - **When they said all and a cabinet has its own board for that part** (its `materials` in the read): ask once whether to keep that cabinet's board or stamp the new one on it too.
   - **An exception on existing cabinets only** ("just the uppers in a contrasting door"): `designer_assign_all_material` with `role` and `scope` (all, base, wall for the uppers, tall or shelving). It covers cabinets only, never a filler, an end panel or an appliance. Say once that a stamped cabinet stops following the project's material from then on.
4. Make the change and say what the answer's `changes` (or `result`) shows, in the person's unit: the parts now follow the board (one `designer_get_design_state` read when the answer has no `changes` or `result`).

## Task: the project's edgebanding

Find the edgebanding the person named with `designer_find_material` (`type` banding) or in the read's `materials`, then:

- **The edgebanding for the whole project**: `designer_set_project_banding_default` with an edgebanding's id from `materials` or from `designer_find_material`; `""` clears it. A cabinet that has its own keeps it.
- **Which edges get banded, for the whole project**: `designer_set_project_banded_edges` with `parts` and `edges` (each edge key `true` or `false`). Send only the edges the person named; an edge left out keeps what it has. A cabinet that has its own keeps it.

  | The parts | `parts` | Edge keys |
  | --- | --- | --- |
  | Doors and drawer fronts | `front` | top, bottom, left, right |
  | Applied sides and finished ends | `appliedEnd` | front, back, ends |
  | Shelves | `shelf` | front, back, ends |
  | Cabinet box parts | `carcass` | front, back, ends |
  | Drawer and roll-out box sides | `drawerBoxSide` | top, bottom, front, back |
  | Drawer and roll-out box fronts and backs | `drawerBoxFrontBack` | top, bottom |
  | Face frame pieces | `faceFrame` | opening |

  "The top of the drawer box" is `drawerBoxSide` and `drawerBoxFrontBack`, edge `top`. A drawer bottom is never banded. `tape_id` is the edgebanding on those edges: an edgebanding's id, `""` for the project's, `"none"` for a bare edge on purpose; left out, those edges keep their own. When the person names no edgebanding, the one that matches those parts' board is meant: find it with `designer_find_material`. When there is none, offer to add one first (below). Never pick another color, the project's own included, without asking.
- **An exception stamped on existing cabinets**: `designer_band_all_edges` with a `zone` (sides, doors, applied, shelves, drawerbox, exposed or all) and an optional `scope`. An edgebanding id from the read's `materials` bands that zone; `"none"` means a bare edge, only when the person asks for no edgebanding; `""` clears the zone so it follows the project. Say once that a stamped cabinet stops following the project's edgebanding.
- **No edgebanding matches the board**: `designer_add_matching_edgebanding` with `board_id` (the board's id), `kind` (PVC, ABS or Wood Veneer, as the person says it), `thickness_mm` and `width_mm`. Use the person's sizes; when they gave none, use the project's own edgebanding's sizes and say that is your assumption; when neither is known, ask once. Name it the way they name their edgebanding (`name`). It carries no price: never make one up; the person adds it on the Materials page, or gives you the number for `designer_update_material` (`cost_per_roll`). Take its id from the answer and make the change that uses it.
- **`materials_add_matching_edgebanding` is not this tool.** It adds one edgebanding line to a price sheet attached inside CabDesign, for each panel on that sheet. From here no price sheet is attached, so it answers that in the page's words and adds nothing. For the shop's library, send the panels and their matching edgebanding as rows of one `materials_add_batch` ("Task: a supplier's quote into the library"), the price blank unless the person gives one.

Make the change and say what the answer says was set, in the person's unit.

## Task: the grain

- **Which way the grain runs**: `designer_set_grain_direction`, only when the person asks for a direction; it is their choice, never yours. Give `direction` (up, across, deep, length, width, none for free to turn, or default), `part` (left out, the fronts: doors, drawer fronts, end panels and fillers; or all; or one kind such as door or drawer_front), `scope` for one cabinet type, and `apply_to_project` true for the whole project and every cabinet added later. Each kind of part takes only its own two directions plus free to turn: a door up or across, a side up or deep, a top, a bottom or a shelf across or deep. `bank` is for drawer fronts only: the grain runs across and each bank's fronts are cut in order from one panel, top first, so the figure carries on from front to front. The answer names any part left as it was and any part set by hand that kept its own: say so.
- **Grain groups** (the doors and drawer fronts of a group are cut from one sheet so the grain flows across them): `designer_set_grain_group`, one step per cabinet, with `cabinet_id` from the read, `group` (a name the room already has joins that group; a new name makes a new group; `""` takes the cabinet out), and `left_side` or `right_side` true to cut a seen end panel from the same sheet. Make the changes for a whole run together as one `cabdesign_run_steps` call. They take only when the project's Grain Matching is My own labels: when CabDesign answers that it is Automatic or Off, nothing changed, so tell the person to switch it on Project Setup, Grain Matching, then make them again.

Make the change and say what the answer says was set, in the person's unit.

## Task: copy another project's materials

Make this project's boards, edgebanding and countertop the same as another project's: `designer_copy_project_materials` copies them onto this project, each role's old board to the new one. It copies only what the project is made of. Heights, construction and the rest of Project Setup are the `get-started` skill (references/setup-from-earlier.md).

1. Name both projects. The source is the project the person named, by its title as `list_projects` and `get_project` list it (a design's projects come from `get_project`). The target is the project the person is working on, which `project_id` names, unless the person names another one. Two rows that could fit, or none: ask which, naming the real ones.
2. It replaces this project's boards, edgebanding and countertop for every role the source sets, so name that in the same reply that makes the copy.
3. Send `designer_copy_project_materials` with `title` (the source's name), or `design_id` when the source is in another design, and `id` and `project_id` for this design's project. Leave `target_design_id` and `target_title` out for that project; give one only when the person named a different target.
4. Say what the answer says was copied, in the person's unit. A board this shop's library does not have, and a role the source sets no board for, are not copied: name each one. For a board the library lacks, offer "Task: a board the library does not have" (below), and put it on the project once it is there.
5. Check the answer's `changes` (or `result`), or read the project once with `designer_get_design_state`, and say which board each role follows now.

## Task: a board the library does not have

For a board this project needs.

1. Call `designer_find_material` first. When the project or the library has it, use it ("Task: the project's boards"). When it is there with a wrong fact (its name, thickness, core, faces or code), correct it with `designer_update_material`: a second add makes a second row.
2. Read how the person names their boards of that kind (the names `designer_find_material` and `materials_get_materials_state` return), then call `designer_add_material` with:
   - `name` in their style, and `type` sheet or hardwood.
   - `thickness_mm`, the board's own real thickness from the person or the manufacturer, never the thickness of another board in the project. `thickness_nominal` only when it is called another size (an 18 mm board called 3/4"). A board the person says is 18 mm thick is `thickness_mm` 18; `thickness_printed` is for the sizes a manufacturer prints on one board (3/4 and 19), never a replacement for the real thickness the person gave.
   - The manufacturer's or product code in `sku`, never in the name.
   - `finish_sides`, `core_type`, the sheet size and every other fact only when the person or the manufacturer's page gave it. A price only when the person gave it.
   - `color` (#rrggbb) only when you know it. With no color and no picture, the board shows as oak tan until its color is set on the Materials page: say so.
   - For a manufacturer's decor: `swatch_url`, the address of the swatch picture file itself (a JPEG, PNG or WebP at display size, never a web page, a print download or a TIF), with `source_page`, the manufacturer's product page. Leave `color` out then.
3. Say what the answer says was added, and take the new id from it: make the change that puts it on the parts the person named.

- **A correction to a board or edgebanding already in the library**: `designer_update_material` with `material_id` and `fields`, giving only the fields the person corrected, by the names `designer_add_material` takes (an edgebanding's price is `cost_per_roll`). Every project that uses the board follows it, and a new thickness changes the cut sizes of every part cut from it: say so before you send. A price is always the person's own number.
- **A manufacturer's swatch picture for a board or edgebanding already in the library**: `designer_attach_material_look` with `material_id`, `image_url` (the picture file itself), `source_page`, `surface` (tfl for melamine, TFL, laminate or acrylic; veneer; or wood) and `grain` (v, h or none) only when the person or the manufacturer states it. It replaces any look the board has (`has_look` in `designer_find_material`): say so first. CabDesign resizes and stores the picture in the same call.

## Task: a supplier's quote into the library

A whole price list, several quotes, prices that depend on the collection, group or tier, or laminate (HPL) sheets: use `import-supplier-pricing` instead.

1. Call `materials_get_materials_state`. Keep its `unit`, its `naming` (how this person names their own rows, kind by kind, with each one's thickness or width) and its `fields` (where every fact goes).
2. Read the quote yourself: one material per color, and one per version (1-sided and 2-sided, two grades), each with the price exactly as printed. A cell you cannot read is asked about, never guessed. The price sheet tools in CabDesign read only a sheet attached inside CabDesign; from here you read the quote and add the rows.
3. Name each row the way this person names theirs: where the thickness goes and how it is written, how long a name runs, how faces are written (for example 1S or 2S). The manufacturer's or product code goes in `sku`, never in the name. Only when they have no rows of that kind to learn from: thickness first in their unit, then a short product and color, then the faces.
4. Matching edgebanding only when the person asks for it, of the kind, thickness and width they said, with the price left out unless they gave one. It is one more row of the same batch: `materials_add_matching_edgebanding` works only on a price sheet attached inside CabDesign.
5. A manufacturer's swatch picture goes in each row's `look` by the picture file's own address (a JPEG, PNG or WebP file), never a web page's address. CabDesign resizes and stores each picture in the same call.
6. Add everything as ONE `materials_add_batch` with a one-line `summary` and a new `idempotency_key`. The answer gives the rows written, each with its id and its `nearest_rows`: compare each row's name with them, and if a name does not read like theirs, say so and offer to correct it with `materials_update_material`.
7. Say what was added in one sentence, from the rows the answer gives (one `materials_get_materials_state` read when it does not show them).

One material only: `materials_add_material`; its answer gives the row's id and its `nearest_rows` too: compare the name with them, as for a batch. A change to a row already in the library: `materials_update_material` (ask the person before every price change, every time). A picture for a row already in the library: `materials_attach_material_look`.

**Which parts a material may be used for, or a material's own markup or tax**: `materials_update_material` with `roles`, `markup_pct` or `tax_rate_pct` in its `fields`, as that material's drawer does (`references/manage-library.md`). It changes the library row every project using the material follows.

**The finish or paint color the client sees in 3D**: `designer_set_finishes` (`references/finishes.md`). A finish changes no material and no cut.

## Not done from here yet

No tool does these yet. Say so in one sentence and name the place in CabDesign where the person does it:

- **Grain Matching set to Off, My own labels or Automatic**: Project Setup, Grain Matching.
- **A photo from their computer as a material's look**: upload it in that material's drawer on the Materials page.

## Done

One sentence: what now follows which board, which edges are banded, which way the grain runs, or what was added. Offer one next task, usually the cut list (`cut-list`). Say only what the answer says was made; never say what the parts you did not change do.
