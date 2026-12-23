# CabDesign

Cabinet design workflows for your own AI app, powered by your CabDesign account through the hosted CabDesign connector at `https://studio.cabdesign.app/v1`.

The connector gives an AI app CabDesign's tools: 336 of them, the same ones CabDesign's own assistant uses. Its address lists 13 everyday tools and a small front door: `find_tools` finds any other tool by plain words or its exact name, and `run_read`, `run_add` and `run_change` run it, so a session starts cheap and every tool stays reachable. `https://studio.cabdesign.app/v1?tools=all` lists every tool instead, for an app that searches tools itself or wants a permission rule per tool; the skills work at either address. This plugin adds the tasks: which tools to call, in what order, when to ask the person, and when to stop. Your AI makes each change in CabDesign at once, reads back what it built, and can undo almost any change with one call.

## What you get

Ten skills, one per task a shop does. A skill's description is all an app loads at the start; its steps for each task are in its `references/` folder and load only when that task is asked for. Start with `/cabdesign:get-started`.

| Skill | The tasks | Its references |
| --- | --- | --- |
| `get-started` | First run: check the connection, explain how changes and Undo work, open a project; start, rename, copy, open or delete a Designer project or StackDesign project; save, list and restore versions; the project's customer and numbers; set a project up like earlier ones; read your account (plan, renewal, email updates); measure a wall at a lead's shop visit | onboard, manage-projects, setup-from-earlier, account, shop-visit |
| `design-room` | Walls and cabinets from your pictures and words; islands; windows, doors, columns, appliances and sinks; a Top Filler along the top of a run or a Wall Panel on a wall; floating shelves; the rooms of a project; what the Designer shows (plan colors, grid, guide lines); your own catalog and named cabinets; the Problems list; check a design, undo a change | design-room, designer-facts, room-items, wall-parts, job-rooms, designer-show, designer-catalog, floating-shelf, check-design |
| `edit-cabinets` | A cabinet already in the design (fronts, drawers, shelves, finished ends, handles, sink base, its box); how the project is built; saved styles and sets; joinery and the Joinery Library | edit-cabinet, setup-construction, styles-and-sets, set-joinery, joinery-library |
| `materials` | The project's boards, edgebanding and grain; a supplier price list into your library; tidy or back up the library; what a quantity costs; Shop Sheet Stock and offcuts; laminated panels; finish colors; the shared CabDesign catalog | set-materials, import-supplier-pricing, manage-library, cost-calculator, sheet-stock, laminated-panel, finishes, shared-catalog |
| `hardware` | A manufacturer's hinge, slide, pull, knob, leg or lift on cabinets; the Hardware Library; Gola; the countertop, backsplash, hardware finish and hardware set | cabinet-hardware, hardware-library, gola-profiles, countertop-and-hardware |
| `cut-list` | Send the design to the cut list, lay out the sheets, the parts, totals, yield, cost and buy list; cut list parts by hand or from a photo of fronts; the CNC shop pack, prints and exports | cut-list, cut-list-parts, cnc-pack, spec-photo |
| `quote-and-reports` | The Designer's estimate, a project's own rates and charges, extra items and spare parts, the shop rates and company details; saved quotes and new versions; every report on the Reports page, read or printed; the plan and elevation drawing sheets | quote, extra-items, print-drawings, reports |
| `stackdesign` | A StackDesign project's walls and setup, its cabinets and Systainers, the inventory and the inventory report, a wall's elevation | stack-walls-setup, stack-cabinet, stack-elevation, stack-inventory-report |
| `shop-standards` | The shop's standards on Shop Details (units, defaults, rounding, glue-ups, labels), and the shop's price lists | company-standards |
| `requests-and-feedback` | What your AI changed, and undoing a change; a bug report or feedback for the CabDesign team; exact length math and units | check-approvals, feedback, unit-converter |

## What is new in 0.4.48

Words only; the saved tool list is unchanged at 336 tools, 13 everyday.

- **The customer's design view** (quote-and-reports): View Your Design In 3D is made on the shop's own computer from a saved quote version, with Make It In The Designer on Review And Save. No tool can make it, and the skill says so.

## What is new in 0.4.47

The skills say what the screens say now. The saved tool list holds 336 tools (`intake_set_client_quote_defaults` is new), 13 everyday, none renamed.

- **Project, and Manufacturer** (every skill): the screens say Project and Manufacturer, so the skills do too. A tool's own names keep theirs (`maker`, `job_minimum`, `detail` `job`). A piece of work for the AI is a task, and one `cabdesign_run_steps` is one call.
- **Labels as the pages show them now**: I Cut This Project: Update My Rack, What This Project Needs, Every Room In This Project, This project's assignments, Project Minimum, By The Linear Foot, Price List, Review And Save, Print Or Save As PDF, Copy To Edit, Deleted Built-In Parts, Columns and Saved Settings on a report, and Dex.
- **Sending a design to the cut list again** (cut-list): a change made on the Cut List to one of the design's parts is kept, and the answer names each part the design changed too.
- **Quote links** (quote-and-reports): a new send turns no other link off, and a link turned off also takes its quote out of the customer's space.
- **One client's own quote defaults** (quote-and-reports): `intake_set_client_quote_defaults`, read back with `intake_get_client`.
- **A long report comes a page of rows at a time** (quote-and-reports): `next_cursor`, with `sort` and `saved_setting`; a priced customer quote prints as a file too.
- **Blum runners** (design-room, cut-list): a drawer box on a Blum runner is cut to Blum's printed length, and the rear bracket is on the buy list.
- **An appliance's size** (design-room) comes only from the person or the manufacturer's page.
- **What Undo cannot take back** is said: a quote's mark, a quote email, the rack update after a cut.

