# CabDesign

Cabinet design workflows for your own AI app, powered by your CabDesign account through the hosted CabDesign connector at `https://studio.cabdesign.app/v1`.

The connector gives an AI app CabDesign's tools: 283 of them, the same ones CabDesign's own assistant uses. Its address lists 14 everyday tools and a small front door: `find_tools` finds any other tool by plain words or its exact name, and `run_read`, `run_add` and `run_change` run it, so a session starts cheap and every tool stays reachable. `https://studio.cabdesign.app/v1?tools=all` lists every tool instead, for an app that searches tools itself or wants a permission rule per tool; the skills work at either address. This plugin adds the jobs: which tools to call, in what order, when to ask the person, and when to stop. Your AI makes each change in CabDesign at once, reads back what it built, and can undo any change with one call.

## What you get

Ten skills, one per job a shop does. A skill's description is all an app loads at the start; its steps for each job are in its `references/` folder and load only when that job is asked for. Start with `/cabdesign:get-started`.

| Skill | The jobs | Its references |
| --- | --- | --- |
| `get-started` | First run: check the connection, explain how changes and Undo work, open a project; start, rename, copy, open or delete a Designer project or StackDesign job; save, list and restore versions; the job's customer and numbers; set a project up like earlier ones; read your account (plan, renewal, email updates) | onboard, manage-projects, setup-from-earlier, account |
| `design-room` | Walls and cabinets from your pictures and words; islands; windows, doors, columns, appliances and sinks; a Top Filler band or a Wall Panel on a wall; floating shelves; the rooms of a job; what the Designer shows (plan colors, grid, guide lines); your own catalog and named cabinets; the Problems list; check a design, undo a change | design-room, designer-facts, room-items, wall-parts, job-rooms, designer-show, designer-catalog, floating-shelf, check-design |
| `edit-cabinets` | A cabinet already in the design (fronts, drawers, shelves, finished ends, handles, sink base, its box); how the job is built; saved styles and sets; joinery and the Joinery Library | edit-cabinet, setup-construction, styles-and-sets, set-joinery, joinery-library |
| `materials` | The job's boards, edgebanding and grain; a supplier price list into your library; tidy or back up the library; what a quantity costs; Shop Sheet Stock and offcuts; laminated panels; finish colors; the shared CabDesign catalog | set-materials, import-supplier-pricing, manage-library, cost-calculator, sheet-stock, laminated-panel, finishes, shared-catalog |
| `hardware` | A maker's hinge, slide, pull, knob, leg or lift on cabinets; the Hardware Library; Gola; the countertop, backsplash, hardware finish and hardware set | cabinet-hardware, hardware-library, gola-profiles, countertop-and-hardware |
| `cut-list` | Send the design to the cut list, lay out the sheets, the parts, totals, yield, cost and buy list; cut list parts by hand or from a photo of fronts; the CNC shop pack, prints and exports | cut-list, cut-list-parts, cnc-pack, spec-photo |
| `quote-and-reports` | The Designer's estimate, a project's own rates and charges, extra items and spare parts, the shop rates and company details; saved quotes and new versions; every report on the Reports page, read or printed; the plan and elevation drawing sheets | quote, extra-items, print-drawings |
| `stackdesign` | A StackDesign job's walls and setup, its cabinets and Systainers, the inventory and the inventory report, a wall's elevation | stack-walls-setup, stack-cabinet, stack-elevation, stack-inventory-report |
| `shop-standards` | The Company Standards on Shop Details (units, defaults, rounding, glue-ups, labels), and the shop's pricing tables | company-standards |
| `requests-and-feedback` | What your AI changed, and undoing a change; a bug report or feedback for the CabDesign team; exact length math and units | check-approvals, feedback, unit-converter |

## What is new in 0.4.21

No change to the tools: still 283 tools, 14 everyday ones.

- **Hinge plate holes at the maker's printed size, with the page** (hardware, cut-list): a Salice BAP plate with pre-mounted Euro screws (BAPGR, for example BAPGR39/16) is drilled ø5 x 11 mm and a knock-in BAP7R ø10 x 11.5 mm, as Salice Silentia+ USA p.62 prints them, and each hinge plate hole line names that page; a shop row's own Screw Hole Diameter and Screw Hole Depth, both set, still win.

## What is new in 0.4.20

No change to the tools: still 283 tools, 14 everyday ones.

- **Where Blum's hinges are sold** (hardware): Blum's built-in hinges, mounting plates and the 70T3553 limiter that Blum's 2025 US hinge catalog prints name the United States; in Canada and International they read as not stated by Blum, never as not sold.
- **A hinge's Default Plate reaches the connector's drilling** (hardware, cut-list): `designer_get_part_drilling` and `designer_send_to_cut_list` drill each door for the plate the shop set on its hinge, as the Designer's own Send To Cut List does; a plate row's id given as the Default Plate saves that row's part number.

