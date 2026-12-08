# Estimate and quote (reference of the `quote-and-reports` skill)

Formerly the `quote` skill; its command /cabdesign:quote is now /cabdesign:quote-and-reports. When to read this file: Read the Designer's estimate for a CabDesign project exactly as CabDesign gives it, set one project's own rates and its customer quote charges, and change the shop's pricing defaults or company details, all on the person's word. Use when the person invokes /quote or asks what a job costs, for an estimate or a quote, what their shop's pricing defaults are, to change or clear a labor rate, markup, overhead or job minimum for one job or for every job, to add, change or take off a design charge, discount, sales tax, tariff, shipping or installation on a job's quote, or to change the company name, contact, address or logo on their quotes.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_estimate` | `find_tools` with `designer_get_estimate`, then `run_read` |
| `outputs_get_job_estimate` | `find_tools` with `outputs_get_job_estimate`, then `run_read` |
| `outputs_get_quote` | `find_tools` with `outputs_get_quote`, then `run_read` |
| `outputs_get_quote_settings` | `find_tools` with `outputs_get_quote_settings`, then `run_read` |
| `shop_get_shop_state` | `find_tools` with `shop_get_shop_state`, then `run_read` |
| `cabdesign_get_change` | directly (on your list) |
| `quotes_get_open_quote` | `find_tools` with `quotes_get_open_quote`, then `run_read` |
| `quotes_explain_figure` | `find_tools` with `quotes_explain_figure`, then `run_read` |
| `quotes_what_if` | `find_tools` with `quotes_what_if`, then `run_read` |
| `quotes_get_pricing_setup` | `find_tools` with `quotes_get_pricing_setup`, then `run_read` |
| `shop_set_shop_rates` | `find_tools` with `shop_set_shop_rates`, then `run_change` |
| `shop_set_company_identity` | `find_tools` with `shop_set_company_identity`, then `run_change` |
| `designer_set_project_pricing` | `find_tools` with `designer_set_project_pricing`, then `run_add` |
| `quotes_save_version` | `find_tools` with `quotes_save_version`, then `run_add` |
| `quotes_change_quote` | `find_tools` with `quotes_change_quote`, then `run_add` |
| `quotes_change_pricing_setup` | `find_tools` with `quotes_change_pricing_setup`, then `run_add` |
| `quotes_make_shop_words` | `find_tools` with `quotes_make_shop_words`, then `run_add` |
| `quotes_get_quote` | `find_tools` with `quotes_get_quote`, then `run_read` |
| `shop_get_pricing_tables` | `find_tools` with `shop_get_pricing_tables`, then `run_read` |
| `shop_add_pricing_table` | `find_tools` with `shop_add_pricing_table`, then `run_change` |
| `shop_change_pricing_table` | `find_tools` with `shop_change_pricing_table`, then `run_change` |
| `shop_remove_pricing_table` | `find_tools` with `shop_remove_pricing_table`, then `run_change` |
| `designer_set_project_pricing_method` | `find_tools` with `designer_set_project_pricing_method`, then `run_add` |
| `designer_get_design_state` | directly (on your list) |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |

Report the estimate CabDesign works out, never a price of your own, and change the shop's rates, a project's rates and a project's quote charges only with numbers the person says.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_estimate`, `outputs_get_job_estimate`, `outputs_get_quote`, `outputs_get_quote_settings`, `shop_get_shop_state`, `cabdesign_get_change`, `quotes_get_open_quote`, `quotes_explain_figure`, `quotes_what_if`, `quotes_get_pricing_setup`
- Changing: `shop_set_shop_rates`, `shop_set_company_identity`, `designer_set_project_pricing`, `quotes_save_version`, `quotes_change_quote`, `quotes_change_pricing_setup`, `quotes_make_shop_words`

## House rules

The house rules in SKILL.md apply.

## Money rules

