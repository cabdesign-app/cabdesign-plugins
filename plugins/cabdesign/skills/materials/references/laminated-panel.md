# Laminated panels (reference of the `materials` skill)

Formerly the `laminated-panel` skill; its command /cabdesign:laminated-panel is now /cabdesign:materials. When to read this file: Laminated panels in CabDesign: a face (an HPL, laminate or wood veneer sheet), a core and a back made into one sheet the shop presses itself or buys pressed. From here: add the face sheets and the core boards the Laminated Panel Builder picks from, save a panel whose finished thickness and price the person already has, and glue two to four boards into a thicker finished end, top or bottom on one cabinet, each made in CabDesign at once. Building the panel from its layers, with its thickness and price worked out, is done on the Laminated Panel Builder page, and this skill says exactly how. Use when the person invokes /laminated-panel, asks to build, make, price or save a laminated panel, asks what HPL or veneer on a core costs a sheet, asks to add an HPL, laminate or veneer sheet to use as a face, asks to recalculate or change a saved panel, or asks for a thick end panel glued up from two or more boards. To put a panel on a project's parts use set-materials; for a whole HPL price list use import-supplier-pricing.

Other tasks this file names, and where each one is now: `import-supplier-pricing` is `materials`, references/import-supplier-pricing.md; `set-materials` is `materials`, references/set-materials.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |
| `designer_get_design_state` | directly (on your list) |
| `cabdesign_get_change` | directly (on your list) |
| `materials_add_material` | `find_tools` with `materials_add_material`, then `run_change` |
| `materials_add_batch` | `find_tools` with `materials_add_batch`, then `run_add` |
| `materials_update_material` | `find_tools` with `materials_update_material`, then `run_change` |
| `designer_set_applied_panels` | `find_tools` with `designer_set_applied_panels`, then `run_add` |
| `materials_build_laminated_panel` | `find_tools` with `materials_build_laminated_panel`, then `run_change` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_find_material` | `find_tools` with `designer_find_material`, then `run_read` |

A laminated panel is one sheet made of three layers: Side A (the face), a core, and Side B (the back). The shop's Laminated Panel Builder in CabDesign builds it from the shop's own library, works out its thickness and its price, and saves it to the library as a sheet. No tool builds the panel from here yet. From here you can get the library ready for the builder, save a panel whose numbers the person already has, and glue boards into a thicker finished end on one cabinet.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `materials_get_materials_state`, `designer_get_design_state`, `cabdesign_get_change`
- A face sheet, a core board or a finished panel for the library: `materials_add_material`, or several together as `materials_add_batch`
- A library row's type changed, for example a sheet to a Laminate or Veneer Sheet: `materials_update_material`
- A finished end, top or bottom glued up from layers on one cabinet: `designer_set_applied_panels`

`designer_set_applied_panels` takes `id`, the saved design's id from `list_projects`, and `cabinet_id`, the cabinet's `id` from `designer_get_design_state`.

## House rules

The house rules in SKILL.md apply.

## What CabDesign does

- **The builder's numbers are its own.** The Laminated Panel Builder adds up the layers' thicknesses, and a supplier's printed thickness typed in its **Override** box wins. It prices each layer by the share of that layer's sheet the panel uses, then adds **Glue**, **Labor** and up to six **Added Costs**, each a flat cost per finished sheet. A layer with no price makes the panel **Not priced** and names that layer; it is never priced as free.
- **Never add it up yourself.** Never add up a panel's thickness, work out a layer's share of a sheet, or total a panel's price, glue and labor included. Those numbers come from the builder or from the person. You may repeat a layer's own price and size as `materials_get_materials_state` gives them.
- **A face sheet is never cut stock.** An HPL, a bare laminate or a wood veneer sheet is type `laminate`, which the Materials Library calls **Laminate or Veneer Sheet**. It goes on no part of a cabinet: it is glued onto a core. Never add one as a `sheet`. A board that comes with the face already pressed on (TFL, melamine, HPL on MDF) is a `sheet`.
- **What the builder offers.** Side A and Side B are picked only from `laminate` rows. The core is picked only from plain `sheet` rows. Side B can also be **None** (the builder warns that an unbalanced panel can warp) or **Same Sheet as Side A**. A laminated panel is never a layer of another panel.
- **Each layer needs its thickness and its sheet size** on its own row. Without them the builder stops and says to fix that row. A layer with no price lets the panel save as Not priced.
- **Saved means frozen.** **Save to Materials** saves the panel as an ordinary sheet with the price and thickness of that moment. When a layer's price changes later, the panel's drawer on the Materials Library page shows **Layer Prices Changed** and a **Recalculate** button. A panel saved from here with the person's own numbers has no layers, so it never shows either.
- **A panel reads as a sheet from here.** `materials_get_materials_state` lists a saved panel like any other sheet, with its price and thickness. Its layers are not read from here.
- **Glued boards on one cabinet are not a material.** `designer_set_applied_panels` glues 2 or more boards into one finished end, top or bottom of that cabinet (a stack that leaves the box no clear inside is refused). The boards are cut as that cabinet's parts, and nothing is added to the library.

## Steps

### 1. Pick the task

| The person asks to | Do it with |
| --- | --- |
| Build or make a laminated panel from a face, a core and a back, or what one costs a sheet | Step 5, `materials_build_laminated_panel`. Read the library (step 2) so you can name the layers they have, and add any layer that is missing first. |
| Add an HPL, laminate or wood veneer sheet to use as a face | Step 3, `materials_add_material` with `type` `laminate` |
| Add a core board the library does not have | Step 3, `materials_add_material` with `type` `sheet` |
| Save a panel they buy already pressed, or whose finished thickness and price they already have | Step 4, `materials_add_material` with `type` `sheet` |
| A thicker finished end, top or bottom on a cabinet, glued up from two or more boards | Step 6, `designer_set_applied_panels` |
| Recalculate a saved panel, change its layers, its pieces, its glue, labor or added costs, or its Override | No tool yet: "Not done from here yet" below says where |
| Put a panel on a project's doors, end panels or boxes | Use `set-materials`. |
| Correct the price, thickness, size or name of a row already in the library | Use `set-materials`. |
| Add a whole HPL or veneer price list | Use `import-supplier-pricing`. |

### 2. Read the library

Call `materials_get_materials_state`. Keep its `unit`, its `naming` (how this person names their rows, kind by kind) and its rows. Find each layer the person named by its `name`, its `type` and its `thickness_display`: the face among the `laminate` rows, the core among the `sheet` rows. When the answer says more rows are left than it lists, call it again with `search` set to the person's words.

- A row that is there is used, never added again.
- Two rows that could fit: ask which, naming them with their thickness.
- An HPL or veneer the person has as a `sheet` row: say the builder offers only Laminate or Veneer Sheet rows as a face, and offer to change its type: `materials_update_material` with `material_id` (the row's `id` from the read) and `fields` `type` `laminate`. Say once that the row is the shop's, so every project using it follows. Then say its type now, from the answer (one `materials_get_materials_state` read when it does not show it).

### 3. Add a layer the builder needs

Call `materials_add_material`, named the way the person names their rows of that kind (`naming`). The manufacturer's decor code goes in `decor_code` and the supplier's item number in `sku`, never in the name.

- **A face**: `type` `laminate`, `thickness_mm` the sheet's own thickness, and its sheet size in `sheet_w_mm` and `sheet_l_mm`. Add `cost_per_sheet`, `manufacturer`, `supplier` and `color` only when the person gave them, and a manufacturer's swatch in `swatch_url` only when you have the picture file itself, with `source_page`. `finish_sides`, `core_type`, `thickness_nominal` and `back_face` are for sheet goods only: leave them out of a face.
- **A core**: `type` `sheet`, `thickness_mm` the board's real thickness (`thickness_nominal` only when it is called another size), `core_type`, the sheet size, and a price only when the person gave it.
- When nobody gave the thickness or the sheet size, ask once before you send: the builder cannot use a layer without them. When nobody gave a price, send it without one and say the panel will read Not priced until the price is filled in on the Materials Library page.
- Several missing layers: add them together as one `materials_add_batch`, with a new `idempotency_key`.

Say what the answer says was added, by the name the library gives it. Then send them to the builder (step 5).

### 4. Save a panel whose numbers the person has

For a panel the shop buys already pressed, or one whose finished thickness and price per sheet the person gives (a supplier's quote, or the builder's result they read out):

1. Call `materials_add_material` with `type` `sheet`, `thickness_mm` the finished thickness they gave, the sheet size, `cost_per_sheet` their price, `core_type` the core, `finish_sides` (`one` or `both`), and `back_face` for a one-sided panel with a backer (its kind as they said it). Add `supplier`, `quote_ref` and `quote_date` when they gave them.
2. A missing finished thickness or price is never worked out from the layers. Ask for it once, or offer the builder, which adds the layers up.
3. Say once that it is saved as a plain sheet with no layers, so it never shows Layer Prices Changed or Recalculate; a panel made on the builder does.
4. Say what the answer says was added, by the name the library gives it.

### 5. Build the panel

Call `materials_build_laminated_panel` with `face_material_id` (a laminate or veneer sheet), `core_material_id` (a sheet) and `back_material_id` (left out for one good side), each an id from `materials_get_materials_state`, and `name` only when the person gave one. It saves the panel as a new sheet in the library, with the thickness and the price the Builder works out from the three rows' sizes and prices: say them as the answer gives them, never add them up yourself. A layer with no price leaves the panel Not priced: say so and name the layer. `cabdesign_undo_change` removes the row. The Builder's other choices (a Panel Size or a piece instead of a whole sheet, glue, labor, added costs, Override) are set on the page; when the person wants one, give these steps in CabDesign, naming the layers by the names their library gives them:

1. In the left menu, under **Tools**, open **Laminated Panel Builder**. It also opens from the Materials Library page (**Import**, then **Build A Laminated Panel**), or from a face's or a core's drawer (**Use in a Laminated Panel**).
2. Pick **Side A (Face)**, the **Core** and **Side B (Back)**. Side B can be **Same Sheet as Side A** or **None**.
3. For each layer, pick what it uses: **Whole Sheet**, **Panel Size** or **A Piece** (with its Piece Width and Piece Length).
4. Type **Glue**, **Labor** and any **Added Costs**. When someone else presses it, type what they charge in **Labor** and tick **Someone else presses it**. Type the supplier's thickness in **Override** only when they have one.
5. Read **How the Price Adds Up** and the **Result**, check the **Name**, then press **Save to Materials**.

The builder is in CabDesign, not StackDesign. After they save, offer to put the new panel on the project's parts (`set-materials`).

### 6. A finished end glued up from layers on one cabinet

1. Call `list_projects` for the design's `id`, then `designer_get_design_state`. Find the cabinet by its `displayName` or tag, and keep its `id`, its `applied_panels` and the `materials` ids (a library board's id comes from `designer_find_material`).
2. "Subside panel" means two things in CabDesign: a finished panel on the outside of the box, or the Subside Panel, the hidden inner side under one. When the person's words could mean either, ask which before you send anything.
3. Call `designer_set_applied_panels` with `faces`, each side the person named (`left`, `right`, `top`, `bottom`) with `on` true and `layers` 2 or more.
   - The first layer is the face, cut from the project's applied panel material. The others are cut from `core_material_id` (a sheet good or a hardwood id from the read's `materials` or `designer_find_material`); left out, they are cut from the face material. To make the face a laminated panel from the library, make it the project's applied panel material first (`set-materials`).
   - `joined` true bands the stack with one strip, so that edgebanding must be wider than the stack: say so in the same reply. `joined` false bands each layer on its own. Give it only as the person said it. `edgebanding_material_id` only when they named an edgebanding; left out, the cabinet's or the project's applied panel edgebanding is used.
   - A top takes `joint` over or between; a bottom takes between or under. Leave it out to use the project's joint.
   - Each panel you give is set whole: carry over every field it already has in `applied_panels` that the person did not ask to change.
4. In the same reply, say once that a thicker side panel makes the box between them narrower, unless the project keeps the box size.
5. Say the panel's thickness as the answer's `changes` or `result` (or `designer_get_design_state`) gives it, never your own sum of the boards.

A corner cabinet, an appliance, a filler or an end panel takes no applied panel: say so and send nothing.

### 7. Read it back

Read each answer's `status`.

- `applied`: a new layer or panel: say in one sentence what was added, by the name the library gives it, from the answer's rows (one `materials_get_materials_state` read when it does not show it). A glued-up end: say the panel as the answer's `changes` or `result` reads it (one `designer_get_design_state` read when it has none).
- `failed`: nothing was written. Say what stopped and why, from `error.message`, and give one next action.

## Not done from here yet

Changing a material's type, for example a sheet to a Laminate or Veneer Sheet, is not on this list: `materials_update_material` does it (step 2).

No tool does these yet. Say so in one sentence and name the place in CabDesign:

- **A layer's Panel Size or piece, glue, labor, added costs or Override while building**: Tools, Laminated Panel Builder (step 5).
- **Recalculate a saved panel after a layer's price changed**: the Materials Library page, open the panel's drawer, then **Recalculate**.
- Never type a new price on a saved panel, or build a second panel, in place of Recalculate: it is the page's own button.
- **Change a saved panel's layers, pieces, glue, labor, added costs or Override**: the panel's drawer on the Materials Library page, **Edit Layup**, then **Save Changes**.
- **Change a layer's thickness while building**: **Edit Thickness** on that layer's card in the builder.

## Done

One sentence: which layer or panel was added, or which cabinet's end is glued up, by its name as CabDesign reads it. For a built panel say its thickness and its sheet price exactly as the answer gives them, and never show how the price adds up. Offer one next task: after a layer, build the panel on the Laminated Panel Builder; after a panel, put it on the project (`set-materials`).
