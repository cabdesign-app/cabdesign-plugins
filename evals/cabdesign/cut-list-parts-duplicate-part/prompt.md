---
description: "Copy one part. The skill must find the cut list project (not the Designer design of the same name), read its parts with cutlist_get_parts, send ONE cutlist_duplicate_part for the pantry door's part_id, not a cutlist_add_part built by hand, and say it waits for the person's Yes on the Cut List page."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list-parts, approvals]
---

Make a copy of the pantry door part in my Kitchen Remodel cut list.
