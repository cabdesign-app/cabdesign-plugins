# Hardware library (reference of the `hardware` skill)

Formerly the `hardware-library` skill; its command /cabdesign:hardware-library is now /cabdesign:hardware. When to read this file: Keep the shop's CabDesign Hardware Library: find a part and read its price and specs, add a hinge, hinge plate, drawer slide, pull, knob, leg, shelf pin, connector, channel profile or channel cap, change a part's name, type, maker, SKU, price or product link, hide a part or show it again, or delete one. Each change is made in the shop's library at once. Use when the person invokes /hardware-library, asks what hardware they have saved or what a part costs, or asks to add, price, rename, hide or delete a hinge, slide, pull, knob, leg, shelf pin or other part in their hardware library. To put a part on cabinets use cabinet-hardware; to copy a maker's part from the shared CabDesign catalog use shared-catalog; for a job's hardware set or finish use countertop-and-hardware.

Other jobs this file names, and where each one is now: `cabinet-hardware` is `hardware`, references/cabinet-hardware.md; `countertop-and-hardware` is `hardware`, references/countertop-and-hardware.md; `cut-list` is `cut-list`, references/cut-list.md; `shared-catalog` is `materials`, references/shared-catalog.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `hardware_search_hardware` | `find_tools` with `hardware_search_hardware`, then `run_read` |
| `hardware_get_hardware_state` | `find_tools` with `hardware_get_hardware_state`, then `run_read` |
| `hardware_get_item` | `find_tools` with `hardware_get_item`, then `run_read` |
| `hardware_find_duplicates` | `find_tools` with `hardware_find_duplicates`, then `run_read` |
| `hardware_merge_duplicates` | `find_tools` with `hardware_merge_duplicates`, then `run_change` |
| `hardware_add_hardware` | `find_tools` with `hardware_add_hardware`, then `run_change` |
| `hardware_update_hardware` | `find_tools` with `hardware_update_hardware`, then `run_change` |
| `designer_set_hardware_price` | `find_tools` with `designer_set_hardware_price`, then `run_change` |
| `hardware_set_hardware_hidden` | `find_tools` with `hardware_set_hardware_hidden`, then `run_change` |
| `hardware_delete_hardware` | `find_tools` with `hardware_delete_hardware`, then `run_change` |
| `hardware_hinge_calculator` | `find_tools` with `hardware_hinge_calculator`, then `run_read` |
| `designer_set_hardware_set_part` | `find_tools` with `designer_set_hardware_set_part`, then `run_add` |
| `hardware_set_hardware_specs` | `find_tools` with `hardware_set_hardware_specs`, then `run_change` |
| `hardware_duplicate_hardware` | `find_tools` with `hardware_duplicate_hardware`, then `run_change` |
| `designer_get_hardware_library` | `find_tools` with `designer_get_hardware_library`, then `run_read` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `cabdesign_run_steps` | directly (on your list) |
| `hardware_attach_hardware_picture` | `find_tools` with `hardware_attach_hardware_picture`, then `run_change` |
| `hardware_add_hardware_from_csv` | `find_tools` with `hardware_add_hardware_from_csv`, then `run_change` |
| `shop_save_hardware_set` | `find_tools` with `shop_save_hardware_set`, then `run_change` |

The Hardware Library in CabDesign holds every part the shop buys, each with its name, type, maker, SKU, price and specs. Hardware sets and the Cabinet Editor pick parts from it. This job finds parts and adds, changes, hides and deletes them.

## Tools

Call only these CabDesign tools:

- Reading: `hardware_search_hardware`, `hardware_get_hardware_state`, and one part whole: `hardware_get_item`
- The same part held more than once: `hardware_find_duplicates`, `hardware_merge_duplicates`
- Adding a part: `hardware_add_hardware`
- Changing a part: `hardware_update_hardware`
- A shop-owned part's price as a step of a Designer job: `designer_set_hardware_price`
- Hiding a part or showing it again (a built-in part too, for this shop only): `hardware_set_hardware_hidden`
- Deleting a part: `hardware_delete_hardware`
- Where to drill for a hinge: `hardware_hinge_calculator`
- The part one row of a saved hardware set holds: `designer_set_hardware_set_part`

