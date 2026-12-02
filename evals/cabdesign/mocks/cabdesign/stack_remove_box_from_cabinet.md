---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  cabinet_id: string
  code: string
---
{"change_id":"4c7e2a19-5b3d-4f80-9a6e-1d2c8b7f3e05","status":"applied","written":true,"idempotency_key":"auto-4c7e2a19","summary":"Claude Code: remove box from cabinet","steps":[{"n":1,"tool":"stack_remove_box_from_cabinet","ok":true,"note":"Made: box {{input.code}} is out of cabinet {{input.cabinet_id}}."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: box {{input.code}} is out of cabinet {{input.cabinet_id}}. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"{{input.cabinet_id}}","kind":"cabinet","box_removed":"{{input.code}}"}]}