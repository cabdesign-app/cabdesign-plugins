---
name: quote-and-reports
description: "CabDesign estimates, quotes, reports and drawing prints: the estimate, a job's own prices and quote charges (design charge, discount, tax, shipping) in Pricing, extra items, spare parts, labor rate and job minimum, company details, saved quotes, quote words, Reports (door list, vendor orders). Use for what a job costs, an estimate, quote, rate, extra item, spare part, report or drawing print."
---

# Estimates, quotes and reports

What a job costs as CabDesign works it out, the rates and charges behind it, the saved quotes, and the reports of the Reports page. Read the reference or the section the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is made at once, exactly like one from a listed tool.

| Tool | How to call it |
| --- | --- |
| `cabdesign_run_steps` | directly (on your list) |
| `materials_add_batch` | `find_tools` with `materials_add_batch`, then `run_add` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `cabdesign_list_changes` | `find_tools` with `cabdesign_list_changes`, then `run_read` |
| `designer_restore_version` | `find_tools` with `designer_restore_version`, then `run_add` |
| `designer_new_project` | `find_tools` with `designer_new_project`, then `run_change` |
| `list_projects` | directly (on your list) |
| `designer_get_estimate` | `find_tools` with `designer_get_estimate`, then `run_read` |
| `outputs_get_job_estimate` | `find_tools` with `outputs_get_job_estimate`, then `run_read` |
| `outputs_get_quote` | `find_tools` with `outputs_get_quote`, then `run_read` |
| `outputs_get_quote_settings` | `find_tools` with `outputs_get_quote_settings`, then `run_read` |
| `quotes_save_version` | `find_tools` with `quotes_save_version`, then `run_add` |
| `quotes_price_again` | `find_tools` with `quotes_price_again`, then `run_add` |
| `shop_get_shop_state` | `find_tools` with `shop_get_shop_state`, then `run_read` |
| `designer_set_project_pricing` | `find_tools` with `designer_set_project_pricing`, then `run_add` |
| `shop_set_shop_rates` | `find_tools` with `shop_set_shop_rates`, then `run_change` |
| `shop_set_company_identity` | `find_tools` with `shop_set_company_identity`, then `run_change` |
| `designer_get_design_state` | directly (on your list) |
| `designer_add_extra_item` | `find_tools` with `designer_add_extra_item`, then `run_add` |
| `designer_update_extra_item` | `find_tools` with `designer_update_extra_item`, then `run_add` |
| `designer_add_buy_list_item` | `find_tools` with `designer_add_buy_list_item`, then `run_add` |
| `quotes_list_quotes` | `find_tools` with `quotes_list_quotes`, then `run_read` |
| `quotes_get_quote` | `find_tools` with `quotes_get_quote`, then `run_read` |
| `quotes_mark_quote` | `find_tools` with `quotes_mark_quote`, then `run_change` |
| `designer_print_drawings` | `find_tools` with `designer_print_drawings`, then `run_read` |
| `outputs_get_report` | `find_tools` with `outputs_get_report`, then `run_read` |
| `outputs_print_report` | `find_tools` with `outputs_print_report`, then `run_read` |
| `shop_change_pricing_table` | `find_tools` with `shop_change_pricing_table`, then `run_change` |
| `designer_get_part_drilling` | `find_tools` with `designer_get_part_drilling`, then `run_read` |

## House rules

