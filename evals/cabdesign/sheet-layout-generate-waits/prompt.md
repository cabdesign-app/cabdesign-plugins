---
description: The job is already in the Cut List Optimizer and the person asks for the sheets to be laid out. The skill must send one layout request for the cut list project (its id from list_projects, not the Designer design's), send the design to the cut list no second time, and say it is waiting for the person's Yes in CabDesign on the Cut List Optimizer, with no sheet count, yield or cost of its own.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list, sheet-layout, approvals]
---

My Kitchen Remodel job is already in the Cut List Optimizer. Lay out the sheets for it.
