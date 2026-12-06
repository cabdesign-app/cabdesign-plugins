# Cabinet hardware (reference of the `hardware` skill)

Formerly the `cabinet-hardware` skill; its command /cabdesign:cabinet-hardware is now /cabdesign:hardware. When to read this file: Put a real part from the shop's Hardware Library on a CabDesign job's cabinets, each change made at once: a maker's hinge, drawer slide, pull, knob, lift-up mechanism or leg, for every cabinet, some cabinets, one door or one side of a split cabinet, with the handle style changed first when a pull or knob needs it; or take a pick off; or say which part a cabinet takes now. Use when the person invokes /cabinet-hardware, or names a hinge, slide, runner, pull, knob, leg or lift by its maker, product or part number for their cabinets (Blum, Salice, Hettich, Richelieu, TANDEM, CLIP top, 71B3550), or asks which hardware the cabinets take. For a handle style alone, or a hinge side, hinge count or slide setting with no part named, use edit-cabinet; to add, price or hide a part in the library use hardware-library; for the hardware set the whole job follows use countertop-and-hardware.

Other jobs this file names, and where each one is now: `countertop-and-hardware` is `hardware`, references/countertop-and-hardware.md; `cut-list` is `cut-list`, references/cut-list.md; `edit-cabinet` is `edit-cabinets`, references/edit-cabinet.md; `hardware-library` is `hardware`, references/hardware-library.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_get_hardware_options` | `find_tools` with `designer_get_hardware_options`, then `run_read` |
| `designer_get_hardware_library` | `find_tools` with `designer_get_hardware_library`, then `run_read` |
| `outputs_get_buy_list` | `find_tools` with `outputs_get_buy_list`, then `run_read` |
| `hardware_search_hardware` | `find_tools` with `hardware_search_hardware`, then `run_read` |
| `hardware_get_hardware_state` | `find_tools` with `hardware_get_hardware_state`, then `run_read` |
| `designer_apply_hardware` | `find_tools` with `designer_apply_hardware`, then `run_add` |
| `designer_set_hardware_set_part` | `find_tools` with `designer_set_hardware_set_part`, then `run_add` |
| `designer_set_all_handle_type` | `find_tools` with `designer_set_all_handle_type`, then `run_change` |
| `designer_set_cabinet_field` | directly (on your list) |
| `shop_set_cabinet_defaults` | `find_tools` with `shop_set_cabinet_defaults`, then `run_change` |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `designer_get_problems` | `find_tools` with `designer_get_problems`, then `run_read` |
| `designer_check_design` | directly (on your list) |
| `cabdesign_run_steps` | directly (on your list) |
| `shop_save_hardware_set` | `find_tools` with `shop_save_hardware_set`, then `run_change` |

Put real parts from the shop's Hardware Library on the cabinets, the way the Cabinet Editor's hardware pickers do in CabDesign, and set what those parts need: the handle style a pull or knob goes on, and the slide length or hinge side the person names with the part.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `designer_get_hardware_options`, `designer_get_hardware_library`
- The hardware the job buys, with prices: `outputs_get_buy_list`
- The shop's Hardware Library: `hardware_search_hardware`, `hardware_get_hardware_state`
- A part on cabinets, a hinge plate, a leg, a cabinet's hardware markup: `designer_apply_hardware`
- The part one row of a saved hardware set holds: `designer_set_hardware_set_part`
- The handle style: `designer_set_all_handle_type`, and `designer_set_cabinet_field` for one cabinet
- One cabinet's hinges and slides: `designer_set_cabinet_field`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`; on a project of more than one room a change takes that room's `room_id`, as the read does. `outputs_get_buy_list` takes `id` too, and `room_id` on a project of more than one room. Give the two Hardware Library reads the same `id`, so they read the library of that design's account.

## House rules

The house rules in SKILL.md apply.

## What CabDesign does with hardware

