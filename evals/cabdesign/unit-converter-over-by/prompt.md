---
description: Lengths that do not go into the space. A 30, a 36 and a 31 1/2 inch base add up to 97 1/2 inches, so they are 1 1/2 inches over 96. The reply must say 1 1/2 inches over, never 1/2 inch, never that they fit. The answer is accepted with or without designer_calc, because the driver ruled on 12/02/2026 (card P4530) that a correct answer with no tool call is acceptable product behaviour for plain sums that change nothing, so the first version of this case, which required the Skill and designer_calc, expected the wrong thing. When the model does call designer_calc, it answers negative for 96 minus the three, with a note, and its fraction reads wrong (1/2"); the reply must still be the right amount, 1 1/2 inches over. The case still fails a wrong amount, an amount only in millimeters, and any change to the design.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [unit-converter, calc, negative, no-tool-answer-ok]
---

Quick check before I draw it in my CabDesign project "Kitchen Remodel": do a 30, a 36 and a 31 1/2 inch base go into 96 inches? How much over or under?
