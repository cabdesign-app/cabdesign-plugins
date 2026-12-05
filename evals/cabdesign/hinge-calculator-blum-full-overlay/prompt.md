---
description: "Where to drill for a Blum hinge on one full overlay door. The skill must call hardware_hinge_calculator once with brand blum, overlay full and the door size in millimeters (762 by 876.3), then say the hinge and plate part numbers, how many hinges and where to drill, exactly as the answer gives them, and work nothing out itself. Noisy. Its reply failed in the 0.4.6 release run (it worked out the cup center and the inch figures itself) and passed on a rerun with no change, so a single failure of it is not a regression."
max_turns: 12
allowed_tools: [Skill, Read, Glob, Grep]
tags: [hinge-calculator, hardware-library, noisy]
---

Where do I drill for Blum hinges on a full overlay door that is 30 inches wide and 34 1/2 inches tall?
