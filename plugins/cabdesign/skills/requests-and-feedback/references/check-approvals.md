# Check approvals (reference of the `requests-and-feedback` skill)

Formerly the `check-approvals` skill; its command /cabdesign:check-approvals is now /cabdesign:requests-and-feedback. When to read this file: Read what happened to a change you asked CabDesign for: still waiting for the person's Yes, said no, being made, made, or stopped partway. Reads each request once and never waits on a timer. Use when the person invokes /check-approvals, says they answered (yes, no, approved, declined) in CabDesign, or asks whether a change went through, is done, or worked.

Other jobs this file names, and where each one is now: `cnc-pack` is `cut-list`, references/cnc-pack.md; `cut-list` is `cut-list`, references/cut-list.md; `design-room` is `design-room`, references/design-room.md; `set-materials` is `materials`, references/set-materials.md; `stack-cabinet` is `stackdesign`, references/stack-cabinet.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `cabdesign_proposal_status` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |

Every CabDesign change you ask for is a request the person answers in CabDesign. This skill reads the outcome and says it plainly.

## Tools

Call only these CabDesign tools:

- `cabdesign_proposal_status`: the outcome of one request, by its `proposal_id`.
- `designer_get_design_state`: to read a Designer change back once it is made.
- `materials_get_materials_state`: to read a library change back once it is made.

## House rules

The house rules in SKILL.md apply.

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
