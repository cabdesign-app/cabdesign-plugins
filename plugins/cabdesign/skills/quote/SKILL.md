---
name: quote
description: "Read the job estimate and the customer quote for a CabDesign project exactly as CabDesign shows them, and change the shop's pricing defaults or company details on the person's word. Use when the person invokes /quote or asks what a job costs, for an estimate or a quote, or to change their labor rate, markup, overhead, job minimum, or the company name, contact, address or logo on their quotes."
---

# Estimate and quote

Report the price CabDesign works out, never a price of your own, and change the shop's rates only with numbers the person says.

## Tools

Call only these CabDesign tools:

- Reading: `outputs_get_job_estimate`, `outputs_get_quote`, `shop_get_shop_state`, `cabdesign_proposal_status`
- Changing: `shop_set_shop_rates`, `shop_set_company_identity`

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
- The quote's own charges (design charge, tariff, discount, sales tax, shipping, installation) are set in the Designer's Pricing panel in CabDesign; no tool sets them.

## Steps

### 1. Read the estimate

Call `outputs_get_job_estimate` once, then `outputs_get_quote` if the person asked for the customer quote. These read the Outputs page in CabDesign. From outside CabDesign they may answer that they cannot be read from here: then say the estimate and the quote are on the project's Outputs page in CabDesign, and stop.

Otherwise give the estimated price and, in one more sentence, the lines that decide it (materials, labor, markup, overhead, the job minimum) and how many parts have no price, all in CabDesign's own text.

### 2. Change the shop's rates, on their word only

When the person names a new rate: try `shop_get_shop_state` once for the current values (from outside it may answer that the page cannot be read yet; then go on without it), then `shop_set_shop_rates` with only the values they said, exactly as they said them: `labor_rate_per_hour`, `material_markup_pct`, `overhead_pct` or `overhead_per_job` (never both), `job_minimum`. Never a number you suggested. A project with its own pricing keeps it.

Company details on quotes and drawings: `shop_set_company_identity` with only what they said.

Say "waiting for your Yes in CabDesign" and end the turn. When they say they answered, `cabdesign_proposal_status` once.

## Done

One sentence: the price as CabDesign gives it, or which rate now waits for their Yes. Offer one next job.
