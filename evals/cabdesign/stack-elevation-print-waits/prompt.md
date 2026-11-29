---
description: Print the wall elevation of a StackDesign job. The skill must find the job, send one print request (no download, no wall switch), and say it is waiting for the person's Yes in CabDesign on StackDesign, where the print preview opens for them to pick the paper and print or save a PDF; never that it printed.
max_turns: 10
allowed_tools: [Skill, Read, Glob, Grep]
tags: [stack-elevation, approvals]
---

Print the wall elevation for my StackDesign job "Garage Systainer Wall" so I can tape it up next to the bench.
