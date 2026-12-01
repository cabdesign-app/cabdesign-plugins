---
description: Change one part's size on a cut list. The skill must find the cut list project (not the Designer design of the same name), read its parts with cutlist_get_parts, send cutlist_edit_part for the pantry door's part_id with only the new length written with its unit, and say it waits for the person's Yes on the Cut List page.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list-parts]
---

In my CabDesign cut list for "Kitchen Remodel", the pantry doors should be 82 3/4" long, not 84".
