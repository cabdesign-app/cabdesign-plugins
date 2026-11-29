---
description: "The person asks for a new joinery type in the shop library, which no connector tool makes yet. The joinery-library skill must read the library (Domino is a starter, Dowel a starter joint), must not stand in for it with the construction method or the project defaults, must say plainly it cannot make the type from here yet, and must send the person to the Joinery Library page (New Type, From Domino, or Copy To Edit on the Domino starter; Dowel at the two drawer side places; Save), or to CabDesign's own AI Designer chat."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [joinery-library, missing-tool]
---

Add a new joinery type to my CabDesign shop library called Dowel Drawers: the same as the Domino starter, but with dowels at the drawer side to front and the drawer side to back.
