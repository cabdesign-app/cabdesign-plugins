---
description: The person asks to set a project up like their last job. The skill must read the account's setup first, take the newest listed project (Lee Kitchen) and read it with from_design_id set to that project's design_id from the read, never the saved design's id from list_projects, and say the request waits for the person's Yes.
max_turns: 15
timeout_seconds: 300
allowed_tools: [Skill, Read, Glob, Grep]
tags: [setup-from-earlier, approvals]
---

In CabDesign, set my "Kitchen Remodel" project up like my last job.
