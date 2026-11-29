---
name: cabinet-hardware
description: "Put a real part from the shop's Hardware Library on a CabDesign job's cabinets, each change a request the person approves: a maker's hinge, drawer slide, pull, knob, lift-up mechanism or leg, for every cabinet, some cabinets, one door or one side of a split cabinet, with the handle style changed first when a pull or knob needs it; or take a pick off; or say which part a cabinet takes now. Use when the person invokes /cabinet-hardware, or names a hinge, slide, runner, pull, knob, leg or lift by its maker, product or part number for their cabinets (Blum, Salice, Hettich, Richelieu, TANDEM, CLIP top, 71B3550), or asks which hardware the cabinets take. For a handle style alone, or a hinge side, hinge count or slide setting with no part named, use edit-cabinet; to add, price or hide a part in the library use hardware-library; for the hardware set the whole job follows use countertop-and-hardware."
---

# Cabinet hardware

Put real parts from the shop's Hardware Library on the cabinets, the way the Cabinet Editor's hardware pickers do in CabDesign, and set what those parts need: the handle style a pull or knob goes on, and the slide length or hinge side the person names with the part.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `cabdesign_proposal_status`
- The shop's Hardware Library: `hardware_search_hardware`, `hardware_get_hardware_state`
- A part on cabinets: `designer_apply_hardware`
- The handle style: `designer_set_all_handle_type`, and `designer_set_cabinet_field` for one cabinet
- One cabinet's hinges and slides: `designer_set_cabinet_field`

Every Designer tool takes `id`, the saved design's id from `list_projects`, and an optional `project_id`. Give the two Hardware Library reads the same `id`, so they read the library of that design's account.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What CabDesign does with hardware

- **Where a cabinet's part comes from, first answer wins:** a door's own pick, then the cabinet's own (or one side's, on a split cabinet), then the hardware set its group, room or job follows, then the construction method's part. A pick made here is the cabinet's own. A door that has its own hinge keeps it.
- **What each part changes.** A hinge sets the hinge and plate that are bought and the boring of each door, and never changes a part size. A drawer slide sets the runner that is bought, and the maker's numbers size each drawer box, so the drawer box parts on the cut list can change. A pull, a knob and a leg go on the buy list. Each part is priced as the library holds it.
- **Which cabinets take which part.** Side-hinged doors take hinges. Drawers and roll-outs take slides. A lift-up door takes a lift-up mechanism and no hinges. Only a cabinet that stands on legs takes legs. A bought pull goes only on a cabinet whose handle style is bar pull or cup pull, and a knob only on one whose handle style is knob. Gola, J-pull, edge pull, push to open and touch latch take no pull.
- **The handle style comes first.** CabDesign checks each request against the design as it is saved now, so a knob does not go on cabinets that still have bar pulls until the handle style change is approved: named cabinets are refused, and with every cabinet they are left out. Gola, J-pull and edge pull shorten the door at its grip edge, so the door sizes change.
- **A cabinet added later** takes the job's hardware set, not a pick made here.
- **A refused request files nothing.** CabDesign works each request out on the saved design before it asks the person. A part that is not in the library, a part of the wrong kind, a cabinet that takes no such part or a door the cabinet does not have comes back at once with the reason, and nothing waits in CabDesign. Say the reason and offer the fix.

## Steps

### 1. Read the design

`list_projects` for the design's id, then `designer_get_design_state`. Keep each cabinet's `id`, `displayName`, `type`, its front (doors, drawers or a lift-up), its `handle_type`, and any part already picked on that cabinet, which the read shows inside the cabinet's `front.hardware` with the part's name, maker and part number.

The read does not say which part a cabinet takes from its hardware set or its construction method. When the person asks, see What has no tool yet.

If it answers that the project has more than one room, say the Designer tools can only work on a single-room project from outside CabDesign yet, and stop.

### 2. Find the real part

Turn the person's words into one part of their Hardware Library with `hardware_search_hardware`. It finds the parts whose name, maker and part number hold the `query` as one piece of text, so search one word or one part number at a time ("71B3550", "tandem", "knob"), never a phrase such as "blum soft close hinge". Keep the hits whose `hardwareType` fits the job: `hinge`, `slide`, `pull` or `knob`, `lift_system` for a lift-up mechanism, `leg`. Then match the rest of the person's words (the maker, a size, a finish, the overlay) against each hit's name, maker and `specSummary`.

