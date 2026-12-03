---
description: Stock a full sheet the shop has none of yet, with a count. The skill must read the stock, call cutlist_add_stock once for the library's maple ply and the saved cut list project (not the Designer design), add no remnant, and then set the count of 6 with cutlist_update_stock from the new row's stock_id, or say the count of 6 is the next change when the row's id is not available.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [sheet-stock, changes, noisy]
---

I've got 6 sheets of 3/4 maple ply in the shop. Add them to my sheet stock in CabDesign so the cut list uses them.