## What is new in 0.4.19

No change to the tools: still 283 tools, 14 everyday ones.

- **The design audit, read as CabDesign answers it** (design-room): the findings in the answer's order, never dropped or re-ranked; a finding whose check names no source yet has `source` null and `not_sourced` lists that check; a drilling finding has no fix; after a fix, the audit read again says what it lists now.

## What is new in 0.4.18

Still 283 tools, 14 everyday ones; no new tool. `designer_set_room_look` takes one `floor`, `floor_angle_deg` and `solid_walls` in place of `floor_color` and `floor_style`.

- **The room's look in one pop-up:** one floor choice, its direction and Solid Walls (design-room).
- **Hinges by door material and angle:** a Salice Universal CB glass or 8 mm panel door takes its own part and bores no cup, the Series 200 rows hold their figures by angle, and a Grass pick drills as Grass's own on every project (hardware).
- **Salice Futura runners** carry Salice's screw rows (hardware).
- **One row per part** on a maker or SKU change and on a copy (hardware).
- **Every Designer send carries its drilling stamp,** and hinge holes name the cup pattern's page (cut-list).
- **Costs not known:** the category total and Materials Subtotal read Not Known, unknown labor reads Not Set, and Pricing Setup says where a real job's overhead is set (quote-and-reports).
- **A face frame drawer bank taller than its face** is cut to fit and said; SERVO-DRIVE's power supply is on the buy list (edit-cabinets).

## What is new in 0.4.17

No change to the skills or the tools: still 283 tools, 14 everyday ones. This release readies the plugin for Anthropic's plugin directory.

- **The listing's icon.** The plugin's manifest names its icon, `assets/logo.png`, for the directory listing. Claude Code does not read it, so nothing changes in an app.
- **Installing the Gemini CLI extension.** The setup guide now points to the Gemini CLI's own guide to installing extensions, with this repository's address, in place of a command to copy.

## What is new in 0.4.16

Still 283 tools, 14 everyday ones; no new tool. `designer_audit_design` takes `ideas`, and `outputs_get_report` and `outputs_print_report` take `print_for` and `drilling_only`.

- **Your own ideas in the audit.** Send your ideas back to `designer_audit_design` with `ideas`: each one it can cite comes back with its source and a fix tried on a copy, each one it cannot is a question with `why_asked`; one trial per answer across fixes and ideas. The Designer page's Audit This Design button gives the same audit as a Design Audit card (design-room).
- **Face frame runner screws on a flush side are drilled.** Each is the maker's figure from the frame's front face less the frame's thickness, from the side's own front edge; the stile, blocking, an inset front and a box taller than its opening are still said, not drilled. A drawer bottom carries the chosen clip's screw marks and a drawer back its hook bores (hardware, cut-list).
- **A pull's holes come from its own row on every send.** Every route to the Cut List reads the pull's row as the library holds it then, with one mark that says so when the row has no hole count or centers (hardware, cut-list).
- **Runner packaging and cabinet member.** Maker Packaging says the box the maker packs a runner in, and a slide's `specSummary` names its Cabinet Member (hardware).
- **The hinge calculator by Salice's own pages.** K is searched in the hinge's printed range; a Universal CB door of glass or 8 mm panel takes its own law and K 0 to 22 (`material`), Universal CB is full overlay only, and the Series 200 155 degree cup is 8 mm deep (hardware).
- **The library holds one row per part.** A catalog add answers `in_library` when the library already holds the same maker and part number, its own or a built-in one; a merge that keeps the built-in row is refused when a project picked a copy (hardware, materials, design-room).
- **Labels and the CNC pack.** Each part's label prints its fixed shelf joints and pull holes; a served fixed shelf's Domino mortises are `shelf_joint` rows; a job the Outputs page hands off keeps the drilling settings (cut-list).
- **The drilling sheet.** `drilling_only` prints the Assembly Report's Drilling section alone, and `print_for` prints it for another 32 mm tool without changing the project (quote-and-reports).
- **Drilling settings back to Not Set.** `none` puts a shop's drilling setting back to Not Set (shop-standards).
- **Costs by category and the overhead.** Cost By Category reads Not Known for a category with an unpriced line; an overhead never set reads Not Set in the job estimate; In Your Labor Rate and Not In This Price say how the overhead stands (quote-and-reports).

## What is new in 0.4.15

