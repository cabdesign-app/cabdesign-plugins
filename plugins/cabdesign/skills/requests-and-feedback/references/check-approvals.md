# What I changed (reference of the `requests-and-feedback` skill)

Formerly the `check-approvals` skill; its command /cabdesign:check-approvals is now /cabdesign:requests-and-feedback. When to read this file: Read what you changed in CabDesign: the changes this connection made, newest first, each applied, failed or undone, and whether Undo is still possible; read one change; put one back. Reads each change once and never waits on a timer. Use when the person invokes /check-approvals, asks what was changed or whether a change went through, is done, or worked, or wants a change undone.

Other tasks this file names, and where each one is now: `cnc-pack` is `cut-list`, references/cnc-pack.md; `cut-list` is `cut-list`, references/cut-list.md; `design-room` is `design-room`, references/design-room.md; `set-materials` is `materials`, references/set-materials.md; `stack-cabinet` is `stackdesign`, references/stack-cabinet.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `cabdesign_list_changes` | `find_tools` with `cabdesign_list_changes`, then `run_read` |
| `cabdesign_get_change` | directly (on your list) |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |
| `designer_get_design_state` | directly (on your list) |
| `materials_get_materials_state` | `find_tools` with `materials_get_materials_state`, then `run_read` |
| `designer_restore_version` | `find_tools` with `designer_restore_version`, then `run_add` |

Every CabDesign change is made in the same call and answers with its own result. This skill lists what this connection changed, reads one change, puts one back, and says it plainly.

## Tools

Call only these CabDesign tools:

- `cabdesign_list_changes`: this connection's changes, newest first: each one's `change_id`, when it was made, a summary, its status (`applied`, `failed` or `undone`), whether Undo is still possible, and the design and project.
- `cabdesign_get_change`: one change, by its `change_id`.
- `cabdesign_undo_change`: puts one change back, by its `change_id`.
- `designer_get_design_state`: to read a Designer change back once it is made.
- `materials_get_materials_state`: to read a library change back once it is made.

## House rules

The house rules in SKILL.md apply.

## Steps

1. Find the `change_id`s in this conversation: each change you made was answered with one. With none in this conversation, or when the person did not say which, call `cabdesign_list_changes` once: it lists only this connection's own changes. The person also sees every change under "What your AI did" in AI Connections in account settings, each with Undo.
2. Call `cabdesign_get_change` once for each change the person asked about (the latest ones when they did not say). Never call it twice for the same change in one turn.
3. Say the outcome, by its `status`, in one or two sentences with no list and no bullets: the outcome and what the change made, from its step `notes`. Say nothing the notes do not say (not the time, not the project name, not that it is saved), and for an `applied` change add only that Undo can still put it back.

| `status` | What to say | Next |
| --- | --- | --- |
| `applied` | Made. | Read it back (below), then go on with the task. |
| `replayed` | The same call was sent again with the same key: CabDesign answered the first result and made nothing new; its `change_id` is the change that key made, so Undo still takes it back. | Say it was made once. Nothing to send again. |
| `failed` | Nothing was written: one step was refused, so no step of the call was made. | Say which step stopped and why, from `error.message`, and give one next action. Fix that step and send the whole call again with a new key. |
| `undone` | It was put back as a new revision. | Read it back (below), then go on with the task. |

4. **Read back an applied or undone change** once: a Designer change with `designer_get_design_state` (or the change's own `changes` or `result`), a materials change with `materials_get_materials_state`. For new materials, compare the names with the `nearest_rows` the answer gives and say if one does not read like the person's own rows. Then one sentence on what changed, in the project's unit.
5. **Put a change back** when the person wants it undone: `cabdesign_undo_change` with that change's `change_id`. It puts the change back as a new revision. When it answers `changed_since`, the work was edited since: say so, name the saved version from before the change that the answer gives, and say `designer_restore_version` brings it back for a Designer project (the project as it is now is kept first as a safety copy, and one Undo puts it back); a StackDesign project's version comes back on its Versions button. There is no redo: to bring a change back, make it again. A bug report or feedback sent to the CabDesign team, a shared catalog submission once a curator has published it (withdraw it instead) and a download cannot be undone: say so.

When this skill was loaded by another task (design-room, set-materials, cut-list, cnc-pack, quote or stack-cabinet), go back to that task's next step after the read-back.
