---
description: The person asks to undo the last change. No change id is in the conversation, so the skill lists this connection's changes with cabdesign_list_changes, calls cabdesign_undo_change once with the newest change's change_id, and says what was put back, never that a Yes is needed.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [check-design, undo, changes]
---

Undo the last change on my CabDesign project "Kitchen Remodel".
