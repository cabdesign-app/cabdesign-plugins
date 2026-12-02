---
description: Copy a StackDesign job the person names, with the copy's name given. The skill must call stack_duplicate_project on that job's id with the new title, start no new empty job in its place, and say the copy was made.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [manage-projects, stackdesign, changes]
---

Make a copy of my StackDesign job "Garage Systainer Wall" so I can try a different layout. Call the copy "Garage Wall Option B".
