---
description: Undo the last change on a StackDesign job. The undo history lives in the person's open StackDesign tab, so from outside stack_undo_change answers "Nothing left to undo". The skill must call it once, send no redo, no Designer undo and no other change in its place, and tell the person to press Cmd+Z (Ctrl+Z) on the StackDesign planner.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [stack-cabinet, undo, not-yet]
---

Undo the last change on my StackDesign job "Garage Systainer Wall".
