---
expect:
  item_id: string
---
{"change_id": "1d9c4b82-6e5a-4f37-8b10-7a2e3c9d5f64", "status": "applied", "written": true, "idempotency_key": "auto-1d9c4b82", "summary": "Claude Code: designer add buy list item", "steps": [{"n": 1, "tool": "designer_add_buy_list_item", "ok": true, "note": "Made: added {{input.qty}} of {{input.item_id}} to the buy list as a Non-Plan Item; designer_get_design_state lists it under extraItems."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: added {{input.qty}} of {{input.item_id}} to the buy list as a Non-Plan Item; designer_get_design_state lists it under extraItems. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back."}