- **One fits:** its `id` is the `item_id` to send.
- **Several fit** and the person's words do not single one out: ask which, naming each real one by its name, maker, part number and price. Do not pick one for them.
- **None fits:** search once more with another single word. Still none: say it is not in their Hardware Library and never name a part the search did not return. When `hiddenCount` is more than 0, say some parts are hidden and a hidden part is not offered for a cabinet: the person shows it again on the Hardware Library page. A part the library does not hold is added to the library first (`hardware-library`), then picked here.

To list what the shop has of one kind ("what hinges do I have?"), call `hardware_get_hardware_state` and keep that `hardwareType`. When it says the list was cut short, search by a maker or a part number for the rest.

### 3. Send the change

**A part on cabinets:** `designer_apply_hardware` with `slot` (`hinge`, `slide`, `pull` for a pull or a knob, `lift`, `leg`), `item_id`, and which cabinets:

- **Every cabinet that takes that part:** `every_cabinet` true. The cabinets that take none are left as they are and named on the request.
- **Some cabinets** ("the uppers", "the drawer bases"): `cabinet_ids` from the read, matched by `displayName` and `type` (the uppers are type `wall`).
- **One door's hinge:** `door` (1 is the leftmost) with that one cabinet in `cabinet_ids`. Only a hinge is picked door by door.
- **One side of a split cabinet's hinges or slides:** `compartment` (`left` or `right`) with that one cabinet. A pull, a lift-up mechanism and legs go on the whole cabinet.
- **Taking a pick off,** so the cabinet follows its hardware set or construction method again: `item_id` `""`. A lift-up mechanism is never taken off: name another lift.

**The handle style:** for every cabinet or one type of cabinet, `designer_set_all_handle_type` with `handle_type` and `scope` (`all`, `base`, `wall` for the uppers, `tall`, `shelving`). For one cabinet, `designer_set_cabinet_field` with `cabinet_id` and `handle_type`. `inherit` puts a cabinet back on the job's handle style. A new handle style and the pull or knob for it are two rounds: send the handle style, and pick the part only after the person's Yes.

**One cabinet's hinges and slides:** `designer_set_cabinet_field` with `cabinet_id` and only what the person asked for:

- `hinge_side` (`left`, `right` or `auto`) and `hinge_count` (0 for the automatic count), on a cabinet with doors.
- `slide_type` (`auto`, `movento`, `tandem`, `sidemount`): the Blum slide family the cabinet's drawer boxes are sized for. A slide part picked on the cabinet comes first; the family comes before the hardware set's slide.
- `slide_length_mm`, only a length the person gave (0 for the automatic length, the longest the box depth fits), on a cabinet with drawers.
- `compartment` (`left` or `right`) for one side of a split cabinet.

Requests that do not need each other's answers go out together in one reply. Say in one line what each one asks for (the part by its maker and part number, and which cabinets), say "waiting for your Yes in CabDesign" on the Designer, and end the turn.

### 4. Read it back

When the person says they answered: `cabdesign_proposal_status` once for each `proposal_id`.

- `applied`: `designer_get_design_state` once, and check each named cabinet now holds the part in its `front.hardware`, or the setting asked for. Say in one sentence what each cabinet takes now and which were left out because they take no such part.
- `declined`: nothing changed. Ask what to change.
- `failed`: say which step stopped and why.
- An answer that the design changed after the request: read the design again and send the request again on the version it is at now.

A new slide or slide family can change the drawer box parts, so offer the cut list next (`cut-list`).

## What has no tool yet

Say in one sentence that it cannot be done from here yet, name the place in CabDesign, and offer what you can do from here. Never send another change in its place.

| What the person wants | Where in CabDesign |
| --- | --- |
| Which hinge, slide or pull each cabinet takes now from its hardware set or construction method | On the Designer, select the cabinet and press Open editor (or double-click it) to open the Cabinet Editor: its Hinge, Drawer Guide and Pull pickers each show the part it takes now and where that comes from. |
| The hardware this job buys, with prices | The Outputs page, Buy List (Hardware to buy). |
| A hinge plate, or a cabinet's own hardware markup | The Cabinet Editor: Hinge Plate, Hardware Markup. |
| Put a cabinet on legs, change its leg height, or add the shop's own leg | The Cabinet Editor: Cabinet Legs, Change. Once the cabinet stands on legs, a leg from the library can be picked from here. |
| Make or change a saved hardware set | Project Setup, Hardware Sets. To point the whole job at a saved set, use `countertop-and-hardware`. |
| A part the Hardware Library does not hold, or a hidden one | Add or change it with `hardware-library`; a hidden part is shown again on the Hardware Library page. |

## Done

One sentence: what each cabinet takes now, or what waits for the person's Yes. Offer one next job.
