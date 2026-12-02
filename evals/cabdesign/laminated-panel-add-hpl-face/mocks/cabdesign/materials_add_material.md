---
expect:
  name: string
---
{"change_id": "3e9a6c14-7b2d-4f85-a0c3-5d8e1f6b2a97", "status": "applied", "written": true, "idempotency_key": "auto-3e9a6c14", "summary": "Claude Code: add material", "steps": [{"n": 1, "tool": "materials_add_material", "ok": true, "note": "Made: added {{input.name}} to the library as a {{input.type}} row."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: added {{input.name}} to the library as a {{input.type}} row. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.", "rows": [{"id": "mat-formica-black-hpl", "name": "{{input.name}}", "type": "{{input.type}}", "thickness_mm": {{input.thickness_mm}}, "cost_per_sheet": {{input.cost_per_sheet}}, "manufacturer": "{{input.manufacturer}}", "nearest_rows": ["Wilsonart Designer White HPL"]}]}
