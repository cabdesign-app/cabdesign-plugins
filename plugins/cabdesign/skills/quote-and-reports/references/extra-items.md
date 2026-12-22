# Extra items and Non-Plan Items (reference of the `quote-and-reports` skill)

When to read this file: Add to a CabDesign project the things that are not cabinets: an accessory or a service in Extra Items And Services (a toe-kick heater, crown molding, a field-measure charge), change or remove one of them, and put a library part no cabinet takes (a spare hinge plate, a pull) on the project's Buy List as a Non-Plan Item. Each change is made at once and can be undone. Every price is the person's own number. Use when the person asks to add an extra item, an accessory, a service or a charge to a project, to change its quantity or price, to take one off, or to add a spare part to the buy list.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `designer_get_design_state` | directly (on your list) |
| `hardware_search_hardware` | `find_tools` with `hardware_search_hardware`, then `run_read` |
| `designer_add_extra_item` | `find_tools` with `designer_add_extra_item`, then `run_add` |
| `designer_update_extra_item` | `find_tools` with `designer_update_extra_item`, then `run_add` |
| `designer_add_buy_list_item` | `find_tools` with `designer_add_buy_list_item`, then `run_add` |
| `cabdesign_run_steps` | directly (on your list) |
| `designer_set_project_pricing` | `find_tools` with `designer_set_project_pricing`, then `run_add` |
| `designer_get_estimate` | `find_tools` with `designer_get_estimate`, then `run_read` |
| `outputs_get_report` | `find_tools` with `outputs_get_report`, then `run_read` |
| `cabdesign_undo_change` | `find_tools` with `cabdesign_undo_change`, then `run_change` |

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `designer_get_design_state`, `hardware_search_hardware`
- The project's extras: `designer_add_extra_item`, `designer_update_extra_item`, `designer_add_buy_list_item`

Every Designer tool takes `id`, the saved design's id from `list_projects`.

## House rules

The house rules in SKILL.md apply.

## What CabDesign does with these

- **An extra item** is a line of its own on the project: a `description`, an optional `item_type`, a `qty` (1 when none is given) and a price for each one. It shows on the Bill of Materials as a Non-Plan Item. It is also a quote line at its price (a price of 0 reads Included, and no price prints no line), and changing it moves that line too.
- **The price** is the number the person gives, for one of the item. Never suggest one, look one up or work one out. An item with no price given is added with no price, and you say so.
- **A library part on the Buy List** is a part no cabinet takes (a spare plate, a pull). It takes its name and price from the Hardware Library, and the same part added again adds to its line. A part a cabinet takes goes on that cabinet (the `hardware` skill).
- **The project's extras are read** from `designer_get_design_state`, under `extraItems`: each line's `id` is the `item_id` a change takes.

## Steps

### 1. Find the project and what is on it

Find the design with `list_projects`, ask once when two rows fit, and call `designer_get_design_state` once with its `id`. Keep `extraItems`: each line's `id`, description, quantity and price.

### 2. Make the change

- **Add an accessory or a service:** `designer_add_extra_item` with `description` as the person said it, `qty` when they gave one, `item_type` only when they said what kind it is, and `price` only when they gave one. Before adding, check `extraItems` for the same line, so a second add does not make a second line; when it is there, change that one instead.
- **Change one:** `designer_update_extra_item` with the line's `item_id` from the read and only the fields that change: `description`, `item_type`, `qty` or `price`. A price change is the person's own number, always, and it makes the line a Fixed price line.
- **Take one off:** `designer_update_extra_item` with `item_id` and `remove` true. It happens the moment you call it: name the line in the same reply that removes it.
- **A spare part on the Buy List:** find the part with `hardware_search_hardware` (one word or one part number at a time), then `designer_add_buy_list_item` with its `item_id` (the id the search gives, or the manufacturer and the part number) and `qty` when they gave one. Two parts that could fit: ask which, naming each with its manufacturer and part number. None found: say so, and never name a part the search did not return.

Two or more changes to one project go as one `cabdesign_run_steps` call with a new `idempotency_key`, with `id` once at the top.

### 3. Read it back

Check the answer: `applied`, the step notes and `warnings`. Say what each note says was made. Check the answer's `changes` (or `result`) against what was asked, or read `extraItems` once with `designer_get_design_state` when it shows none. A `failed` answer made nothing: say its `error.message` in plain words and fix that one thing.

## What this does not do

- It does not set a project's quote charges (a design charge, shipping, installation, sales tax, a discount): those are `designer_set_project_pricing`, in the estimate and quote task (references/quote.md).
- It does not total anything. A total is read from CabDesign (the estimate with `designer_get_estimate`, or a report with `outputs_get_report`), never worked out by you.

## Done

One sentence: the line as it stands now, with its quantity, and its price only when the person gave one. Offer Undo (`cabdesign_undo_change` with the `change_id`) when they may want it back, and one next task.
