# Print or download a StackDesign wall's elevation (reference of the `stackdesign` skill)

Formerly the `stack-elevation` skill; its command /cabdesign:stack-elevation is now /cabdesign:stackdesign. When to read this file: Print or download the elevation drawing of a StackDesign wall: the numbered front view of the cabinets on one wall, the drawing the Print and Download SVG buttons above the elevation make. Printing opens StackDesign's print preview, where the person picks the paper and prints or saves a PDF; downloading saves the drawing to their computer as an SVG file. Each is a request the person says Yes to in CabDesign, and neither changes the job. Use when the person invokes /stack-elevation or asks to print, download, save or export a StackDesign wall's elevation, a drawing or a PDF of their Systainer cabinets or wall, or the wall drawing to hang in the shop or hand to someone.

Other jobs this file names, and where each one is now: `cnc-pack` is `cut-list`, references/cnc-pack.md; `stack-cabinet` is `stackdesign`, references/stack-cabinet.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `get_project` | directly (on your list) |
| `cabdesign_proposal_status` | directly (on your list) |
| `stack_switch_wall` | `find_tools` with `stack_switch_wall`, then `run_change` |
| `stack_print_wall_elevation` | `find_tools` with `stack_print_wall_elevation`, then `run_add` |
| `stack_download_wall_elevation` | `find_tools` with `stack_download_wall_elevation`, then `run_add` |

The elevation is StackDesign's numbered drawing of one wall: the lower and upper cabinets on it, seen from the front. From here you can ask StackDesign to open its print preview of that drawing, or to save it as an SVG file. Neither one changes the job.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `get_project`, `cabdesign_proposal_status`
- The wall on screen: `stack_switch_wall`
- The drawing: `stack_print_wall_elevation`, `stack_download_wall_elevation`

Every StackDesign tool takes `id`, the StackDesign job's id from `list_projects`.

## House rules

The house rules in SKILL.md apply.

## What StackDesign does

- **One wall, the one on screen.** Both tools draw the wall StackDesign shows when the person says Yes, one wall per request. The wall on screen is saved with the job.
- **It happens on their Yes, on their computer.** The person answers the request on StackDesign with this job open. Their Yes opens the print preview, or saves the file, on the computer where they click it. Nothing prints or saves before that.
- **A wall needs a cabinet.** A job with no cabinets is refused at once with its reason and no `proposal_id`: nothing was sent. On a wall with no cabinets, StackDesign says to add a cabinet first and opens nothing.
- **The print preview** has a Paper box, an Orientation box (Landscape or Portrait) and a Layout box (One page, or Split across several sheets when the wall is too wide for one), then its own Print button. A PDF is saved from the browser's print window, by choosing to save as PDF there. None of these can be chosen from here: tell the person which to pick.
- **The file** is an SVG drawing named after the job (wall-elevation-, then the job's title), saved where their browser saves downloads. It opens in any web browser.
- **You never see the drawing.** Neither tool hands the drawing back here. Never describe what is on it or say it looks right. For the cabinets and boxes on the wall, read the job (`stack-cabinet`).

## Steps

### 1. Find the job

Call `list_projects` with `limit: 50`, and again with `next_offset` while it is not null and you have not found the one the person named. Match their words to a StackDesign row (its `tool` is stackdesign) by its title. Two rows that could fit, or none: ask which, naming the real ones. Never guess an id. A Designer project is not a StackDesign job: see "Not from here yet".

### 2. The wall

- **The person named no wall:** go to step 3. Say it draws the wall on screen in StackDesign when they say Yes, so if that is not the wall they want, they pick it first in the Wall box at the top of StackDesign.
- **The person named a wall:** read the job with `get_project`, calling again with `next_cursor` until it is null, and keep its walls (each wall's `id` and `name`) and the wall on screen (`active_wall_id`). Match their words to a wall by its name; none or two that could fit: ask which, naming the job's walls. When it is already the wall on screen, go to step 3. Otherwise send `stack_switch_wall` with `id` and that wall's `wall_id`, say "waiting for your Yes in CabDesign" (or they can pick it themselves in the Wall box), and end the turn. When they say they answered, `cabdesign_proposal_status` once; at `applied`, go to step 3.
- **Several walls:** one wall at a time, in the order the person names them: put the wall on screen, then send its print or download.

### 3. Send the request

When the person named the job and the wall is settled, send it without asking first: their Yes in CabDesign is the check.

- **On paper, or a PDF** ("print it", "a copy to hang in the shop", "a PDF"): `stack_print_wall_elevation` with `id`.
- **A file** ("download it", "an SVG", "a drawing file to send"): `stack_download_wall_elevation` with `id`.
- **Both:** send both.
- **They named a paper size, a direction or one page:** send the print, and tell them to choose it in the preview's Paper, Orientation or Layout box. Never say it is set.

A refusal comes back with its reason and no `proposal_id`: nothing was sent. Pass the reason on in plain words and offer one next job (cabinets for the job: `stack-cabinet`).

Then say "waiting for your Yes in CabDesign" on StackDesign, give the `approve_url` the answer carries when there is one (the page where they answer it), say what their Yes does (the print preview opens, where they pick the paper and print or save a PDF; or the SVG file is saved on that computer), and end the turn.

### 4. Read it back

When they say they answered, call `cabdesign_proposal_status` once for each `proposal_id`.

- `applied`: pass on the `outcome` note. For a print: the preview opened on their screen; if no window appeared, the browser blocked it, so they allow pop-ups for StackDesign or use the Print button above the elevation. For a download: the file was saved where their browser saves downloads.
- `declined`: nothing opened or saved. Ask what to change.
- `failed`: say which step stopped and why, from `outcome`, and give one next action.
- `waiting`: still waiting for their Yes in CabDesign, and nothing has happened.

## Not from here yet

No tool does these yet. Send no request in their place: say so in one sentence and where in CabDesign they do it.

| The person asks to | Where they do it |
| --- | --- |
| Pick the paper, the direction, or one page or split | In the print preview, after their Yes: its Paper, Orientation and Layout boxes. |
| Print without the preview, straight to a printer | No tool does. The preview's own Print button sends it to their printer. |
| Email or text the drawing to someone | No tool sends it. They save it (a PDF from the print preview, or the SVG file) and attach it to their own email. |
| The drawing as a DXF or any file other than SVG | StackDesign saves the elevation only as an SVG file. A PDF comes from the print preview. The cut sheets' DXF files come from the Cut List page (`cnc-pack`). |
| Print the drawer slide heights | At the top of StackDesign: Print, then Drawer slide heights. |
| Print a Designer project's drawings (cabinets, not Systainers) | In the Designer: the Print button in the Drawing tools bar, then Print the drawing or Print packet. |

## Done

One sentence: which drawing of which wall and job is waiting for their Yes, or what happened on their Yes. Offer one next job: the job's cut list (`stack-cabinet`).
