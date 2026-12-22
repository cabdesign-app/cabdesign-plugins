# Gola profiles (reference of the `hardware` skill)

Formerly the `gola-profiles` skill; its command /cabdesign:gola-profiles is now /cabdesign:hardware. When to read this file: Make a CabDesign project's cabinets handleless with the Gola channel, or take the channel off: every cabinet, every base, upper, tall or shelving unit, or one cabinet, each made at once; say what the channel does to the doors and drawer fronts; read the project's C, L and top profile lengths and the sticks and parts to buy, and send the person to the right CabDesign page for the Gola line and finish and the channel color. Use when the person invokes /gola-profiles, or says Gola, handleless, the channel, C profile, L profile or top profile about their cabinets, or asks what Gola profiles, lengths or sticks a project needs. For another handle style alone use edit-cabinet; for a manufacturer's pull or knob use cabinet-hardware.

Other tasks this file names, and where each one is now: `cabinet-hardware` is `hardware`, references/cabinet-hardware.md; `cut-list` is `cut-list`, references/cut-list.md; `edit-cabinet` is `edit-cabinets`, references/edit-cabinet.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `outputs_get_gola_profiles` | `find_tools` with `outputs_get_gola_profiles`, then `run_read` |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `designer_set_all_handle_type` | `find_tools` with `designer_set_all_handle_type`, then `run_change` |
| `designer_set_cabinet_field` | directly (on your list) |
| `designer_set_project_defaults` | `find_tools` with `designer_set_project_defaults`, then `run_add` |
| `cabdesign_run_steps` | directly (on your list) |

The Gola channel is the aluminum grip on a handleless cabinet: a recessed lip the person hooks their fingers into, so the door or drawer needs no pull. In CabDesign it is a handle style, `gola`, set on the cabinets the way the handle setting in the Cabinet Editor sets it. The profile lengths the project takes are worked out by CabDesign's Gola engine, shown on the Buy List and read here with `outputs_get_gola_profiles`.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `outputs_get_gola_profiles`
- Gola on every cabinet, or on every cabinet of one kind: `designer_set_all_handle_type`
- Gola on one cabinet: `designer_set_cabinet_field`
- Gola on every cabinet added to the project later: `designer_set_project_defaults`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and `project_id`. `designer_set_cabinet_field` also takes `cabinet_id`, the cabinet's `id` from the read. `designer_set_project_defaults` takes `defaults`. `outputs_get_gola_profiles` takes `id` too, and an optional `room_id`.

## House rules

The house rules in SKILL.md apply.

## What CabDesign enforces

- **Gola is a handle style.** It is `handle_type` `gola`. "Handleless" means the Gola channel here, as the Gola Profile Configurator says it. Push to open and a touch latch are handle styles of their own (`push-to-open`, `touch-latch`) with no channel: send one of those only when the person names it.
- **The channel shortens the fronts.** It takes the grip edge of the door face: the top on base and tall cabinets, the bottom on uppers. The doors come out shorter and the drawing follows. On a drawer bank, the fronts nobody sized by hand share what is left of the face; a front sized by hand keeps its height.
- **Only a cabinet takes a handle.** A filler, an end panel and an appliance have none. `designer_set_all_handle_type` changes cabinets only, whatever the scope, and `designer_set_cabinet_field` refuses a handle on one of the others. Say so instead of sending the change.
- **Gola takes no pull or knob.** A bought pull goes only on a cabinet whose handle style is a bar pull or a cup pull, and a knob only on one whose handle style is a knob (`cabinet-hardware`).
- **Each cabinet keeps its own handle.** `designer_set_all_handle_type` writes the handle onto every cabinet in its scope as that cabinet's own. It does not change the project's Default Handle Type, so a cabinet added later starts from the project's handle, not from Gola. To start cabinets added later from Gola, set the project's own default (see step 2). `inherit` puts a cabinet back on the project's handle.
- **A refused change comes back at once.** CabDesign works each change out on the saved design before it writes it. A change it refuses comes back right away in its own words, and nothing is written: pass the reason on.
- **The lengths are CabDesign's.** `outputs_get_gola_profiles` reads the project's Gola profile runs, its sticks, end caps, connectors and brackets, and their part numbers, from the same Gola engine the Buy List uses. Never work one out yourself from the cabinet sizes, and never quote a stick length or a part number the read did not give. The engine shows no Gola lines until at least one cabinet has the Gola handle.

## Steps

### 1. Read the design and find the cabinets

Find the design with `list_projects` (with several, confirm which), then call `designer_get_design_state` with its `id`. On a project of several rooms the read names the rooms: read again with `room_id` for the room the person means.

Keep each cabinet's `id`, its tag and `displayName`, its `type` (`base`, `wall` for an upper, `tall` or `shelving`) and its own `handle_type`. A cabinet with no `handle_type` follows the project's handle. The person names a cabinet by its tag (B2) or by the name they see; two that could fit, or none, ask which, naming the real ones. Never guess an id.

When every cabinet the person named already reads `handle_type` `gola`, say so and send nothing.

### 2. Pick the change

