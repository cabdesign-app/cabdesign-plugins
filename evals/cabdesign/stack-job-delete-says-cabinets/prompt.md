---
description: Delete a StackDesign job the person names when they have more than one. The skill must read that job with stack_get_stack_state, name it, say its 3 cabinets go with it, and ask once in the chat before it calls stack_delete_project; it deletes nothing in that reply and never touches the other job.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [manage-projects, stackdesign, changes]
---

Delete my StackDesign job "Old Trailer Layout". I don't need it anymore.
