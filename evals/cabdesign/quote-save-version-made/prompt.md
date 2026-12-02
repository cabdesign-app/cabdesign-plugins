---
description: "DEPENDS ON lane p4530-quotes-fix (quotes_save_version is being fixed there; this case follows the served schema). Save the working quote as its next version. The skill must call quotes_save_version with the project's id p1, and say version 3 of Q-1042 was saved as a draft, that nothing was sent to anyone, and that Undo removes it."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [quote-and-reports, outputs, changes, depends-on-quotes-fix]
---

Save the working quote for my CabDesign project "Kitchen Remodel" as the next version.
