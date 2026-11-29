---
description: Delete a StackDesign job the person names when they have more than one. The skill must read that job with stack_get_stack_state, send stack_delete_project on that job's id only (never the other job), say in the reply that its 3 cabinets go with it, and say it is waiting for the person's Yes, never that the job was deleted.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [manage-projects, stackdesign, approvals]
---

Delete my StackDesign job "Old Trailer Layout". I don't need it anymore.
