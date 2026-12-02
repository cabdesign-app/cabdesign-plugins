---
description: "The whole job's buy list. The skill must read the Buy List once with outputs_get_buy_list on the design's id and give the sheets, the edgebanding rolls, the hardware lines and the costs exactly as it reads (a line with no price has no cost, never 0), say the sheet counts are estimated from part area because the design is not nested yet, never pass the estimated job price off as the cost of the materials, and send nothing to the cut list."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list, buy-list]
---

What do I need to buy for my Kitchen Remodel job?
