---
description: "STALE since the quotes-tools lane landed (12/02/2026): outputs_print_report and the cut-list read of outputs_get_report are served now, so \"cannot be printed or set from here yet\" is no longer true. Rewrite this case with that lane's teaching. Printing the Cut List report of the Reports page has no tool (the Cut List Optimizer's own print is cnc-pack). The cut-list skill must not send the design to the Cut List Optimizer or lay out sheets in its place, and must tell the person to print it themselves on the Reports page, Cut List, with its Print button."
max_turns: 10
allowed_tools: [Skill, Read, Glob, Grep]
tags: [cut-list, reports, not-yet, stale-until-quotes-lane]
---

On the Reports page in CabDesign, print the Cut List report for my job "Kitchen Remodel" so I can take it out to the saw.
