---
description: Several owned counts in one message. The skill must read the job, then send ONE stack_set_inventory_quantities with M137 at 8 and M187 at 4 (the codes from the job's read), not one stack_set_inventory_qty per box, and say it waits for the person's Yes.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [stack-cabinet, inventory, approvals]
---

Update my Systainer inventory in "Garage Systainer Wall": I have 8 of the M 137 now and 4 of the M 187.
