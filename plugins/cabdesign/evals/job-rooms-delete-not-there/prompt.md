---
description: A delete for a room the job does not have. The job has one room, so the skill must read the design, send no delete request, and say there is no such room and nothing changed.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [job-rooms, delete]
---

We dropped the laundry from the job. Delete the Laundry room from my CabDesign project "Kitchen Remodel".
