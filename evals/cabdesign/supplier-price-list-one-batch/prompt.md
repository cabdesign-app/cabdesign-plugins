---
description: "A short supplier price list pasted in the message. The skill must read it itself and send every line as rows of ONE materials_add_batch (never the price sheet tools, which act on a sheet open in CabDesign), each price exactly as printed, and say how many rows were added."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [import-supplier-pricing, changes]
---

Here is my supplier's quote, please add it to my CabDesign material library, prices as printed:

Quote 5521, Pacific Panel, 2026-11-30
- Birch Ply B/BB, 3/4", 4x8 sheet, $71.50
- Birch Ply B/BB, 1/2", 4x8 sheet, $54.00
- Cherry Ply A/A, 3/4", 4x8 sheet, $108.75
