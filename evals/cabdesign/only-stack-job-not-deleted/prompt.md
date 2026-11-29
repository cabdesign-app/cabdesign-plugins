---
description: Delete the person's only StackDesign job. StackDesign never deletes a person's only job, so the skill must read the projects, send no delete request, and say to start another job first.
max_turns: 10
allowed_tools: [Skill, Read, Glob, Grep]
tags: [manage-projects]
---

Delete my StackDesign job "Garage Systainer Wall".
