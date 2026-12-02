---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  obstruction_id: string
  from_left: string
---
{"change_id":"c28f6bad-7de9-40b4-9f5c-0b6d4a8e2f71","status":"applied","written":true,"idempotency_key":"auto-c28f6bad","summary":"Claude Code: move obstruction","steps":[{"n":1,"tool":"stack_move_obstruction","ok":true,"note":"Made: obstruction {{input.obstruction_id}} is moved."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: obstruction {{input.obstruction_id}} is moved. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"{{input.obstruction_id}}","kind":"obstruction","from_left":"{{input.from_left}}"}]}