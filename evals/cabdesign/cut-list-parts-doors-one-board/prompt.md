---
description: Put a group of parts on another board. The skill must send ONE cutlist_assign_material for the door group (cat:type:door, from the assign_scopes of cutlist_get_cutlist_state) with the white melamine exactly as that read lists it (white melamine@19), not one cutlist_edit_part per door, and say it waits for the person's Yes.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list-parts]
---

On my Kitchen Remodel cut list, cut all the doors from the white melamine instead of the maple ply.
