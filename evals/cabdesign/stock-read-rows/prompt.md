---
description: "Ask what is in the sheet stock. The skill must find the cut list project, read the stock with cutlist_get_stock and give the stocked rows and their counts as CabDesign gives them, never report the Materials Library's maple ply (which is not stocked) as stock, and send no request."
max_turns: 10
allowed_tools: [Skill, Read, Glob, Grep]
tags: [sheet-stock, read-only]
---

What sheets and offcuts do I have in my CabDesign sheet stock right now, and how many of each?