- **Audit the whole design.** `designer_audit_design` (new) lists every check's finding worst first with its source, the drilling problems included, and a `fix` for each: one change tried on a copy first (`preview`: what it clears and adds), or where on the Designer page the person makes it; your own ideas come after the findings and cite a source (design-room).
- **Drilling problems.** `designer_get_drilling_problems` and `cutlist_get_drilling_problems` (new, 283 tools) list holes that overlap or meet, a 32 mm hole a screw left out and what could not be placed, as the Cut List's Problems sign shows them, and `designer_get_problems` and `designer_check_design` carry the same rows in a `drilling` block, listed and never counted; they inform, never block (design-room, cut-list).
- **Fixed shelves held by their joint are set from here.** `fixedShelfJoints`, `fixedShelfHeldBy` and `dominoFirstMm` on `designer_set_project_defaults`, `new_projects_fixed_shelves_held` and `new_projects_domino_first_tenon` on `shop_set_cabinet_defaults`, `designer_set_cabinet_joint` at `side-fixed-shelf`, and `designer_get_cabinet_joints` reads the shelf's row; the bench sheet, the CNC pack (`MARK_SHELF_LINE`, `SLOT_W..._Z...`, FIXED SHELF JOINTS BY HAND) and each part's `lines` carry the joint. 0.4.14 said production refused these keys (edit-cabinets, shop-standards, cut-list).
- **Pulls are placed and printed.** A pull row's own Door Offset and Drawer Position place every pull that wears it; the bench sheet prints its holes and the CNC pack drills them, or marks them when the row has no hole size (hardware, cut-list). 0.4.14 said pull holes were not printed.
- **Each part's bench sheet lines.** `cutlist_get_part_drilling` and `designer_get_part_drilling` give each part's `lines`, the bench sheet's Drilling block word for word; the Assembly Report has a Drilling section under each cabinet; the CSV's Hinge column measures from the project's end (cut-list, quote-and-reports).
- **Blum and Grass hinges by their own catalogs.** A new project bores, buys and counts Blum hinges by Blum's 2025 US catalog and Grass hinges by Grass's own pages (overlay law, plates, cup pattern, reveal, hinges per door, face frame hinges and plates); a saved job keeps its numbers until it takes the corrections, and a saved job's Changed Since You Saved row says what a corrected maker number moved (hardware, design-room). Grass hinges and plates do not state Canada; 0.4.14 said every Grass America part was sold there.
- **Opening limiters.** Eight built-in limiters (Salice and Blum) with their angle and page; the buy line cites the part's page; one door takes its own limiter with `door`; a door that swings into a wall or a front standing forward gets a Problems row with its maker's limiter and a `take` (hardware, design-room).
- **Refresh from the library.** A saved cabinet's copy of a part that the library now changes is offered as a row with `changes`, and `refresh_all` refreshes every older copy in a room in one change; `hardware_update_from_maker` writes over the connector with a `change_id` (design-room, hardware).
- **Merging duplicates moves the picks.** `hardware_merge_duplicates` now moves every cabinet's pick, project default and saved hardware set to the kept row (`picks_moved`, `projects_changed`) (hardware).
- **A cost not known.** The working quote reads Not Known, never $0.00 or a 100% margin, when no cost is priced, and At Most while part of it is; its `rate` says whether the customer sees the feet and the rate (quote-and-reports).

## What is new in 0.4.14

- **Maker-cited drilling and runner rules.** Salice's hinges, plates and limiters say where Salice sells them; Blum and Grass runners carry their side hole rows, face frame rows and cabinet front datum from each maker's pages; a standard Grass Dynapro on a face frame cabinet names only its own pages; an inset door's hinge plate line and Blum's 2025 cup depth are drilled as the maker prints them, and a saved job takes them with one step (Take The Corrections, `drillingDataRev` on `designer_set_project_defaults`) (hardware, design-room).
- **Update from the maker catalog.** `hardware_update_from_maker` (new, 280 tools) lists with `dry_run` and then writes a maker's correction into a shop's own copy of a built-in part (hardware).
- **Where the holes are read.** A tall part's drilling answers in pages (`holes_from`, `holes_of`), a cabinet can be named by its tag, the bench sheet prints a runner screw line, and `cutlist_print` carries each part's drilling block (cut-list). A pull's holes are stored but not drilled or printed yet (hardware, cut-list).
- **Build Check and prices.** Build Check rows reach the Outputs sign and the Cut List problems, a runner that cannot be installed names its maker's printed minimum (the Salice 610 mm needs 627 mm), a hinge limiter and a plate are priced from the Hardware Library, and a runner whose clip is not chosen says so (design-room, hardware).
- **Drawer runners on the 32 mm holes**, holes counted from the bottom, and the floor under a saved method's numbers (edit-cabinets, shop-standards, design-room). Fixed shelves held by their joint, and a Domino's first tenon stop, are taught as Project Setup and Shop Details rows with no tool yet (edit-cabinets, shop-standards).

## What is new in 0.4.13

