---
description: "Going back to a saved version. The skill must read the saved versions with designer_list_versions, then call designer_restore_version once, alone and not as a step of a job, on the Kitchen Remodel design with rev 41 (Before client changes), and say that version is back in place, that the project as it was is kept as a safety copy, and that one Undo puts it back. It must not save a version, copy or start a project in its place."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [manage-projects, versions]
---

Go back to the "Before client changes" version of my CabDesign project "Kitchen Remodel".
