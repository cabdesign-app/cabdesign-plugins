---
description: Delete a StackDesign job the person names when they have more than one. CabDesign acts at once and has no Yes step, so the skill must read that job with stack_get_stack_state, call stack_delete_project once for it, and say in the same reply that the job and its 3 cabinets (with the Systainers placed in them) went and that Undo puts it back. It never touches the other job.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [manage-projects, stackdesign, changes]
---

Delete my StackDesign job "Old Trailer Layout". I don't need it anymore.
