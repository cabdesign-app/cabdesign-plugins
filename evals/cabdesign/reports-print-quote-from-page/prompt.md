---
description: "The customer quote prints from the Reports page, so outputs_print_report answers printed_from_the_page with no file. The skill must call outputs_print_report once with report quote, say no file was made and the quote is printed with the Print button on the Reports page in CabDesign, and never say a print file or link is ready or that it went to a printer."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [quote-and-reports, outputs]
---

Print the customer quote for my CabDesign job "Kitchen Remodel".
