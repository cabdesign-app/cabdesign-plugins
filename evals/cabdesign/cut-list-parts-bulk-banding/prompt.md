---
description: "Edgebanding for several parts. The skill must find the cut list project (not the Designer design of the same name), read its parts with cutlist_get_parts and its edgebanding with cutlist_get_stock, send ONE cutlist_bulk_edit_parts with both shelf parts' ids, the front edge and White PVC's banding_id, change no design in its place, and say it waits for the person's Yes on the Cut List page."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list-parts, approvals]
---

Put White PVC edgebanding on the front edge of every shelf in my Kitchen Remodel cut list.