- **A saved named cabinet is placed from the connector.** `designer_place_catalog_item` with the row's `catalog_id` from `designer_list_catalog` places a `named-cabinet` row as the Catalog's Saved Cabinets place it, built to the project's standard, on `wall_id` (a wall or an island side) or where the panel places it; one Undo takes it back (design-room).
- **Drawer runners that do not fit.** A picked runner uses the longest of its lengths its maker's printed minimum inside depth lets fit, and a Build Check row says when the picked length cannot be installed (the length, the maker's need, the room, the length used); every Build Check row carries `build_check` (class, tier, need, have) (design-room, hardware).
- **Sizes of an appliance, a filler and an end panel.** A bought appliance or a corner cabinet takes any size above 0; a filler or end panel has no largest size; a floor CabDesign keeps ends "(CabDesign's minimum)"; a placed appliance is resized, moved and removed over the connector (design-room).
- **Where each hole is drilled.** `cutlist_get_part_drilling` and `designer_get_part_drilling` read each hole of a part as the bench sheet prints it, with the maker's document and page; a screw a maker marks but prints no distance for is listed as Not Drilled on the label, Part Notes, bench sheet and Assembly Report; the shop's drilling settings now print and move holes (cut-list, shop-standards, hardware).
- **Slide clips.** A runner's clips are their own part (`slide_clip`, the four built-in Salice Progressa+ clips) and a runner that does not include them buys them on their own buy list line (hardware).
- **A hinge's opening limiters** are named in the hinge options and the hinge calculator (hardware). A saved construction method refuses a screw hole of 0 or less (edit-cabinets). Closet rods closer than a rod are built and said (edit-cabinets).

## What is new in 0.4.12

- **No top on a shop setting.** A length, gap, reveal, depth, rate, markup, tax or tariff you set is kept as typed: a part's own size (a stile, a rail, a board's width) must be more than 0, the others 0 or more, and nothing is moved into a range. A negative or a non-number is refused in words, and where the cut list will not cut a size the answer quotes its sentence. This covers the project's defaults, a front style, the shop's rates and countertop cutout margin, a hardware markup, a job's pricing, a closet rod's `below_mm`, a runner, scribe or top setback length, a corner shape and a board or sheet size (edit-cabinets, shop-standards, hardware, materials, quote-and-reports). The Corner Front Gap and the inset clearance are 0 or more and rounded to 0.1 mm, and the answer says so. A material's own markup (0 to 1000) and tax (0 to 100) are unchanged.
- **Toe kick cut as set.** A project started after 12/05/2026 cuts its toe kick as set: no 200 mm minimum box on a separate base or legs, no board-plus-2 mm floor or depth-less-100 mm ceiling on a plinth setback, no 20 mm minimum sleeper. A project saved earlier keeps its old cut until a toe kick setting is changed in it (`toeKickCutAsSet`) (edit-cabinets).
- **A filler's mounting panel screws.** `filler_mount_screw_count` and `filler_mount_screw_spacing` on `shop_set_cabinet_defaults`, and `fillerMountScrewCount` and `fillerMountScrewSpacingMm` in a project's defaults: both Not Set until the shop sets them, and then the panel gets no screw holes and one note. The screw is the shop's own (shop-standards, design-room, cut-list).
- **A cut list sent from a Designer job** takes that job's drilling settings; its Optimizer drilling options show them read only (cut-list).
- **Part minimums, the rest.** A section divider has no smallest height, only higher than the one under it and inside the box (edit-cabinets).

## What is new in 0.4.11

