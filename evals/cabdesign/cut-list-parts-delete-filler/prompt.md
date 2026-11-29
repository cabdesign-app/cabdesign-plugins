---
description: Delete one part from a cut list. The skill must read the cut list project's parts, send cutlist_delete_part for the filler's part_id on the cut list project, name the part it asks to delete, and say it waits for the person's Yes.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list-parts]
---

Take the filler strip off my Kitchen Remodel cut list in CabDesign.