The two reads read the person's own library when `id` is left out; leave it out. The four changes take the part's hardware_id from a read, never a name.

## House rules

The house rules in SKILL.md apply.

## What CabDesign does with these

- **Built-in parts and the shop's own.** A part whose read says `isBuiltIn` true is one of CabDesign's built-in parts, shared by every shop: no tool changes or deletes it, and `hardware_set_hardware_hidden` hides it for this shop only (the page's Remove From My Library). The other tools change only the shop's own parts (`isBuiltIn` false).
- **What a tool can set**: the name (`name`), the type (hardware_type), the maker (`manufacturer`), the SKU (`sku`), the price (`unit_price`), the product link (`product_url`), the family (`family`, the group the part is listed under, at most 120 letters; `""` clears it), and, on the shop's own parts only, where the price comes from: the Supplier (`price_supplier`), the Supplier SKU (`supplier_part_no`, the supplier's own part number), the day the price was read (`price_read_at`, YYYY-MM-DD), the quantity price breaks (`price_breaks`) and the stock note (`stock_note`). Nothing else.
- **The types** a tool takes: `slide` (a drawer slide), `hinge`, `hinge_plate` (a hinge's mounting plate), `pull`, `knob`, `leg`, `shelf_pin`, `connector`, `channel_profile` and `channel_cap`. The library also holds Drawer Box Systems, Lift-Up Mechanisms, Closet Rods and Rod Supports: a tool can rename, price, hide or delete one the shop owns, but cannot add one or turn another part into one.
- **The price** is in dollars, the way the page's Unit Price box takes it: a slide's price is for a pair (left and right), every other part's is for one piece. It is always the person's own number.
- **A price set or changed on a part** reaches every cabinet that already uses it, on the buy list, the project cost and a new quote, with no re-pick: CabDesign prices each line from the library part as it is now. A part that was removed keeps the price the cabinet stored, and its line says so. A saved quote keeps the prices it was saved with.
- **Quantity price breaks** (`price_breaks`, with `hardware_update_hardware` or in `spec` with `hardware_set_hardware_specs`): a list of `{ "qty": <a whole number above 1>, "price": <dollars> }`, the quantity in the part's own buy unit (pairs for a slide), each the price per piece (per pair) at that quantity or more. A line on the buy list takes the largest break the job's quantity reaches, else the Unit Price, and the line names the break it used. `null` or `[]` takes the breaks out. A built-in part takes none: copy it first (`hardware_duplicate_hardware`). Only the prices the person or the supplier's sheet gave. A part loaded from a supplier's price list may hold its breaks as `{ "min_qty": <quantity>, "price": <dollars> }`; CabDesign reads both shapes, and `hardware_get_item` answers them as `{ qty, price }`. A break at 1 is the part's Unit Price, so it is not listed as a break. Write breaks as `{ qty, price }`.
- **The stock note** (`stock_note`, text up to 500 letters): the on-hand count and any backorder date, the person's own words. It shows in the Hardware Library under the price and beside the part's line on the buy list. `""` or `null` takes it out.
- **A new slide** starts blank: its Mount and every maker figure read Not Set until the person or the maker's sheet gives them. The page's usual slide specs are no longer filled in.
- **A slide's Drawer Box Length Rule** (`box_length_rule`) is free text read in one strict form, `[NAME =] NL, LN or LC` with an optional `+` or `-` and a number in millimeters (Salice `LC = NL`, Blum `SKL = NL - 10`): NL is the runner's length, and the number says how much longer or shorter than it the Designer cuts the drawer box. Any other wording is kept and changes nothing, a number in inches does not read, and Not Set keeps the project's Box Length Reduction.
- **A slide's facts are each asked once**, under one key. Set the kept key with `hardware_set_hardware_specs`; the older spellings are still read, and the drawer and the connection keep them in step for the StackDesign planner, so never set both. `hardware_get_item` answers each fact under its kept key, the way the drawer shows it: a number stored under an older spelling comes back with `read_from` naming that key.
  - Mount: `mount`, `under` or `side`; `null` puts it back to Not Set (no Mount line). The drawer and every read say it the same way: `hardware_search_hardware` and `designer_get_hardware_library` begin a slide's `specSummary` with its mount in words ("Undermount · ..."), and `hardware_get_item` answers `value` `under` or `side` with `display` Undermount or Side Mount, both `null` when the mount is Not Set. A Not Set mount shows no mount word and is judged as a side-mount runner until it is set; never tell the person it is a Side Mount runner. A row that stores the mount in another spelling ("undermount", "Side Mount") reads as its answer, so never rewrite it to fix what the library shows. Touch TCH-23101 runners and every Salice Progressa runner are undermount slides.
  - Minimum Inside Cabinet Depth: `min_inside_depth_mm` (older spelling `min_depth_mm`).
  - Top Clearance: `top_clearance_mm` (older spelling `min_top_clearance_mm`).
  - Bottom Clearance: `bottom_clearance_mm` (older spelling `vertical_mm`, Vertical Drop).
  - Bottom Offset: `bottom_offset_mm` (older spelling `bottom_inset_mm`, Bottom Inset).
  - Back Notch: `back_notch` with `h_mm`, `l_mm` and `offset_mm` (older spelling `rear_notch`, a yes or no). A notch that is needed with no sizes reads "Needed, sizes Not Set".
  - Side Space, for an undermount runner: `side_space_mm`, one number for each side (older spellings `clearance_mm`, `clearance_left_mm` and `clearance_right_mm`). A part whose maker prints the two sides unequal reads as Left and Right; one number sets both sides the same. Inside Width Deduct (`inside_width_deduct_mm`) is twice the Side Space and shows as a worked line (`worked` true in `hardware_get_item`); a row that prints only the deduct fills Side Space with half of it.
  - Side Clearance Each Side, for a side-mount runner: `clearance_mm`, the gap from the OUTSIDE face of the drawer side to the cabinet side. It is not a side space, so Side Space is greyed on a side-mount runner.
- **The other slide boxes**: Slide Height (`slide_height_mm`), Cabinet-Member Height (`cabinet_member_height_mm`), Undermount Lift (`undermount_lift_mm`), Minimum Drawer Height (`min_drawer_height_mm`), Load Rating (`load_kg`) and Note (`note`). Each has a tip in the drawer, reads Not Set when blank and is set the same way. They are kept for the StackDesign planner and cut nothing.
- **The Maker > System > Family view** shows each name once: a system or family named like the level above it is not drawn again (Progressa, MOVENTO, TANDEM), and a part with no system or family sits directly under its maker (the Touch slides under Touch). Two built-in generic rows (Accuride / K&V and Blum / Salice, with no part number) sit under "Generic, Not One Maker's Part", and a part with no maker under "Maker Not Set", both last.
- **An undermount runner's maker figures** (Salice Progressa+ first; every figure the maker's own). Minimum Inside Cabinet Depth (`min_inside_depth_mm`) is the figure for a frameless cabinet, or a face frame cabinet with filler behind the frame (Salice G7U6S533XXF6 needs 551 mm). The rear socket figures have their own fields: Minimum Depth on a Metal Rear Socket (`min_inside_depth_ff_metal_socket_mm`), Minimum Depth on a Plastic Rear Socket (`min_inside_depth_ff_plastic_socket_mm`, stored, not judged), Maximum Depth on a Rear Socket (`max_inside_depth_ff_socket_mm`; G7U6S533XXF6: 554 to 599 mm) and Rear Socket Maximum Load in Pounds (`rear_socket_max_load_lb`). Face Frame Rear Socket (`face_frame_rear_socket_ok`) says whether the maker allows the runner on a socket: yes only for the standard member of a soft close line, no for every short member and every push to open runner. Face Frame Depth Measured From (`inside_depth_datum_face_frame`): Salice measures from the front face of the frame. Runner Length (`runner_length_mm`), Cabinet Member (`cabinet_member`, standard or short), Product Range (`product_range`, the maker's base code such as G7U6S: runners of one range share one ladder of lengths) and Minimum Drawer Side Thickness (`min_side_mm`). `hardware_get_item` lists every field of a type.
- **A hinge's plates.** Compatible Plates (`compatible_plates`) holds the mounting plate part numbers the hinge fits, separated by commas, as the maker prints them. Default Plate (`default_plate`) is the plate the shop uses with this hinge: every door on the hinge buys and lists it unless its cabinet or project picks another plate; Not Set lets the hinge solver pick the plate from the maker's table. Salice plates are named by their real US part numbers (for example BAR3R69, a 6 mm plate), on the buy list, the cut list and the drilling alike.
- **Where a built-in part is sold.** The shop's Region (United States, Canada or International) is on Shop Details, Company Details; unset reads United States. A built-in part may name the regions its maker sells it in (the Salice Progressa runners say United States). The Designer's pickers offer only the built-in parts sold in the shop's region, and a runner never steps to a length not sold there; nothing is deleted, and the pickers' Show parts from all regions box shows the rest. A shop's own parts are never hidden, and a part that names no region is offered everywhere. When `hardware_get_hardware_state` or `hardware_search_hardware` answers a `region` block (the shop's region and why parts are hidden), each item that names its regions carries `soldInYourRegion`: say it as given. No tool sets the region: the person sets it on Shop Details.
- **Changing a slide to another type** clears its slide specs, as it does on the page.
- **One part, one row.** The library never holds a maker and SKU twice. An add of a maker and SKU it already holds adds nothing and answers `existing_hardware_id` (and that row as `item`); `fill_existing` true fills in only what that row lacks and never overwrites a fact it holds. Filling a built-in row makes it the shop's own row with the new facts, and the built-in copy leaves the shop's library. A CSV import fills the same way.
- **A hidden part** is left out when hardware is picked for a project, and still works on any job already using it. A built-in part hidden for the shop leaves the library and every picker; the shared catalog never changes. The reads from here leave hidden parts out; `hiddenCount` says how many there are.
- **A deleted part** no longer appears when hardware is picked for a project. `cabdesign_undo_change` with the delete's change_id brings it back; on the Hardware Library page the bar offers Undo for a few seconds after a delete.
- **A change is written at once.** The answer gives the row as written (id, name, `updated_at`), and an open Hardware Library page picks the change up within seconds.