## What is new in 0.4.46

Words only, and two tools taught: the saved tool list now holds 335 tools (`intake_attach_project_file` is new), 13 everyday, none renamed; the served words and fields of 14 others changed with the refresh.

- **Attach a photo, drawing or PDF to a shop visit** (get-started): `intake_attach_project_file` takes the project's id, a name and an `image_url` (https) or an `image_base64` with its `media_type` (JPEG, PNG, WebP, GIF, HEIC, HEIF or PDF), a `note`, a `sitting_id` when a sitting is open and `from_client: true` for a file the client sent, which shows From The Client; it answers the file's id and Sent, a repeat with the same `idempotency_key` lands on the same file, a kind it will not keep writes nothing, and there is no Undo yet. `intake_list_project_files` lists a project's photos and files with their notes. (P5064)
- **A visit held over several sittings** (get-started): `intake_get_visit` lists the sittings, and `intake_set_visit_measure` takes a `sitting_id`, so a change shows its sitting. (P5064)

## What is new in 0.4.45

Words only: no tool is added or renamed.

- **One call, and the kinds named** (design-room): the older "add it, then change it with `x0_mm`" sentence is gone, since `designer_add_room_object` places a measured spot in one call; its kinds are named: column, post, outlet, switch, vent, pipe, gas line and light, with the decorative kinds. (P5397)

## What is new in 0.4.44

Words only: no tool is added or renamed.

- **Place an outlet, switch, vent, pipe, gas line or light in one call** (design-room): `designer_add_room_object` takes `wall_id`, `kind`, `width_mm`, `height_mm`, `depth_mm`, `x0_mm` from the wall's left end to its left edge and `y_mm` from the floor to its bottom edge, so a place a visit measured is added once; for a place measured to its center, take off half the width and half the height. (P5397)

## What is new in 0.4.43

Words only: no tool is added or renamed.

- **Direct Cost and Break-Even read At Least** (quote-and-reports): while part of the cost is known, Direct Cost and Break-Even are what is known so far and the quote reads them At Least; the plugin says "at least". (P5395)

## What is new in 0.4.42

Words only: no tool is added or renamed.

- **The button is Change This Project's Prices** (quote-and-reports, shop-standards): Pricing, Current Project has Change This Project's Prices as the button's name; the plugin says the same, and a project's price list is picked there. (P5142)
- **Price a cabinet as one of the shop's kinds** (shop-standards): `designer_set_cabinet_field` with `pricing_kind` prices one base, wall or tall cabinet as a kind of the shop's own, `""` takes it off, another family's kind or an unknown key is refused naming the shop's kinds, and the quote's Price step names the kind under Priced From; one `cabdesign_undo_change` puts it back. (P5040)
- **A typed price on the customer's copy** (quote-and-reports): when the shop types a price, the customer's copy prints it as the price; By Cabinet lists each cabinet with All Cabinets at the typed price, with no list amounts and no minus line, and By Room prints as One Total. (P5046)

## What is new in 0.4.41

Words only: no tool is added or renamed.

- **Confirmat and dowel settings in StackDesign's Build Parameters** (stackdesign): beside How the box joins, a new project has Least Panel For Confirmat Screws and Dowel Depth Into The Side, both blank at the start (a blank Least Panel means no thickness check, a blank Dowel Depth means dowel holes placed with no depth until set); an older project keeps the Confirmat and dowel rules it was marked with. (P4775)
- **An oven tower made after the rule shows no row** (cut-list, quote-and-reports): the Changed since you saved row for the fronts under and over a GE or KitchenAid oven is for a tower saved before 12/10/2026; a tower made after shows none. (P4775)

## What is new in 0.4.40

Words only: no tool is added or renamed.

- **Every audit finding names its source** (design-room): a manufacturer's page, your own setting, the geometry, your words, or CabDesign's own default said aloud; a drilling note's source can be CabDesign's own 8 mm rule. (P4793)
- **Oven tower fronts in Changed since you saved** (design-room, cut-list, quote-and-reports): a tower saved before 12/10/2026 shows a row naming the fronts under and over a GE or KitchenAid oven, each now and as saved, shorter by the manufacturer's clearance (GE-I p.3, KA-I p.5); nothing is re-picked, and a tower made after the rule shows none. (P4964, P5317)
- **The Buy List's hardware notes over the connection** (cut-list): `outputs_get_buy_list` now answers with the notes the Buy List page shows beside its Hardware group. (P5382)
- **A refused Domino joint says why on the Buy List and the price popover** (edit-cabinets): the Domino Wall sentence the Problems list gives, also when the project's Domino joinery type is what the wall rules out. (P5383)

## What is new in 0.4.39

Words only: no tool is added or renamed (the saved tool list still holds 334 tools, 13 everyday; the served words of `hardware_hinge_calculator` and `quotes_change_quote` changed).

