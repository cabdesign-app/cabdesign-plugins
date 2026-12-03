---
description: "Delete the Back Wall. CabDesign acts at once and has no Yes step, so the skill must read the job for the wall, call stack_delete_wall once with the job's id (it takes no wall: it deletes the active wall, and the read marks the Back Wall active), and say in the same reply that every cabinet and upper on it went with it and that Undo puts it back."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [stack-walls-setup, changes]
---

Delete the back wall from my StackDesign job "Garage Systainer Wall".
