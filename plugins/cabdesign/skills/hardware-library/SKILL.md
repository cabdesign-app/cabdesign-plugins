---
name: hardware-library
description: "Keep the shop's CabDesign Hardware Library: find a part and read its price and specs, add a hinge, hinge plate, drawer slide, pull, knob, leg, shelf pin, connector, channel profile or channel cap, change a part's name, type, maker, SKU, price or product link, hide a part or show it again, or delete one. Each change goes to CabDesign as a request the person approves on the Hardware Library page. Use when the person invokes /hardware-library, asks what hardware they have saved or what a part costs, or asks to add, price, rename, hide or delete a hinge, slide, pull, knob, leg, shelf pin or other part in their hardware library. To put a part on cabinets use cabinet-hardware; to copy a maker's part from the shared CabDesign catalog use shared-catalog; for a job's hardware set or finish use countertop-and-hardware."
---

# Hardware library

The Hardware Library in CabDesign holds every part the shop buys, each with its name, type, maker, SKU, price and specs. Hardware sets and the Cabinet Editor pick parts from it. This job finds parts and adds, changes, hides and deletes them.

## Tools

Call only these CabDesign tools:

- Reading: `hardware_search_hardware`, `hardware_get_hardware_state`, `cabdesign_proposal_status`
- Adding a part: `hardware_add_hardware`
- Changing a part: `hardware_update_hardware`
- Hiding a part or showing it again: `hardware_set_hardware_hidden`
- Deleting a part: `hardware_delete_hardware`

The two reads read the person's own library when `id` is left out; leave it out. The four changes take the part's hardware_id from a read, never a name.

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What CabDesign does with these