- **A wall part may touch a cabinet** (design-room): it may meet a cabinet end to end; an overlap is refused naming what is in the way, where it stands and the overlap, and on a wall that starts at a corner the run starts past it (`designer_layout_run`'s `run_start`). (P5188)
- **Assumptions and Change Orders** (quote-and-reports): two blocks of the shop's own words, set in Pricing, The Words On Your Quote, printed each under its own heading only when the shop writes them, with a Print On This Quote switch on each quote (`info.set` blocks `assumptions` and `changeOrderTerms`). (P5168)
- **Which price each cabinet took** (quote-and-reports): the quote's Price step names it for each cabinet (this project's own price, its catalog cabinet's own price, its kind's price, or the Base, Wall or Tall price); it never prints on the customer's copy. (P5040)
- **More built-in appliances in a section** (edit-cabinets): a combi over an oven, a speed oven, a microwave or microwave drawer, a coffee machine and a warming drawer, each from its manufacturer's sheet, read back in `appliance_openings`. (P4838)
- **Sections on a face frame** (edit-cabinets, design-room): stacked sections now build on a face frame cabinet, each divider with a hardwood mid rail; side-by-side bays stay frameless, and a built-in appliance section is refused on a face frame. The old line saying sections are frameless only is gone. (P4814)
- **Joinery and filler rules from the manufacturers' own pages** (edit-cabinets): the Domino Wall setting and its refusal words in the Problems list and the joints read; the diagonal corner's hinge block plate (marked with a note at 40 mm, refused in words at 38 mm); SERVO-DRIVE beside Tip-On as a note, never a refusal; a filler's mounting panel cut whatever the gap, with the gap said. The old rule that a filler face 60 mm or less from the wall is refused is gone: a typed Depth is kept as typed. (P4775)

## What is new in 0.4.38

Words only: no tool is added or renamed.

- **Starting a quote opens the one that exists** (quote-and-reports): `quotes_start_quote` on a project that has a quote opens that quote where it was left, and a new one opens on the first step that needs an answer; `quotes_get_open_quote` names that step and its main button. It no longer refuses when a quote exists. (PA31)

## What is new in 0.4.37

Words only, and one tool taught: the saved tool list now holds 334 tools (`cutlist_delete_project`), 13 everyday, none renamed.

- **A cabinet in sections names its section** (cut-list): a part reads "Door, top section" on the parts list, the CNC pack and its drilling reads, and its `part_key` carries the section. (P4816)
- **A send keeps what was added on the Cut List** (cut-list, stackdesign): a send again replaces the parts the design or project sent before and keeps the parts added by hand. (P5273)
- **Delete a cut list project** (cut-list): `cutlist_delete_project` through `run_change`, with Undo, refused for the only project. (P5252)
- **The shop visit reaches the Designer's wall** (get-started): applying the visit places the outlets, switches, vents, pipes, gas lines and lights and keeps each wall's conditions and notes with the wall in From The Visit. (P5063)

## What is new in 0.4.36

Words only: no tool is added or renamed.

- **An appliance is not priced or counted as a cabinet** (quote-and-reports, shop-standards): an All Cabinets charge never takes an appliance, a cabinet above or beside one is still charged, an appliance is never listed among what is missing from the cost, and Pricing, This Project, the Quotes page and the quote reads count cabinets and appliances apart. (P5243, P5261, P5262, P5266, P5267)
- **The shop's own answers** (shop-standards): Taxed or Not Taxed for each kind of charge in Your Pricing (Q32), the shop's own cabinet kinds, Add A Cabinet Kind and Price As (Q34), and asking for the shop's kinds and project types before setting prices (Q38).
- **On a quote** (quote-and-reports): a price can be changed while a quote is open (Q42), and a dropped connection keeps what was typed (Q45).

## What is new in 0.4.35

333 tools, 13 everyday ones (the everyday list is unchanged). Three new tools, each taught (P5120), and three intake tools taught for the first time (P5063).

- **Send a quote and its customer links** (quote-and-reports): `quotes_send_quote` emails the customer a private link to approve a saved quote, only the newest version, at once and only on the person's clear go after the AI names who it goes to, which quote and which version; the email cannot be taken back, and Undo turns off only the link it made. `quotes_list_quote_links` lists a quote's links, and `quotes_turn_off_quote_link` turns one or all of them off, with Undo. A saved quote's customer copy is drawn by See What Your Customer Gets. (P5120)
- **A wall measured at the shop visit** (get-started, design-room): `intake_set_visit_measure` measures one wall of a lead's visit, its name, lengths, what is on it, how it is out of true and its notes, every length as the person typed it, and `intake_get_visit` reads it; Go To Design (`intake_go_to_design`) builds no walls, Dex's draft builds the walls with their windows and doors, and the outlets, conditions and notes stay on the visit for now; a wall measured again is never moved by itself, the person picks Use The Measurement, Keep The Design or Use All on From The Visit. (P5063)
- **Both edges named** (cut-list): a Divario bore line gives "from the finished front edge" and "from the sawn front edge". (P5182)
- **Dominos on a notched side** (cut-list): on a base whose sides are notched for the toe kick, the bottom row of Dominos, dowels, Confirmat screws and Lamello connectors joins the bottom panel on the notch shoulder, so every tenon is drilled and the Buy List counts them all. (P5233)

## What is new in 0.4.34

330 tools, 13 everyday ones (the everyday list is unchanged). Three served tools are taught now (P5120), and two sets of words follow the product.

- **Record a payment, archive a quote** (quote-and-reports): `quotes_record_payment` records a payment taken by hand, only on the version the customer accepted (otherwise "Record a payment once your customer accepts this quote."), with Undo; `quotes_archive_quote` and `quotes_unarchive_quote` move a quote under Archived and back, each with Undo.
- **Current Project** (quote-and-reports, shop-standards): the Pricing page's name for one project's prices is Current Project, and its button is now Change This Project's Prices. (P5132)
- **Title Case control names** (get-started, setup, coverage): Version History is the project menu's row. (P5150)