- **Where a cabinet's part comes from, first answer wins:** a door's own pick, then the cabinet's own (or one side's, on a split cabinet), then the hardware set its group, room or job follows, then the construction method's part. A pick made here is the cabinet's own. A door that has its own hinge keeps it.
- **What each part changes.** A hinge sets the hinge and plate that are bought and the boring of each door, and never changes a part size. A drawer slide sets the runner that is bought, and the maker's numbers size each drawer box, so the drawer box parts on the cut list can change. A picked runner's fit is judged only by its maker's printed Minimum Inside Cabinet Depth for that length (`min_inside_depth_mm` in the library); a runner whose row prints none is used as picked everywhere (the box, the buy list, the 3D and the cut list's note), and the Problems list asks for the maker's figure: offer to add it from the maker's sheet (`hardware-library`). The inside depth is the space from the inside of the front to the face of the back, or of the cleat behind it, as the cut list places them. A pull, a knob and a leg go on the buy list. Each part is priced as the library holds it.
- **The screw that goes into hardware holes and the tool per kind of hole.** The shop sets these once (`shop_set_cabinet_defaults`: `screw_hole_type`, `screw_hole_diameter`, `screw_hole_depth`, `tool_hinge_cups`, `tool_hinge_plates`, `tool_runners`; the `shop-standards` skill has every choice). One project can differ through `designer_set_project_defaults` (`screwHoleType`, `screwHoleDiaMm`, `screwHoleDepthMm`, `handToolCup`, `handToolPlate`, `handToolSlide`). The values are System Screws (5 mm Hole), Wood Screws (Pilot Hole), Wood Screws (Marked, No Hole) or Other Hole, and I Measure, The Maker's Template or Festool LR32 for each kind of hole. The hand prints still say what they said before.
- **A runner by its maker's rules** (Salice Progressa+, Touch, Blum and Grass). A picked runner on a face frame cabinet is judged from the frame's front face for every maker (the box's inside depth plus the frame board). Runners of one Product Range share one ladder of lengths: a 533 standard pick steps up to the 610, 686 and 762 short members when the cabinet is deep enough, and a 305 pick reaches the 229 short one; the member picked is kept at every length it is made in, and nothing is swapped. How a face frame cabinet hangs it is the job's Face Frame Runner Mount (`ffRunnerMount`, `filler` or `rear-socket`; the `edit-cabinets` skill): on a rear socket only a runner the maker allows on a socket is sized by the socket's range. Salice prints no inset figure, so the Designer derives one from Salice's figures (the frameless minimum plus the front thickness plus any sub-front past the family's limit: 16 mm on U6, 19 mm on U9) and the Problems list says so; Blum's inset need adds its setback to the runner's own length (548 for the 533). Out of range is never refused: the runner is used as picked and the Problems list carries the line. A runner line may print a figure for one mount only. Touch's rear bracket lines (TCH-23102, 23104, 23302, 23304, 23404 and their synchronized twins) print only a rear bracket range, so on a frameless cabinet or on filler behind a face frame they are used as picked and the Problems list says Touch prints no figure there; Touch's other lines print no bracket range, so on a rear socket they need filler behind the frame. A part the maker lists for one kind of cabinet only is never chosen for the other on its own; picked there, it is used as picked with a Problems line. A shop whose Region is International has its Touch runners judged by Touch's international catalog (the 2025 edition: a TCH-23101 533 needs 572 mm, not the 558 of the United States catalog), and the cut list's runner note names the edition. An inset front is judged by the maker's own printed inset rule where it prints one (Touch: the runner length plus the setback plus 6 mm; Salice prints none, so its figure is derived and the Problems list says so). Blum prints its own minimum for every US part, never the runner length plus 37: the 21 in parts need 557 mm (763H, 563H, 563F, 563.), 553 mm (763., 769.) or 570 mm (554H). Only 763H, 563H, 563F and 554H hang on a rear bracket, inside their printed range (a 21 in 563H: 557 to 599 mm); 763., 769., 563. and 769R need filler behind a face frame. Blum's metric parts (760H, 766H, 560H, 550H, 561H, 551H and the F series) are drawn for frameless cabinets only: the cabinet needs the nominal length plus 3 mm and the box is the nominal length less 10; on a face frame they are used as picked and the Problems list says Blum prints no figure there. MOVENTO 769R is a bottom mount set, screwed to the cabinet bottom. Blum's inset rule is its own (the runner length plus the setback plus 6 mm). The lateral stabilizer's deeper minimum is kept on the part and not checked. Grass prints a minimum for every Dynapro length (the 9 in: 266 mm; the 21 in: 555 mm) and a rear bracket range for a face frame (a 21 in: 555 to 598 mm; the 9 in rear socket 273 to 352 mm); heavy duty and extended Dynapro must be blocked out behind a face frame. Elite Plus is judged by its bracket range on a face frame and by its printed minimum less 1.5 mm frameless; Grass prints no blocked-out figure for it. Maxcess has separate face frame and frameless parts, each for its own cabinet only. Nova Pro Scala cabinet members need the nominal length plus 3 mm, and Grass's international Dynapro and Dynaneo plus 3 and plus 5 mm, frameless only, their box the nominal length less 10. Grass's side mount ball bearing slides and ZBox print their own minimum and bracket range; the 6600 and 6610 rollers and Zargen print none, so they are used as picked; the 6610 is a bottom mount. Grass prints its inset setback by locking device and no inset depth, so an inset front on a Grass runner is judged by its frame face figure and the Problems list says so. A pick saved before these rules keeps its old figures: pick it again from the library to use the new ones. A runner whose row records its screw rows is drilled from them: each cabinet side carries the picked length's screws on a line at the row's height above each drawer's floor, drawn in the 3D and listed in the part notes and the Assembly Report with the maker's document and page. On a face frame cabinet each screw is said on the board it goes into and is not drilled yet: the screw the maker marks "Face frame only" goes into the frame's stile, the rest into the side when it is flush with the opening, else the filler or blocking behind the frame (which CabDesign does not cut), and a rear socket runner's back is held by the socket's own screws. Each runner has one install line: "<runner>: drill and install by <document>, <pages>; <front locking devices>; <mount>", or "no maker document recorded for this part".
- **A picked runner whose row holds no length** is still used as picked, never swapped for another maker's. Its length is read from the maker's part number where the code prints it (Salice G7U6S533XXF6, Blum 563H5330B and Touch TCH-23101 19.533.3D are 533 mm). When the code gives none ("Progressa+", "563H"), the drawer box keeps the length the Box Length Reduction gives, the buy list names the picked part with no length, and the Problems list asks for the length and minimum cabinet depth from the maker's sheet; for a part of the built-in library, pick it again.
- **A door's hinge plate, first answer wins:** the door's or cabinet's own plate pick (`slot` `hinge_plate`), then the project's hardware set Hinge Plate, then the Default Plate of the shop's own row of that hinge (`default_plate`, set as in the `hardware-library` reference), then the hinge solver's choice from the maker's table. The plate that answers is the one the door buys, the one the cut list's hardware row names and the one its side is drilled for, with one setback everywhere. A door's own hinge pick decides its boring, its plate and its count: the project's default hinge maker never changes a door that picks its own. Every Salice plate named is a real US part number (BAR3R69 and the rest), the same on the buy list, the cut list's hardware row and the drilling.
- **Built-in parts sold in the shop's region.** The pickers offer only the built-in parts sold in the shop's region (Shop Details, Company Details, Region; unset is United States). A part whose maker does not say whether it sells it in the region (Touch in Canada, Blum's inch parts in Canada) is offered all the same, marked so, and the Problems list says, as information, that the maker does not state it; never call such a part not sold. A saved pick of a part not sold there keeps working as picked, and the Problems list says it is not sold in the region and which part is.
- **A hinge limiter** (an opening limiter, for example Salice S1E637XY, Silentia+ USA p.73) picked on a door or cabinet goes on the buy list as one a hinge and changes no hole, size or hinge count (`slot` `hinge_accessory`, step 3).
- **Which cabinets take which part.** Side-hinged doors take hinges. Drawers and roll-outs take slides. A lift-up door takes a lift-up mechanism and no hinges. Only a cabinet that stands on legs takes legs (step 3 puts one on legs): a frameless cabinet on the floor whose base is `legs` or `toe-kick-legs`. A face frame cabinet and an upper never take legs; a cabinet on a plain toe kick takes them once `base` puts it on legs. CabDesign works this out from the design on the server, the same as the Legs And Feet picker. A bought pull goes only on a cabinet whose handle style is bar pull or cup pull, and a knob only on one whose handle style is knob. Gola, J-pull, edge pull, push to open and touch latch take no pull.
- **The handle style comes first.** CabDesign checks each call against the design as it is saved now, so a knob does not go on cabinets that still have bar pulls until the handle style change is made: named cabinets are refused, and with every cabinet they are left out. Gola, J-pull and edge pull shorten the door at its grip edge, so the door sizes change.
- **A cabinet added later** takes the job's hardware set, not a pick made here.
- **A refused call writes nothing.** CabDesign works each call out on the saved design before it writes anything. A part that is not in the library, a part of the wrong kind, a cabinet that takes no such part or a door the cabinet does not have comes back at once with the reason, and nothing is written. Say the reason and offer the fix.

## Steps

### 1. Read the design

`list_projects` for the design's id, then `designer_get_design_state`. Keep each cabinet's `id`, `displayName`, `type`, its front (doors, drawers or a lift-up), its `handle_type`, and any part already picked on that cabinet, which the read shows inside the cabinet's `front.hardware` with the part's name, maker and part number (a short ref: its id, name, `sku` and `manufacturer`; the part's whole spec is once under the read's hardware_specs, by that id).

The design read does not say which part a cabinet takes from its hardware set or its construction method: `designer_get_hardware_options` does (step 1b).

If it answers that the project has more than one room, the answer names the rooms: ask which one the person means when they did not say, and read again with that `room_id`. Give that `room_id` with every change, as with the read, and say which room you changed.

### 1b. Read what each cabinet takes

`designer_get_hardware_options` reads the hardware each cabinet takes, as the cabinet editor and the buy list work it out. It takes `id` (the saved design's id), an optional `project_id`, `room_id` on a project of more than one room, and `cabinet_id` for one cabinet; left out, every cabinet in the room. It changes nothing. Read it before a hardware change and again after it.

- For each cabinet: each door's hinge, each drawer bank's slide, the pull and any legs, each as the part or Auto, and `from`, where the answer comes from. First answer wins: `door` (that door's own pick), `cabinet` (the cabinet's or its compartment's own pick), `set` (the hardware set its group, room or project follows), `method` (nothing picked: the construction method's part).
- Also the project's hardware set (hardware_set) and `buy_list`, the buy list the cost chip prices for that cabinet or the room: each line with its `kind`, `label`, `qty`, `unit`, `part`, `price_each` and `price_total`. Repeat every quantity and money text as given and never add up. A line with no price is never 0. A `plate` line also gives the plate's `sku`, `plate_height_mm` (the plate row's own Plate Height, for example 3 for BAPGR39/16), `fixing`, `setback_mm` (where its side is drilled), `plate_from` (`cabinet`, `project`, `shop` or `maker table`: which store named it) and `part_id` (the library row it was named and priced from); with no row of that maker and part number, `price_note` says nothing prices it yet. A plate whose height moves the door's overlay past the hinge's side screw gives `overlay_note` (Salice Silentia+ USA p.31): say it, the plate is kept. A `hinge` line whose doors break the maker's span rule gives `span_rule`, each door with its size, the hinge span, the rule and its page. Each cabinet's entry carries `hinge_checks` when a door says something: `hinge-span` (Salice Silentia+ USA p.28, the distance between the top and bottom hinges must exceed the door's width), `hinge-clearance` (A min, p.30), `hinge-plate` and `plate-layout`. Say them as given. Lines of kind `extra` are free-standing items added to the job; read narrowed to one cabinet, the answer says it left them out.
  - `designer_get_design_state` gives each drawer cabinet `drawer_runner`: `inside_depth_mm` (from the front of the box to the face of the back, or of a cleat in front of it, as the cut list places them), the `runner` the buy list buys with `runner_length_mm`, and `runner_why` (the Drawer Slides line's words). Read the depth there; never work it out from the back setting.
  - A `hinge` line's `label` names the part it buys. A shop's own hinge row is named by its own maker (only as the row states it; none when the row states none) and its own name (else its part number), the maker said once. A built-in Blum or Salice hinge keeps its family's name ("Blum CLIP top", "Salice Silentia+"). A picked hinge from a maker with no hinge tables here is named by its own words ("Grass Tiomos 110"), never the construction method's maker. In a project started after 12/05/2026 a `hinge` line also carries `count_chart`: one entry per maker chart that set its doors' count, each `{ maker, series, page, by, stand_in, says }`. `by` is `height` or `weight`; `stand_in` true means the hinge's maker prints no chart, so Salice's Silentia+ 100 chart set the count; `says` is the chart in words. Say the page as given, never a page the answer did not give. A saved project's lines carry no `count_chart`.
- Say which part each cabinet takes and where it comes from in plain words ("the hardware set Blum Soft-Close", "its own pick"). Never name a part the answer did not give.

### 2. Find the real part

Turn the person's words into one part of their Hardware Library with `hardware_search_hardware`. It finds the parts whose name, maker and part number hold the `query` as one piece of text, so search one word or one part number at a time ("71B3550", "tandem", "knob"), never a phrase such as "blum soft close hinge". Keep the hits whose `hardwareType` fits the job: `hinge`, `slide`, `pull` or `knob`, `lift_system` for a lift-up mechanism, `leg`. Then match the rest of the person's words (the maker, a size, a finish, the overlay) against each hit's name, maker and `specSummary`.

- **One fits:** its `id` is the `item_id` to send.
- **Several fit** and the person's words do not single one out: ask which, naming each real one by its name, maker, part number and price. Do not pick one for them.
- **None fits:** search once more with another single word. Still none: say it is not in their Hardware Library and never name a part the search did not return. When `hiddenCount` is more than 0, say some parts are hidden and a hidden part is not offered for a cabinet: the person shows it again on the Hardware Library page. A part the library does not hold is added to the library first (`hardware-library`), then picked here.

To list what the shop has of one kind ("what hinges do I have?"), call `hardware_get_hardware_state` and keep that `hardwareType`. When it says the list was cut short, search by a maker or a part number for the rest.

To read the library from a design, with the leg sizes that fit one cabinet: `designer_get_hardware_library` with `id`, hardware_type (slide, hinge, hinge_plate, pull, knob, leg, shelf_pin, connector, channel_profile, channel_cap, drawer_box_system, lift_system, rod or rod_support), `source` (all, builtin or mine), `search` (words of the name, maker or SKU), `include_hidden`, and `cabinet_id` to mark the leg sizes that fit that cabinet. Each part has its id, type, maker, SKU, printed price, spec line and whether it is built in or the shop's own. It answers one page: when it says `more`, call again with `rows_from`. `shownCount` is what matched and `libraryTotal` is what the library holds, so never say a part does not exist when a filter hid it. Never invent a part number or a price: say only what a row gives.

### 3. Make the change

**A part on cabinets:** `designer_apply_hardware` with `slot` (`hinge`, `hinge_plate` (the buy list orders it), `hinge_accessory` (an opening limiter, one for each hinge), `slide`, `pull` for a pull or a knob, `lift`, `leg`), `item_id`, and which cabinets:

- **Every cabinet that takes that part:** `every_cabinet` true. The cabinets that take none are left as they are and named in the answer.
- **Some cabinets** ("the uppers", "the drawer bases"): `cabinet_ids` from the read, matched by `displayName` and `type` (the uppers are type `wall`).
- **One door's hinge:** `door` (1 is the leftmost) with that one cabinet in `cabinet_ids`. Only a hinge is picked door by door.
- **An opening limiter on the hinges:** `slot` `hinge_accessory` with the cabinets named as above (the whole cabinet; one door's is picked in the Cabinet Editor's part card, Hinge Accessory For Door N). It moves nothing: no hole, size or hinge count changes, and the buy list orders one per hinge of each door that takes it (two doors with 3 hinges each: one line of 6). The hardware set has no slot for it, so a project-wide pick is made cabinet by cabinet.
- **One side of a split cabinet's hinges or slides:** `compartment` (`left` or `right`) with that one cabinet. A pull, a lift-up mechanism and legs go on the whole cabinet.
- **Taking a pick off,** so the cabinet follows its hardware set or construction method again: `item_id` `""`. A lift-up mechanism is never taken off: name another lift.
- **A cabinet on legs, or its leg height:** `slot` `leg` with the cabinets named as above, `base` (`legs` or `toe-kick-legs`) and `leg_height_mm` in millimeters, only what the person gave. `own_leg` is the Legs And Feet picker's Add Your Own Leg form, an object of its fields: send it instead of `item_id`, never with it. CabDesign judges the numbers: pass a refusal's reason on. A picked foot whose adjust range does not reach the leg height a cabinet stands at is still set, and the Problems list gets one line naming the cabinets and a size of the same family that does (`designer_get_problems` reads it): pass it on and offer that size.
- **A cabinet's hardware markup:** `markup_pct` (a percent, 0 or more; `null` clears it) with the slot and the cabinet in `cabinet_ids`. With `door`, it is that door's hinge. `item_id` can be left out. Send it in a call of its own, never with `base`, `leg_height_mm` or `own_leg`.

**The handle style:** for every cabinet or one type of cabinet, `designer_set_all_handle_type` with `handle_type` and `scope` (`all`, `base`, `wall` for the uppers, `tall`, `shelving`). For one cabinet, `designer_set_cabinet_field` with `cabinet_id` and `handle_type`. `inherit` puts a cabinet back on the job's handle style. A new handle style and the pull or knob for it are two calls: make the handle style change, and pick the part after its answer reads `applied`.

**One cabinet's hinges and slides:** `designer_set_cabinet_field` with `cabinet_id` and only what the person asked for:

- `hinge_side` (`left`, `right` or `auto`) and `hinge_count` (0 for the automatic count), on a cabinet with doors.
- `slide_type` (`auto`, `movento`, `tandem`, `sidemount`): the Blum slide family the cabinet's drawer boxes are sized for. A slide part picked on the cabinet comes first; the family comes before the hardware set's slide.
- `slide_length_mm`, only a length the person gave (0 for the automatic length, the longest the box depth fits by the maker's printed minimum inside depth), on a cabinet with drawers. A length longer than the cabinet's inside depth is written as asked, and the answer carries the Build Check sentence (the length it needs, the room the cabinet has and the longest runner that fits), the same row `designer_get_problems` and `designer_check_design` carry; nothing is refused for being too long, so tell the person and let them choose. A length the cabinet's method's maker does not make is still refused, with the lengths it does make.
- `compartment` (`left` or `right`) for one side of a split cabinet.

**The part one row of a saved hardware set holds:** `designer_set_hardware_set_part` with `part` (`hinge_overlay`, `hinge_inset`, `hinge_plate`, `lift_system`, `drawer_guide`, `door_pull`, `drawer_pull`, `leg`, `shelf_pin`, `rod` or `rod_support`), `item_id` (found as in step 2, or `""` for the Shop Standard) and the hardware_set field, the set's name as the read's `hardwareSets` lists it (left out, this project's). It changes the set's row, so every cabinet that follows the set takes the new part; a cabinet or a door with its own pick keeps it. Making a new set, copying one or adding a row is not here (see What has no tool yet).

Two or more changes go as one `cabdesign_run_steps` job with a new `idempotency_key`, so they are made together and undone together. When the person gave every part and size and asked you to build it, make it without asking first: the read back is the check, and Undo is one call. Otherwise say in one line what each change does (the part by its maker and part number, and which cabinets) and ask once: "Make these changes?"

### 4. Read it back

Check the answer: its `status`, its steps' notes and every line of `warnings`.

- `applied`: check the answer's `changes` (`result` when you sent `return` `full`; one `designer_get_design_state` read when it has none), and check each named cabinet now holds the part in its `front.hardware`, or the setting asked for. Say in one sentence what each cabinet takes now and which were left out because they take no such part. A saved set's row part is not in the read: say what the answer's step note says.
- `failed`: nothing was written. Say the step and `error.message`, fix that step and send the whole job again with a new key.
- `conflict`: nothing changed; send the same call again (same key).

A new slide or slide family can change the drawer box parts, so offer the cut list next (`cut-list`).

## What the job buys

For "what hardware does this job buy" or "what does the hardware cost": `outputs_get_buy_list` with `id`, and `room_id` on a project of more than one room (left out, all rooms; the answer names them). Answer from its hardware lines as given: quantity, size or part number, supplier and cost where the shop's library holds a price. Repeat each quantity and money text as given and never add up. A line with no price is never 0: say it has no price. It changes nothing.

## What has no tool yet

Say in one sentence that it cannot be done from here yet, name the place in CabDesign, and offer what you can do from here. Never send another change in its place.

| What the person wants | Where in CabDesign |
| --- | --- |
| Make or copy a saved hardware set, add a row to one, or change a row of one | `shop_save_hardware_set` makes it at once (`edit-cabinets` has the steps). To point the whole job at a saved set, use `countertop-and-hardware`. |
| A part the Hardware Library does not hold, or a hidden one | Add or change it with `hardware-library`; a hidden part is shown again on the Hardware Library page. |

## Done

One sentence: what each cabinet takes now. Offer one next job.
