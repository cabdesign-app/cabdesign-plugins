---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  name: string
---
{"change_id":"8e4b2d69-3fa5-4c70-9b1e-6d2f0c4a8b37","status":"applied","written":true,"idempotency_key":"auto-8e4b2d69","summary":"Claude Code: rename wall","steps":[{"n":1,"tool":"stack_rename_wall","ok":true,"note":"Made: the wall is now named {{input.name}}."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: the wall is now named {{input.name}}. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"wall","kind":"wall","name":"{{input.name}}"}]}