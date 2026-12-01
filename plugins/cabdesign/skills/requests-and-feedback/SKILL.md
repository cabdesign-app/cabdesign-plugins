---
name: requests-and-feedback
description: "Follow up with CabDesign: read once what happened to a requested change (waiting, declined, made, stopped partway), send a bug report or feedback to the CabDesign team on their Yes, read where each stands, and exact length math and unit conversion. Use when the person says they answered in CabDesign, asks if a change went through, reports a bug, sends an idea or praise, or asks a length sum."
---

# Requests, feedback and lengths

What happened to a change, a report for the CabDesign team, and exact length math. Each job below has a reference with its steps and what to say: read the one the request needs before the first call, and only that one.

## Tools

Your CabDesign tool list holds the everyday tools, and every other CabDesign tool is one search away. Call a tool the table marks "directly" by the name your tool list shows (some apps add the connector's name in front, as Claude Code's `mcp__plugin_cabdesign_cabdesign__list_projects` does). For any other tool: when your list has it (an app connected at `?tools=all` lists every tool), call it by its own name; otherwise call `find_tools` with its exact name, then the run tool the table gives, with `tool` set to that name and `arguments` set to its own arguments, as `find_tools` gave its input schema. `run_read` runs a read, `run_add` a change that adds or sets something, `run_change` a change that changes or removes something. A change through `run_add` or `run_change` is a request exactly like one from a listed tool: it waits for the person's Yes in CabDesign.

| Tool | How to call it |
| --- | --- |
| `cabdesign_proposal_status` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |
| `feedback_submit_bug_report` | `find_tools` with `feedback_submit_bug_report`, then `run_change` |
| `feedback_submit_feedback` | `find_tools` with `feedback_submit_feedback`, then `run_change` |
| `feedback_list_my_submissions` | `find_tools` with `feedback_list_my_submissions`, then `run_read` |
| `list_projects` | directly (on your list) |
| `designer_calc` | `find_tools` with `designer_calc`, then `run_read` |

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
| What happened to a change they answered or asked about: waiting, declined, made, stopped partway | [references/check-approvals.md](references/check-approvals.md) | `cabdesign_proposal_status`, then `designer_get_design_state` or `materials_get_materials_state` to read a made change back |
| A bug report or feedback for the CabDesign team, sent on their Yes; where each one they sent stands | [references/feedback.md](references/feedback.md) | `feedback_submit_bug_report`, `feedback_submit_feedback`, `feedback_list_my_submissions` |
| A sum of lengths, what is left or over, splitting evenly, a length in another unit | [references/unit-converter.md](references/unit-converter.md) | `list_projects`, `designer_calc` |

## Every job

Read each request's status once, never on a timer and never twice in one turn. A sum or a conversion only reads and changes nothing. When this skill was loaded from another job, go back to that job's next step afterwards.
