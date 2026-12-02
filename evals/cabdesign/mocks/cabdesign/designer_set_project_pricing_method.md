---
expect:
  table_id: string
---
{"change_id": "9b4d2e68-5a1c-4d73-8e0f-3c7a6b1d9e25", "status": "applied", "written": true, "idempotency_key": "auto-9b4d2e68", "summary": "Claude Code: designer set project pricing method", "steps": [{"n": 1, "tool": "designer_set_project_pricing_method", "ok": true, "note": "Made: Kitchen Remodel is priced by the pricing table {{input.table_id}}."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: Kitchen Remodel is priced by the pricing table {{input.table_id}}. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back."}
