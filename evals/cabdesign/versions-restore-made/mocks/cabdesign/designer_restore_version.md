---
expect:
  id: "6b0d2f4e-1c3a-4e8b-9f21-7a5c3d9e0b14"
  rev: 41
---
{"change_id": "5d8a2f61-3c7e-4b94-a1d0-8e6b9c4f2a73", "status": "applied", "written": true, "idempotency_key": "auto-5d8a2f61", "summary": "Claude Code: restore version", "steps": [{"n": 1, "tool": "designer_restore_version", "ok": true, "note": "Made: the saved version Before client changes (revision 41) is back in place. The project as it was is kept first as a safety copy, and its name and saved versions stay."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: the saved version Before client changes (revision 41) is back in place, and the project as it was is kept as a safety copy. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.", "surface": "designer", "rows": [{"id": "41", "kind": "version", "name": "Before client changes"}]}
