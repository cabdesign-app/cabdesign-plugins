---
name: gola-profiles
description: "Make a CabDesign job's cabinets handleless with the Gola channel, or take the channel off: every cabinet, every base, upper, tall or shelving unit, or one cabinet, each a request the person approves; say what the channel does to the doors and drawer fronts; read the job's C, L and top profile lengths and the sticks and parts to buy, and send the person to the right CabDesign page for the Gola line and finish and the channel color. Use when the person invokes /gola-profiles, or says Gola, handleless, the channel, C profile, L profile or top profile about their cabinets, or asks what Gola profiles, lengths or sticks a job needs. For another handle style alone use edit-cabinet; for a maker's pull or knob use cabinet-hardware."
---

# Gola profiles

The Gola channel is the aluminum grip on a handleless cabinet: a recessed lip the person hooks their fingers into, so the door or drawer needs no pull. In CabDesign it is a handle style, `gola`, set on the cabinets the way the handle setting in the Cabinet Editor sets it. The profile lengths the job takes are worked out by CabDesign's Gola engine, shown on the Buy List and read here with `outputs_get_gola_profiles`.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `outputs_get_gola_profiles`, `cabdesign_proposal_status`
- Gola on every cabinet, or on every cabinet of one kind: `designer_set_all_handle_type`
- Gola on one cabinet: `designer_set_cabinet_field`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`. `designer_set_cabinet_field` also takes `cabinet_id`, the cabinet's `id` from the read. `outputs_get_gola_profiles` takes `id` too, and an optional `room_id`.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What CabDesign enforces

- **Gola is a handle style.** It is `handle_type` `gola`. "Handleless" means the Gola channel here, as the Gola Profile Configurator says it. Push to open and a touch latch are handle styles of their own (`push-to-open`, `touch-latch`) with no channel: send one of those only when the person names it.
- **The channel shortens the fronts.** It takes the grip edge of the door face: the top on base and tall cabinets, the bottom on uppers. The doors come out shorter and the drawing follows. On a drawer bank, the fronts nobody sized by hand share what is left of the face; a front sized by hand keeps its height.
- **Only a cabinet takes a handle.** A filler, an end panel and an appliance have none. `designer_set_all_handle_type` changes cabinets only, whatever the scope, and `designer_set_cabinet_field` refuses a handle on one of the others. Say so instead of sending a request.
- **Gola takes no pull or knob.** A bought pull goes only on a cabinet whose handle style is a bar pull or a cup pull, and a knob only on one whose handle style is a knob (`cabinet-hardware`).
- **Each cabinet keeps its own handle.** `designer_set_all_handle_type` writes the handle onto every cabinet in its scope as that cabinet's own. It does not change the job's Default Handle Type, so a cabinet added later starts from the job's handle, not from Gola. `inherit` puts a cabinet back on the job's handle.
- **A refused request comes back at once.** CabDesign works most changes out on the saved design before it files them. A change it refuses comes back right away in its own words, and nothing is filed: pass the reason on.
- **The lengths are CabDesign's.** `outputs_get_gola_profiles` reads the job's Gola profile runs, its sticks, end caps, connectors and brackets, and their part numbers, from the same Gola engine the Buy List uses. Never work one out yourself from the cabinet sizes, and never quote a stick length or a part number the read did not give. The engine shows no Gola lines until at least one cabinet has the Gola handle.

## Steps

### 1. Read the design and find the cabinets

Find the design with `list_projects` (with several, confirm which), then call `designer_get_design_state` with its `id`. On a project of several rooms the read names the rooms: read again with `room_id` for the room the person means.

Keep each cabinet's `id`, its tag and `displayName`, its `type` (`base`, `wall` for an upper, `tall` or `shelving`) and its own `handle_type`. A cabinet with no `handle_type` follows the job's handle. The person names a cabinet by its tag (B2) or by the name they see; two that could fit, or none, ask which, naming the real ones. Never guess an id.

When every cabinet the person named already reads `handle_type` `gola`, say so and send nothing.

### 2. Pick the request

| The person asks for | Send |
| --- | --- |
| Gola on every cabinet ("make the whole kitchen Gola", "go handleless") | `designer_set_all_handle_type` with `handle_type` `gola` and `scope` `all` |
| Gola on every base, every upper, every tall or every shelving unit | `designer_set_all_handle_type` with `handle_type` `gola` and `scope` `base`, `wall` (the uppers), `tall` or `shelving` |
| Gola on one cabinet, on a few, or on all of a kind but some ("every base but the sink base") | `designer_set_cabinet_field` with `cabinet_id` and `handle_type` `gola`, one request for each cabinet that gets the channel, all sent together in one reply. Never one request for the kind and a second one taking a cabinet back out |
| The Gola off, back to the job's handle | `handle_type` `inherit`: `designer_set_cabinet_field` for one cabinet, `designer_set_all_handle_type` with the `scope` for a kind or for all |
| The Gola off and another handle style on | The same tools with that `handle_type`: `bar-pull`, `cup-pull`, `knob`, `j-pull`, `edge-pull`, `push-to-open` or `touch-latch`. A maker's pull or knob for it waits for the Yes, then `cabinet-hardware` |

### 3. Ask once for what is missing

Ask only when the person did not say which cabinets and their words fit more than one set in the read: "the kitchen" or "everything" is every cabinet, while "the run by the window" names none, so ask which, naming the real ones. One short numbered list, lettered choices with your recommendation first, at most six. End the turn.

When the person said which cabinets and asked you to go ahead, skip this and send: their Yes in CabDesign is the check.

### 4. Send the requests

Each call files one request on the Designer. The person sees it there with Yes and No, and nothing changes until they say Yes.

In the reply that sends them, say once that the channel shortens each door at its grip edge (the top on base and tall cabinets, the bottom on uppers) and that a drawer bank's fronts are spaced again to fill what is left, except a front sized by hand. Say "waiting for your Yes in CabDesign" on the Designer, and end the turn.

### 5. Read it back

When they say they answered: `cabdesign_proposal_status` once for each `proposal_id`.

- `applied`: call `designer_get_design_state` and check that each cabinet asked for reads `handle_type` `gola` (or reads no `handle_type` after `inherit`). Then one sentence: which cabinets have the Gola channel now, and the new front heights of any drawer bank (`drawer_heights_mm`, top first) in the project's unit.
- `declined`: nothing changed; ask what to change.
- `failed`: say which step stopped and why, from `outcome`.
- An answer that the design changed after the request: read the design again and send that step again on the version it is at now.

Pass on every note an answer carried, word for word where it names a size.

## The profile lengths and what to buy

For "what Gola profiles does this job take", "how long is each run", "how many sticks do I buy". It reads the saved design and changes nothing, so nothing waits for a Yes. A cabinet whose Gola request is still waiting is not in it.

1. Find the design with `list_projects` and call `outputs_get_gola_profiles` with its `id`. A project of more than one room is read for all its rooms together, and the answer names the rooms: when the person asked about one room, call again with its `room_id`.
2. Look at the answer's `state`:
   - `no_gola`: no cabinet in the `scope` has the Gola channel, so there is nothing to cut or buy. Say so in its words and offer to put the channel on (steps 1 and 2).
   - `no_project` or `not_loaded`: pass its `says` on once and send the person to the Buy List's Gola Profiles table (below).
   - `gola`: `line` is the Gola line the project picks; `runs` and `buy` hold the rest.
3. Say it in CabDesign's own words. Each run in `runs`: its `run`, `profile`, `cut_length` and `how_to_cut`, and its `pieces` and `inline_connectors` when it is cut in more than one piece. Each row in `buy`: its `item`, `sku`, `finish`, `quantity` and, for a stick, its `stick_length`. Every length is already in the person's own unit: repeat it as it is. A `sku` that is null is a part with no Richelieu match for this line and finish yet, confirmed at order: say so, as the answer's `says` does, and never invent a part number. Pass on any `notes`.

Answer only what was asked: one run, the sticks to buy, or the whole list in the order it came. Then say the price of a stick or a part is not in the read: it is the Set Price on that Gola row of the Buy List.

## The rest: do it in CabDesign

No tool here sets these. Say so in one sentence and tell the person where to find it in CabDesign. Never fill the gap with your own figures.

| The person asks for | Where in CabDesign |
| --- | --- |
| The Gola line (Classic, Zero-Radius or LED), or the profile finish to order | **Buy List**, **Hardware**: the **Gola line** and **Finish** pickers above the Gola rows. Until a finish is picked there, the order follows the job's channel color. The read gives the line the project picks |
| The Gola Profiles table as the Buy List draws it | **Buy List**: the **Gola Profiles (Richelieu)** table below the list (Profile run, Profile, Cut length, How to cut) |
| A price for a Gola stick or part | **Set Price** on that Gola row of the Buy List |
| The channel color the client sees in 3D (silver, black or gold) | **Project Setup**, **Construction Method**, Fronts: **Gola Channel Color** |
| Gola on every cabinet added to the job later | **Project Setup**, **Construction Method**, Fronts: **Default Handle Type** |
| A Gola run planned with no job, or one run checked by hand | **Tools**, **Gola Profile Configurator**: set the cabinet type, the sizes, the cabinets and their drawers, the end panels, the corner, the Gola line and the finish, then **Generate Parts List** |

When the person pastes what the Gola Profile Configurator gave them (its **Copy Config for Claude**, **Copy as Text** or **Copy as CSV**), read the lengths from it exactly as written. It is that run as typed into the tool, not the job: never redo its arithmetic or change a number.

## Done

One sentence: which cabinets have the Gola channel now, as the design reads. Offer one next job, usually the profile lengths (read them here), or the cut list (`cut-list`), since the doors are shorter now.
