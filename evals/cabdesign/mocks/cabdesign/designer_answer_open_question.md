---
expect:
  question_id: string
---
{"change_id": "7c1e5a93-2d8b-4b60-9f4a-6e0d3c8b1a57", "status": "applied", "written": true, "idempotency_key": "auto-7c1e5a93", "summary": "Claude Code: designer answer open question", "steps": [{"n": 1, "tool": "designer_answer_open_question", "ok": true, "note": "Made: answered the sketch question {{input.question_id}}."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: answered the sketch question {{input.question_id}}. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back."}
