---
expect:
  material_id: string
---
{"change_id": "a83d5e17-2c4f-4b96-9e01-7f6b3c8d2a45", "status": "applied", "written": true, "idempotency_key": "auto-a83d5e17", "summary": "Claude Code: duplicate material", "steps": [{"n": 1, "tool": "materials_duplicate_material", "ok": true, "note": "Made: a copy of 3/4\" Maple Ply, named 3/4\" Maple Ply (copy), with the same sizes and price as the original."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: a copy of 3/4\" Maple Ply, named 3/4\" Maple Ply (copy), with the same sizes and price as the original. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.", "rows": [{"id": "mat-maple-ply-copy", "name": "3/4\" Maple Ply (copy)", "type": "sheet", "thickness_mm": 19.05, "copied_from": "mat-maple-ply", "updated_at": "2026-12-02T22:10:00Z"}]}