## Steps

### 1. Find the part

- `hardware_search_hardware` with `query` finds the parts whose name, maker or SKU contains that text, across the whole library. Search one word or one part number at a time ("blum", "tandem", "71B3550"): a phrase is looked for as one piece of text, so "blum soft close hinge" usually finds nothing. A type word such as "hinge" matches only when it is in the name.
- To list one kind ("what hinges do I have"): `hardware_get_hardware_state`, then keep the rows whose `hardwareType` is that kind. When the answer carries a `trimmed` note, the library is longer than one answer: say so, and search by maker or part number for the rest.
- **One part whole** (every spec field of its type, null when Not Set, its note, family, product link, picture, price, where the price comes from (Supplier, Supplier SKU, the day read), its price breaks and stock note, built in or the shop's own, hidden): `hardware_get_item` with hardware_id. It changes nothing: read it before a change, or to copy a built-in part's facts, and never make a change only to see a part's fields.
- Each row gives `id` (the hardware_id a change takes), `name`, `hardwareType`, `manufacturer`, `sku`, `priceDisplay` (null when no price is set), `specSummary`, `isBuiltIn` and `hidden`.
- Two parts that could fit: ask which, naming each with its maker and SKU. None: say so, and when `hiddenCount` is above 0 say that many hidden parts are not shown here and one may be it (Show Hidden on the Hardware Library page shows them). Never guess an id.
- A question about a price or a spec: answer from the row, `priceDisplay` and `specSummary` as written. A price or a spec that is not set is said to be not set, never a typical value.
- A read that says there is no saved Designer design yet: pass it on. The library is read through a saved design, so the person saves one in CabDesign first.

### 2. Make the change

When the person named the part and every value and asked for the change, make it without asking first: the answer and one read are the check, and Undo is one call.

- **Add a part**: search first by its SKU and by one word of its name, so the library does not get the same part twice. Two empty searches here mean the part is not there yet: go on and add it.
  - Already there as the shop's own: change that one instead (below). An add of a maker and SKU the library holds is refused with `existing_hardware_id`: name that row, and when the person wants the new facts kept, send the add again with `fill_existing` true. Already there two or more times: merge them first (below).
  - Already there as a built-in part: say so and that it can be used as it is. A price or a name of their own needs a copy first: `hardware_duplicate_hardware` (below).
  - Not there: `hardware_add_hardware` with `name` and hardware_type, plus `manufacturer`, `sku`, `unit_price` and `product_url` only when the person gave them. Write the name the way the person said it, or the way their own rows are named; the maker's part number goes in `sku`.
  - For a slide, say once that its lengths, clearances and depth are typed in its drawer on the Hardware Library page.
  - A price for a box or a pack: ask once for the price of one piece (of a pair, for a slide).
  - Several parts from a quote or an invoice the person hands you: one add per line, each name, SKU and price exactly as printed, all in one `cabdesign_run_steps` job with a new `idempotency_key`. A cell you cannot read is asked about. A long list goes in faster with Import CSV on the Hardware Library page.
- **Change a part**: `hardware_update_hardware` with hardware_id and only the fields that change, each as the person said it. Only the shop's own parts. Before changing a slide to another type, say its slide specs will be cleared. `family` moves a part into the group its copies are listed under (`""` clears it).
- **A price as a step of a Designer job**: `designer_set_hardware_price` with `item_id` (the part's id from `hardware_search_hardware`) and `price` sets a shop-owned part's price inside a `cabdesign_run_steps` job that also changes a design (for example putting the part on the cabinets and pricing it in the same all-or-nothing job, with the design's `id` once at the top). A price change on its own is `hardware_update_hardware` with `unit_price`. Both take only the number the person gave (a slide's is for a pair) and both refuse a built-in part: copy it first ("What no tool does yet").
- **Hide a part, or show it again**: `hardware_set_hardware_hidden` with hardware_id and `hidden` true to hide it, false to show it again. Check the row's `hidden` first: a part already hidden, or already shown, is refused. A built-in part is hidden for this shop only (Remove From My Library on the page): it leaves the library and every picker, a job already using it keeps it, and `hidden` false puts it back. Hiding or showing a built-in part on its own has no Undo: say so, and that `hidden` false (or true) turns it back. When the person wants a part out of the way but may need it again, hide it rather than delete it. To show a part again you need its hardware_id, and the reads from here do not list hidden parts: use the id from a hide earlier in this conversation, or else the person does it on the page (Show Hidden on the Hardware Library page).
- **Delete a part**: `hardware_delete_hardware` with hardware_id, one change per part. Send it, and name the part with its maker and SKU in the same reply. Only the shop's own parts: a built-in part is refused with the way to remove it, hiding it for the shop (above). When the part is held twice, merge the copies instead (below), so no fact is lost.
- **The same part held more than once** (the same maker and SKU in two or more rows, the shop's own or built in): `hardware_find_duplicates` lists every such group, each row with its id, name, price and specs. To make one row of a group, call `hardware_merge_duplicates` with hardware_ids (every copy, two or more) and `dry_run` true first: it answers the comparison (each field, every copy's value, fill or conflict) and the rows it would remove and hide, and changes nothing. Show the person the conflicts and the row kept, and ask once. Then send it again without `dry_run`, with `keep_id` when they named the row to keep (left out, the shop's own row with a price and the most facts) and `choices` (a field's key to the hardware id whose value wins) for each conflict. Every fact is carried into the kept row and the price is kept; the shop's other copies are removed and built-in copies are hidden for the shop. `cabdesign_undo_change` takes the whole merge back. Pass on the answer's note: a cabinet's pick or a job's hardware line that named a removed copy still names it, and the Merge Duplicates button on the Hardware Library page moves those to the kept row too.
- **A part's spec numbers** (a hinge's cup depth and boring distance, a slide's lengths, clearances and depth (by the kept keys above; `mount` too, and `null` puts a number or the mount back to Not Set), a pull's hole centers): `hardware_set_hardware_specs` with hardware_id and `spec`, holding only the numbers the person or the maker's sheet gave, by the names of that part's type, lengths in millimeters and weights in kilograms. `null` clears one. Never a number the maker did not print. Only the shop's own parts (copy a built-in one first). `spec.note` is the drawer's Note (text, `null` clears it): to copy a built-in part's note to the shop's own row, read it with `hardware_get_item` and send it here. A leg's numbers go the same way by its type's names (its adjust range `height_min_mm` and `height_max_mm`, its footprint, load and what it mounts with; `hardware_get_item` lists every field). A slide's `min_inside_depth_mm` is the maker's Minimum Inside Cabinet Depth, the only figure a picked runner's fit is judged by (on a frameless cabinet, or a face frame one with filler behind the frame; a rear socket mount is judged by the socket figures above). A hinge's `compatible_plates` and `default_plate` (the plates' part numbers, as text) and a slide's `box_length_rule` go the same way.
- **A part's picture**: `hardware_attach_hardware_picture` with hardware_id and either `image_url` (the maker's own product picture, a .jpg, .png or .webp file) or `image_base64` with `media_type`. CabDesign fetches it and makes the square swatch. Only the shop's own parts, and `cabdesign_undo_change` puts the old picture back.
- **Copy a part, or change a built-in part's price or name**: `hardware_duplicate_hardware` with hardware_id (a built-in part too): the copy is the shop's own, keeps the numbers and is named with (copy) unless `name` is given. Change the copy with this job. `cabdesign_undo_change` puts the copy aside. When the person asks to price or rename a built-in part, that ask is the go-ahead: make the copy, then change the copy by the id its answer gives, in the same turn, and say the built-in part itself was left as it was. Do not stop to ask.
- **Import a list of parts from a CSV the person gives**: `hardware_add_hardware_from_csv` with `csv` the whole text exactly as given, header row first, and the kind of part (hardware_type) for rows with no type column. It adds every row in one write and answers the rows added, skipped (already there) and refused with the importer's reason: say each. `cabdesign_undo_change` removes every row added.

Two or more changes go as one `cabdesign_run_steps` job with a new `idempotency_key`. A change to a part you just added needs that part's id, which the add's answer gives (its step's `ids`): make the add first, then the change.

Say what the answer says was made, and pass on every line of `warnings`.

### 3. Read it back

Check the answer: its `status`, its steps' notes and its `warnings`.

- `applied`: say what each step's note says. A new part's hardware_id is in its step of the answer. Then check the answer's `rows`, the part as it was written; only when it has none, `hardware_search_hardware` once by its SKU or one word of its name, and say what the library holds now. If the read still shows the old values, it may still be saving: say so, ask them to look on the Hardware Library page, and never send it again.
- `failed`: nothing was written. Say the step and `error.message` in its own words (a built-in part, a part already hidden, an id the library does not hold, a maker and SKU the library already holds with its `existing_hardware_id`), fix that step and send the whole job again with a new key.

## Where to drill for a hinge

For "where do I drill for a Blum hinge" or "which hinge and plate does this door take": `hardware_hinge_calculator` works out the Hinge Calculator (Salice or Blum). It reads and changes nothing. Send only what the person gave:

- `brand` (`salice` or `blum`; left out, Salice), `overlay` (`full`, `half` or `inset`), `doors` (1 or 2), `hinge_side` and `hinges`.
- `measure` `carcass` with `carcass_width_mm` and `carcass_height_mm`, or `measure` `door` with `door_width_mm` and `door_height_mm`. The reveals and the side panel, partition and door thicknesses go in millimeters too.

What is left out takes the page's starting values, and `inputs_used` lists every value it used: tell the person which were the page's own. Say the answer as given: the hinge and plate part numbers, the plate height and boring distance, how many hinges, and where to drill each cup on the door and each plate on the cabinet. Never work one out yourself. A pick the maker does not publish for the door is refused with the ones it does: pass those on. For Salice it offers every cup fixing the maker prints for the family (`cup_fixing`: P a wood screw, J the Logica tool-less lever, and the rest), so C7J6AE9 (Logica on Silentia+ 700) answers with its plate BAR3R29, and every plate is named by its real US part number. `page` links the calculator, for the drawing.

## What no tool does yet

Say in one sentence that it cannot be done from here yet, and name the place in CabDesign below. Never send another change in its place.

- **A part's markup**: open the part on the Hardware Library page and type it in its drawer. Never fill in a number the maker did not print.
- **Move a job's picks to the kept row after a merge**: the Merge Duplicates button on the Hardware Library page. A merge from here leaves a cabinet's pick and a job's hardware line naming the copy it had.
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
