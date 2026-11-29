---
description: The person cut the job and wants the offcut rack updated. Marking a job cut needs the id of a sheet in the current layout, which only the open Cut List Optimizer lists, so the skill must not send cutlist_mark_sheet_nested with a made-up sheet id, must not lay the sheets out again over the layout they cut from, and must tell the person to press I cut this job, update my rack on the Sheet Layout tab.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list, sheet-layout, missing-tool]
---

We cut the Kitchen Remodel job on the saw today. Mark it cut in CabDesign and update my offcut rack.
