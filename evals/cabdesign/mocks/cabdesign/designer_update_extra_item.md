---
expect:
  item_id: string
---
{"change_id": "8a3f6d25-1b7e-4c90-a4d8-2e5b9c0f7a61", "status": "applied", "written": true, "idempotency_key": "auto-8a3f6d25", "summary": "Claude Code: designer update extra item", "steps": [{"n": 1, "tool": "designer_update_extra_item", "ok": true, "note": "Made: changed the extra item {{input.item_id}}."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: changed the extra item {{input.item_id}}. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back."}
