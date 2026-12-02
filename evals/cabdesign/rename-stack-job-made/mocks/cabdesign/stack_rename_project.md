---
expect:
  title: string
---
{"change_id": "8c1e5a93-2b6f-4d07-a4e8-1f9c3b7d5a20", "status": "applied", "written": true, "idempotency_key": "auto-8c1e5a93", "summary": "Claude Code: rename project", "steps": [{"n": 1, "tool": "stack_rename_project", "ok": true, "note": "Made: the StackDesign job Garage Systainer Wall is now named {{input.title}}."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: the StackDesign job Garage Systainer Wall is now named {{input.title}}. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.", "rows": [{"id": "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5", "title": "{{input.title}}", "tool": "stackdesign", "was": "Garage Systainer Wall", "updated_at": "2026-12-02T22:10:00Z"}]}
