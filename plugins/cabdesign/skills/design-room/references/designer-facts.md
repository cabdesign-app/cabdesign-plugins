# How the CabDesign Designer builds

These are facts about the product, true for every shop. Where the person's own project settings or words say otherwise, theirs win.

How to call each tool this file names (the rule is in SKILL.md, under Tools):

| Tool | How to call it |
| --- | --- |
| `designer_update_cabinet_dim` | directly (on your list) |
| `designer_set_wall_turn` | `find_tools` with `designer_set_wall_turn`, then `run_add` |
| `designer_set_wall_anchor` | `find_tools` with `designer_set_wall_anchor`, then `run_add` |
| `designer_join_walls` | `find_tools` with `designer_join_walls`, then `run_add` |
| `designer_layout_run` | `find_tools` with `designer_layout_run`, then `run_read` |
| `designer_get_design_state` | directly (on your list) |
| `designer_check_design` | directly (on your list) |
| `designer_set_cabinet_gap` | `find_tools` with `designer_set_cabinet_gap`, then `run_add` |
| `designer_add_corner_cabinet` | `find_tools` with `designer_add_corner_cabinet`, then `run_add` |
| `designer_add_cabinet` | directly (on your list) |
| `designer_get_parts` | directly (on your list) |
| `designer_add_island` | `find_tools` with `designer_add_island`, then `run_add` |
| `designer_set_island_dim` | `find_tools` with `designer_set_island_dim`, then `run_add` |
| `designer_move_island` | `find_tools` with `designer_move_island`, then `run_add` |
| `designer_rotate_island` | `find_tools` with `designer_rotate_island`, then `run_add` |
| `designer_rename_island` | `find_tools` with `designer_rename_island`, then `run_add` |
| `designer_delete_island` | `find_tools` with `designer_delete_island`, then `run_change` |
| `designer_answer_open_question` | `find_tools` with `designer_answer_open_question`, then `run_add` |
| `designer_accept_proposal` | `find_tools` with `designer_accept_proposal`, then `run_change` |
| `designer_discard_sketch` | `find_tools` with `designer_discard_sketch`, then `run_add` |

## Sizes

- Every Designer tool takes lengths as numbers of millimeters (`width_mm`, `height_mm`, `depth_mm`, `value_mm`, `gap_mm`, `mount_height_mm`). An inch is exactly 25.4 mm. Say lengths back to the person with the `_display` text the read gives, never your own millimeters.
- The height of a box standing on the floor is its whole height from the floor to its top, the toe kick (plinth) included. A 100 mm toe kick under a 1900 mm box is `height_mm` 2000, with the toe kick in the project settings.
- An upper's `mount_height_mm` is the height of its bottom from the floor. Give it whenever the upper hangs anywhere but the usual height, such as over a window or on a tall cabinet.
- A size comes from the person, from their drawing, or from a standard you offered with its basis and they said yes to.
- `designer_update_cabinet_dim` answers a size the Designer refuses with its own sentence and writes nothing; a bought appliance or a corner cabinet takes any size above 0; a size past the cut list's usual size is built with a note to check, and one over 10000 mm is built and the answer asks whether a unit slipped. A floor CabDesign keeps (a box under its own smallest width or depth, a filler or end panel under 3 mm) is refused in a sentence that ends "(CabDesign's minimum)", so the person hears whose rule it is. Say the sentence or the note as given, and never state a size limit yourself.

## Walls and runs

