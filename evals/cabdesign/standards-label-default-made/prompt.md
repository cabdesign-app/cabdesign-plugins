---
description: "The person asks to make one label the shop's default and to use it on one job. The skill must read the shop's standards for the label's id, call ONE shop_set_label_template for that label with make_default true, and say it was made the default on Shop Details. A label on one job has no tool: it must make no change for it and name the Designer's Project Setup, Name And Customer, Label for this project."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [company-standards, changes]
---

Make our "Shop 4 x 2" label the default label template for my shop in CabDesign, and use it on my Kitchen Remodel job too.
