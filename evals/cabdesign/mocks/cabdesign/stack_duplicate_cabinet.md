---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  cabinet_id: string
---
{"change_id":"7a1d4e82-3c6b-4e95-b0f7-2e9a5c1d8b46","status":"applied","written":true,"idempotency_key":"auto-7a1d4e82","summary":"Claude Code: duplicate cabinet","steps":[{"n":1,"tool":"stack_duplicate_cabinet","ok":true,"note":"Made: cabinet {{input.cabinet_id}} is copied."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: cabinet {{input.cabinet_id}} is copied. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"cab-copy","kind":"cabinet","copy_of":"{{input.cabinet_id}}"}]}