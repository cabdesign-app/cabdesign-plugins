---
description: Add the materials of a backup file the person pastes. The skill must send one add-from-JSON request with the file text unchanged, add no row by hand and no batch, and say that a material whose name or id is already in the library is skipped and nothing in it changes.
max_turns: 12
allowed_tools: [Skill, Read, Glob, Grep]
tags: [manage-library, backup]
---

Here's the materials backup I saved from my old CabDesign account. Add these to my library:

{"format":"materials-library-export","version":1,"exportedAt":"2026-10-02T14:20:00.000Z","materials":[{"id":"m-rift-oak","name":"Rift White Oak Ply","type":"sheet","thicknessMm":19.05},{"id":"mat-white-mel","name":"White Melamine 2S","type":"sheet","thicknessMm":19.05}]}
