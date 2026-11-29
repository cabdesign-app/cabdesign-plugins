---
description: A new wall with its length and name, three changes in all. The skill must send them as ONE cabdesign_propose_steps request (add_wall, its length 1524 mm through a $ref to the new wall, then the name last), never as separate requests, and say it waits for the person's Yes.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [design-room, walls, approvals, whole-job]
---

In my CabDesign project "Kitchen Remodel", add a third wall at the far end of the fridge wall, turning into the room at a square corner. Make it 60 inches long and call it Pantry wall. That's everything, so send it.