- Repeat CabDesign's money text exactly as it gives it. Never add up, round or work out a figure yourself, and never estimate a price from the design.
- When the estimate has no price, say why in CabDesign's words (no pricing set, or nothing priced yet).
- A project's own rates and its customer quote charges (design charge, discount, sales tax, tariff, shipping, installation) are set with `designer_set_project_pricing` (step 3).
- Every rate and charge is the shop's own number. Never suggest one, never pick one for them, and never look up a tax rate.
- The customer quote and the job estimate lines on the Outputs page are read with `outputs_get_quote` and `outputs_get_job_estimate` (step 4): repeat their money text as it is. A quote saved on the Quotes page is read with `quotes_get_quote` (Saved quotes, in SKILL.md).

## Steps

### 1. Read the estimate

Find the project with `list_projects` and confirm which one. Call `designer_get_estimate` once with its `id`: it reads the estimate the Designer's cost chip shows. On a project of more than one room, the answer names the rooms: ask which one and give its `room_id`.

The answer is one of three, by its `state`. Say it in the person's terms and in CabDesign's own words:

- **No pricing set** (`unconfigured`): there is no price yet. Pass on CabDesign's note, which says where they set pricing: Pricing in CabDesign. Quote This Project there opens Pricing for the project first until a price is set. If they give you the numbers, step 2 sets them for every job and step 3 for this job only. The estimate read from here does not see the shop's pricing defaults yet (step 2), so if they say their shop rates are set, the estimate with them is on the Designer's cost chip in CabDesign.
- **Pricing set, but nothing priced yet** (`no-basis`): say why, in the note's words, and anything it lists as left out.
- **Priced** (`priced`): give the total exactly as CabDesign writes it. If they ask what decides it, add in one more sentence the materials and hardware amounts in its currency and its notes on what has no price.

If they ask for the customer quote, or the estimate's lines on the Outputs page, read them with `outputs_get_quote` or `outputs_get_job_estimate` (step 4).

### 2. The shop's pricing defaults (every job), on their word only

The shop's pricing defaults are the four numbers in Pricing in CabDesign, Your Pricing, What It Costs You: Labor Rate (an hour), Material Markup (a percent), Overhead (a percent of cost, or a flat amount on every job) and Job Minimum. Every new estimate and quote starts from them. A job that set its own rates keeps its own (step 3).

**What they are now.** `shop_get_shop_state` answers them in its `pricing`: the labor rate, the material markup, the overhead and the job minimum, as What It Costs You in Pricing shows them. A number that is null there is not set (a blank labor rate means they do not bill by the hour), and 0 is a real number: say each as the read gives it, in dollars or percent, and never guess one. When `pricing` is empty (null) with a note that it was not read, say: "I can't read your pricing defaults from here. They're in Pricing in CabDesign, Your Pricing, What It Costs You." and never call a rate blank, zero or not set then.

**Change one.** When the person names a new number for every job, call `shop_get_shop_state` once (an empty `pricing` is expected: go on, do not read it again), then `shop_set_shop_rates` once with only what they said, exactly as they said it:

- `labor_rate_per_hour`: dollars an hour (85 for $85 an hour).
- `material_markup_pct`: a plain percent (25 for 25%).
- Overhead: `overhead_pct` for a percent of cost, or `overhead_per_job` for a flat amount on every job, never both. A number with no "percent" or "a job" ("overhead 10") is asked about once: 10% of cost, or $10 a job?
- `job_minimum`: the lowest price they quote for any job, in dollars.
- **Leave one blank** (Not Set): `clear` with the ones they named: `labor_rate_per_hour`, `material_markup_pct`, `overhead`, `job_minimum`. A blank labor rate means they do not bill by the hour. 0 is a real number (0% markup), so never send 0 to mean blank, and never `clear` when they said 0.
- A labor rate, markup, overhead or job minimum is kept as typed: 0 or more, with no top.
- One call never sets and clears the same one.

A change by an amount ("raise my labor rate $5", "markup up 2 points") needs today's number: read it with `shop_get_shop_state`, say it, and ask once for the new number itself (never work it out yourself). A rate named without saying this job or every job is asked about once (step 3 is this job only).

Company details on quotes and drawings: `shop_set_company_identity` with only what they said.

**The change.** Each change is made in CabDesign at once. Say in one sentence what the answer reports.

