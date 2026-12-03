---
description: A quick subtraction of lengths the person gives. The skill must send the lengths to designer_calc on the Kitchen Remodel project and say its answer, 18 inches, in inches. It must not work the sum out itself, change the design, or ask the person to approve anything. Product note, P4530 12/02. The model often answers this arithmetic correctly in one turn with no Skill and no designer_calc call. That is acceptable product behaviour for plain sums that change nothing, so the graders are left as they are on purpose and this case can fail when the model works the sum out itself. For the driver to rule on.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [unit-converter, calc, no-tool-answer-ok]
---

Quick math for my CabDesign job "Kitchen Remodel": 120 inches minus a 30, a 36 and two 18s. What's left?
