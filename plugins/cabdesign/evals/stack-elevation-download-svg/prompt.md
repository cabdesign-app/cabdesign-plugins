---
description: Get the wall elevation of a StackDesign job as a file. The skill must send one download request (no print), and say it is waiting for the person's Yes in CabDesign, and that on their Yes an SVG file of the drawing is saved on their computer; never that it was downloaded, and never another file type.
max_turns: 10
allowed_tools: [Skill, Read, Glob, Grep]
tags: [stack-elevation, export]
---

Download the elevation drawing of "Garage Systainer Wall" as a file. I want to send it to my brother-in-law who is helping me build it.
