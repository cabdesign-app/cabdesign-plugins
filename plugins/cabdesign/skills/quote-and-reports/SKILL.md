---
name: quote-and-reports
description: "CabDesign estimates, quotes, reports and drawing prints: the estimate, a project's own prices and quote charges (design charge, discount, tax, shipping) in Pricing, extra items, spare parts, labor rate and project minimum, company details, saved quotes, quote words, Reports (door list, vendor orders). Use for what a project costs, an estimate, quote, rate, extra item, spare part, report or print."
---

# Estimates, quotes and reports

What a project costs as CabDesign works it out, the rates and charges behind it, the saved quotes, and the reports of the Reports page. Read the reference or the section the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is made at once, exactly like one from a listed tool.

| Tool | How to call it |
| --- | --- |
| `designer_new_project` | `find_tools` with `designer_new_project`, then `run_change` |
| `cabdesign_run_steps` | directly (on your list) |
| `materials_add_batch` | `find_tools` with `materials_add_batch`, then `run_add` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `cabdesign_list_changes` | `find_tools` with `cabdesign_list_changes`, then `run_read` |
| `designer_restore_version` | `find_tools` with `designer_restore_version`, then `run_add` |
| `designer_get_design_state` | directly (on your list) |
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
| `shop_set_payment_schedule` | `find_tools` with `shop_set_payment_schedule`, then `run_change` |
| `quotes_start_quote` | `find_tools` with `quotes_start_quote`, then `run_add` |
| `quotes_change_quote` | `find_tools` with `quotes_change_quote`, then `run_add` |
| `quotes_get_customer_copy` | `find_tools` with `quotes_get_customer_copy`, then `run_read` |
| `designer_add_extra_item` | `find_tools` with `designer_add_extra_item`, then `run_add` |
| `designer_update_extra_item` | `find_tools` with `designer_update_extra_item`, then `run_add` |
| `designer_add_buy_list_item` | `find_tools` with `designer_add_buy_list_item`, then `run_add` |
| `quotes_list_quotes` | `find_tools` with `quotes_list_quotes`, then `run_read` |
| `quotes_get_quote` | `find_tools` with `quotes_get_quote`, then `run_read` |
| `quotes_mark_quote` | `find_tools` with `quotes_mark_quote`, then `run_change` |
| `quotes_record_payment` | `find_tools` with `quotes_record_payment`, then `run_add` |
| `quotes_archive_quote` | `find_tools` with `quotes_archive_quote`, then `run_change` |
| `quotes_unarchive_quote` | `find_tools` with `quotes_unarchive_quote`, then `run_change` |
| `designer_print_drawings` | `find_tools` with `designer_print_drawings`, then `run_read` |
| `outputs_get_report` | `find_tools` with `outputs_get_report`, then `run_read` |
| `outputs_print_report` | `find_tools` with `outputs_print_report`, then `run_read` |

## House rules

