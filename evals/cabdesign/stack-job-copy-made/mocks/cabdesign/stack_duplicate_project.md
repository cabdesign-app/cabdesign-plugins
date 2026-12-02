---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  title: string
---
{"change_id": "2f7c9a14-6e3b-4d81-a0c5-8b1e4d7f3a92", "status": "applied", "written": true, "idempotency_key": "auto-2f7c9a14", "summary": "Claude Code: duplicate project", "steps": [{"n": 1, "tool": "stack_duplicate_project", "ok": true, "note": "Made: copied the StackDesign job Garage Systainer Wall into a new job named {{input.title}}, with its walls, cabinets and Systainers."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: copied the StackDesign job Garage Systainer Wall into a new job named {{input.title}}, with its walls, cabinets and Systainers. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.", "rows": [{"id": "d7e2b4a9-3c1f-4a86-9b05-6e8f1c2d9a73", "title": "{{input.title}}", "tool": "stackdesign", "copied_from": "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5", "cabinets": 4, "updated_at": "2026-12-02T22:10:00Z"}]}
