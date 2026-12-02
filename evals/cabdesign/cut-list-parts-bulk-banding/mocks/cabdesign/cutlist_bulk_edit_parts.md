---
expect:
  id: "9a3c5e71-2f4b-4d8a-b6c0-1e7d9f2a4b38"
---
{"change_id":"6d0b9f24-3e8a-4c71-b5a2-8f1c4e7d0a93","status":"applied","written":true,"idempotency_key":"auto-6d0b9f24","summary":"Claude Code: bulk edit parts","steps":[{"n":1,"tool":"cutlist_bulk_edit_parts","ok":true,"note":"Made: the parts are changed."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: the parts are changed. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"cutlist","rows":[{"id":"parts","kind":"parts","part_ids":{{input.part_ids}},"grain":"{{input.grain}}"}]}