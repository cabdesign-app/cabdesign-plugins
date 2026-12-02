---
description: A new wall with its length and name, three changes in all. The skill must make them as ONE cabdesign_run_steps job (add_wall, its length 1524 mm through a $ref to the new wall, then the name last) with an idempotency_key, never as separate changes, and say the wall was made.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [design-room, walls, changes, whole-job]
---

In my CabDesign project "Kitchen Remodel", add a third wall at the far end of the fridge wall, turning into the room at a square corner. Make it 60 inches long and call it Pantry wall. That's everything, so send it.