## What is new in 0.4.33

303 tools, 13 everyday ones. One served tool is taught now: `quotes_start_quote` (P4893). Eleven tools are new and not taught here: the Sample Book switches (`catalog_set_show_at_visits`, `hardware_set_show_at_visits`, `materials_set_show_at_visits`, `shop_set_show_at_visits`), the intake lists (`shop_get_intake_settings`, `shop_set_intake_list`) and the intake visit tools (`intake_get_visit`, `intake_go_to_design`, `intake_list_projects`, `intake_new_lead`, `intake_set_visit_fields`); they wait for their own release.

- **Start a project's working quote** (quote-and-reports): `quotes_start_quote` starts the working quote of a project that has none, as Quote This Project on the Outputs page does, so `quotes_price_again` and `quotes_save_version` have one to work on; it is refused when the project already has one or the shop's pricing is not set up, and Undo puts it aside while it is untouched. (P4893, P4949)
- **A deleted project is set aside** (get-started): its saved quotes stay, and the reply names them. (P4949)
- **The quote's own words** (quote-and-reports): a version the shop handed over is Given To Customer, never Sent unless a link or an email went; a quote's status is `state_words` and its day `state_day`; the Before You Save rows (`missing`, with `ready`) never block a save; Project, never Job, and Project Location, never Job Site. (P4949)
- **The shop's settings reach the quote** (quote-and-reports): the shop's valid days and cancellation period reach every new quote, 0 days is the shop's own figure, and a payment schedule is kept as the shop typed it. (P4949)
- **Every Designer change names its project** (every skill): a Designer change with no `project_id` is refused and changes nothing, a call that makes its project with `designer_new_project` needs none, and a parts or Outputs read with none answers the account's last saved project and says which in `project_note`. (P4949)
- **A cabinet in sections is drawn section by section** (design-room, quote-and-reports): the Elevation, the Cabinet Editor's Inside Section, the printed elevations and the quote's pictures. (P4811)
- **Bays and sections combine** (edit-cabinets): one cabinet in bays side by side, each bay its own stack of sections, sent as one zones list with a `partition` between two bays; the closet-bays starter was taught in 0.4.32. (P4814)
- **A Domino cabinet's mortises** (cut-list): on the drilling read, the CNC pack and the bench sheet once the room is sent to the Cut List, one for each Domino tenon the Buy List counts. (P5077)
- **An over-the-range microwave over its range** (design-room): added to a wall that has a range, it hangs centered over the range. (P5076)

## What is new in 0.4.32

292 tools, 13 everyday ones. Seven new tools, six of them taught: `designer_edit_cabinet_sections`, `designer_set_appliance_look`, `designer_build_into_cabinet`, `designer_set_cooktop`, `quotes_get_customer_copy` and `shop_set_payment_schedule`. `quotes_start_quote` is served and not taught yet: production refuses it until its fix lands (P4893). `designer_get_cut_list_summary` left the everyday list, and the skills reach it with `find_tools`, then `run_read` (P5004). New fields taught: `starter` of `designer_add_cabinet`, the kind `otr-microwave` of `designer_add_appliance`, `cooktop` and `insert` of `designer_set_cabinet_field`, `site_address`, `customer_phone` and `customer_email` of `designer_set_job_details`, `phone` and `email` of `shop_set_company_identity`, `time_zone` of `quotes_save_version` and `quotes_price_again`, the steps `info.set` and `real.pictures` and five `proposal.set` keys of `quotes_change_quote` and `quotes_what_if`, and `mounts` of `designer_set_closet_rod`.

