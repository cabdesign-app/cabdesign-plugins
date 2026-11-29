---
name: check-design
description: "Check a CabDesign design before anyone calls it done, and take a change back. Checks that every run fits its wall and nothing overlaps or collides, counts the parts with no stock or a size problem, compares the design with what was asked for, and asks CabDesign to undo or redo the last change on the Designer. Use when the person invokes /check-design, asks what is wrong with a design, whether it is ready to cut or done, to check or verify it, about the Problems list or the stop sign, or to undo or redo a change. For the cut list itself use cut-list; for what happened to one request use check-approvals."
---

# Check the design, undo and redo

Read CabDesign's own checks of the design and say what fails, in its words, with the fix it names. Take a change back only through a request the person says yes to in CabDesign.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_check_design`, `designer_get_cut_list_summary`, `designer_verify_design`, `designer_get_design_state`, `cabdesign_proposal_status`
- Undo and redo: `designer_undo_change`, `designer_redo_change`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`. On a project of more than one room, a check's first answer names the rooms: ask which one and give its `room_id`.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What you can check from here

- **`designer_check_design`** checks the saved design: every run fits its wall, no two cabinets in a run overlap, nothing collides at a corner, an island or a wall, and each box in sections has its dividers inside the box. It answers `pass`, each failure's `what` and `fix`, what it `checked` and what it did not (`not_checked`), and the `room` as it stands now: the ceiling, and each wall's length and height. It changes nothing.
- **`designer_get_cut_list_summary`** counts the parts with no stock (`pieces_with_no_stock`), the parts with a size problem (`pieces_with_a_size_problem`) and the cabinets left out of the cut list (`cabinets_left_out_rows`). It gives counts, not which cabinets.
- **The Problems list stays on the Designer.** The Problems button, the stop sign on the Designer's left menu, opens the full list: what will cut wrong, what will not build as drawn and what is worth knowing, each row naming its cabinets with a Take me there button to the fix. Only the open Designer works that list out, so from here `designer_check_design` puts it under `not_checked`, and no tool reads it yet. Never guess what it says. When the person asks what the list says, run the check below and tell them to open Problems on the Designer in CabDesign for the list itself.

## Job: check the design

1. Find the design's `id` with `list_projects`.
2. Call `designer_check_design` and `designer_get_cut_list_summary` together, once each.
3. Say what came back, in a few short sentences:
   - **Each failure:** its `what`, then its `fix`, in CabDesign's own words. Their lengths are already in the project's unit.
   - **Parts with no stock or a size problem, or cabinets left out:** the counts, and that Problems on the Designer names which cabinets and why.
   - **The room:** where a wall's length or the ceiling in `room` differs from what the person told you, say so.
   - **Every time:** the Problems list was not read from here; they read it under Problems on the Designer.
4. With `pass` true and every count 0, say it passes the checks in `checked`, and that Problems on the Designer is the last look before cutting. Never say the design has no problems, is ready to cut or is done.
5. Offer one fix at a time, the one a failure names. Make it only on the person's word, as its own request, with the job that owns it (`design-room` for a cabinet's size or place). Check again once that request reads `applied`.

## Job: compare with what was asked for

1. Call `designer_verify_design` once. It compares the last plan the person approved with the saved design, but only a plan built in the same session it runs in. Requests sent from here are not such a plan, so from here it answers `pass` null: CabDesign has no plan to compare.
   - **`pass` null:** the requests this conversation sent are the plan. Read `designer_get_design_state` once and compare it piece by piece with each request that reads `applied` (its wall, its sizes, its fronts). Say only what differs. With no requests in this conversation, say there is nothing here to compare against, and ask what they expected to see.
   - **`pass` true or false:** say each of its `differences` (the step, the field, what was planned and what is there now) and each step in `not_built`.
2. Then run the check (Job: check the design, steps 2 to 4).

## Job: undo or redo

Undo and redo are requests. On the person's Yes, CabDesign presses Undo (or Redo) once on the Designer, exactly like the Undo and Redo buttons (Ctrl+Z and Ctrl+Shift+Z) there.

1. **A request from this conversation: read it first.** When the change to take back is one you sent, call `cabdesign_proposal_status` once for it:
   - `waiting`: nothing has changed. Tell the person to answer No on that request in CabDesign. Send no undo.
   - `declined`: nothing changed, so there is nothing to take back.
   - `failed`: say which step stopped, from `outcome`; only the steps before it were made.
   - `approved`: CabDesign is making it now. Read it again when they ask.
   - `applied`: go on.
2. **Send it.** `designer_undo_change` once for each change to take back, newest first. `designer_redo_change` once for each change to put back. Redo only puts back what was just undone: after any new change there is nothing to redo.
3. **Say what it takes back, in the same reply.** Undo takes back the newest change on the Designer the person has open, whoever made it. If they changed something there after the change they want back, that newer change goes first. A Designer just opened, or one that has just switched rooms, has nothing to undo yet. When the change they want back is not the newest, offer to change it back with its own request instead (`design-room` for a cabinet or a wall).
4. Say "waiting for your Yes in CabDesign" on the Designer they already have open, and end the turn.
5. When they say they answered, `cabdesign_proposal_status` once. `applied`: read `designer_get_design_state` and say in one sentence what is back the way it was. `failed` because there was nothing to undo or redo: say so, and offer to change it back with its own request instead.

## Done

One sentence: what passed, what fails and its fix, or what the undo or redo changed. Offer one next job: the fix, or the cut list (`cut-list`).