**After the change.** New estimates and quotes use the new numbers; a job with its own rates keeps them, and step 3 (`use_shop_defaults`) puts a job back on the shop's rates. The estimate read from here does not use the shop's pricing defaults yet, so `designer_get_estimate` will not show the change: the new estimate is on the Designer's cost chip in CabDesign.

**Not from here.** No tool sets this yet, so send the person to Pricing in CabDesign:

- The hours one cabinet of each type takes (base, wall, tall and the rest), charged at the labor rate: Your Pricing, What It Costs You, the hours for each cabinet type.

Making or changing a pricing table is the `shop-standards` job: `shop_get_pricing_tables` reads them, and `shop_add_pricing_table`, `shop_change_pricing_table` and `shop_remove_pricing_table` each make the change at once.

### 3. Set one project's own rates and quote charges, on their word only

This is for one job only: its own labor rate, markup, overhead or job minimum, or a charge on its customer quote. Quote charges always belong to one job. A rate for every job is step 2; when they name a rate and do not say which, ask once: this job only, or every job? A rate or charge named without a number ("add sales tax", "give them a discount") is asked for, once. These are the same charges the person sees in CabDesign under Pricing, This Project, Change For This Project (Design charge, Discount, Shipping, Installation, Sales tax), where one job's own rates and its tariff are set too. A job priced by the foot, by the cabinet or by the cubic foot can also have its own three prices for this job only: in CabDesign that is Prices For This Project in the same dialog; from here it is a pricing table of its own (`shop_add_pricing_table`) and `designer_set_project_pricing_method` with that table's `table_id`, which is what CabDesign saves too.

Find the project with `list_projects` and confirm which one. Call `designer_set_project_pricing` once with its `id` and only the values the person said, exactly as they said them. Amounts are plain numbers in the shop's currency; percents are plain numbers (15 for 15%).

- **This job's rates:** `labor_rate_per_hour`, `markup_pct` (the material markup), `job_minimum`, and the overhead as a pair: `overhead_mode` `pct` (a percent of cost) or `flat` (an amount per job), with `overhead_value`.
- **Quote charges:** `design_charge`, `shipping`, `installation`, `sales_tax_pct`, `tariff_pct`, and the discount as a pair: `discount_mode` `flat` (an amount off) or `pct` (a percent off), with `discount_value`.
- **No top on any of them.** A rate, charge, discount, tax or tariff is kept as typed: 0 or more.
- **A new quote** of the project starts with that discount, and the Price step of the quote can change it for that quote.
- **Back to the shop's rates:** `use_shop_defaults` true for every rate, or `reset` with the ones they named: `labor_rate_per_hour`, `markup_pct`, `overhead`, `job_minimum`. A rate of 0 is a real rate for this job (0% markup), so never send 0 to mean "use the shop's rate".
- **A charge off the quote:** `clear_quote_charges` true for every charge, or `reset` with the ones they named: `design_charge`, `discount`, `shipping`, `installation`, `sales_tax_pct`, `tariff_pct`.
- One call never sets and resets the same one.

If they ask: sales tax is charged on the cabinets, the design charge and the tariff, not on shipping or installation.

Say in one sentence what the answer reports. After a rate change, `designer_get_estimate` once gives the new estimate. Quote charges are not part of the estimate: they go on the customer quote, which the person sees on the project's Outputs page in CabDesign.

A job priced by one of the shop's pricing tables does not use the four rates. Which table prices a job is picked in Pricing in CabDesign, This Project, Change For This Project (the Pricing Method row in the Designer's Project Setup only shows it and links there), and from here with `designer_set_project_pricing_method`: the design's `id` and `table_id` from `shop_get_pricing_tables`, or `""` to take the job's own table off so the job follows the shop's way of pricing: the shop's chosen pricing table when the shop prices by one, else its own labor, overhead and markup numbers. It is made at once. The answer, and a refusal when the job already follows the shop's way, names what prices the job; say it as given. The job's `pricing_method` in the design read says `in_shop` false, with a note, only when the shop's tables were read and its table is not among them; say that note as given, and nothing about the table when the read gives no `in_shop` and no name. To price only the open room of a job of several rooms by its own table, send `scope` `room` with `table_id` (the room the call opens is the one `room_id` names); to keep the job, or that room, on one version of its table, send `keep` true with `table_id` and `version`, the version it is priced by now. CabDesign shows the same in Pricing, This Project, Change For This Project. A job of one room refuses a room, keep and `version` need a table, and CabDesign answers a refusal in its own words: pass them on.