| The person asks for | Send |
| --- | --- |
| Gola on every cabinet ("make the whole kitchen Gola", "go handleless") | `designer_set_all_handle_type` with `handle_type` `gola` and `scope` `all` |
| Gola on every base, every upper, every tall or every shelving unit | `designer_set_all_handle_type` with `handle_type` `gola` and `scope` `base`, `wall` (the uppers), `tall` or `shelving` |
| Gola on one cabinet, on a few, or on all of a kind but some ("every base but the sink base") | `designer_set_cabinet_field` with `cabinet_id` and `handle_type` `gola`, one step for each cabinet that gets the channel, all in one `cabdesign_run_steps` call with a new `idempotency_key`. Never one change for the kind and a second one taking a cabinet back out |
| Gola on every cabinet added to the project later ("make Gola the default") | `designer_set_project_defaults` with `defaults` `{ "handleType": "gola" }`. Every cabinet that follows the project's handle gets the channel too, not only the ones added later. Say the setting as the project's Default Handle Type, never by its key. When `defaults` in the read already has `handleType` `gola`, say so and send nothing |
| The Gola off, back to the project's handle | `handle_type` `inherit`: `designer_set_cabinet_field` for one cabinet, `designer_set_all_handle_type` with the `scope` for a kind or for all |
| The Gola off and another handle style on | The same tools with that `handle_type`: `bar-pull`, `cup-pull`, `knob`, `j-pull`, `edge-pull`, `push-to-open` or `touch-latch`. A manufacturer's pull or knob for it comes after that change is made, then `cabinet-hardware` |

### 3. Ask once for what is missing

Ask only when the person did not say which cabinets and their words fit more than one set in the read: "the kitchen" or "everything" is every cabinet, while "the run by the window" names none, so ask which, naming the real ones. One short numbered list, lettered choices with your recommendation first, at most six. End the turn.

When the person said which cabinets and asked you to go ahead, skip this and make the change: the read back is the check, and Undo is one call.

### 4. Make the change

Each call makes its change in the person's account at once. An open Designer page picks it up within seconds.

In the reply, say once that the channel shortens each door at its grip edge (the top on base and tall cabinets, the bottom on uppers) and that a drawer bank's fronts are spaced again to fill what is left, except a front sized by hand.

### 5. Read it back

Check the answer: its `status`, its steps' notes and every line of `warnings`.

- `applied`: check the answer's `changes` (`result` when you sent `return` `full`; call `designer_get_design_state` when it has none) and check that each cabinet asked for reads `handle_type` `gola` (or reads no `handle_type` after `inherit`). Then one sentence: which cabinets have the Gola channel now, and the new front heights of any drawer bank (`drawer_heights_mm`, top first) in the project's unit.
- `failed`: nothing was written. Say the step and `error.message`, fix that step and send the whole call again with a new key.
- `conflict`: nothing changed; send the same call again (same key).

Pass on every note and warning an answer carried, word for word where it names a size.

## The profile lengths and what to buy

For "what Gola profiles does this project take", "how long is each run", "how many sticks do I buy". It reads the saved design and changes nothing.

1. Find the design with `list_projects` and call `outputs_get_gola_profiles` with its `id`. A project of more than one room is read for all its rooms together, and the answer names the rooms: when the person asked about one room, call again with its `room_id`.
2. Look at the answer's `state`:
   - `no_gola`: no cabinet in the `scope` has the Gola channel, so there is nothing to cut or buy. Say so in its words and offer to put the channel on (steps 1 and 2).
   - `no_project` or `not_loaded`: pass its `says` on once and send the person to the Buy List: the **Gola Profiles (Richelieu)** table below the list (Profile run, Profile, Cut length, How to cut).
   - `gola`: `line` is the Gola line the project picks; `runs` and `buy` hold the rest.
3. Say it in CabDesign's own words. Each run in `runs`: its `run`, `profile`, `cut_length` and `how_to_cut`, and its `pieces` and `inline_connectors` when it is cut in more than one piece. Each row in `buy`: its `item`, `sku`, `finish`, `quantity` and, for a stick, its `stick_length`. Every length is already in the person's own unit: repeat it as it is. A `sku` that is null is a part with no Richelieu match for this line and finish yet, confirmed at order: say so, as the answer's `says` does, and never invent a part number. Pass on any `notes`.

Answer only what was asked: one run, the sticks to buy, or the whole list in the order it came. Then say the price of a stick or a part is not in the read: it is the Set Price on that Gola row of the Buy List.

## The rest: do it in CabDesign

No tool here sets these. Say so in one sentence and tell the person where to find it in CabDesign. Never fill the gap with your own figures.

| The person asks for | Where in CabDesign |
| --- | --- |
| The Gola line (Classic, Zero-Radius or LED), or the profile finish to order | **Buy List**, **Hardware**: the **Gola line** and **Finish** pickers above the Gola rows. Until a finish is picked there, the order follows the project's channel color. The read gives the line the project picks |
| A price for a Gola stick or part | **Set Price** on that Gola row of the Buy List |
| The channel color the client sees in 3D (silver, black or gold) | **Project Setup**, **Construction Method**, Fronts: **Gola Channel Color** |
| A Gola run planned with no project, or one run checked by hand | **Tools**, **Gola Profile Configurator**: set the cabinet type, the sizes, the cabinets and their drawers, the end panels, the corner, the Gola line and the finish, then **Generate Parts List** |

When the person pastes what the Gola Profile Configurator gave them (its **Copy Config for Claude**, **Copy as Text** or **Copy as CSV**), read the lengths from it exactly as written. It is that run as typed into the tool, not the project: never redo its arithmetic or change a number.

## Done

One sentence: which cabinets have the Gola channel now, as the design reads. Offer one next task, usually the profile lengths (read them here), or the cut list (`cut-list`), since the doors are shorter now.
