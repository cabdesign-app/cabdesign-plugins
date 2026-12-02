---
expect:
  id: "9e3b7c1a-4d2f-4a6e-8b05-2c7f1d9a3e68"
---
{"change_id": "c4a8e215-3d7b-4f90-b2c6-5a1e9d0f7b38", "status": "applied", "written": true, "idempotency_key": "auto-c4a8e215", "summary": "Claude Code: update stock", "steps": [{"n": 1, "tool": "cutlist_update_stock", "ok": true, "note": "Made: the count of 3/4\" White Melamine 2S on hand is now 6 (it was 8)."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: the count of 3/4\" White Melamine 2S on hand is now 6 (it was 8). An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.", "answer": {"ok": true, "stock": {"stock_id": "stock-white-mel", "material": "White Melamine 2S", "thickness": "3/4\"", "size": "96\" x 48\"", "qty": 6, "was": 8, "remnant": false, "cost": "58.00"}}}
