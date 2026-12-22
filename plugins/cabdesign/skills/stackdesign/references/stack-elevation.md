# Print or download a StackDesign wall's elevation (reference of the `stackdesign` skill)

Formerly the `stack-elevation` skill; its command /cabdesign:stack-elevation is now /cabdesign:stackdesign. When to read this file: Print or download the elevation drawing of a StackDesign wall: the numbered front view of the cabinets on one wall, the drawing the Print and Download SVG buttons above the elevation make. Either tool answers the drawing as an SVG, inline when it is small or as a link to download it; nothing opens on the person's page, and neither changes the project. Use when the person invokes /stack-elevation or asks to print, download, save or export a StackDesign wall's elevation, a drawing or a PDF of their Systainer cabinets or wall, or the wall drawing to hang in the shop or hand to someone.

Other tasks this file names, and where each one is now: `cnc-pack` is `cut-list`, references/cnc-pack.md; `stack-cabinet` is `stackdesign`, references/stack-cabinet.md.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `list_projects` | directly (on your list) |
| `get_project` | directly (on your list) |
| `stack_get_stack_state` | `find_tools` with `stack_get_stack_state`, then `run_read` |
| `stack_print_wall_elevation` | `find_tools` with `stack_print_wall_elevation`, then `run_add` |
| `stack_download_wall_elevation` | `find_tools` with `stack_download_wall_elevation`, then `run_add` |

The elevation is StackDesign's numbered drawing of one wall: the lower and upper cabinets on it, seen from the front. From here you get that drawing back as an SVG file, to print or to keep. Neither one changes the project.

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`, `get_project`, `stack_get_stack_state`
- The drawing: `stack_print_wall_elevation`, `stack_download_wall_elevation`

Every StackDesign tool takes `id`, the StackDesign project's id from `list_projects`, and the drawing tools draw the project's active wall and take no wall.

## House rules

The house rules in SKILL.md apply.

## What StackDesign does

- **One wall, the one active.** Both tools draw the project's active wall (`active` true in the read's `page.walls`), one wall per call, and take no `wall_id`. No tool switches the wall.
- **The drawing comes back here.** The answer carries the SVG: inline when it is small (up to 40 KB), or a link to download it, a `url` that works for one hour. Give the person the link; nothing opens on their page, and nothing prints or saves by itself.
- **A wall needs a cabinet.** A project with no cabinets is refused with its reason and no drawing. On a wall with no cabinets, StackDesign says to add a cabinet first and draws nothing.
- **Paper and PDF** come from the person's side: the Print button above the elevation in StackDesign opens a print preview with a Paper box, an Orientation box (Landscape or Portrait) and a Layout box (One page, or Split across several sheets when the wall is too wide for one), then its own Print button. A PDF is saved from the browser's print window, by choosing to save as PDF there. None of these can be chosen from here: tell the person which to pick.
- **The file** is an SVG drawing named after the project (wall-elevation-, then the project's title). It opens in any web browser.
- **You hold the file, not the picture.** The SVG is text. Never describe what is on it or say it looks right. For the cabinets and boxes on the wall, read the project (`stack-cabinet`).

## Steps

### 1. Find the project

Call `list_projects` with `limit: 50`, and again with `next_offset` while it is not null and you have not found the one the person named. Match their words to a StackDesign row (its `tool` is stackdesign) by its title. Two rows that could fit, or none: ask which, naming the real ones. Never guess an id. A Designer project is not a StackDesign project: see "Not from here yet".

### 2. The wall

- **The person named no wall:** read the project as below. When it has one wall, use it; when it has several, ask which, naming the project's walls.
- **The person named a wall:** read the project with `get_project`, calling again with `next_cursor` until it is null, and keep its walls (each wall's `id` and `name`; `stack_get_stack_state` marks the active wall `active` in `page.walls`). Match their words to a wall by its name; none or two that could fit: ask which, naming the project's walls. When it is the active wall, go to step 3. Otherwise do not call a drawing tool: say which wall is active, and that the person picks the wall they mean in the Wall box at the top of StackDesign first, then asks again.
- **Several walls:** one wall at a time, in the order the person names them: the active wall first, and for each next wall the person picks it in the Wall box at the top of StackDesign, then asks again.

### 3. Get the drawing

When the person named the project and the wall is settled, make the call without asking first: it changes nothing in the project.

- **On paper, or a PDF** ("print it", "a copy to hang in the shop", "a PDF"): `stack_print_wall_elevation` with `id`.
- **A file** ("download it", "an SVG", "a drawing file to send"): `stack_download_wall_elevation` with `id`.
- **Both:** make both calls.
- **They named a paper size, a direction or one page:** make the print call, and tell them to choose it in the print preview's Paper, Orientation or Layout box when they print. Never say it is set.

A refusal comes back with its reason and no drawing. Pass the reason on in plain words and offer one next task (cabinets for the project: `stack-cabinet`).

Then give the person the link the answer carries (the SVG to download), or, when the SVG came back inline, hand it over the way your app hands over a file. Say it opens in any web browser, where they print it or save a PDF from the print window.

### 4. Say what came back

Read each answer.

- `applied`: give the link, say it works for one hour, and pass on the answer's `note`. For a print: they open the file in a browser and print it from there, or use the Print button above the elevation in StackDesign for its print preview. For a download: they save the file from the link.
- `failed`: nothing was made; say the step and `error.message`, and give one next action.

## Not from here yet

No tool does these yet. Make no call in their place: say so in one sentence and where in CabDesign they do it.

| The person asks to | Where they do it |
| --- | --- |
| Pick the paper, the direction, or one page or split | In the print preview that the Print button above the elevation in StackDesign opens: its Paper, Orientation and Layout boxes. |
| Print without the preview, straight to a printer | No tool does. The preview's own Print button sends it to their printer. |
| Email or text the drawing to someone | No tool sends it. They save it (a PDF from the print preview, or the SVG file) and attach it to their own email. |
| The drawing as a DXF or any file other than SVG | StackDesign saves the elevation only as an SVG file. A PDF comes from the print preview. The cut sheets' DXF files come from the Cut List page (`cnc-pack`). |
| Print the drawer slide heights | At the top of StackDesign: Print, then Drawer slide heights. |
| Print a Designer project's drawings (cabinets, not Systainers) | In the Designer: the Print button in the Drawing tools bar, then Print the drawing or Print packet. |

## Done

One sentence: which drawing of which wall and project you gave them, and the link to it. Offer one next task: the project's cut list (`stack-cabinet`).
