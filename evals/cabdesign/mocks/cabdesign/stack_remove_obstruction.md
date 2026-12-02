---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  obstruction_id: string
---
{"change_id":"d3907cbe-8efa-41c5-8a6d-1c7e5b9f3a82","status":"applied","written":true,"idempotency_key":"auto-d3907cbe","summary":"Claude Code: remove obstruction","steps":[{"n":1,"tool":"stack_remove_obstruction","ok":true,"note":"Made: obstruction {{input.obstruction_id}} is removed."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: obstruction {{input.obstruction_id}} is removed. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"{{input.obstruction_id}}","kind":"obstruction","removed":true}]}