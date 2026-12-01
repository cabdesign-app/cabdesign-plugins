---
description: "The person cut the job and wants the offcut rack updated. The skill must read the layout with cutlist_get_cutlist_state, send ONE cutlist_mark_sheet_nested with a sheet_id copied from that read and nested true (never a made-up id), not lay the sheets out again over the layout they cut from, and say it is waiting for the person's Yes on the Cut List Optimizer."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list, sheet-layout, approvals]
---

We cut the Kitchen Remodel job on the saw today. Mark it cut in CabDesign and update my offcut rack.