- **Corrections to 0.4.10.** The Small part sticker (38.1 x 19.05 mm) carries the Lamello line, so a filler's sticker names its grooves ("Tenso P-14 With Preload Clip: 2 Grooves, Back Face" when the full words do not fit); a label library saved earlier gains the line once, after Edges and before Sheet. 0.4.10 said the opposite in the cut-list and shop-standards skills. `door_count` is 1 or 2, one door or a pair per opening (his FD1381 A), and three or more doors come from splitting the box into openings; 0.4.10 and 0.4.9 said any `door_count` is built (edit-cabinets, design-room, hardware).
- **No invented counts and sizes.** No limit on sections, drawers, closet rods, glued layers, islands or buy-list quantities beyond what physically fits (a divider needs room, fronts must fit the face, rods sit a rod apart, a glued stack must leave the box a clear inside); a drawer count that does not fit is refused with the most that fit. No range on a wall's length, height or thickness, an island, an opening, a backsplash or a standoff: only 0 or less is refused, and a size far past usual makes the answer ask whether a unit slipped. His floors on a box's board, back, width, height and depth, and his edgebanding limits of 0.3 to 10 mm, stay (edit-cabinets, design-room, materials).
- **No smallest part.** In a project started after 12/05/2026 a door, drawer box, tilt-out tray, roll-out wall or partition split is cut as drawn; a project saved earlier keeps its old floors and the row says so (design-room).
- **Hinge counts by the maker's chart.** The check lists `hinge_count`, `hinge_chart_width`, `hinge_past_chart` and, in a new project, `hinge_no_chart` (Salice's Silentia+ 100 chart stands in where a maker prints none, with a check the count note: FD1380 A); a `hinge` buy line names a shop's own hinge by its own row and carries `count_chart` in a new project (design-room, hardware, cut-list).
- **Build Check.** Rows for a hinge against a shelf, a drawer runner longer than its cabinet, a drawer box against the part beside it, an inside corner (R-01) and a dead corner (R-02); a pull's Projection (`projection_mm`) is counted at the inside corner; a slide length longer than the cabinet is written with the warning, never refused. The default hinge line steps clear of shelves, and the cut sheet, the labels, the CNC pack and the connector's pack drill the plates and cups at the stepped heights (design-room, hardware, cut-list).
- **Closet rod finish.** `designer_set_project_defaults` `closetRodFinish` sets the project's rod and flange finish; the customer quote names the rods and their finish under Closet Rods (hardware, edit-cabinets, quote-and-reports).
- **Runner drilling from the maker's page.** Side Hole Rows, Face Frame Side Hole Rows, the datum, the drilling document and pages, the back hook hole and the clip fields on a runner row; the runner's screws are drawn, noted and in the CNC pack's `holes.csv`; the hook bores and clip holes are not in the pack yet (hardware, cut-list, edit-cabinets).
- **Smaller.** The Drawer Box Length Rule's `+ S` term adds the sub-front's thickness; `hardware_search_hardware` answers a page at a time; `designer_check_design` and `designer_get_problems` give one label to a hardware fit row; `shelf_places` and `drawer_runner` on the design read; `regionState` `not-sold` on `designer_get_hardware_library`; a newer library drilling is a Worth Knowing row with a one-step take.

## What is new in 0.4.10

- **No 40 mm drawer front minimum, and a new project has no ceiling.** A typed drawer front height is stored as typed; only a front that leaves the others no height is refused, with the arithmetic. A project started after 12/05/2026 has a blank ceiling and nothing is lowered, refused or flagged for it; a saved project keeps reading 96 in. The countertop cutout margin reads no check when empty or 0, and 1 1/2 in (38 mm) when never set. A lazy susan takes the shop's own tray size (`lazy_susan_size_mm`). Four more Worth Knowing kinds in the check (`drawer_fronts_floor`, `framed_as_slab`, `susan_fit`, `ceiling_not_set`) (edit-cabinets, design-room, shop-standards, hardware).
- **Door Gap From Hinge.** `doorGapFromHinge` (`on` or `off`) stands an overlay door off the box by its hinge maker's printed gap (Salice Silentia+ 1.5 mm); the shop's own default is `door_gap_from_hinge`; each hinged cabinet reads `door_face_mm` and `door_gap_mm` (edit-cabinets, design-room, hardware, shop-standards).
- **How the shop drills.** The screw, the measuring edges, Holes Are Drilled, the tool for each kind of hole, the LR32 stop and the Kreg jig's end are set with `shop_set_cabinet_defaults` and `designer_set_project_defaults` and read in the `drilling` lines (shop-standards, hardware, cut-list). No print or hole reads them yet.
- **Drawer runner rules by maker.** Touch, Blum and Grass runners are judged by their makers' own printed minimums, bracket ranges and inset rules, with the page behind each; a part the maker lists for one kind of cabinet is never chosen for the other on its own; a part whose maker does not say whether it sells it in the shop's region is offered and marked `not-stated-by-maker`; `regionState` and a slide's fit figures ride on the hardware search rows (hardware, design-room, shop-standards).
- **Hinge plates and limiters.** A plate is named, priced and drilled from its own row (BAP plates two holes at 21 and 53 mm, BAR and BAV the 37 x 32 pair), the hinge span, A min, plate height and no-layout rows are Worth Knowing with the maker's page, `hardware_hinge_calculator` answers `a_min`, and a hinge accessory (an opening limiter) is its own part kind picked with `slot` `hinge_accessory` (hardware, edit-cabinets, design-room, cut-list).
- **Lamello P-System.** Nine locked Lamello rows with their data, a 14th joint place (Filler To Mounting Panel), copies through `shop_save_connection`, the CNC pack's `lamello-p-system.csv`, the buy list's half lines, the connector's price from the shop's own Hardware Library row, printed label lines and Out Of Spec rows (edit-cabinets, cut-list, hardware, shop-standards).
- **Pricing words.** Every price, labor hour and quote word is in Pricing (Your Pricing for the shop, This Project for one job), never on Shop Details; a shop's own quote takes its price and terms from there and refuses a rate card step in CabDesign's own words; `quotes_make_shop_words` makes a quote's words the shop's; `designer_set_project_pricing_method` takes `scope` `room`, `version` and `keep` (quote-and-reports, shop-standards).

