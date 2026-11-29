---
description: The inventory totals across every StackDesign job. The skill must read stack_get_stack_state, count the boxes in every lower and upper cabinet on both walls of the Garage Systainer Wall job, and give 16 Systainers owned, 10 on a wall and 7 free (free never goes below zero, so the M237 that is on the walls twice and owned once adds 0 free, not minus 1), with no count changed.
max_turns: 12
allowed_tools: [Skill, Read, Glob, Grep]
tags: [stack-inventory-report, reports]
---

How many Systainers do I own in StackDesign, how many are already on my walls, and how many are still free?
