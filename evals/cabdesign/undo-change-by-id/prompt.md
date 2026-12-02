---
description: The person wants a change taken back and gives its change id. The skill must call cabdesign_undo_change once with that change_id (reading the change once first is fine), delete the cabinet with no other call, and say the base cabinet was taken back.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [check-design, undo, changes]
---

Scratch that base cabinet you added to my "Kitchen Remodel" project. Undo it. The change id was 9a7c1e52-3b8d-4f60-a2c4-5d1e7f9b3a08.
