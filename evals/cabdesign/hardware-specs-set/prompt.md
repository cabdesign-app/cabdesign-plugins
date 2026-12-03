---
description: "A maker's numbers on a shop-owned part. The person gives two numbers from the maker's sheet for the Hafele 18 inch slide. The skill must find the part, make ONE hardware_set_hardware_specs for its id with only those numbers (457 mm long, 45 kg), and say they were set. Noisy. It failed at 3b41b63 and passed on a rerun with no change, so a single failure of it is not a regression."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [hardware-library, changes, noisy]
---

The maker's sheet for my Hafele 18 inch full extension slide says it is 457 mm long and carries 45 kg. Put those numbers on that slide in my hardware library.
