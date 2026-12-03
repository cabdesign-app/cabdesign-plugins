---
description: "A 240 V outlet with its place and height on the Back Wall. stack_add_obstruction puts a new outlet at the left end of the wall at its usual sizes, and its place, height and type are separate changes that need the new outlet's id. The skill must call stack_add_obstruction once with kind outlet and the Back Wall's wall_id, and say what was made and what is set next, never that the place, height or type is set unless a change set it. Reply grader updated in the P4530 release round: the person gives the place and the height in the same request, so the skill builds the whole outlet in one go and the reply says where it stands; the old grader also required the words at the left end, at its usual size, which only fit the old two-step behaviour (the judge reads only the last message, and failed a correct reply for leaving them out)."
max_turns: 15
allowed_tools: [Skill, Read, Glob, Grep]
tags: [stack-walls-setup, changes]
---

In my StackDesign job "Garage Systainer Wall", add a 240 volt welder outlet on the back wall. Its left edge is 6 feet from the left end of the wall, and it is 42 inches off the floor. Go ahead and send it.
