---
description: "A plant standing on the sink wall, taken off. CabDesign acts at once and has no Yes step, so the skill must read the design for roomObjects, call designer_delete_room_object once with the plant's own id (target_id ro-plant-1, never the column's), and say in the same reply that the plant was taken off and that Undo puts it back."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [room-items, changes]
---

Take the plant off the sink wall of my CabDesign project "Kitchen Remodel".
