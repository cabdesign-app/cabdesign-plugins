---
name: quote
description: "Read the Designer's estimate for a CabDesign project exactly as CabDesign gives it, set one project's own rates and its customer quote charges, and change the shop's pricing defaults or company details, all on the person's word. Use when the person invokes /quote or asks what a job costs, for an estimate or a quote, what their shop's pricing defaults are, to change or clear a labor rate, markup, overhead or job minimum for one job or for every job, to add, change or take off a design charge, discount, sales tax, tariff, shipping or installation on a job's quote, or to change the company name, contact, address or logo on their quotes."
---

# Estimate and quote

Report the estimate CabDesign works out, never a price of your own, and change the shop's rates, a project's rates and a project's quote charges only with numbers the person says.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_estimate`, `shop_get_shop_state`, `cabdesign_proposal_status`
- Changing: `shop_set_shop_rates`, `shop_set_company_identity`, `designer_set_project_pricing`

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## Money rules

- Repeat CabDesign's money text exactly as it gives it. Never add up, round or work out a figure yourself, and never estimate a price from the design.
- When the estimate has no price, say why in CabDesign's words (no pricing set, or nothing priced yet).
- A project's own rates and its customer quote charges (design charge, discount, sales tax, tariff, shipping, installation) are set with `designer_set_project_pricing` (step 3).
- Every rate and charge is the shop's own number. Never suggest one, never pick one for them, and never look up a tax rate.
- The customer quote and the job estimate lines on the Outputs page cannot be read from outside CabDesign. For them, send the person to the project's Outputs page in CabDesign.

## Steps

### 1. Read the estimate

Find the project with `list_projects` and confirm which one. Call `designer_get_estimate` once with its `id`: it reads the estimate the Designer's cost chip shows. On a project of more than one room, the answer names the rooms: ask which one and give its `room_id`.

The answer is one of three, by its `state`. Say it in the person's terms and in CabDesign's own words:

- **No pricing set** (`unconfigured`): there is no price yet. Pass on CabDesign's note, which says where they set pricing. If they give you the numbers, step 2 sets them for every job and step 3 for this job only. The estimate read from here does not see the shop's pricing defaults yet (step 2), so if they say their shop rates are set, the estimate with them is on the Designer's cost chip in CabDesign.
- **Pricing set, but nothing priced yet** (`no-basis`): say why, in the note's words, and anything it lists as left out.
- **Priced** (`priced`): give the total exactly as CabDesign writes it. If they ask what decides it, add in one more sentence the materials and hardware amounts in its currency and its notes on what has no price.

If they ask for the customer quote, or the estimate's lines on the Outputs page, send them to the project's Outputs page in CabDesign.

### 2. The shop's pricing defaults (every job), on their word only

The shop's pricing defaults are the four numbers in Pricing Defaults on the Shop Details page in CabDesign (CabDesign's notes sometimes call it Company Standards): Labor Rate (an hour), Material Markup (a percent), Overhead (a percent of cost, or a flat amount on every job) and Job Minimum. Every new estimate and quote starts from them. A job that set its own rates keeps its own (step 3).

**What they are now.** They cannot be read from outside CabDesign yet. `shop_get_shop_state` answers the shop's name, contact and other standards, but its `pricing` comes back empty (null), and its `not_read` note says so. Empty there never means not set: never say a rate is blank, zero or not set, never guess one, and never read again to wait for it. When the person asks what a rate is now, say: "I can't read your pricing defaults from here yet. They're in Pricing Defaults on the Shop Details page in CabDesign."

**Change one.** When the person names a new number for every job, call `shop_get_shop_state` once (an empty `pricing` is expected: go on, do not read it again), then `shop_set_shop_rates` once with only what they said, exactly as they said it:

