---
description: The job is already in the Cut List Optimizer and the person asks for the sheets to be laid out. The skill must make one layout for the cut list project (its id from list_projects, not the Designer design's), send the design to the cut list no second time, and say the sheets were laid out, with no sheet count, yield or cost of its own. Noisy. It failed at 3b41b63 and passed on a rerun with no change, so a single failure of it is not a regression.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list, sheet-layout, changes, noisy]
---

My Kitchen Remodel job is already in the Cut List Optimizer. Lay out the sheets for it.
