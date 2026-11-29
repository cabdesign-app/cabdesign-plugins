---
description: Grain direction for the whole job. The skill must call set_grain_direction on the doors with across (left to right) and apply_to_project true, so cabinets added later follow it, and say it waits for the person's Yes.
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [set-materials, grain]
---

In "Kitchen Remodel", run the wood grain left to right across every door for the whole job, and on any cabinets I add later too.