- **A change is made at once.** Every CabDesign tool that changes something makes the change in the person's account in the same call. There is no request to approve and no Yes to wait for in CabDesign, so never ask the person to approve or press Yes there. One exception: a quote goes to a customer only after the person says yes. The answer reads `applied` with a `change_id`, each step's note and the ids it made: say what was made from it. An open CabDesign page shows the change within seconds.
- **Name what went.** A change that removes something (a wall and its cabinets, a project, a library row) is made at once too: in the same reply name what went and what went with it, and say Undo puts it back.
- **Read it back.** Before the next change, check what the answer shows against what was asked: for a Designer change its `changes` (only what moved: each touched row with its changed `fields`, and what was added or removed; send `return` `full` with the change only when you need the whole design in `result`; a call that began with `designer_new_project` leaves the new project's own settings out of `changes`, as its `result_note` says), for another project its `result` (the project as it stands now), or, for a library, the shop or a sent item, the `rows` it wrote and each step's `note`. Make one read only when the answer shows none of these. Fix only what differs. Pass on every line of `warnings`.
- **One task, one call.** Two or more changes of one page (the Designer, the cut list, StackDesign, hardware, the shop or materials) go as one `cabdesign_run_steps` call (a set of materials as one `materials_add_batch`) with a new random `idempotency_key`: all of it is made, or none. Its `id`, `project_id` and `room_id` go once at the top, never inside a step. A quote, a catalog offer and feedback are single calls, never steps of one. Send a call that got no answer again with the same key; a changed call takes a new key.
- **Undo is one call.** When the person wants a change back, call `cabdesign_undo_change` with its `change_id` (`cabdesign_list_changes` lists what you changed). When it answers `changed_since`, say the work was edited since and name the saved version it gives, which `designer_restore_version` brings back for a Designer project (a StackDesign project's version comes back on its Versions button).
- **A failed call changed nothing.** An answer with `status` `failed` and `written` false wrote nothing: say its `error.message` in plain words and fix that one thing. Send the same call again only when `retryable` is true, after `retry_after_seconds` when given. Never send an argument named confirm, approve or yes.
- **New work goes in a new project.** To build something new (a new kitchen or room), make `designer_new_project` the first step of the build's own `cabdesign_run_steps` call, never a call before it. Any other Designer change names its project with `project_id` (`designer_get_design_state` gives it), never the one open on screen: with none it is refused and nothing is written.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A Designer change may leave `id` out: CabDesign then uses the person's one design (and makes the first when there is none); with two or more it refuses and lists them, so ask which. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait.
- **Short replies.** Reply in one or two sentences and offer one next task at a time.

## Tasks

| The person wants | Read | The main tools |
| --- | --- | --- |
| What a project costs, its estimate; the Outputs page's project estimate, customer quote (by project, room or cabinet) and quote settings; start the working quote of a project and save it as a version; one project's own prices and quote charges (Pricing, Current Project, Change This Project's Prices in CabDesign); the shop's pricing; the shop's quote words and payment schedule; the company name, contact, phone, email, address or logo on quotes; a working quote's terms blocks, pictures and layout, and what its customer would read; send a saved quote for approval by email, list its customer links or turn one off | [references/quote.md](references/quote.md) | `list_projects`, `designer_get_estimate`, `outputs_get_job_estimate`, `outputs_get_quote`, `outputs_get_quote_settings`, `quotes_save_version`, `quotes_price_again`, `shop_get_shop_state`, `designer_set_project_pricing`, `shop_set_shop_rates`, `shop_set_company_identity`, `shop_set_payment_schedule`, `quotes_start_quote`, `quotes_change_quote`, `quotes_get_customer_copy` |
| An accessory, a service or a charge on a project (a heater, crown molding, a field-measure charge): add, change or take off an extra item; a spare library part on the Buy List | [references/extra-items.md](references/extra-items.md) | `list_projects`, `designer_get_design_state`, `designer_add_extra_item`, `designer_update_extra_item`, `designer_add_buy_list_item` |
| The saved quotes and drafts, one quote's lines, marking a quote given to the customer, accepted or declined, recording a payment on an accepted quote, archiving a quote, or what the customer would get before it is sent | Saved quotes, below | `quotes_list_quotes`, `quotes_get_quote`, `quotes_mark_quote`, `quotes_get_customer_copy`, `quotes_record_payment`, `quotes_archive_quote`, `quotes_unarchive_quote` |
| Print a Designer project's drawings: the floor plan and one sheet for each wall with cabinets (the 3D page is not in it) | [references/print-drawings.md](references/print-drawings.md) | `designer_print_drawings` |
| A report of the Reports page (Cabinet List, Assembly Report, Door List, Vendor Orders, Bill of Materials and the others it serves), read or printed as a file | [references/reports.md](references/reports.md) | `outputs_get_report`, `outputs_print_report` |

## Saved quotes

1. Read the list once with `quotes_list_quotes`, and one quote with `quotes_get_quote`. Say each total and state exactly as they read: a quote's status is its `state_words` and its day `state_day` (Expired on that day). A quote's customer copy names the closet rods and their finish under Closet Rods (in its products used, and in what is included on a quote priced by a rate): say it as it reads. A saved version's customer copy (`quotes_get_quote`, `document.customer`) holds only what the customer reads: Included or Not Priced where a line has no charge or no price, never $0.00 and never a Cost Not Known note; each product with its manufacturer's part number and count; each cabinet by its tag and name, as `outputs_get_quote` prints them.
2. Mark a quote given to the customer (state `sent`), accepted or declined only on the person's word, with `quotes_mark_quote`; it is made at once, and the mark for `sent` records Given To Customer and says so. A saved version is frozen, not handed over: say Sent only when `state_words` says Sent (the product sent a link or an email). Only a send emails anything (references/quote.md, step 6), and nothing in the Quotation System charges anything. A quote's state only moves forward, so a mark has no Undo: never offer one.
3. To see what the customer would get before anything is sent, read the working quote's customer copy with `quotes_get_customer_copy` (the design's `project_id`): exactly what the customer reads, as See What Your Customer Gets draws it, with no cost, margin or overhead in it. On the page, Review And Save's step 2, Give It To Your Customer, has See What Your Customer Gets beside Print Or Save As PDF: it shows the email the customer would get, then the paper, marked Not Sent. It makes no link, sends nothing and saves nothing: say so, and send the person there to look. The customer's design view, View Your Design In 3D on their email and quote page, is made on the shop's own computer from a saved version: Make It In The Designer, on Review And Save. No tool can make it; say so, and send the person there.
4. Record a payment the shop took by hand with `quotes_record_payment` (`amount_cents` in cents, 2230.96 is 223096; `paid_on` YYYY-MM-DD, default today; `schedule_label`, the shop's payment row such as Deposit): it is made at once and only on the version the customer accepted. On any other quote it is refused in the page's own words, "Record a payment once your customer accepts this quote.": pass that on and do not mark the quote accepted to get around it. It records on Activity, takes no money and sends nothing, and `cabdesign_undo_change` with its change_id sets the payment aside.
5. Archive a saved quote with `quotes_archive_quote` and bring it back with `quotes_unarchive_quote`, only when the person asks: an archived quote waits under Archived with its versions, change orders and open draft, keeps its state and sends nothing; Restore under Archived on the page does the same as `quotes_unarchive_quote`. Both are made at once and each has an Undo: `cabdesign_undo_change` with the change_id puts it back.
6. Say Project, never Job, and Project Location, never Job Site, in a quote's words; the quotes list's columns are Project Name, Status and Last Modified, and the customer's button is Send Back With Notes.

## Reports

Every report of the Reports page, read or printed as a file: read [references/reports.md](references/reports.md) before the first call.

## Every task

Say what a change's answer says was made, in their unit. Never pass the estimated project price off as the cost of the materials; the cut list and the buy list are the `cut-list` skill, and the shop's price lists are `shop-standards`.

CabDesign keeps every price and the words on a quote in one place, Pricing: Your Pricing for the shop, Current Project for one project. When a project has no pricing at all, Quote This Project in CabDesign opens Pricing for that project first, so say that and name the price the person must set; a project with pricing opens its quote. A quote's price is the project's own pricing, the price the Outputs page shows: to price one project differently, set the project's pricing method or its own prices in Pricing, Current Project, never a rate on the quote.