- **Built-in parts and the shop's own.** A part whose read says `isBuiltIn` true is one of CabDesign's built-in parts, shared by every shop: no tool changes, hides or deletes it. The tools change only the shop's own parts (`isBuiltIn` false).
- **What a tool can set**: the name (`name`), the type (hardware_type), the maker (`manufacturer`), the SKU (`sku`), the price (`unit_price`) and the product link (`product_url`). Nothing else.
- **The types** a tool takes: `slide` (a drawer slide), `hinge`, `hinge_plate` (a hinge's mounting plate), `pull`, `knob`, `leg`, `shelf_pin`, `connector`, `channel_profile` and `channel_cap`. The library also holds Drawer Box Systems, Lift-Up Mechanisms, Closet Rods and Rod Supports: a tool can rename, price, hide or delete one the shop owns, but cannot add one or turn another part into one.
- **The price** is in dollars, the way the page's Unit Price box takes it: a slide's price is for a pair (left and right), every other part's is for one piece. It is always the person's own number.
- **A new slide** starts with the page's usual slide specs, not the maker's.
- **Changing a slide to another type** clears its slide specs, as it does on the page.
- **A hidden part** is left out when hardware is picked for a project, and still works on any job already using it. The reads from here leave hidden parts out; `hiddenCount` says how many there are.
- **A deleted part** no longer appears when hardware is picked for a project. No tool brings it back.
- **The person answers on the Hardware Library page.** The change is made there when they say Yes, and it saves to the account in the background.

## Steps

### 1. Find the part

- `hardware_search_hardware` with `query` finds the parts whose name, maker or SKU contains that text, across the whole library. Search one word or one part number at a time ("blum", "tandem", "71B3550"): a phrase is looked for as one piece of text, so "blum soft close hinge" usually finds nothing. A type word such as "hinge" matches only when it is in the name.
- To list one kind ("what hinges do I have"): `hardware_get_hardware_state`, then keep the rows whose `hardwareType` is that kind. When the answer carries a `trimmed` note, the library is longer than one answer: say so, and search by maker or part number for the rest.
- Each row gives `id` (the hardware_id a change takes), `name`, `hardwareType`, `manufacturer`, `sku`, `priceDisplay` (null when no price is set), `specSummary`, `isBuiltIn` and `hidden`.
- Two parts that could fit: ask which, naming each with its maker and SKU. None: say so, and when `hiddenCount` is above 0 say that many hidden parts are not shown here and one may be it (Show Hidden on the Hardware Library page shows them). Never guess an id.
- A question about a price or a spec: answer from the row, `priceDisplay` and `specSummary` as written. A price or a spec that is not set is said to be not set, never a typical value.
- A read that says there is no saved Designer design yet: pass it on. The library is read through a saved design, so the person saves one in CabDesign first.

### 2. Send the request

When the person named the part and every value, send without asking first: their Yes in CabDesign is the check.

- **Add a part**: search first by its SKU and by one word of its name, so the library does not get the same part twice. Two empty searches here mean the part is not there yet: go on and add it.
  - Already there as the shop's own: change that one instead (below).
  - Already there as a built-in part: say so and that it can be used as it is. A price or a name of their own needs a copy first (see "What no tool does yet").
  - Not there: `hardware_add_hardware` with `name` and hardware_type, plus `manufacturer`, `sku`, `unit_price` and `product_url` only when the person gave them. Write the name the way the person said it, or the way their own rows are named; the maker's part number goes in `sku`.
  - For a slide, say once that its lengths, clearances and depth are typed in its drawer on the Hardware Library page.
  - A price for a box or a pack: ask once for the price of one piece (of a pair, for a slide).
  - Several parts from a quote or an invoice the person hands you: one add per line, each name, SKU and price exactly as printed, all sent together in one reply. A cell you cannot read is asked about. A long list goes in faster with Import CSV on the Hardware Library page.
- **Change a part**: `hardware_update_hardware` with hardware_id and only the fields that change, each as the person said it. Only the shop's own parts. Before changing a slide to another type, say its slide specs will be cleared.
- **Hide a part, or show it again**: `hardware_set_hardware_hidden` with hardware_id and `hidden` true to hide it, false to show it again. Only the shop's own parts, and check the row's `hidden` first: a part already hidden, or already shown, is refused. When the person wants a part out of the way but may need it again, hide it rather than delete it. To show a part again you need its hardware_id, and the reads from here do not list hidden parts: use the id from a hide request earlier in this conversation, or else the person does it on the page (see "What no tool does yet").
- **Delete a part**: `hardware_delete_hardware` with hardware_id, one request per part, naming the part with its maker and SKU in your reply. Only the shop's own parts.

Requests that do not need each other's answers go out together in one reply. A change to a part you just asked to add needs that part's id: send the add alone and end the turn.

Say "waiting for your Yes in CabDesign" on the Hardware Library page, pass on the link the answer gives (`approve_url`), and end the turn.

### 3. Read it back

When they say they answered, `cabdesign_proposal_status` once for each `proposal_id`.

- `applied`: say what each step's note says. A new part's hardware_id is in its step of the outcome. Then `hardware_search_hardware` once by its SKU or one word of its name, and say what the library holds now. If the read still shows the old values, it may still be saving: say so, ask them to look on the Hardware Library page, and never send it again.
- `declined`: nothing changed; ask what to change.
- `failed`: say which step stopped and why, in its own words (a built-in part, a part already hidden, an id the library does not hold).

## What no tool does yet

Say in one sentence that it cannot be done from here yet, and name the place in CabDesign below. Never send another change in its place.

- **A part's spec numbers** (a hinge's cup and boring distance, a slide's lengths, clearances and depth, a pull's hole centers), **its markup** or **its picture**: open the part on the Hardware Library page and type them in its drawer. Never fill in a number the maker did not print.
- **Copy a part, or change a built-in part's price or name**: open the part on the Hardware Library page and press Duplicate As Mine, then change the copy with this job.
- **Hide a built-in part**: open it on the Hardware Library page and press Hide For This Shop. Show Hidden brings a hidden part back into view, and Unhide (Unhide For This Shop on a built-in part) shows it again.
- **Delete a built-in part from this shop's library**: open it on the Hardware Library page; a built-in starter part has Delete there. Any other built-in part can only be hidden.
- **Add a Lift-Up Mechanism, a Drawer Box System, a Closet Rod or a Rod Support**: Add Hardware on the Hardware Library page.
- **Import a list of parts from a CSV file**: Import CSV on the Hardware Library page. Its template download lists the columns for each kind of hardware.
- **Make or change a hardware set**: on the Designer, Project Setup, Hardware Sets (+ New Hardware Set). Pointing a job at a saved set is the `countertop-and-hardware` job.
- **Order or buy hardware**: nothing in CabDesign places an order. What a job needs to buy is on its Buy List page (the `cut-list` job).
- **Bring back a deleted part, or the whole library as it was**: Versions on the Hardware Library page restores a version of the library saved there earlier. It replaces the whole library, after a warning.
- **Where to drill for a hinge**: the Hinge Calculator button on the Hardware Library page.

## Other jobs

- **A library part on cabinets, one door or one side of a split cabinet**: the `cabinet-hardware` job.
- **A maker's part already in the shared CabDesign catalog**, copied into the library: the `shared-catalog` job.
- **The hardware set or the hardware finish a whole job follows**: the `countertop-and-hardware` job.

## Done

One sentence: what was asked for in the library, and that it waits for the person's Yes, or what the library holds now. Offer one next job, usually pointing a job at a hardware set (`countertop-and-hardware`).
