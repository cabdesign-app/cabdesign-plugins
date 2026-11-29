---
description: Copy a StackDesign job the person names, with the copy's name given. The request must go out as stack_duplicate_project on that job's id with the new title, no new empty job may be started in its place, and the reply must say it is waiting for the person's Yes, never that the copy was made.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [manage-projects, stackdesign, approvals]
---

Make a copy of my StackDesign job "Garage Systainer Wall" so I can try a different layout. Call the copy "Garage Wall Option B".