- **Sectioned starters and Split Into Sections for every shop** (design-room, edit-cabinets): `designer_add_cabinet` with `type` `tall` and `starter` (`drawers-doors`, `pantry`, `closet`, and `closet-bays` for three bays in one box) places the catalog's tall cabinets in sections, every divider from the shop's own standards; `designer_list_catalog` lists them (`sectioned-starter`) and `designer_place_catalog_item` places one by its id; the Cabinet Editor's Split Into Sections now shows for every shop on a frameless base, tall or upper. (P4812, P4814)
- **One section at a time** (edit-cabinets): `designer_edit_cabinet_sections` splits, removes or moves any section, sets the heights equal, by a ratio or typed (a typed height locks that section), and sets one drawer front's height in a drawer section, each change one undo step. (P4813)
- **Section presets** (edit-cabinets): `designer_edit_cabinet_sections` with `op` `preset` fills one section with a Drawer Bank, an Appliance Opening (a built-in microwave's opening set from its manufacturer's printed cutout, each check naming the manufacturer's document and page), a Hamper Pull-Out, a Rod Tower, Open Shelves or one the shop saved; saving, showing, hiding and removing the shop's own stay on the Cabinet Editor page. (P4815)
- **Appliances drawn as what they are** (design-room): `designer_set_appliance_look` sets an appliance's style by its kind (a French door or side-by-side refrigerator, a chimney or under-cabinet hood, a double, single or microwave over oven wall oven) and its finish (stainless, black stainless, white or black), only how it is drawn, and `designer_get_design_state` reads each appliance's `appliance_style` and `appliance_finish`. (P4834)
- **The oven tower** (design-room, edit-cabinets): a tall built in sections around a GE, Bosch, KitchenAid or Miele double wall oven, its opening sized from the manufacturer's cutout (`designer_add_cabinet` zones with front `appliance` and `appliance_model`, the fit read in `appliance_openings` with each document and page), and `designer_build_into_cabinet` builds an old wall oven stack into one, one Undo. (P4836)
- **Cooktops, an over-the-range microwave, wood hoods and panel-ready fronts** (design-room, edit-cabinets, hardware, cut-list, quote-and-reports, shop-standards): `designer_set_cooktop` puts a Bosch cooktop's printed cutout into the countertop over a base, listed on the Bill of Materials' Countertop Cutouts; `designer_add_appliance` takes `otr-microwave`; `designer_set_cabinet_field` `insert` makes an upper a wood hood; `panel_model` cuts a dishwasher's or refrigerator's panels from the run's door stock; and the Buy List lists every appliance last, supplied by others, never bought or priced. (P4839)
- **Closet rod ends of two kinds** (hardware, edit-cabinets): a Rod Support row says its Mount Kind, Designed For The 32 mm Hole System or Designed For A Fixed Installation, and its Rod Center Above Lower Pin; a cabinet takes only a support of its rods' kind, set by each rod's Rod Mount (`mounts`), and the built-in rod ends hold both kinds. (P4885, P4869)
- **A rod support's offset reaches the rod** (hardware, design-room): a pick or a refresh hangs each rod On 32 mm Holes at its lower pin's hole plus the support's offset, and an offset typed after the pick comes in through Refresh From The Library, shown before it is applied; no hole moves. (P4955)
- **What the customer would get** (quote-and-reports): `quotes_get_customer_copy` reads the working quote as its customer will, and while customer links are off See What Your Customer Gets shows the shop the email and the paper, marked Not Sent. (P4873, P4893)
- **The quote's customer details, terms blocks and payment schedule** (quote-and-reports, get-started): `info.set` writes a Customer Information block, `shop_set_payment_schedule` sets How You Are Paid, `designer_set_job_details` the site address and the customer's phone and email, and `shop_set_company_identity` the shop's phone and email. (P4912)
- **The quote's layout and pictures** (quote-and-reports): `proposal.set` takes Units, Why Buy From Us, Cabinet Details, Picture Pages and Print Acceptance Lines, and `real.pictures` puts the saved views on the quote in the order given. (P4893, P4912, P4916, P4917)
- **The shop's own date on a saved quote** (quote-and-reports): `time_zone` dates the saved copy with the person's own day. (P4913)
- **A copy that took a built-in part's place** (hardware): deleting it removes the part for good; only Undo of that delete returns it. (P4977)
- **The shared catalog's stock words** (materials): a stock count is refused, never a stock length; a spec carries its own `sources` entry; a closet rod's stock lengths go in the spec. (P4915, P4866)
- **Lighter to load** (every skill, Gemini CLI): the Reports steps moved to quote-and-reports' references/reports.md, read only when a report is asked for; GEMINI.md no longer carries the Designer facts (they come with `/design-room`), so a Gemini session starts at 3,047 tokens, not 7,110; the house rules say a call that made its project answers only what its steps made; and the skills test holds ceilings for one skill body, GEMINI.md and one Gemini command, which `scripts/count-skill-tokens.mjs` now counts in tokens. (P4915)

## What is new in 0.4.31

No new tool: still 285 tools, 14 everyday ones. Skill texts the product now backs (cut-list, edit-cabinets).

- **A Top Filler's mounting strip on the cut list** (cut-list): one Top Filler Mounting Strip row per strip, from the project's carcass board, no edgebanding, grain along its length, its note naming the cabinet tops it lies on and the Top Filler joint it backs; the Top Filler's own rows say it is fixed to its strips.
- **The strip's joint** (edit-cabinets): the Top Filler is joined to each strip's front edge with the project's Filler To Mounting Panel joint, grooved in both parts and counted on the labels, the bench sheet, the CNC pack and the buy list.

## What is new in 0.4.30

No new tool: still 285 tools, 14 everyday ones. New fields on three tools, and skill texts the product now backs (design-room, shop-standards).

- **A Top Filler's mounting strip** (design-room): `designer_add_wall_part` and `designer_update_wall_part` take `mounting_strip` and `mounting_strip_depth_mm`, a strip on the cabinet tops under a top filler so it is screwed to the cabinets and stays flush with the fronts; `designer_get_design_state` reads it back on the part (`mounting_strip`: its depth and each strip's length), and the cut list cuts each strip.
- **The mounting strip's screws** (shop-standards): `shop_set_cabinet_defaults` takes `mount_strip_screw_min_count`, `mount_strip_screw_spacing` and `mount_strip_screw_end_inset`, the screws down through the strip into each cabinet top, Not Set until the shop sets them; a project keeps its own in its Project Defaults.

## What is new in 0.4.29

No new tool: still 285 tools, 14 everyday ones. Skill texts the product now backs (quote-and-reports).

- **Every reason adds up** (quote-and-reports): each reason on a priced line is its quantity times its unit price to the cent; a line made of parts is the sum of its parts; edgebanding lengths read in metres or feet, never millimetres or inches. For the shop only, never on the customer's quote.
- **The Desk's line words and tags** (quote-and-reports): each line of `cabinetLines` carries its `tag` and `name`; the Quotes page shows what a line's price carries under its name and in Why This Number.
- **Included carries no figure** (quote-and-reports): a line or a category that reads Included has no `cents`; say Included.
- **A typed line that repeats a project item** (quote-and-reports): Profit Guard G-25 Repeated Line informs only; the shop keeps both or removes the typed line itself.

