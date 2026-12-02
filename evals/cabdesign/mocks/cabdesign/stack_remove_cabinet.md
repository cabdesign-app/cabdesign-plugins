---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  cabinet_id: string
---
{"change_id":"6c9a2e15-8b4d-4f73-a1e6-0d5b3c7f2a84","status":"applied","written":true,"idempotency_key":"auto-6c9a2e15","summary":"Claude Code: remove cabinet","steps":[{"n":1,"tool":"stack_remove_cabinet","ok":true,"note":"Made: cabinet {{input.cabinet_id}} is removed."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: cabinet {{input.cabinet_id}} is removed. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"{{input.cabinet_id}}","kind":"cabinet","removed":true}]}