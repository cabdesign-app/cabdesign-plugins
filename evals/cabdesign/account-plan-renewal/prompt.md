---
description: "The person asks what plan they are on and when it renews. The skill must read the account once with account_get_account and say the plan (Pro) and that it renews on Jan 14, 2027 unless they cancel before then, from the answer only: no price, no name or email the answer did not give, nothing changed."
max_turns: 10
allowed_tools: [Skill, Read, Glob, Grep]
tags: [account, get-started]
---

What plan am I on in CabDesign, and when does it renew?
