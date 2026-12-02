---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  name: string
---
{"change_id":"7d3a1c58-2e94-4b6f-8a0d-5c1e9b3f7a26","status":"applied","written":true,"idempotency_key":"auto-7d3a1c58","summary":"Claude Code: add wall","steps":[{"n":1,"tool":"stack_add_wall","ok":true,"note":"Made: the wall {{input.name}} is added."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: the wall {{input.name}} is added. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"wall-new","kind":"wall","name":"{{input.name}}"}]}