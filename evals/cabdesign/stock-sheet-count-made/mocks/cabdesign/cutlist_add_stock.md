---
expect:
  id: "9e3b7c1a-4d2f-4a6e-8b05-2c7f1d9a3e68"
  library_material_id: string
---
{"change_id": "3d8e1f52-7a4c-4b96-8e21-6f0a9c3b5d47", "status": "applied", "written": true, "idempotency_key": "auto-3d8e1f52", "summary": "Claude Code: add stock", "steps": [{"n": 1, "tool": "cutlist_add_stock", "ok": true, "note": "Made: added 3/4\" Maple Ply (96\" x 48\") to the Shop Sheet Stock, with none on hand yet."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: added 3/4\" Maple Ply (96\" x 48\") to the Shop Sheet Stock, with none on hand yet. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.", "answer": {"ok": true, "stock": {"stock_id": "stock-maple-ply", "material": "Maple Ply", "thickness": "3/4\"", "size": "96\" x 48\"", "qty": 0, "remnant": false, "from_library": true}}}
