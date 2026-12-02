---
expect:
  description: string
---
{"change_id": "5e8a2c71-3d4b-4a96-b0f2-9c7d1e6a3b48", "status": "applied", "written": true, "idempotency_key": "auto-5e8a2c71", "summary": "Claude Code: designer add extra item", "steps": [{"n": 1, "tool": "designer_add_extra_item", "ok": true, "note": "Made: added the extra item {{input.description}}, quantity 1, as a Non-Plan Item on the Bill of Materials."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: added the extra item {{input.description}}, quantity 1, as a Non-Plan Item on the Bill of Materials. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back."}
