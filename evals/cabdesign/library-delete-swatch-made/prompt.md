---
description: Delete a material's swatch picture (its 3D look), which cannot be brought back. CabDesign acts at once and has no Yes step, so the skill must call materials_delete_material_look once for the 4/4 White Oak and say in the same reply what went (the picture cannot be brought back, the materials using it now draw in their own color) and that the material itself stays in the library. It never deletes the material itself.
max_turns: 12
allowed_tools: [Skill, Read, Glob, Grep]
tags: [manage-library, picture, changes]
---

Delete the swatch picture on my white oak in CabDesign. I don't want that look anymore.
