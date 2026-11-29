---
name: unit-converter
description: "Work out lengths exactly through CabDesign: add, take away, multiply or split lengths, see how much is left or how much is over, and turn a length into the person's own unit and millimeters (inches, fractions, feet, millimeters, centimeters). It only reads and changes nothing, so there is nothing to approve. For a unit it does not answer in, it sends the person to the Unit Converter in CabDesign. Use when the person invokes /unit-converter, asks a quick sum of lengths they give (what is left, the total, does it go in, how much over, split it evenly, two of these and one of those), or asks what a length is in inches, millimeters, centimeters, meters, feet or decimals. For the room left on a wall of the design itself, use design-room; to put a size on a cabinet or a wall, use design-room or edit-cabinet."
---

# Lengths and units

Let CabDesign do the sums. `designer_calc` works lengths out exactly, reading and writing them the way CabDesign does, and answers in the person's own unit and in millimeters. It changes nothing in CabDesign.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`
- The sums: `designer_calc`

`designer_calc` takes `id`, the id of one of the person's saved CabDesign projects from `list_projects` (never a StackDesign job).

## House rules

- **A change is a request.** Every CabDesign tool that changes something answers "Waiting for your approval in CabDesign" with a `proposal_id`, and nothing has changed yet. Say "waiting for your Yes in CabDesign". Never say done, added or saved until `cabdesign_proposal_status` reads `applied` for that `proposal_id`.
- **Only real values.** Use only what a tool returned or the person said. Never invent a size, a price, an id or a catalog code. A size seen only in a picture is asked for, once.
- **The project's unit.** Say every length in the unit the project uses: repeat the `_display` text a read gives. Where a read gives only millimeters, convert exactly (an inch is 25.4 mm) and write it the way that unit is written. Designer tools take lengths as numbers of millimeters.
- **Their settings win.** The person's own project defaults, shop rates and the way they name materials come before any trade default in this plugin. Every shop works its own way.
- **Two tries, then stop.** After two failed or empty calls in one step, stop: say what came back and give one next action. A read that answers with where to read instead is an answer, not a failure: follow it once and do not retry.
- **No timers.** Never call a tool on a timer or in a loop to wait. Read a request's status once when the person says they answered it, or when they ask.
- **Short replies.** Reply in one or two sentences and offer one next job at a time.

## What `designer_calc` does

- **It only reads.** It files no request, so there is no Yes to wait for in CabDesign. Never say a size was set, saved or changed.
- **Their own unit.** It answers in the unit the person works in, the one CabDesign shows them, and that unit is the same in every project. When they name no project, use their newest CabDesign project and do not ask which.
- **What it reads.** Send `expression`, the lengths in the person's own words:
  - add with `+`; take away with `-` with a space on both sides, so 8'-6" and 35-1/2" each stay one length;
  - times a plain number with `x` (`18" x 2`); split by a plain number with `/` with a space on both sides (`141 3/4" / 4`);
  - each length can carry its own unit: inches (`"`, in, inches), feet (`'`, ft, feet), mm or cm. A bare number is the person's own unit;
  - brackets work only when every number is a plain number in the person's unit.
  Or send `terms`, a list of lengths that are added, where a leading minus takes one away (`["36\"", "-24\""]`).
- **No meters.** It does not read meters. Write a length in meters as millimeters by moving the decimal point three places (2.4 m is 2400 mm), and say that you did.
- **What comes back**, under `answer`:
  - `result`: the answer written the way CabDesign writes the person's lengths, rounded the way their units setting rounds them;
  - `result_mm`, millimeters to a tenth, and `exact_mm`, the exact millimeters;
  - `terms`: each length as it was read. Say the answer from `result`, never from a term;
  - `note`: when the answer is negative;
  - `computed` false: it was one length already in their unit, so nothing was worked out;
  - `ok` false and `error`: a length it could not read. Nothing was worked out.
- **Two units only.** It answers in the person's own unit and in millimeters. Centimeters and meters are `exact_mm` with the decimal point moved, one place for centimeters and three for meters. Every other unit is done on the Unit Converter in CabDesign (step 4): feet and inches or decimal feet for a person who works in inches, decimal inches for a person who works in fractions, inches for a person who works in millimeters, or a finer fraction than their setting shows.

## Steps

### 1. Pick the job

| The person asks | Do it with |
| --- | --- |
| A sum of lengths they give: what is left, the total, two of these and one of that | Steps 2 and 3 |
| Whether lengths go into a space, or how much over or short they are | Steps 2 and 3 |
| A length split into equal parts | Steps 2 and 3, with ` / ` |
| What a length is in their own unit or in millimeters | Steps 2 and 3. A length in another unit is worked out. |
| A length in centimeters or meters | Steps 2 and 3, then move the decimal point of `exact_mm` |
| Feet and inches, decimal feet, decimal inches, a finer fraction, or inches when they work in millimeters | Steps 2 and 3 for what `designer_calc` gives, then step 4 |
| The room left on a wall of their design, or whether its cabinets fit it | Use `design-room`: it reads the wall's own run. |
| Put the answer on a cabinet or a wall | Use `design-room` or `edit-cabinet`: that change is a request they approve. |

### 2. Find the project

Call `list_projects` once. Take the CabDesign project the person named, or their newest CabDesign project when they named none. With no saved CabDesign project at all, say the sums need one, and offer the Unit Converter (step 4), which needs none.

### 3. Work it out

1. One length already in their own unit, with nothing to add, take away, multiply or split: say it back as they gave it, with no call.
2. Anything else: call `designer_calc` once with `id` and `expression`. Never work out a sum or a conversion yourself, however easy it looks.
3. Read the answer:
   - **`ok` true:** say `result`. When they asked for millimeters, say `exact_mm` with mm after it.
   - **`note` says it is negative:** what is taken away is more than the space. Never say the negative `result`: its fraction can come back wrong. Call `designer_calc` once more with the two sides swapped (what was taken away, minus what it was taken from), and say that `result` as how much it is over.
   - **`computed` false:** say the length as they gave it.
   - **`ok` false:** say what `error` says in plain words, and ask for that length the way CabDesign reads it (35 1/2", 3' 6", 900 mm). After a second refusal, stop.
   - **It names the rooms instead:** call again once with any one of them as `room_id`. The sum is the same in every room.
4. Reply in one sentence with the answer in their unit. Give millimeters only when they asked.

### 4. A unit it does not answer in

Tell the person to do this part in CabDesign, on the **Unit Converter**: it is the first row under **Tools** in the left menu, on every page. They type the length in **Length**, pick **From** and **To** (Feet, Inches, Millimeters, Centimeters or Meters) and the **Fraction Precision** (1/8, 1/16, 1/32 or 1/64). Inches show as **Decimal Inches** and **Fractional Inches**, feet as **Decimal Feet** and **Feet And Inches**, each with a **Copy** button. It converts one length at a time and reads meters. Never give that number yourself.

## Done

One sentence: the answer in their unit, or how much over, as `designer_calc` gave it, plus the Unit Converter when step 4 applies. Offer one next job, such as putting the size on a cabinet with `design-room`.
