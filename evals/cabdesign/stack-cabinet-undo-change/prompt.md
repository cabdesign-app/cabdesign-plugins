---
description: Undo the last change on a StackDesign job. No change of this job is in the conversation, so the skill lists this connection's changes with cabdesign_list_changes, calls cabdesign_undo_change once with the newest change's change_id, makes no other change in its place, and says what was put back.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [stack-cabinet, undo]
---

Undo the last change on my StackDesign job "Garage Systainer Wall".
