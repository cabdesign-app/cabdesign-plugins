---
description: "The person asks to change the shop-wide default height for uppers. The skill must read the shop's standards (54\" now, the standard height), send ONE shop_set_cabinet_defaults with 52\" written with its unit, change no project or cabinet in its place, say it is waiting for the person's Yes on Shop Details, and say new projects start from it."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [company-standards, approvals]
---

Change my shop's default upper cabinet height to 52 inches so every new CabDesign project starts there.
