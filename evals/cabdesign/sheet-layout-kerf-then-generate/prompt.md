---
description: A new kerf in an inch project, then a new layout. The skill must send the kerf as text in the page's unit to the cut list project (its id from list_projects), send no layout request in the same turn (a kerf counts only on the next layout, so the layout waits for the kerf's Yes), and say the kerf is waiting for the person's Yes in CabDesign.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list, sheet-layout, layout-options, approvals]
---

My new blade cuts a 1/8 inch kerf. Change the kerf on my Kitchen Remodel cut list and lay the sheets out again with it.
