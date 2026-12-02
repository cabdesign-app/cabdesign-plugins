---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  cabinet_id: string
  label: string
---
{"change_id":"2f8b6c03-9e4a-4d17-a5c2-7b1e0d3f9a68","status":"applied","written":true,"idempotency_key":"auto-2f8b6c03","summary":"Claude Code: rename cabinet","steps":[{"n":1,"tool":"stack_rename_cabinet","ok":true,"note":"Made: cabinet {{input.cabinet_id}} is now labeled {{input.label}}."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: cabinet {{input.cabinet_id}} is now labeled {{input.label}}. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"{{input.cabinet_id}}","kind":"cabinet","label":"{{input.label}}"}]}