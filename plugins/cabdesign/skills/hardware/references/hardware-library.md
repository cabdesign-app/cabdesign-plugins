# Hardware library (reference of the `hardware` skill)

Formerly the `hardware-library` skill; its command /cabdesign:hardware-library is now /cabdesign:hardware. When to read this file: Keep the shop's CabDesign Hardware Library: find a part and read its price and specs, add a hinge, hinge plate, drawer slide, pull, knob, leg, shelf pin, connector, channel profile or channel cap, change a part's name, type, maker, SKU, price or product link, hide a part or show it again, or delete one. Each change is made in the shop's library at once. Use when the person invokes /hardware-library, asks what hardware they have saved or what a part costs, or asks to add, price, rename, hide or delete a hinge, slide, pull, knob, leg, shelf pin or other part in their hardware library. To put a part on cabinets use cabinet-hardware; to copy a maker's part from the shared CabDesign catalog use shared-catalog; for a job's hardware set or finish use countertop-and-hardware.

Other jobs this file names, and where each one is now: `cabinet-hardware` is `hardware`, references/cabinet-hardware.md; `countertop-and-hardware` is `hardware`, references/countertop-and-hardware.md; `cut-list` is `cut-list`, references/cut-list.md; `shared-catalog` is `materials`, references/shared-catalog.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `hardware_search_hardware` | `find_tools` with `hardware_search_hardware`, then `run_read` |
| `hardware_get_hardware_state` | `find_tools` with `hardware_get_hardware_state`, then `run_read` |
| `hardware_add_hardware` | `find_tools` with `hardware_add_hardware`, then `run_change` |
| `hardware_update_hardware` | `find_tools` with `hardware_update_hardware`, then `run_change` |
| `designer_set_hardware_price` | `find_tools` with `designer_set_hardware_price`, then `run_change` |
| `hardware_set_hardware_hidden` | `find_tools` with `hardware_set_hardware_hidden`, then `run_change` |
| `hardware_delete_hardware` | `find_tools` with `hardware_delete_hardware`, then `run_change` |
| `hardware_hinge_calculator` | `find_tools` with `hardware_hinge_calculator`, then `run_read` |
| `designer_set_hardware_set_part` | `find_tools` with `designer_set_hardware_set_part`, then `run_add` |
| `hardware_duplicate_hardware` | `find_tools` with `hardware_duplicate_hardware`, then `run_change` |
| `cabdesign_run_steps` | directly (on your list) |
| `hardware_set_hardware_specs` | `find_tools` with `hardware_set_hardware_specs`, then `run_change` |
| `hardware_attach_hardware_picture` | `find_tools` with `hardware_attach_hardware_picture`, then `run_change` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `hardware_add_hardware_from_csv` | `find_tools` with `hardware_add_hardware_from_csv`, then `run_change` |
| `shop_save_hardware_set` | `find_tools` with `shop_save_hardware_set`, then `run_change` |

The Hardware Library in CabDesign holds every part the shop buys, each with its name, type, maker, SKU, price and specs. Hardware sets and the Cabinet Editor pick parts from it. This job finds parts and adds, changes, hides and deletes them.

## Tools

Call only these CabDesign tools:

- Reading: `hardware_search_hardware`, `hardware_get_hardware_state`
- Adding a part: `hardware_add_hardware`
- Changing a part: `hardware_update_hardware`
- A shop-owned part's price as a step of a Designer job: `designer_set_hardware_price`
- Hiding a part or showing it again: `hardware_set_hardware_hidden`
- Deleting a part: `hardware_delete_hardware`
- Where to drill for a hinge: `hardware_hinge_calculator`
- The part one row of a saved hardware set holds: `designer_set_hardware_set_part`

The two reads read the person's own library when `id` is left out; leave it out. The four changes take the part's hardware_id from a read, never a name.

## House rules

The house rules in SKILL.md apply.

## What CabDesign does with these

