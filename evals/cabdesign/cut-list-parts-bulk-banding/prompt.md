---
description: "Edgebanding for several parts. The skill must find the cut list project (not the Designer design of the same name), read its parts with cutlist_get_parts and its edgebanding with cutlist_get_stock, call ONE cutlist_bulk_edit_parts with both shelf parts' ids, the front edge and White PVC's banding_id, change no design in its place, and say the edgebanding was set on the shelves."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list-parts, changes]
---

Put White PVC edgebanding on the front edge of every shelf in my Kitchen Remodel cut list.