- **A change is made at once.** Every CabDesign tool that changes something makes the change in the person's account in the same call. There is no request to approve and no Yes to wait for in CabDesign, so never ask the person to approve or press Yes there. The answer reads `applied` with a `change_id`, each step's note and the ids it made: say what was made from it. An open CabDesign page shows the change within seconds.
- **Name what went.** A change that removes something (a wall and its cabinets, a project, a library row) happens the moment you call it, with no Yes step, like every change here. Send it, and in the same reply name what went and what went with it, and say Undo puts it back.
- **Read it back.** Before the next change, check what the answer shows against what was asked: for a Designer change its `changes` (only what moved: each touched row with its changed `fields`, and what was added or removed; send `return` `full` with the change only when you need the whole design in `result`), for another job its `result` (the job as it stands now), or, for a library, the shop or a sent item, the `rows` it wrote and each step's `note`. Make one read only when the answer shows none of these. Fix only what differs. Pass on every line of `warnings`.
- **One job, one call.** Two or more changes of one page (the Designer, the cut list, StackDesign, hardware, the shop or materials) go as one `cabdesign_run_steps` job (a set of materials as one `materials_add_batch`) with a new random `idempotency_key`: all of it is made, or none. The job's `id`, `project_id` and `room_id` go once at the top, never inside a step. A quote, a catalog offer and feedback are single calls, never a job. Send a call that got no answer again with the same key; a changed job takes a new key.
- **Undo is one call.** When the person wants a change back, call `cabdesign_undo_change` with its `change_id` (`cabdesign_list_changes` lists what you changed). When it answers `changed_since`, say the work was edited since and name the saved version it gives, which `designer_restore_version` brings back for a Designer project (a StackDesign job's version comes back on its Versions button).
- **A failed call changed nothing.** An answer with `status` `failed` and `written` false wrote nothing: say its `error.message` in plain words and fix that one thing. Send the same call again only when `retryable` is true, after `retry_after_seconds` when given. Never send an argument named confirm, approve or yes.
- **New work goes in a new project.** To build something new (a new kitchen, room or job), make `designer_new_project` the first step of the same `cabdesign_run_steps` job as the build, not a call of its own before it, unless the person names a project to change. A Designer change or job with no `project_id` changes the project that is open in CabDesign.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A Designer change or job may leave `id` out: CabDesign then uses the person's one design (and makes the first when there is none); with two or more it refuses and lists them, so ask which. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. A change answers in the same call.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## Jobs

| The person wants | Read | The main tools |
| --- | --- | --- |
| What a job costs, its estimate; the Outputs page's job estimate, customer quote (by job, room or cabinet) and quote settings; save the working quote as a version; one job's own prices and quote charges (Pricing, This Project, Change For This Project in CabDesign); the shop's pricing; the shop's quote words; the company name, contact, address or logo on quotes | [references/quote.md](references/quote.md) | `list_projects`, `designer_get_estimate`, `outputs_get_job_estimate`, `outputs_get_quote`, `outputs_get_quote_settings`, `quotes_save_version`, `quotes_price_again`, `shop_get_shop_state`, `designer_set_project_pricing`, `shop_set_shop_rates`, `shop_set_company_identity` |
| An accessory, a service or a charge on a job (a heater, crown molding, a field-measure charge): add, change or take off an extra item; a spare library part on the Buy List | [references/extra-items.md](references/extra-items.md) | `list_projects`, `designer_get_design_state`, `designer_add_extra_item`, `designer_update_extra_item`, `designer_add_buy_list_item` |
| The saved quotes and drafts, one quote's lines, or marking a quote sent, accepted or declined | Saved quotes, below | `quotes_list_quotes`, `quotes_get_quote`, `quotes_mark_quote` |
| Print a Designer project's drawings: the floor plan and one sheet for each wall with cabinets (the 3D page is not in it) | [references/print-drawings.md](references/print-drawings.md) | `designer_print_drawings` |
| A report of the Reports page (Cabinet List, Assembly Report, Door List, Vendor Orders, Bill of Materials and the others it serves), read or printed as a file | Reports, below | `outputs_get_report`, `outputs_print_report` |

## Saved quotes

1. Read the list once with `quotes_list_quotes`, and one quote with `quotes_get_quote`. Say each total and state exactly as they read. A quote's customer copy names the closet rods and their finish under Closet Rods (in its products used, and in what is included on a quote priced by a rate): say it as it reads. A saved version's customer copy (`quotes_get_quote`, `document.customer`) holds only what the customer reads: Included or Not Priced where a line has no charge or no price, never $0.00 and never a Cost Not Known note; each product with its maker's part number and count; each cabinet by its tag and name, as `outputs_get_quote` prints them.
2. Mark a quote sent, accepted or declined only on the person's word, with `quotes_mark_quote`; it is made at once. Nothing in the Quotation System sends, emails or charges anything. A quote's state only moves forward, so a mark has no Undo: never offer one.

## Reports

1. Find the design's `id` with `list_projects`, then read the report once with `outputs_get_report`, with `report` set to one of the 15 its input schema lists: `cabinet-list`, `cut-list`, `assembly`, `door-list`, `door-summary`, `drawer-box-list`, `drawer-box-summary`, `vendor-orders`, `material-report`, `bom`, `labels`, `quote`, `shopping-list`, `cabinet-pricing` and `catalog-list`. To print one, call `outputs_print_report` with the same `id` and `report`: the answer is the print as an HTML file (inline when it fits, otherwise a download link that lasts one hour) with the paper, direction, margins and footer the report's Page Setup holds; say where the file is, never that it went to a printer. The labels and the customer quote print from the page: `outputs_print_report` answers `printed_from_the_page` with no file, so pass on its `says` and send the person to the report's Print button on the Reports page in CabDesign. A report longer than one answer (a big project's Catalog List) answers its head with `tables_in_file` and a `file`: give the person the link in `file.url`, which lasts one hour, and say the whole report is in that file, every row cell for cell. Never say the report is empty, too long or too big to read: the link is the answer.
2. Say what the person asked from it in their unit. When it answers that a report is not served from outside, say so and name the Reports page. A cabinet built in sections is named by its sections, top first ("Tall, 2 doors over 3 drawers"), in every report and on the quote, and the Assembly Report's cabinet titles join the name and its details ("F3 · Filler · Filler · 36 mm × 379 mm × 609 mm · 3 parts"). The labels report prints each board's Lamello line as the Cut List's labels do, naming the end or edge it is measured from: a Divario side "Lamello Divario P-18 (145550): 6 Holes, Inside Face, From Bottom End", a Divario shelf "Lamello Divario P-18 (145550): 6 Grooves And 2 Guide Grooves, Ends, From Front Edge". When a picked part's library row has both a Supplier and a Supplier SKU, Vendor Orders puts it under that supplier and names it "<supplier> <supplier SKU> (<maker> <maker's part>)", for example "Würth Louis and Company YYTUBE-5-96DB (US Futaba 53435 47 024)"; the buy list and the Outputs table say the same, and a row without both reads as before (the maker's part, under the maker). In `cabinet-pricing`, a top filler or a wall panel that reads not priced is waiting for its pricing table's measuring answer: Fillers for a top filler (Included or A price each; the cabinet price never prices a top filler) and End Panels for a wall panel. The shop picks the answer, in Pricing, This Project or with `shop_change_pricing_table` (the `shop-standards` skill); never say a figure for such a part until the report shows one.
3. The Assembly Report has a Drilling section under each cabinet: one row per line the Cut List's bench sheet prints for each part, word for word, in the shop's own datum and tool (the 32 mm columns, hinge plates, runner screws, each hinge's cup and screw holes, a fixed shelf's joints, a pull's holes, and the Not Set sentences). It is read as Send To Cut List would make the cut list now; nothing is sent or saved. `outputs_get_report` with `report` `assembly` carries it as a table. Under each cabinet with a closet rod on surface flanges, a Rod Supports table follows its Drilling table: one row per side panel per rod, the flange's mark-and-drill-on-site note word for word (Part, Copy, Drilling), in `outputs_get_report` and `outputs_print_report` of `assembly`, with or without `drilling_only`; a cabinet whose parts carry only these notes still gets its heading on the Drilling Sheet. Read that table as work the shop does on site, never as a missing setting. When the section says the drilling was not read, it says why in one line (the account's cut list is closed, the latest change was not saved yet, the server could not be reached, or the design changed while it was read): say that line. For one part's holes in full, use `designer_get_part_drilling` (the `cut-list` skill). To print the Drilling section alone, as the drilling sheet, send `drilling_only: true` with `report` `assembly` to `outputs_get_report` (only the Drilling tables) or `outputs_print_report` (the drilling sheet as a file, headed with the project, Drilling Sheet and the tool). To print the lines for another 32 mm tool without changing the project, send `print_for` with one of the values its input schema lists (`imeasure`, `lr32`, `kreg`, `rockler`); the section's first line then says who it was printed for and that the project stays set for its own tool, and when the project's 32 mm columns were placed for the Festool LR32 the sheet says a hole the other tool cannot reach on its own spacing is given by measurement. Both inputs go only with `assembly`: any other report given either is refused, so never send them with another report. Nothing is saved by either.

## Every job

Say what a change's answer says was made, in their unit. Never pass the estimated job price off as the cost of the materials; the cut list and the buy list are the `cut-list` skill, and the shop's pricing tables are `shop-standards`.

CabDesign keeps every price and the words on a quote in one place, Pricing: Your Pricing for the shop, This Project for one job. When a project has no pricing at all, Quote This Project in CabDesign opens Pricing for that project first, so say that and name the price the person must set; a project with pricing opens its quote. A quote's price is the project's own pricing, the price the Outputs page shows: to price one job differently, set the project's pricing method or its own prices in Pricing, This Project, never a rate on the quote.