- **Built-in parts and the shop's own.** A part whose read says `isBuiltIn` true is one of CabDesign's built-in parts, shared by every shop: no tool changes, hides or deletes it. The tools change only the shop's own parts (`isBuiltIn` false).
- **What a tool can set**: the name (`name`), the type (hardware_type), the maker (`manufacturer`), the SKU (`sku`), the price (`unit_price`) and the product link (`product_url`). Nothing else.
- **The types** a tool takes: `slide` (a drawer slide), `hinge`, `hinge_plate` (a hinge's mounting plate), `pull`, `knob`, `leg`, `shelf_pin`, `connector`, `channel_profile` and `channel_cap`. The library also holds Drawer Box Systems, Lift-Up Mechanisms, Closet Rods and Rod Supports: a tool can rename, price, hide or delete one the shop owns, but cannot add one or turn another part into one.
- **The price** is in dollars, the way the page's Unit Price box takes it: a slide's price is for a pair (left and right), every other part's is for one piece. It is always the person's own number.
- **A new slide** starts with the page's usual slide specs, not the maker's.
- **Changing a slide to another type** clears its slide specs, as it does on the page.
- **A hidden part** is left out when hardware is picked for a project, and still works on any job already using it. The reads from here leave hidden parts out; `hiddenCount` says how many there are.
- **A deleted part** no longer appears when hardware is picked for a project. No tool brings it back.
- **A change is written at once.** The answer gives the row as written (id, name, `updated_at`), and an open Hardware Library page picks the change up within seconds.

## Steps

### 1. Find the part

- `hardware_search_hardware` with `query` finds the parts whose name, maker or SKU contains that text, across the whole library. Search one word or one part number at a time ("blum", "tandem", "71B3550"): a phrase is looked for as one piece of text, so "blum soft close hinge" usually finds nothing. A type word such as "hinge" matches only when it is in the name.
- To list one kind ("what hinges do I have"): `hardware_get_hardware_state`, then keep the rows whose `hardwareType` is that kind. When the answer carries a `trimmed` note, the library is longer than one answer: say so, and search by maker or part number for the rest.
- Each row gives `id` (the hardware_id a change takes), `name`, `hardwareType`, `manufacturer`, `sku`, `priceDisplay` (null when no price is set), `specSummary`, `isBuiltIn` and `hidden`.
- Two parts that could fit: ask which, naming each with its maker and SKU. None: say so, and when `hiddenCount` is above 0 say that many hidden parts are not shown here and one may be it (Show Hidden on the Hardware Library page shows them). Never guess an id.
- A question about a price or a spec: answer from the row, `priceDisplay` and `specSummary` as written. A price or a spec that is not set is said to be not set, never a typical value.
- A read that says there is no saved Designer design yet: pass it on. The library is read through a saved design, so the person saves one in CabDesign first.

### 2. Make the change

When the person named the part and every value and asked for the change, make it without asking first: the answer and one read are the check, and Undo is one call.

- **Add a part**: search first by its SKU and by one word of its name, so the library does not get the same part twice. Two empty searches here mean the part is not there yet: go on and add it.
  - Already there as the shop's own: change that one instead (below).
  - Already there as a built-in part: say so and that it can be used as it is. A price or a name of their own needs a copy first: `hardware_duplicate_hardware` (below).
  - Not there: `hardware_add_hardware` with `name` and hardware_type, plus `manufacturer`, `sku`, `unit_price` and `product_url` only when the person gave them. Write the name the way the person said it, or the way their own rows are named; the maker's part number goes in `sku`.
  - For a slide, say once that its lengths, clearances and depth are typed in its drawer on the Hardware Library page.
  - A price for a box or a pack: ask once for the price of one piece (of a pair, for a slide).
  - Several parts from a quote or an invoice the person hands you: one add per line, each name, SKU and price exactly as printed, all in one `cabdesign_run_steps` job with a new `idempotency_key`. A cell you cannot read is asked about. A long list goes in faster with Import CSV on the Hardware Library page.
- **Change a part**: `hardware_update_hardware` with hardware_id and only the fields that change, each as the person said it. Only the shop's own parts. Before changing a slide to another type, say its slide specs will be cleared.
- **A price as a step of a Designer job**: `designer_set_hardware_price` with `item_id` (the part's id from `hardware_search_hardware`) and `price` sets a shop-owned part's price inside a `cabdesign_run_steps` job that also changes a design (for example putting the part on the cabinets and pricing it in the same all-or-nothing job, with the design's `id` once at the top). A price change on its own is `hardware_update_hardware` with `unit_price`. Both take only the number the person gave (a slide's is for a pair) and both refuse a built-in part: copy it first ("What no tool does yet").
- **Hide a part, or show it again**: `hardware_set_hardware_hidden` with hardware_id and `hidden` true to hide it, false to show it again. Only the shop's own parts, and check the row's `hidden` first: a part already hidden, or already shown, is refused. When the person wants a part out of the way but may need it again, hide it rather than delete it. To show a part again you need its hardware_id, and the reads from here do not list hidden parts: use the id from a hide earlier in this conversation, or else the person does it on the page (see "What no tool does yet").
- **Delete a part**: `hardware_delete_hardware` with hardware_id, one change per part. Name the part with its maker and SKU and ask once before sending, unless the person already named it. Only the shop's own parts.
- **A part's spec numbers** (a hinge's cup depth and boring distance, a slide's lengths, clearances and depth, a pull's hole centers): `hardware_set_hardware_specs` with hardware_id and `spec`, holding only the numbers the person or the maker's sheet gave, by the names of that part's type, lengths in millimeters and weights in kilograms. `null` clears one. Never a number the maker did not print. Only the shop's own parts (copy a built-in one first).
- **A part's picture**: `hardware_attach_hardware_picture` with hardware_id and either `image_url` (the maker's own product picture, a .jpg, .png or .webp file) or `image_base64` with `media_type`. CabDesign fetches it and makes the square swatch. Only the shop's own parts, and `cabdesign_undo_change` puts the old picture back.
- **Copy a part, or change a built-in part's price or name**: `hardware_duplicate_hardware` with hardware_id (a built-in part too): the copy is the shop's own, keeps the numbers and is named with (copy) unless `name` is given. Change the copy with this job. `cabdesign_undo_change` puts the copy aside. When the person asks to price or rename a built-in part, that ask is the go-ahead: make the copy, then change the copy by the id its answer gives, in the same turn, and say the built-in part itself was left as it was. Do not stop to ask.
- **Import a list of parts from a CSV the person gives**: `hardware_add_hardware_from_csv` with `csv` the whole text exactly as given, header row first, and the kind of part (hardware_type) for rows with no type column. It adds every row in one write and answers the rows added, skipped (already there) and refused with the importer's reason: say each. `cabdesign_undo_change` removes every row added.

