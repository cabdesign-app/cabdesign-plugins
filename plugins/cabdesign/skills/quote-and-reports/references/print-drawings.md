# Print the drawings (reference of the `quote-and-reports` skill)

When to read this file: Draw a CabDesign Designer project's print packet: the floor plan sheet, then one elevation sheet for each wall that has cabinets or wall parts (a lining, a panel, a top filler), then one for each island side that has cabinets, each an SVG with its title band inside it. `designer_print_drawings` draws them from the project, as the Designer's own plan and elevation drawings, and changes nothing. The 3D view is not in it. A StackDesign wall's drawing and the cut list's prints already have their own tasks. Use when the person asks to print the drawing, the elevations or the floor plan, or the print packet, of a Designer project, or for a PDF of the drawings.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `designer_print_drawings` | `find_tools` with `designer_print_drawings`, then `run_read` |
| `list_projects` | directly (on your list) |
| `outputs_print_report` | `find_tools` with `outputs_print_report`, then `run_read` |

## Tools

Call only these CabDesign tools:

- Reading: `list_projects`
- The drawings: `designer_print_drawings`

`designer_print_drawings` takes `id`, the saved design's id from `list_projects`, `project_id`, and on a project of more than one room the `room_id` (left out, the answer names the rooms: ask which). `sheets` is `plan`, `elevations` or `all`, and `all` is the default. `wall_id` asks for one elevation only: a wall's id, or an island side's ref (`<islandId>#A` for the front side, `#B` for the back side) as the design read names it. With `wall_id` the answer holds only that sheet, with the floor plan first when `sheets` is `all` or `plan`. An id with no sheet is refused, and the answer names the walls and island sides that have one, by name and id.

## House rules

The house rules in SKILL.md apply.

## What it gives

- Each sheet is the print packet's own drawing as SVG text, numbered `Sheet N of M` in the packet's order: the floor plan first, then one elevation for each wall that holds cabinets or wall parts, in order, then one for each island side with cabinets. A wall with nothing on it has no elevation. Each sheet's SVG carries its title band inside the drawing, along its bottom edge: the drawing ("Elevation: Wall 2" or "Floor plan"), the room in a project of more than one room, the project, the project's details (Customer, Project #, PO and the rest that are set), the shop's name and "Sheet N of M", the same as the sheet's label, so an SVG opened on its own says what it is. Every length on it is already in the person's unit, as the Designer prints it: never re-measure a sheet or quote a length the sheet does not print.
- The quote's pictures and the printed elevations draw a cabinet in sections section by section: each divider, each open section with its shelves, and the shelves behind doors as dashed lines.
- `Sheet N of M` is the sheet's place in the room's whole set. A sheet asked alone keeps its number: Wall 2 of a three-sheet room asked by `wall_id` reads "Sheet 3 of 3", as it does in the whole set.
- On every elevation each wall part prints its own height, its height off the floor, and its place along the wall: a Wall parts row under the cabinets' rows, over the wall start, each part's two ends and the wall end, each span with its length. The cabinets' heights print as before.
- `shop` in the answer is the shop's name, then its address lines joined with ", ", then its contact, the three joined with " · ". With no company details there is no shop.
- Each sheet in the answer has its `sheet` and `of` numbers, its `label`, its `kind` (`plan` or `elevation`), its `title` and, for an elevation, its `wall_id`.
- The answer's `note` says what is in it. A room with no wall that holds cabinets or wall parts has no elevation sheet: the answer says so, and a room with nothing drawn yet says that. Pass it on in plain words.
- **The 3D view is not in it.** The server draws no 3D. Say so whenever the person asks for the whole packet or for the 3D page, and that the Designer's Print button, Print packet, adds it.
- It makes nothing in the account, so there is no change to undo.

## Steps

1. **Find the design.** `list_projects` for its `id` when it is not known yet. On more than one room, ask which.
2. **Draw it.** `designer_print_drawings` once, with `sheets` set to what the person asked for: the floor plan only is `plan`, the walls only is `elevations`, the packet is `all`. For one wall or one island side, send `wall_id` with its id or ref.
3. **Hand over the sheets.** Say how many sheets came back and what each one is, by its number and label ("Sheet 1 of 3, the floor plan; Sheet 2 of 3, the Sink wall"). Each is an SVG drawing: where the app can write files, save each one as its own `.svg` file named by its sheet number and label and say where they are; an SVG opens in any browser and prints from there. Where the app cannot write a file, say the sheets are drawn and that the Designer's Print button prints the same packet, with paper, direction and pages chosen in its preview.
4. **A PDF of the drawings.** A browser prints an SVG to PDF; the Designer's print preview does the same for the whole packet. Say that, never that a PDF was made.

## Where the other prints are

- **A StackDesign wall's elevation drawing, as an SVG file or a print**: the `stackdesign` skill (references/stack-elevation.md).
- **The cut list, its labels and the sheet diagrams**: the `cut-list` skill (references/cnc-pack.md).
- **A report of the Reports page**: read it with references/reports.md of this skill, and print it with `outputs_print_report`.

Never send a report, the cut list or an estimate in place of the drawing.

## Done

One sentence: the sheets drawn, by number, and that the 3D page is printed from the Designer. Offer one next task.