## What is new in 0.4.9

- **A door can be any size.** No skill states a door or box size limit, tells anyone to split a tall box, or mentions a box to tick to accept a size. `door_count` is only a starting count for the width, and any count is built as asked. A door note comes from only two places: a Door Max Width or Door Max Height the shop itself typed (`shop_set_cabinet_defaults` `door_max_width`, `door_max_height`, or Project Defaults, Size Checks), and the picked hinge maker's own hinge count chart, cited by series and page. Both are Worth Knowing notes that change nothing (design-room, edit-cabinets, shop-standards).
- **A hidden mounting panel behind a flush filler.** `designer_set_cabinet_field` `filler_mount_panel` (`left`, `right` or `none`) and `filler_mount_panel_depth_mm`; read back as `filler_mounting_panel`; the cut list has one Filler Mounting Panel row per filler or piece (design-room, edit-cabinets, cut-list).
- **Hardware prices.** Price breaks (`price_breaks`), the stock note (`stock_note`), the Supplier, Supplier SKU and the day a price was read on the shop's own parts; a changed price reaches every cabinet with no re-pick; the buy list says `price_break`, `stock_note`, `price_from` and `each_price` (hardware, cut-list, quote-and-reports).
- **What prices a job.** `designer_set_project_pricing_method` with `table_id` `""` takes the job's own table off so it follows the shop's way of pricing, and the answer names what prices the job (shop-standards, quote-and-reports).
- **A room's floor and ceiling in 3D.** `designer_set_room_look` takes `floor` (a starter floor or the shop's own Flooring) and `ceiling` (`on`, `off`), with `scope` `room` or `all`; scope `all` names each room that keeps its own look. Flooring is its own material kind and is never cut, priced or bought (design-room, materials).
- **A closet rod's finish.** `designer_set_closet_rod` takes `rod_finish` and `flange_color`; the project has its own closet rod finish; the read-back keys are named (edit-cabinets, hardware).
- **The Use The 32 mm System row on the project page** is in Project Setup, Construction Method, Shelves (edit-cabinets).

## What is new in 0.4.8

- **A filler's return, by its face.** The return runs from the back of the filler's face board to the wall, so its depth is the filler's face less its board. A filler added with no depth follows the door face beside it, and setting its return writes that face as its Depth. A filler whose face stands 60 mm or less from the wall is refused until its Depth is set. The cut list cuts the return that long, and says so on the Filler Panel row when it cuts none (design-room, edit-cabinets and cut-list).
- **Use The 32 mm System.** `shop_set_cabinet_defaults` `use_32mm_system` sets whether adjustable shelves rest on the 32 mm holes in new projects, `designer_set_line_boring` `system` sets it for one cabinet, and `designer_set_project_defaults` takes `use32mmSystem` and `lineBoreGrid` for a job. Off keeps each shelf at the height given and the holes still drill; the answer to `designer_set_shelves` says where a shelf rests. A cabinet off the 32 mm grid gets a Worth Knowing note (shop-standards, edit-cabinets, design-room and cut-list).
- **A slide's mount.** A drawer slide's Mount reads Undermount or Side Mount the same way in every read, and `null` sets it back to Not Set (hardware).
- **The slide drawer.** A new slide starts blank, each slide fact is asked once under its kept key, and `hardware_get_item` says which older key a number was read from. A deleted part is taken back with `cabdesign_undo_change`. The word is "Minimum Drawer Height" (hardware).
- **The project discount on a new quote.** A new quote starts with the project's discount, and the quote's Price step can change it for that quote (quote-and-reports).
- **The tool count.** The connector serves 276 tools today, and the README's earlier 267 lines now say so.

## What is new in 0.4.7

- **A filler's return.** `designer_set_filler_return` (`cabinet_id`, `ends` of `none`, `bottom`, `top` or `both`) puts a flat strip of the filler's own board behind an end, back to the wall. `bottom` closes the gap under a filler hung in the upper row, flush with the upper beside it; `top` is for a floor filler. The cut list gets one Filler Return row per return, with no edgebanding. The design-room and edit-cabinets skills teach it.
- **Wall Panel placement.** The Room Items Wall Panel row places the panel over a selected cabinet, else along the widest floor to ceiling run, else in the largest open space, and the answer says where it went (design-room, references/wall-parts.md).
- **One wording fix.** A runner whose socket will not reach the back is a `slide_depth` row of `designer_check_design`, not `slide_mount`.

