---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  title: string
---
{"change_id": "5b3e8d27-1f6a-4c94-b2d0-7e9a3c5f1b68", "status": "applied", "written": true, "idempotency_key": "auto-5b3e8d27", "summary": "Claude Code: start a new project", "steps": [{"n": 1, "tool": "stack_new_project", "ok": true, "note": "Made: started a new StackDesign job named {{input.title}}, from the shop's defaults."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: started a new StackDesign job named {{input.title}}, from the shop's defaults. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.", "rows": [{"id": "e8f3c5b0-4d2a-4b97-8c16-7f9a2d3e0b84", "title": "{{input.title}}", "tool": "stackdesign", "updated_at": "2026-12-02T22:10:00Z"}]}
