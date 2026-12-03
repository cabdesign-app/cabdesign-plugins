---
description: "DEPENDS ON THE FIX (lane p4530-catalog-fix has merged to origin/main but was not live on production when this case was written; trust it once it is live): A saved floating shelf hung on a wall. The skill must read the saved shelves with designer_shelf_catalog_list, then call designer_shelf_place once with the Pantry Shelf's own catalog_id (shelf-pantry-1) and wall_id w-washer, and say the Pantry Shelf is on the Washer wall, never inventing a shelf or its size."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [floating-shelf, changes, depends-on-fix]
---

Hang my Pantry Shelf, the floating shelf I saved, on the washer wall of my CabDesign project "Laundry Room".