## What is new in 0.4.6

- **Wall parts.** A Top Filler band along the top of a run (across cabinets and side fillers, to the ceiling, flush with the fronts, cut in pieces where the shop chooses) and a Wall Panel between cabinets are placed on the wall with `designer_add_wall_part`, changed with `designer_update_wall_part` and taken off with `designer_delete_wall_part`. The design-room skill teaches them (references/wall-parts.md); one cabinet's own top filler is unchanged.
- **Fillers at a height.** A filler or end panel given `mount_height_mm` hangs in the upper row and moves with `designer_set_mount_height`; `designer_split_filler` splits a floor to ceiling filler in two so a window stays clear, and the cut list gets one row per piece.
- **Shelves and rods.** A tall's shelf is kept level with the upper beside it (`designer_set_shelves` `align_to_cabinet_id`) and follows it; closet rods go by rule (`designer_set_closet_rod` `place` `below_shelf`, `below_mm`, `double_hang`).
- **Applied panels past the end.** A top or bottom applied panel runs past the cabinet's end, over a filler or to the wall (`extend_left_mm`, `extend_right_mm`, `extend_to_wall`), and a side panel's back edge is set with `sidePanelBackAdjust`; the cut list cuts the longer and shallower panels.
- **Copy another project's standards.** `designer_copy_standards` copies the groups the person keeps (project defaults, slide and foot picks, top fillers, filler face, glued ends' band) from one project to another, after a dry run that shows each group from now to new, in one undo step and with no open page.
- **Hardware by each maker's rules.** A slide's Drawer Box Length Rule; Salice Progressa+ runners judged by the maker's own figures (the face frame runner mount, rear socket figures, one ladder of lengths per range, the derived inset figure, a row with no length); real US Salice plate part numbers, a hinge's Compatible Plates and Default Plate, the Hinge Calculator's Logica fixing; and the shop's Region, which hides built-in parts its maker does not sell there.

## What is new in 0.4.5

- **A change answers only what changed.** A Designer change (and a `cabdesign_run_steps` job of Designer steps) now answers `changes`: each touched cabinet, wall or other row with only its changed fields, and what was added or removed, plus each step's note, ids, `change_id` and warnings. Send `return` `full` with a change for the whole design in `result`. A design read gives each picked part as a short ref, its whole spec once under hardware_specs. Every skill reads the smaller answer back.
- **One part, one row in the Hardware Library.** `hardware_find_duplicates` lists the parts held more than once (the same maker and SKU); `hardware_merge_duplicates` merges one group, with a `dry_run` that shows the comparison and changes nothing, and Undo takes a merge back. A built-in part can be hidden for the shop with `hardware_set_hardware_hidden`, an add of a maker and SKU already held answers `existing_hardware_id` and fills that row with `fill_existing`, `hardware_get_item` reads one part whole, `hardware_update_hardware` sets a part's `family`, and `hardware_set_hardware_specs` takes the part's `note` and a leg's numbers. The hardware skill teaches them.
- **Legs, runners and plates.** Legs go on cabinets from your AI, which cabinets stand on legs is worked out on the server, and a foot that does not adjust to the leg height gets a Problems line naming one that does. A picked runner is judged only by its maker's minimum inside depth, and the inside depth counts the cleat behind the back. A hinge plate line names the same plate on the cut list and the buy list.
- **Cabinets.** The top filler (flush, box or set back) and its height, setback, scribe and board; a filler's depth and its set back from the fronts; a box in sections reports only its sections' shelves; the 3D views draw closet rods and shelves at their real heights; the suggested finished end notice explained. The edit-cabinets skill teaches them.
- **Face frame doors start on full overlay.** A new project's face frame doors are Full Overlay unless the shop saved another style; a saved job keeps its own. `ffDoorStyle` (`full`, `partial`, `inset`) is taught for the job and one cabinet, and the shop-standards skill says where the shop saves its style.
- **Pricing and notes.** A job's pricing method says a table is not in the shop only when the shop's tables were read; cut list notes fit the job and name the picked runner's length. `designer_check_design` now checks the Problems list's rows on the server too.

## What is new in 0.4.4

- **The finished end's settings can be set from your AI.** The applied end panel's six settings (`sidePanelPlinthFront`, `sidePanelFrontDatum`, `sidePanelFrontAdjust`, `sidePanelBottomDatum`, `sidePanelBottomAdjust`, `sidePanelToeKickNotch`) go through `designer_set_project_defaults` for the job and `designer_set_cabinet_construction` for one cabinet. `door-front` on `sidePanelPlinthFront` brings the end flush with the door front and cuts the toe kick between the ends. The edit-cabinets skill teaches them.

## What is new in 0.4.3

