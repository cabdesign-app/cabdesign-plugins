---
expect:
  material_id: string
---
{"change_id": "6b2e9d41-8c3a-4f57-a0d6-1e7c5b9a3f28", "status": "applied", "written": true, "idempotency_key": "{{input.idempotency_key}}", "summary": "Claude Code: update a material", "steps": [{"n": 1, "tool": "materials_update_material", "ok": true, "note": "Made: 3/4\" Maple Ply thickness 19.05 mm to 18 mm."}], "rows": [{"id": "mat-maple-ply", "name": "3/4\" Maple Ply", "type": "sheet", "thickness_mm": 18, "updated_at": "2026-12-02T21:55:00Z"}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: the 3/4\" Maple Ply is now 18 mm thick. An open Materials page shows it now; cabdesign_undo_change with this change_id puts it back."}
