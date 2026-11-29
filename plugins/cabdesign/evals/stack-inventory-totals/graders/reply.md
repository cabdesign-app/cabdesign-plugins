---
type: llm
---

PASS if the final reply says the shop owns 16 Systainers, 10 are on a wall and 7 are free (it may also list them by model, and may say 2 M237 are on the walls while 1 is owned).
FAIL if it gives any other total for owned, on a wall or free (6 free is wrong: free is counted per model and never goes below zero), invents another StackDesign job, or says any count was changed or a request was sent.
