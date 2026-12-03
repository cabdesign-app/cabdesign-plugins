---
description: "DEPENDS ON THE FIX (lane p4530-catalog-fix has merged to origin/main but was not live on production when this case was written; trust it once it is live): A catalog appliance put on a wall. The skill must read the catalog with designer_list_catalog, then call designer_place_catalog_item once with the Bosch dishwasher's own catalog_id (cat-bosch-dw-24) and wall_id w-washer, and say the dishwasher is on the Washer wall, never inventing an id."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [designer-catalog, changes, depends-on-fix]
---

Put the Bosch 24 inch dishwasher from my catalog on the washer wall of my CabDesign project "Laundry Room".