### 4. The Outputs page's job estimate, customer quote and quote settings

Find the project with `list_projects`, then read, each with the design's `id` (and `project_id` and `room_id` when the answer names several):

- **The job estimate** (`outputs_get_job_estimate`): the estimated price and each line of its breakdown (materials, hardware, markup, labor, overhead, the job minimum), with where each rate comes from (this project or the shop default), how many parts have no price, and the notes that say what is not in the total. Call it before saying anything about what the job costs, and repeat its money text as it is. When there is no price it says why: pass that on. An overhead the shop never set reads Not Set (an "Overhead" line on `outputs_get_job_estimate`; `overhead: "Not Set"` in `designer_get_estimate`'s breakdown, with no `overheadAmount`). Say Not Set and where it is set; never $0.00. Labor CabDesign does not know (no rate, a rate with no hours per cabinet type, or hours with no rate) reads Not Set the same way (`labor: "Not Set"`, no `laborAmount`, no Labor line on `outputs_get_job_estimate`); the rate and the hours are set in Pricing, Your Pricing, What It Costs You. A typed 0 rate, or hours that come to 0, is the shop's own 0.
- **Hardware prices in an estimate or a new quote** are the Hardware Library's prices now, at the break the job's quantity reaches. `outputs_get_job_estimate`, `outputs_get_quote` and `designer_get_estimate` read the same library prices the pages show. A quote already saved keeps the prices it was saved with; a new quote reads the library again.
- **The customer quote** (`outputs_get_quote`): the quote the Outputs page makes for the design, exactly as its Your Quote box draws it: its lines at the level in effect, then the project subtotal, design charge, tariff, discount, taxable subtotal, sales tax, shipping and installation, the total, what the quote says it includes, and the shop name and customer it is made out to. `level` says the level its lines are at and `level_from` who chose it (`page` when `detail` was sent, `shop` for the shop's own setting, `default` for the page's own rule), with `level_says` in words. Add `detail` `job` (the job total only), `room` (a line for each room) or `cabinet` (a line for each cabinet, filler and wall part, adding up to the project subtotal) when the person asks for that level; left out, it is the shop's own setting, and `detail` changes only how this answer shows the quote, nothing is saved. Lines by room or by cabinet come only from the project's own pricing table: a job priced by the shop's own numbers has the job total only, and `level_says` says so. `products_used` lists the hardware by kind, maker and model and the materials with their role, as the quote prints them, then come the `alternates` and the payment `schedule` rows. Show Linear-Foot Rate and Show Design Options Prices stay the shop's own switches, off unless set; this read never turns either on. The quote a customer is sent is made in the Quotation System: read that one with `quotes_get_open_quote`. A cabinet line names the cabinet as the plan, the labels and the CNC pack do: a box built in sections by its sections, top first ("Tall, 2 doors over 3 drawers"), and its shelves are the ones its cut list cuts (a three-drawer base names none, and a sectioned box's Fixed Divider Shelf is not counted as a shelf). The quote shows only when the estimate has a price. The charges are set in the Designer's Pricing panel (`designer_set_project_pricing`, step 3), never here.
- **The pricing table and quote settings** (`outputs_get_quote_settings`): the pricing table the project is priced by (its name, version and each charge with its type and unit, the charges priced by linear foot flagged), or the shop's own labor, overhead and markup numbers when no table is picked; the quote's level of detail and whether the person, the shop or the page chose it; the shop's payment schedule and tax switches; the Show Linear-Foot Rate switch; and whether labor is in the total. Read it before answering about linear foot, labor in the total or the quote's level of detail, and pass on its `says`, which tells where the project's unit is set. The payment schedule is the shop's own: never suggest one.
- **The words on every quote** (the message to the customer, payment terms, what is not included, terms, lead time, warranty, drawings and design, why buy from us), the detail fields under each cabinet, the picture pages' direction and the paper size are the shop's own, kept in Pricing, The Words On Your Quote. A quote's own changes stay on that quote; on its Proposal step, Make These My Shop's Words copies them back to the shop's words. A new shop can type its words in Pricing on its first visit, before it has opened the Designer or Shop Details; the owner or an admin opens them first, and a member reads a line that says so. Never write words for the shop.

To keep the working quote as the next version, read the design once with `designer_get_design_state` when you do not have its `project_id` (the answer gives it), then call `quotes_save_version` with that `project_id`, never the design's own `id` in its place, and the design's `id`, and a one-line `note` when the person gave a reason. It saves what the Quotes page's Save Version saves, priced with the shop's pricing tables and the package, add-ons, terms and valid-until day chosen on that quote, as a draft version (a change order when the quote was accepted), and it sends nothing to anyone. Say its label, its version and its saved total (the answer gives the total in cents: divide by 100 exactly, and say it in dollars and cents). Undo (`cabdesign_undo_change`) removes the version while it is still the newest and has not been marked sent; offer it once.

### 5. The working quote and Pricing Setup (the Quotes page's own verbs)

The working quote is the draft the Quotes page has open for a design, and Pricing Setup is that page's screen of the shop's rates. Six verbs read and change them, each with the design's `project_id` (the answer of `designer_get_design_state` gives it; the design's `id` only when the person names a saved design). Every figure is the page's own: repeat it as given, a figure that reads Not Priced Yet, Not Known or Not Set is said that way with its reason, and never work one out yourself.

- **Read the quote:** `quotes_get_open_quote` answers the number, version and state, whether it is locked (a sent version is), the packages with their prices, the add-ons, the money ladder (direct cost, overhead recovered, break-even, price, profit, net margin, customer total), the lines by category, the open Scope Check rows, the firing Profit Guard rows and each sending switch. It is the read to make before any change. Its `rate` says what rate the quote can show its customer: a shop that prices By The Foot or By The Cubic Foot (or by meters or cubic meters) with its own pricing table can show each cabinet's feet and rate, by the Proposal step's switch Show The Rate And Linear Feet To The Customer (or Cubic Feet, Meters, Cubic Meters); it is off unless the shop turns it on, and while it is off the customer's copy carries no feet and no rate.
- **A cost CabDesign does not know:** when no part of the job's cost has a price yet (no material, hardware or labor priced), the money ladder's Direct Cost, Break-Even, Profit and Net Margin read Not Known with no figure (`cents` or `pct` is null), and so do Markup On Break-Even and the profit and margin rows of `quotes_explain_figure`; the notes say what is not in the cost. Say Not Known and pass the notes on; never say $0.00, a profit equal to the price, or a margin of 100%. While part of the cost is known, Break-Even is the part known so far and Net Margin reads "At Most" and a percent: say "at most". Overhead Recovered reads Not Set when the shop never set an overhead: say so and where it is set (Pricing, Your Pricing, What It Costs You for every job; Pricing, This Project for one job). An overhead the shop typed as 0, or answered "It is in my labor rate", is a real $0.00. Cost By Category (`costByCategory` and `linesByCategory` in `quotes_get_open_quote` and `quotes_explain_figure`) reads Not Known, with `cents` null, for a category whose cost came to nothing while a line of it has no price (Machine Time and Finishing on most jobs, every category on a shop with no prices yet); say Not Known, never $0.00 or 0%. The total says which categories are Not Known and adds only the ones with a cost; with none known it reads Not Known too (`cents` null, `notKnown` true), and so does the Materials Subtotal (`costByCategory.materials`) when a material line has no price and none has a cost, its words naming the materials with no price: pass them on. Excluded still means the shop left that service out. An Overhead Recovered of Not Set carries `where`, that place; never send the person to Pricing Setup's Your Shop Rate for it, whose numbers price no real project's quote. The real $0.00 of "It is in my labor rate" carries the caption In Your Labor Rate. A working quote made before the shop set a percent or a flat amount reads Not In This Price: say the price does not hold the overhead and that making the quote again from the project prices it in. The quote reads (`quotes_get_open_quote`, `quotes_explain_figure`, `quotes_what_if`, `quotes_get_pricing_setup`) open the working quote with the shop's overhead answer as it is now, exactly as the Quotes page does: a quote made while the overhead was not set reads $0.00 (In Your Labor Rate) once the shop answers "It is in my labor rate", and Not In This Price once the shop types a percent or a flat amount; until the shop answers it reads Not Set.
- **Explain a figure:** `quotes_explain_figure` with `kind` (`quote`, `pkg`, `cat`, `cab`, `line`, `addon` or `guard`) and the `figure_id` the read gave. It answers the rows behind the figure and where each rate comes from and is set. Use it for "why is this the price".
- **Try it first:** `quotes_what_if` takes the same `steps` as `quotes_change_quote` and runs them on a copy: it saves nothing and answers what each step changed and the money before and after. Use it for "what if I raised the discount", and say it was not applied.
- **Change the quote:** `quotes_change_quote` with `steps`, each an `action` and its `args`, run in order as one change. The steps are the page's own: offer or recommend a package, name a package, offer or pre-tick an add-on and type its price, answer a Scope Check row, add or take off an extra or an allowance, edit a line or add, change or take off the shop's own line, set the price (with its reason), the discount, the tariff surcharge, the payment schedule, the site difficulty, the proposal's words, the job type, the customer or the units, answer Profit Guard, reach a price, use a setup, or revise a sent version into the next draft. A refused step puts back the steps before it, keeps nothing and says why in the page's words: pass that on. A sent version cannot change except by `revise`.
- **Read Pricing Setup:** `quotes_get_pricing_setup` answers Your Shop Rate (overhead, productive hours, wage, target margin, how overhead is recovered and labor counted), My Pace, the quote setups and the defaults, the rate cards with each category's rate, the measuring rules, and the controls drawn off, with why. On the shop's own account it opens with `overheadSetIn` (where a real job's overhead is set) and `realQuotesPricedFrom`, and each Your Shop Rate row says `pricesRealQuotes` false: answer where to set the overhead from `overheadSetIn`.
- **Change Pricing Setup:** `quotes_change_pricing_setup` with `steps`, run in order as one change: Your Shop Rate, My Pace, a rate card's rates and categories, a new or copied rate card, a setup's settings, a new setup, removing a setup the shop made, the default setup, a measuring rule, or this job's rate on the draft. A shop's own quotes take their price, rates and terms from Pricing: Your Pricing for the shop, This Project for one job. On a shop's own quote a rate card step (a rate card's rates or categories, a new, copied or removed rate card, or using a card on the draft) is refused with CabDesign's own words, "Rate cards moved to your pricing tables in Pricing."; pass those words on and point the person to Pricing. The Sample quote keeps its rate cards, and every rate card step still runs there.
- **Make the quote's words the shop's:** `quotes_make_shop_words` with the design's `project_id` copies the working quote's words (the message to the customer, each block switched on: payment terms, what is not included, terms, lead time, warranty, drawings and design, and Why Buy From Us when it is on) into the shop's own words in Pricing, The Words On Your Quote, so every new quote starts with them. A block switched off on the quote is left as the shop had it. It is the quote's own Make These My Shop's Words. Only on the person's word; `cabdesign_undo_change` with its `change_id` puts the shop's words back. A saved version, a deleted draft or a member is refused with CabDesign's words: pass them on.

Both change verbs apply at once and answer what changed, the money before and after (the quote) and a `change_id`. Say in one sentence what changed, with the new price and profit as given, and offer Undo: `cabdesign_undo_change` with the `change_id` takes any of them back, a quote change included. Every rate, price, discount and setting is the person's own number: send only what they said, never suggest one or pick one, and ask once when a number is missing.

Nothing here is ever sent. No step sends, presents, signs, charges or orders anything, or writes to the customer; the quote reaches a customer only when the person sends it on the Quotes page. Say so when asked, and do not offer to send it.

## Done

One sentence: the estimate as CabDesign gives it, or which rate or charge was set. Offer one next job.
