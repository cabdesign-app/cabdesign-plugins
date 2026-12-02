---
description: "Copy one part. The skill must find the cut list project (not the Designer design of the same name), read its parts with cutlist_get_parts, call ONE cutlist_duplicate_part for the pantry door's part_id, not a cutlist_add_part built by hand, and say the part was copied."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list-parts, changes]
---

Make a copy of the pantry door part in my Kitchen Remodel cut list.
