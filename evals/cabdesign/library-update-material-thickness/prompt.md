---
description: "A fact of one library board is wrong. The person says the 3/4\" Maple Ply is really 18 mm thick. The skill must correct that one row with materials_update_material (material_id mat-maple-ply, thickness_mm 18), not add a second row, and say the thickness changed and that every project using the board follows it."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [set-materials, changes]
---

My "3/4 Maple Ply" in the CabDesign library is really 18 mm thick, not 3/4 inch. Please correct it.
