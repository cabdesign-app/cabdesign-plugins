---
name: check-approvals
description: "Read what happened to a change you asked CabDesign for: still waiting for the person's Yes, said no, being made, made, or stopped partway. Reads each request once and never waits on a timer. Use when the person invokes /check-approvals, says they answered (yes, no, approved, declined) in CabDesign, or asks whether a change went through, is done, or worked."
---

# Check approvals

Every CabDesign change you ask for is a request the person answers in CabDesign. This skill reads the outcome and says it plainly.

## Tools

Call only these CabDesign tools:

- `cabdesign_proposal_status`: the outcome of one request, by its `proposal_id`.
- `designer_get_design_state`: to read a Designer change back once it is made.
- `materials_get_materials_state`: to read a library change back once it is made.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## Steps

1. Find the `proposal_id`s in this conversation: each request you sent was answered with one. No tool lists requests, and you can only read your own. With none in this conversation, say the person can see every request on the CabDesign page that makes the change, and stop.
2. Call `cabdesign_proposal_status` once for each request the person asked about (the latest ones when they did not say). Never call it twice for the same request in one turn.
3. Say the outcome, by its `status`:

| `status` | What to say | Next |
| --- | --- | --- |
| `waiting` | Still waiting for their Yes in CabDesign; nothing has changed. | Stop. Read it again only when they say they answered. |
| `approved` | They said yes, and CabDesign is making the change now. | Stop. Read it again when they ask. |
| `declined` | They said no; nothing was changed. | Ask what to change. |
| `applied` | Made. | Read it back (below), then go on with the job. |
| `failed` | They said yes, but CabDesign could not make all of it. | Say which step stopped and why, from `outcome`, and give one next action. Steps after it were not run. |

4. **Read back an applied change** once: a Designer change with `designer_get_design_state`, a materials change with `materials_get_materials_state`. For new materials, compare the names with the `nearest_rows` in `outcome` and say if one does not read like the person's own rows. Then one sentence on what changed, in the project's unit.

When this skill was loaded by another job (design-room, set-materials, cut-list, cnc-pack, quote or stack-cabinet), go back to that job's next step after the read-back.