Two or more changes go as one `cabdesign_run_steps` job with a new `idempotency_key`. A change to a part you just added needs that part's id, which the add's answer gives (its step's `ids`): make the add first, then the change.

Say what the answer says was made, and pass on every line of `warnings`.

### 3. Read it back

Check the answer: its `status`, its steps' notes and its `warnings`.

- `applied`: say what each step's note says. A new part's hardware_id is in its step of the answer. Then check the answer's `rows`, the part as it was written; only when it has none, `hardware_search_hardware` once by its SKU or one word of its name, and say what the library holds now. If the read still shows the old values, it may still be saving: say so, ask them to look on the Hardware Library page, and never send it again.
- `failed`: nothing was written. Say the step and `error.message` in its own words (a built-in part, a part already hidden, an id the library does not hold), fix that step and send the whole job again with a new key.

## Where to drill for a hinge

For "where do I drill for a Blum hinge" or "which hinge and plate does this door take": `hardware_hinge_calculator` works out the Hinge Calculator (Salice or Blum). It reads and changes nothing. Send only what the person gave:

- `brand` (`salice` or `blum`; left out, Salice), `overlay` (`full`, `half` or `inset`), `doors` (1 or 2), `hinge_side` and `hinges`.
- `measure` `carcass` with `carcass_width_mm` and `carcass_height_mm`, or `measure` `door` with `door_width_mm` and `door_height_mm`. The reveals and the side panel, partition and door thicknesses go in millimeters too.

What is left out takes the page's starting values, and `inputs_used` lists every value it used: tell the person which were the page's own. Say the answer as given: the hinge and plate part numbers, the plate height and boring distance, how many hinges, and where to drill each cup on the door and each plate on the cabinet. Never work one out yourself. A pick the maker does not publish for the door is refused with the ones it does: pass those on. `page` links the calculator, for the drawing.

## What no tool does yet

Say in one sentence that it cannot be done from here yet, and name the place in CabDesign below. Never send another change in its place.

- **A part's markup**: open the part on the Hardware Library page and type it in its drawer. Never fill in a number the maker did not print.
- **Hide a built-in part**: open it on the Hardware Library page and press Hide For This Shop. Show Hidden brings a hidden part back into view, and Unhide (Unhide For This Shop on a built-in part) shows it again.
- **Delete a built-in part from this shop's library**: open it on the Hardware Library page; a built-in starter part has Delete there. Any other built-in part can only be hidden.
- **Add a Lift-Up Mechanism, a Drawer Box System, a Closet Rod or a Rod Support**: Add Hardware on the Hardware Library page.
- **Make a hardware set, copy one, add a row to one, or change a row of one**: `shop_save_hardware_set`, at once, with hardware_set (a set's id) or `name` for a new set, `copy_of` (a set id) to start from a copy, and `rows` (each row that changes with a part id from `hardware_search_hardware`); `edit-cabinets` has the steps. The part one row of a job's saved set holds is `designer_set_hardware_set_part`, and pointing a job at a saved set is the `countertop-and-hardware` job; it has the arguments.
- **Order or buy hardware**: nothing in CabDesign places an order. What a job needs to buy is on its Buy List page (the `cut-list` job).
- **Bring back a deleted part, or the whole library as it was**: Versions on the Hardware Library page restores a version of the library saved there earlier. It replaces the whole library, after a warning.

## Other jobs

- **A library part on cabinets, one door or one side of a split cabinet**: the `cabinet-hardware` job.
- **A maker's part already in the shared CabDesign catalog**, copied into the library: the `shared-catalog` job.
- **The hardware set or the hardware finish a whole job follows**: the `countertop-and-hardware` job.

## Done

One sentence: what the library holds now. Offer one next job, usually pointing a job at a hardware set (`countertop-and-hardware`).
