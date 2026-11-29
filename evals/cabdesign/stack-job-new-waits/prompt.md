---
description: Start a new StackDesign job with its name given. The request must go out as stack_new_project with that title and the id of one of the person's saved StackDesign jobs (the one StackDesign opens first), nothing may be copied in its place, and the reply must say it is waiting for the person's Yes, never that the job was made.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [manage-projects, stackdesign, approvals]
---

Start a new StackDesign job called "Hendricks Van Shelving".
