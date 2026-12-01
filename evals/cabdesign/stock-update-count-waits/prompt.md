---
description: "Correct the count of a stocked sheet. The skill must read the stock, send ONE cutlist_update_stock for the white melamine's full-sheet row (not the 30 by 24 remnant row) with qty 6, add nothing, and say it is waiting for the person's Yes on the Cut List page."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [sheet-stock, approvals]
---

I counted again and only 6 sheets of the white melamine are left in the shop, not 8. Fix my sheet stock in CabDesign.