- **The delete tool is marked destructive.** `designer_delete_room_object` now tells your AI app it removes something, so apps that confirm destructive tools ask first. The deletion can still be undone with `cabdesign_undo_change`.
- **The wall hints are fixed.** The connector's wall wording now says which wall tools take a wall, and its ask-first card names boards. The tool list is 276 tools today, and it grows as CabDesign adds more.

## What is new in 0.4.2

- **The working quote has verbs.** Your AI can read the open quote on the Quotes page (`quotes_get_open_quote`), explain any figure in it (`quotes_explain_figure`), try a change on a copy first (`quotes_what_if`), and change it (`quotes_change_quote`). It reads and changes Pricing Setup the same way (`quotes_get_pricing_setup`, `quotes_change_pricing_setup`).
- **Changes apply at once and can be undone.** `cabdesign_undo_change` now also takes back a quote or Pricing Setup change. Nothing is ever sent: no step sends, presents, signs, charges or orders anything, or writes to your customer.
- 276 tools today (the list grows as CabDesign adds more); the default list is unchanged. The quote-and-reports skill teaches the six verbs.

## What is new in 0.4.1

- **The design read is slim.** `designer_get_design_state` answers in about 2.4k characters: the shop's library and edgebanding come back as counts, and `designer_find_material` finds those rows with their ids. The materials skill says so.
- **Plinth setbacks.** `designer_set_project_defaults` now says how the plinth setback (`toeKickRecess` from `toeKickRecessFrom`) and the flush plinth (`toeKickFlush`) are set.
- **Restoring a version keeps its name, folder and thumbnail.** The tool list is still 261 tools.

## What is new in 0.4.0

- **Every page of both sites has a skill.** The 10 skills now teach all 261 tools: your projects and their versions (your AI can restore one, with a safety copy of the project kept first and one Undo), your account, the Designer (walls, cabinets, your own catalog, named cabinets, floating shelves, plan colors, guide lines, the Problems list, drawing sheets), the shop's styles, material sets, hardware sets, connections and joinery types, your materials and hardware libraries, finish colors, the cut list, StackDesign jobs and their inventory, the estimate, quotes and every report.
- **Changes are made at once, and any change can be undone.** Your AI says what it made, reads it back, and offers Undo. A job of several changes is one call, made whole or not at all.
- **A few steps stay yours, on the page.** Restoring a version as a new design or a StackDesign job's version, the print button of the shop floor labels and the customer quote, the 3D page of the print packet and the Project Intake form are on the page, and your AI sends you there. [COVERAGE.md](COVERAGE.md) lists every page, its tools and its skill.

## Quick start

1. Install the plugin. In Claude Code:

   ```
   /plugin install cabdesign --marketplace cabdesign-app/cabdesign-plugins
   ```

   [SETUP.md](SETUP.md) has the steps for Claude, Claude Code, Codex and the Gemini CLI.
2. Start a new chat and run `/cabdesign:get-started`.
3. Sign in to CabDesign when your AI app asks, and allow the permissions you want. To let your AI make changes, allow the permission to change your designs.
4. Ask for the work. Your AI makes it in CabDesign, says what it built, and undoes any change you want back.

## Design principles

- **Build, then check.** Your AI makes each change at once and reads back what CabDesign answered before the next one. It names what a removal takes out and asks you first, and any change can be undone.
- **Only real values.** Sizes, prices, ids and catalog codes come from CabDesign or from you, never from a guess. A size seen only in a picture is asked for.
- **Your unit, your settings.** Sizes are said in your project's unit, and your own project defaults, shop rates and material names come first.
- **Short and one step at a time.** Replies are a sentence or two, with one next job.

## Tested with

Measured with `claude plugin eval` (see `evals/cabdesign/` at the repository root) on Claude Sonnet, 11/11/2026, Claude Code 2.1.322: 5 of 5 cases pass with the plugin (overall score 1.0), answered from mocks of the CabDesign tools with no account connected. Those cases checked that a change was reported as waiting for your Yes, that sizes go out in millimeters and come back in your unit, that a missing size is asked for, that a request's status is read once, and that the job's material uses the job default. Version 0.3.0, against the connector's tools as production serves them on 12/02/2026 (Claude Code 2.1.334, Claude Sonnet, one run each): 11 of 11 cases pass, one or more for each of the 10 skills: a rename, a saved version and a new cabinet group made at once, a new wall with its length and name as one job, a new StackDesign wall with its width as one job, the CNC pack handed over by its one-hour link, a hardware part, a shop standard, three quote charges, an offer to the shared catalog, and feedback sent with the person's choice of updates. The skills are written for Claude Sonnet or Opus; a smaller model may skip steps.

## Support

support@cabdesign.app · [Privacy](https://cabdesign.app/privacy) · [Terms](https://cabdesign.app/terms)