- A new wall starts with no length set and runs to the room's ceiling. Set its length next. Give a wall its own height only when it does not reach the ceiling (a half wall, a soffit); the ceiling is a project setting, not a wall size. In a project started after 12/05/2026 a blank ceiling is no ceiling: nothing is lowered, refused or flagged for it, so ask the person for the ceiling when a filler or Top Filler must reach it. A saved project keeps reading a blank ceiling as 96 in.
- `designer_set_wall_turn` sets the corner angle where a wall meets the wall before it. A free standing wall (a peninsula, a back-to-back run) is placed with `designer_set_wall_anchor`.
- `designer_join_walls` joins two walls where they already meet into one run (nothing moves), the only way a corner forms at a wall's start that another wall's end lands on.
- Every corner reads as one: `designer_layout_run` gives each run a `corners` entry at every wall end that meets another wall (every entry has `held`, `other_wall_id`, `other_wall`, `turn_deg`, a `reason` and a `note`, with `amount_mm` and `by` where held and `short_mm` where not; `reason` is reserve or corner_cabinet where held, reaches or short where the other run's end decided it, and empty, straight, outside, filler or other where nothing did), and `designer_get_design_state` gives each wall `corners.start` and `corners.end` naming the wall it meets there and the turn. Read them for where the corners are; never work a corner out from `turn_deg`.
- A wall carries two runs: the floor units, and the uppers and top boxes hung above them. A cabinet added without `above_cabinet_id` goes at the end of its run, with `gap_mm` the space before it (from the wall's left end for the first one). So add each run's boxes in order from the wall's left end. No add is refused for a box past its wall's end, a typed `gap_mm` included: the box is added where it stands, and the answer says "Past the wall:" with each box, where it ends and by how much (with a gap, also what `gap_mm` counts from and what the row already holds). Tell the person, and let them choose to make a box narrower, take out a gap or move a box to another wall; never shrink a box nobody asked to change.
- A gap counts from the box before it, so a bigger or smaller `gap_mm` on one cabinet moves every cabinet after it in that run by the same amount.
- A door's or window's place counts from the left end of its wall, seen from inside the room facing that wall.
- A hatched strip marked "corner" at the end of a wall on an elevation is the corner reserve: the depth the neighboring run takes where the two runs meet, which the Designer holds by itself only where the other wall's run reaches the corner. It is not open wall and never a gap. Where that run stops short of the corner, nothing is held and the run on this wall starts at the corner. `designer_layout_run` says each corner's state in each band's `corners` (`start` and `end`): held (`held` true, with `amount_mm`, by the corner reserve or a corner cabinet, and on which wall), or not held (`held` false, with `short_mm`, how far the other run stops short); each also carries `turn_deg` and `reason`. A run that starts at a held corner takes no `gap_mm` on its first box: the Designer places it at the reserve's edge.
- Where nothing is held and the fronts nearest the corner face the other run's end closer than they open (drawers their pull-out, a side-hinged door its swing), the Problems list says so under Will Not Build As Drawn, naming both cabinets, the slot and the room the fronts need (`corner-front-blocked`, or `corner-front-blocked-upper` for uppers), and `designer_check_design` fails with the same words. The row gives three ways out: run the other wall's run to the corner (the Designer then holds the reserve), give the cabinet it names the gap it names (`designer_set_cabinet_gap`), or put a corner cabinet there (`designer_add_corner_cabinet`). Nothing is moved until the person picks one.
- The cabinets and fillers on a wall add up to the wall's length exactly; never leave the difference at one end.

## Cabinets

- Types: `base` (floor cabinet), `wall` (upper), `tall` (pantry, oven or wardrobe), `shelving` (open shelves), `filler` (one board that closes a gap) and `endPanel` (one finished side board at the end of a run). A filler or end panel may be as narrow as 3 mm, CabDesign's minimum, and has no largest size. A filler's `depth_mm` is where its face stands out from the wall, never its board's thickness (`filler_thickness_mm` in the read); `designer_update_cabinet_dim` with key `fillerSetback` sets it back from the fronts (`filler_setback_mm`, 0 is flush), and its depth moves with it.
- Build each box in one `designer_add_cabinet` call: its size, `front` (doors, drawers, open, door-over-drawer or drawer-over-door), `drawer_count` for a drawer bank, and its shelves.
- A tall in sections from the catalog (a pantry with a microwave spot, a closet tower, a tall with drawers below and doors above) is one `designer_add_cabinet` call with `type` `tall` and `starter`, its dividers read from the shop's own standards; references/design-room.md (Change cabinets on a wall) says what each starter builds.
- A new box starts with the catalog's shelves unless the call says otherwise: a base (a drawer bank included) gets 1 adjustable shelf, an upper 2, and a tall 4 adjustable and 1 fixed. So pass `shelves_adjustable` and `shelves_fixed` in every `designer_add_cabinet` with the shelves the person chose, and 0 and 0 where they chose none.
- Left out, `door_count` follows the Designer's starting count for the width (one door on a narrower box, a pair on a wider one; the shop's own typed Door Max Width moves where the pair starts). It is only a starting count: `door_count` is 1 or 2, one door or a pair per opening (his FD1381 A); three or more doors come from splitting the box into openings. `door_count` 1 builds one door on any width, as asked, with no refusal and nothing to accept. A door can be any size.
- In a project started after 12/05/2026 no smallest door, drawer box, tilt-out tray, roll-out wall or partition split is forced: a part is cut as drawn (a 34 mm door on a 140 mm base is cut, and a partition at 0.1 is cut at 0.1), and only a part of 0 or less, or shelves closer together than a board is thick, is refused in words. `designer_get_parts` lists the small door. A project saved earlier keeps its old floors, and the row says so ("as this project was saved; cut as drawn it is ..."). Never state a smallest size yourself.
- A sink base is `sink_base` true on a base: it is built the way the catalog's sink base is, with a sink and faucet placed on it.
- An upper named over a tall cabinet is a top box: add it with `above_cabinet_id` naming the tall. It sits on the tall's top. Never hang an upper lower than the top of a tall it is over. An upper over a base ("an upper over the sink base") is also `above_cabinet_id`.
- A corner cabinet (`designer_add_corner_cabinet`) is anchored to the corner where its wall meets the wall before it, so it goes in before the other cabinets of the two runs it joins. A corner added after the bases moves the run on its own wall along by the corner's width, its uppers follow their bases, and the answer names each box that moved and by how much; it is refused only where a run on another wall reaches into the corner, and the refusal names that wall. It takes no size; set its sizes once it is there.
- A box that stands on the floor has to tip up into place: the diagonal of its height and depth stays under the ceiling height.
- A filler at a wall end is as tall as the run it closes: the top of the highest box at that end, a top box over it included, or the ceiling when the person says floor to ceiling.
- Refer to cabinets by their `displayName`, the name the person sees on screen. Never make up size codes.
- `summary.cabinets` counts real cabinets only. Fillers, end panels and freestanding appliances are counted under `summary.parts`.

## Islands

- `designer_add_island` takes no size. A new island is 1800 mm by 900 mm at angle 0, stands on the open floor nearest the middle of the room, and is named "Island 1", "Island 2" and so on. Set its size next with `designer_set_island_dim`. A plan has no limit on islands; the only limit is the size a saved design may hold, which refuses a save in plain words.
- `designer_set_island_dim` sets one size per call: `w_mm` (the width) or `d_mm` (the depth), any size above 0. Over 30000 mm the answer says the size in the person's unit and asks whether a unit slipped; say it as given.
- An island has a front side and a back side. The read lists each side's `ref`; pass that `ref` as `wall_id` to put a cabinet on that side. An upper or corner cabinet never goes on an island. On an island, cabinets sit in the order they were added, from one end, with no gap before the first.
- `designer_move_island` places the island's middle, measured from the room's starting corner (x to the right, y down the page, either may be negative). Everything on both sides moves with it, and no cabinet size changes. It goes wherever it is sent, even where too little room is left to walk, so say what you are doing and check the aisle with the person.
- `designer_rotate_island` sets the angle, 0 to 359 degrees, to a tenth of a degree. At 0 the width runs left to right on the floor plan and the front side faces down the page. Each 90 turns it a quarter clockwise as the plan is drawn, the way the island's Quarter turn button does. Everything on both sides turns with it.
- `designer_rename_island` takes a name of 1 to 80 characters. A name changes no size.
- `designer_delete_island` removes the island and every cabinet on both of its sides, and those cabinets leave the cut list with it.

## Shop advice versus the Designer's findings

A filler where a run meets a wall, so it can be scribed, is common shop practice. It is your advice, said as yours ("I would add a filler at the left end so the run can be scribed to the wall"), with the width the person or their settings give. It is not a problem the Designer found. The Designer's own findings are on its Problems list in CabDesign.

## A sketch waiting in CabDesign

When the read shows `sketchQuestions`, a sketch the person uploaded in CabDesign is waiting. Answer each question with `designer_answer_open_question` (its `question_id` exactly, and the one value that answers it), then `designer_accept_proposal` to turn the sketch into walls, or `designer_discard_sketch` when the person would rather start over.
