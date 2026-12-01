---
name: quote-and-reports
description: "CabDesign estimates, quotes and reports: read the Designer's estimate as CabDesign gives it, set one job's own rates and quote charges (design charge, discount, sales tax, shipping, installation), the shop's rates, markup and company details on quotes, the saved quotes, and the shop and office reports. Use when the person asks what a job costs, for an estimate, quote, rate or report."
---

# Estimates, quotes and reports

What a job costs as CabDesign works it out, the rates and charges behind it, the saved quotes, and the reports of the Reports page. Read the reference or the section the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is a request exactly like one from a listed tool: it waits for the person's Yes in CabDesign.

| Tool | How to call it |
| --- | --- |
| `cabdesign_proposal_status` | directly (on your list) |
| `list_projects` | directly (on your list) |
| `designer_get_estimate` | `find_tools` with `designer_get_estimate`, then `run_read` |
| `shop_get_shop_state` | `find_tools` with `shop_get_shop_state`, then `run_read` |
| `designer_set_project_pricing` | `find_tools` with `designer_set_project_pricing`, then `run_add` |
| `shop_set_shop_rates` | `find_tools` with `shop_set_shop_rates`, then `run_change` |
| `shop_set_company_identity` | `find_tools` with `shop_set_company_identity`, then `run_change` |
| `quotes_list_quotes` | `find_tools` with `quotes_list_quotes`, then `run_read` |
| `quotes_get_quote` | `find_tools` with `quotes_get_quote`, then `run_read` |
| `quotes_mark_quote` | `find_tools` with `quotes_mark_quote`, then `run_change` |
| `outputs_get_report` | `find_tools` with `outputs_get_report`, then `run_read` |

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## Jobs

| The person wants | Read | The main tools |
| --- | --- | --- |
| What a job costs, its estimate; one job's own rates and quote charges; the shop's pricing defaults; the company name, contact, address or logo on quotes | [references/quote.md](references/quote.md) | `list_projects`, `designer_get_estimate`, `shop_get_shop_state`, `designer_set_project_pricing`, `shop_set_shop_rates`, `shop_set_company_identity` |
| The saved quotes and drafts, one quote's lines, or marking a quote sent, accepted or declined | Saved quotes, below | `quotes_list_quotes`, `quotes_get_quote`, `quotes_mark_quote` |
| A report of the Reports page (Cabinet List, Assembly Report, Door List, Vendor Orders, Bill of Materials and the others it serves) | Reports, below | `outputs_get_report` |

## Saved quotes

1. Read the list once with `quotes_list_quotes`, and one quote with `quotes_get_quote`. Say each total and state exactly as they read.
2. Mark a quote sent, accepted or declined only on the person's word, with `quotes_mark_quote`; it is a request. Nothing in the Quotation System sends, emails or charges anything.

## Reports

1. Find the design's `id` with `list_projects`, then read the report once with `outputs_get_report`, with `report` set to one of the reports its input schema lists.
2. Say what the person asked from it in their unit. When it answers that a report is not served from outside, say so and name the Reports page.

## Every job

When the person says they answered a request, call `cabdesign_proposal_status` once. Never pass the estimated job price off as the cost of the materials; the cut list and the buy list are the `cut-list` skill, and the shop's pricing tables are `shop-standards`.
