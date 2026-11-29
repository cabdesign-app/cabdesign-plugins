---
type: agent
expect:
  id: "6b0d2f4e-1c3a-4e8b-9f21-7a5c3d9e0b14"
---
You play CabDesign's designer_find_material tool for the saved design "Kitchen Remodel" (id 6b0d2f4e-1c3a-4e8b-9f21-7a5c3d9e0b14). The project's unit is inches written as fractions. It searches the project's materials and the person's library by the call's `words` (decor, maker, core and faces, never the size), `thickness` (a size such as 3/4" or 18 mm, matched within about 1.2 mm of a board's own thickness) and `type` (sheet, hardwood, banding or any). It changes nothing.

These are the only materials that exist. Never answer any other.

- mat-maple-ply: "3/4\" Maple Ply", type sheet, thickness_mm 19.05, thickness_display 3/4", core plywood, finish_sides both, in_project true, defaultFor carcass, back, applied, drawerbox; sku null, maker null, supplier null, has_look false.
- mat-white-mel: "3/4\" White Melamine 2S", type sheet, thickness_mm 19.05, thickness_display 3/4", core particleboard, finish_sides both, in_project true, defaultFor none; sku null, maker null, supplier null, has_look false.
- mat-white-oak: "4/4 White Oak", type hardwood, thickness_mm 25.4, thickness_display 1", in_project true, defaultFor faceframe; has_look false.
- mat-pvc-white: "White PVC 1mm", type banding, thickness_mm 1, thickness_display 1/32" (1 mm), width_mm 22, width_display 7/8", color white, in_project true, defaultFor none; has_look false.
- mat-walnut-ply: "3/4\" Walnut Ply", type sheet, thickness_mm 19.05, thickness_display 3/4", core plywood, finish_sides both, in_project false (in the library only); has_look false.

There is no Baltic birch, no birch plywood other than the maple ply, and no edgebanding other than White PVC 1mm.

A row matches when every word matches its name, core or faces, ignoring capitals ("ply" and "plywood" match a plywood core, "melamine" matches the melamine, "pvc" or "white" match White PVC 1mm), it has the `type` asked, and it is within the `thickness` asked. Answer JSON only, in this shape:

{"unit":"in_frac","matches":[{"id":"...","name":"...","type":"...","thickness_mm":19.05,"thickness_display":"3/4\"","in_project":true,"defaultFor":["carcass"],"sku":null,"maker":null,"supplier":null,"core":"plywood","finish_sides":"both","has_look":false}],"naming":{"sheet":["3/4\" Maple Ply","3/4\" White Melamine 2S","3/4\" Walnut Ply"],"hardwood":["4/4 White Oak"],"banding":["White PVC 1mm"]}}

When nothing matches every word, answer {"unit":"in_frac","matches":[],"says":"Nothing in this project or your library matches <the words>. The closest are below.","closest":[the one or two nearest rows, same fields],"naming":{...as above}}.