- `labor_rate_per_hour`: dollars an hour (85 for $85 an hour).
- `material_markup_pct`: a plain percent (25 for 25%).
- Overhead: `overhead_pct` for a percent of cost, or `overhead_per_job` for a flat amount on every job, never both. A number with no "percent" or "a job" ("overhead 10") is asked about once: 10% of cost, or $10 a job?
- `job_minimum`: the lowest price they quote for any job, in dollars.
- **Leave one blank** (Not Set): `clear` with the ones they named: `labor_rate_per_hour`, `material_markup_pct`, `overhead`, `job_minimum`. A blank labor rate means they do not bill by the hour. 0 is a real number (0% markup), so never send 0 to mean blank, and never `clear` when they said 0.
- One call never sets and clears the same one.

A change by an amount ("raise my labor rate $5", "markup up 2 points") needs today's number, which cannot be read from here: ask once for the new number itself, and never work it out. A rate named without saying this job or every job is asked about once (step 3 is this job only).

Company details on quotes and drawings: `shop_set_company_identity` with only what they said.

**The request.** Each change goes to CabDesign as a request the person answers on the Shop Details page, showing each number from what to what. Say "waiting for your Yes in CabDesign" and end the turn. When they say they answered, `cabdesign_proposal_status` once, and say in one sentence what it reports.

**After their Yes.** New estimates and quotes use the new numbers; a job with its own rates keeps them, and step 3 (`use_shop_defaults`) puts a job back on the shop's rates. The estimate read from here does not use the shop's pricing defaults yet, so `designer_get_estimate` will not show the change: the new estimate is on the Designer's cost chip in CabDesign.

**Not from here.** No tool sets these yet, so send the person to the Shop Details page in CabDesign:

- The hours one cabinet of each type takes (base, wall, tall and the rest), charged at the labor rate: Labor Hours Per Cabinet, in Pricing Defaults.
- Making or changing a pricing table: Pricing Tables.

### 3. Set one project's own rates and quote charges, on their word only

This is for one job only: its own labor rate, markup, overhead or job minimum, or a charge on its customer quote. Quote charges always belong to one job. A rate for every job is step 2; when they name a rate and do not say which, ask once: this job only, or every job? A rate or charge named without a number ("add sales tax", "give them a discount") is asked for, once.

Find the project with `list_projects` and confirm which one. Call `designer_set_project_pricing` once with its `id` and only the values the person said, exactly as they said them. Amounts are plain numbers in the shop's currency; percents are plain numbers (15 for 15%).

- **This job's rates:** `labor_rate_per_hour`, `markup_pct` (the material markup), `job_minimum`, and the overhead as a pair: `overhead_mode` `pct` (a percent of cost) or `flat` (an amount per job), with `overhead_value`.
- **Quote charges:** `design_charge`, `shipping`, `installation`, `sales_tax_pct`, `tariff_pct`, and the discount as a pair: `discount_mode` `flat` (an amount off) or `pct` (a percent off), with `discount_value`.
- **Back to the shop's rates:** `use_shop_defaults` true for every rate, or `reset` with the ones they named: `labor_rate_per_hour`, `markup_pct`, `overhead`, `job_minimum`. A rate of 0 is a real rate for this job (0% markup), so never send 0 to mean "use the shop's rate".
- **A charge off the quote:** `clear_quote_charges` true for every charge, or `reset` with the ones they named: `design_charge`, `discount`, `shipping`, `installation`, `sales_tax_pct`, `tariff_pct`.
- One call never sets and resets the same one.

If they ask: sales tax is charged on the cabinets, the design charge and the tariff, not on shipping or installation.

Say "waiting for your Yes in CabDesign" on the Designer and end the turn. When they say they answered, `cabdesign_proposal_status` once, and say in one sentence what it reports. After a rate change, `designer_get_estimate` once gives the new estimate. Quote charges are not part of the estimate: they go on the customer quote, which the person sees on the project's Outputs page in CabDesign.

A job priced by one of the shop's pricing tables does not use the four rates. Which table prices a job is picked in the Pricing method row of Project Setup in CabDesign; no tool picks it from here.

## Done

One sentence: the estimate as CabDesign gives it, or which rate or charge now waits for their Yes. Offer one next job.