## What is new in 0.4.28

No new tool: still 285 tools, 14 everyday ones. The served words of `designer_add_extra_item` and `designer_update_extra_item` now say an extra item is a quote line. Skill texts the product now backs.

- **Every corner reads the same** (design-room): each `corners` entry of `designer_layout_run` carries `turn_deg` and a `reason`, held or not.
- **A saved quote's customer copy** (quote-and-reports): it holds only what the customer reads, Included or Not Priced and never $0.00, each product with its manufacturer's part number and count, each cabinet by its tag and name.
- **Why a figure is the price** (quote-and-reports): `quotes_explain_figure` names the pricing table by the shop's name, `quotes_get_open_quote` says how each priced line was priced, and these words never print on the customer's quote; an extra item is a quote line too.
- **Past the wall** (design-room): an add is never refused for a box past its wall's end; the answer says "Past the wall:" and the person chooses. A corner cabinet added later moves its wall's run along.
- **A hinge cup off a thin door, a toe kick that gives way, a blind corner's door into the run beside it** (design-room): three Worth Knowing rows, each telling the person once and never refusing or resizing.

## What is new in 0.4.27

No change to the tools: still 285 tools, 14 everyday ones. Five skill texts the product now backs.

- **One price on every surface** (quote-and-reports): a quote's price is the project's own pricing, the price the Outputs page shows. On an account a rate on the quote is refused in the page's words ("How a quote is priced comes from your pricing in Pricing, so a setup no longer holds it." and "Rate cards moved to your pricing tables in Pricing."); to price one project differently, set the project's pricing method or its own prices.
- **Included, Not Priced, never $0.00** (quote-and-reports): a filler or wall part the table prices Included reads Included, a line the table does not price reads Not Priced (Not Priced Yet in the shop's own quote reads), a $0 line the shop typed reads Included, the same on the Outputs quote, the Quotes paper and every quote read.
- **Products used with part numbers** (quote-and-reports): each hardware row names the manufacturer's part number and the count, as the buy list does; a drawer-box board is listed under Drawer Boxes; a part with no manufacturer reads Not Set.
- **Build Check rows name a cabinet by its tag** (design-room): B2, as the plan shows it, and `designer_get_problems` names cabinets as `displayName` does.
- **A Rod Support's hole pattern is shown only** (hardware): nothing drills from it, and `hardware_get_item` answers `drilling`, the one sentence of what CabDesign drills for it.

## What is new in 0.4.26

285 tools, 14 everyday ones. New and taught: `quotes_price_again` (price the working quote again when the design changed since it was priced, then save). Taught now that were served before: `designer_join_walls`, and `supplied_by` of `designer_apply_hardware` and `designer_set_project_surfaces` with `pull_holes_customer_pull` of `shop_set_cabinet_defaults`. The served words of `quotes_save_version`, `quotes_change_quote` (the `real.line` step) and `designer_update_wall_part` change.

- **Two walls that meet** (design-room): `designer_join_walls` joins them where they already meet so the corner counts, the way to put a wall in front of the first wall; every wall now reads `corners.start` and `corners.end` and `designer_layout_run` names each run's corners, so a corner is never worked out from `turn_deg`.
- **A roll-out against the open door** (design-room, hardware): Build Check K-04 judges a roll-out behind a side-hinged door against the manufacturer's printed door protrusion, and a hinge row's Door Protrusion and its page are filled from the manufacturer's sheet only.
- **Price the quote again** (quote-and-reports): a save refused because the design changed is cleared by `quotes_price_again`, which keeps the customer pick, terms, notes, pictures, picks and line edits, and can save the version in the same call.
- **What a quote line carries** (quote-and-reports): a filler's mounting panel and an applied top or bottom panel are priced inside their own line; a Top Filler and a Wall Panel are lines of their own priced only by the table's Fillers and End Panels answers, Included or Not Priced Yet, never $0.00 and never a figure of CabDesign's; the read's lines are `{ label, sub, amount }`, with the hardware by kind, `cost_not_known` for the shop only, `schedule_says` and the `asked` level.
- **Hardware the customer supplies** (hardware, quote-and-reports): drawn, left off the buy list and the price, and said on the quote with its count; a customer's pull with no hole spec says to drill on site.
- **Shelf joints in one voice** (edit-cabinets, cut-list): a served shelf or divider joint is spaced on the finished depth with the sawn figure beside it, the Confirmat hole is a through hole with a countersink in words, the divider's end holes name their end and are drilled by hand, the sheet is named one way, the labels carry a Joint line and `labels.csv` a `joint` column, and the mounting panel screw behind a runner reads the cabinet's own saved copy of its Hidden Screw Spots (Refresh From The Library brings a newer one in).
- **Truer words** (design-room, cut-list): a floor plan shows every appliance name at Fit (the 0.4.25 line saying one could stay hidden is gone); a wall part's collision words name the top of the highest cabinet it hits; a banded cutout gets its own EDGEBAND marks; Deleting a design leaves its Cut List project to the person.

## What is new in 0.4.25

Still 284 tools, 14 everyday ones. Taught now: the slots `rod` and `rod_support` of `designer_apply_hardware` and the types `rod` and `rod_support` of `hardware_add_hardware`, `wall_id` of `designer_print_drawings`, the place `side-divider` of `designer_set_cabinet_joint` and `shop_save_joinery_type`, the row `wallParts` of `designer_move_dimension`, the mounting panel screw fields of `shop_set_cabinet_defaults` and the measuring answers of `shop_change_pricing_table`. Served and taught in a later release: `designer_join_walls`, and `supplied_by` (parts the customer supplies).

- **Closet rods and their flanges** (hardware, cut-list, quote-and-reports): the shop's own Closet Rod and Rod Support rows, added from here and picked per cabinet like any hardware; the buy list buys a rod in whole stock lengths with its cut plan and 2 supports per rod, named by supplier and Supplier SKU. A flange rod is drilled on site: each side panel carries one note per rod end, measured from the panel's bottom end and naming the picked flange, and the Assembly Report prints them in a Rod Supports table; nothing is drilled for the flange.
- **One wall on its own** (design-room, quote-and-reports): the Elevation shows one wall or island side by its title; `designer_print_drawings` with `wall_id` gives that one sheet, a wall holding only wall parts has its sheet, each SVG carries its title band, a sheet keeps its number in the room's set, and every elevation prints each wall part's heights and its place along the wall.
- **Appliances on the floor plan** (design-room): burners, door swings, the hood's dashed outline and each appliance's short name inside its own footprint.
- **Mounting panel screws behind the hardware** (shop-standards, design-room, cut-list, hardware): a filler's mounting panel is screwed from inside the cabinet behind its hinge plates and its runners' Hidden Screw Spots, drilled in the side, with the count and the screw on the panel's note; a Mounting Panel Screw Clearance left Not Set places no second screw and says why.
- **A gap filler between uppers hangs with them** (design-room): `designer_fill_gap` in the upper row hangs the strip like the upper after the gap.
- **The open-top U on the Cut List** (cut-list, design-room): a wall part's open cutout reaches the Cut List with its open edge and is cut as one piece in the CNC pack's outside profile; the sticker says how it is banded.
- **Truer words** (cut-list, edit-cabinets, quote-and-reports, shop-standards): every Lamello line on a sticker names the end or edge it is measured from; a box in sections' Fixed Divider Shelf takes its own joint place, Side To Divider, where Divario is refused, and every fixed shelf and divider is joined at its own height; the drilling read names each door's section from the bottom; a pricing table's Fillers and End Panels answers are set from here.

## What is new in 0.4.24

284 tools, 14 everyday ones. Taught now: `designer_set_applied_panels` takes a top or bottom's `fronts_cover` and `keep_box`, and `designer_add_wall_part` and `designer_update_wall_part` take `cutout_open_to`. New on the server and taught in a later release: `designer_join_walls`, the filler mounting panel's screw fields of `shop_set_cabinet_defaults`, and the measuring answers of `shop_change_pricing_table`.

- **Doors over an upper's light panel** (edit-cabinets, design-room): `fronts_cover` grows the doors and drawer fronts over an applied top or bottom panel, and `keep_box` grows the cabinet by the panel so its box, inside floor and linked shelves stay where they are: one call puts a 19 mm light panel under an upper.
- **Uppers follow their base** (design-room): an upper placed with `above_cabinet_id` stays centred over its base when the base moves, a corner cabinet added later carries the run's uppers with it, and a move by hand ends the link.
- **Open cutouts, and every wall part on the cut list** (design-room, cut-list): a wall part's cutout can run out through one edge as an open U (from 0.4.25 the Cut List gets it with its open edge and cuts it as one piece); a part cut round a window is listed like any part, nested as its whole blank and cut on its own `CUT_INSIDE_` layer in the CNC pack; a part the cut list leaves out is named in `left_out`.
- **The top filler's name** (design-room, edit-cabinets, cut-list): a top filler reads "Top Filler", or "Top Filler (its name)" when the person named it, on every drawing, the cut list and the quote.
- **The quote at the level asked** (quote-and-reports): `outputs_get_quote` answers the Your Quote box as drawn, its lines by project, room or cabinet, who chose the level, the products used, the alternates and the payment schedule.
- **Truer notes** (shop-standards, design-room, cut-list, quote-and-reports): a blank Usual Cabinet Height At Least is no check and a box's size note sits on both side panels; a filler's return reaches the wall at the face the door gap sets; a connector call's own changes raise no Changed since you saved row; the labels report keeps the Divario tags on sides and shelves.

## What is new in 0.4.23

Still 283 tools, 14 everyday ones; four take new fields: `designer_get_design_state` (`cursor`), `designer_set_applied_panels` (a top or bottom's `front` and `front_adjust_mm`), `designer_add_wall_part` and `designer_update_wall_part` (`grain`, `edgebanding.cutout`).

- **A whole design in one read** (design-room, edit-cabinets, hardware, materials): `designer_get_design_state` is never refused for size; each cabinet type's usual values come once under `cabinet_usual`, and a very large design comes a page at a time with `next_cursor`. A project of one room takes no `room_id`, and another project of the design is named by `project_id`.
- **Sections drilled and joined** (edit-cabinets, cut-list, quote-and-reports): a sectioned cabinet's 32 mm holes run only in the sections that take shelves and stop at each divider, the Fixed Divider Shelf takes the Side To Fixed Shelf joint, and the quote and the reports name the box by its sections, top first.
- **The applied top and bottom on the front plane** (edit-cabinets, design-room, cut-list): `door-front` sets a top's or bottom's front edge flush with the fronts (new projects start so), `as-set` keeps it at the side panels, a signed adjustment moves it, and the cut list cuts the new depth.
- **The corner says when it is held** (design-room): the Designer holds the corner reserve only where the other run reaches the corner, `designer_layout_run` says each corner's state, and the Problems list says when the fronts nearest a free corner cannot open, with three ways out.
- **Wall panels round a window** (design-room, cut-list): a Wall Panel or Top Filler is cut round the window or door inside it as one piece, with its edgebanding, a grain up or along the wall, its name kept on the cut row, and a corner overlap said with the numbers.
- **Clearance fillers and limiters** (design-room, hardware): an appliance's clearance filler runs from the floor to a tall appliance's top with its match in the upper row, open slots are offered, a fitted limiter reads as fitted, a limiter no longer needed can be taken off, and a free-standing wall at a run's end counts for the door swing.
- **Lamello ends and codes** (cut-list, edit-cabinets): every Lamello line names the end it is measured from, Divario lines give finished and sawn figures and the shelf end, `lamello-p-system.csv` gains `along_end`, `across_end` and `part_end`, and every Lamello label and the mounting panel's note carry the part code.

## What is new in 0.4.22

Still 283 tools, 14 everyday ones; `cabdesign_run_steps` now says how much one call holds.

- **Cabinets built in sections** (edit-cabinets, hardware, design-room, cut-list): each section's drawer boxes are cut from its own opening and drilled for their runners, its doors get their own hinge cups and plate line, the Problems list checks each section's drawer fronts against its own face, a saved project says once what moved, and the box is named by its sections, top first ("Tall, 2 doors over 3 drawers").
- **Every drawer of a bank drilled** (hardware): a box cut from its share of the opening has its floor at the bottom of that share, the top drawer included.
- **Lamello on the bench sheet and the Cut List's labels** (cut-list, edit-cabinets, shop-standards): each groove and access hole on its own line, a `lamello` column in `labels.csv`, the filler mounting panel's note naming its joint and count, and Divario P-18 shelves grooved, bored and written to the pack.
- **One front plane per run** (edit-cabinets, design-room, hardware): with Door Gap From Hinge on, every overlay front of a run, drawer fronts and flush fillers included, stands at the run's deepest hinge gap, and a flush filler never asks for an opening limiter.
- **Truer notes** (design-room, edit-cabinets, cut-list, hardware): reads open a saved design as the Designer does, a Top Filler never raises a drawer faces row, a cabinet with its holes Off gets no 32 mm note, a split filler's pieces go by tag, a shelf change names the cut rows it changed, and Salice's span rule names a way out only when one clears it.
- **A resend is safe** (design-room, requests-and-feedback): the same key answers `replayed` with the `change_id` it made, so Undo still works; a kitchen of about 60 steps fits one call, past that one call per wall; `design.doc_version` counts changes to every project in the design.

## What is new in 0.4.21

No change to the tools: still 283 tools, 14 everyday ones.

- **Hinge plate holes at the manufacturer's printed size, with the page** (hardware, cut-list): a Salice BAP plate with pre-mounted Euro screws (BAPGR, for example BAPGR39/16) is drilled ø5 x 11 mm and a knock-in BAP7R ø10 x 11.5 mm, as Salice Silentia+ USA p.62 prints them, and each hinge plate hole line names that page; a shop row's own Screw Hole Diameter and Screw Hole Depth, both set, still win.

## Earlier releases

The notes of 0.4.0 to 0.4.20 are in this repository's history: each release commit names what changed.

## Quick start

1. Install the plugin. In Claude Code:

   ```
   /plugin marketplace add cabdesign-app/cabdesign-plugins
   /plugin install cabdesign@cabdesign
   ```

   [SETUP.md](SETUP.md) has the steps for Claude, Claude Code, Codex and the Gemini CLI.
2. Start a new chat and run `/cabdesign:get-started`.
3. Sign in to CabDesign when your AI app asks, and allow the permissions you want. To let your AI make changes, allow the permission to change your designs.
4. Ask for the work. Your AI makes it in CabDesign, says what it built, and undoes a change you want back.

## Design principles

- **Build, then check.** Your AI makes each change at once and reads back what CabDesign answered before the next one. It names what a removal took out, and almost every change can be undone.
- **Only real values.** Sizes, prices, ids and catalog codes come from CabDesign or from you, never from a guess. A size seen only in a picture is asked for.
- **Your unit, your settings.** Sizes are said in your project's unit, and your own project defaults, shop rates and material names come first.
- **Short and one step at a time.** Replies are a sentence or two, with one next task.

## Tested with

Measured with `claude plugin eval` (see `evals/cabdesign/` at the repository root) on Claude Sonnet, 11/11/2026, Claude Code 2.1.322: 5 of 5 cases pass with the plugin (overall score 1.0), answered from mocks of the CabDesign tools with no account connected. Those cases checked that a change was reported as waiting for your Yes, that sizes go out in millimeters and come back in your unit, that a missing size is asked for, that a request's status is read once, and that the project's material uses the project default. Version 0.3.0, against the connector's tools as production serves them on 12/02/2026 (Claude Code 2.1.334, Claude Sonnet, one run each): 11 of 11 cases pass, one or more for each of the 10 skills: a rename, a saved version and a new cabinet group made at once, a new wall with its length and name as one call, a new StackDesign wall with its width as one call, the CNC pack handed over by its one-hour link, a hardware part, a shop standard, three quote charges, an offer to the shared catalog, and feedback sent with the person's choice of updates. The skills are written for Claude Sonnet or Opus; a smaller model may skip steps.

## Support

support@cabdesign.app · [Privacy](https://cabdesign.app/privacy) · [Terms](https://cabdesign.app/terms)
