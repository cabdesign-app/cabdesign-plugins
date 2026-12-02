---
expect:
  title: string
---
{"change_id":"8c1e5a93-2b6f-4d07-a4e8-1f9c3b7d5a20","status":"applied","written":true,"idempotency_key":"auto-8c1e5a93","summary":"Claude Code: rename project","steps":[{"n":1,"tool":"stack_rename_project","ok":true,"note":"Made: the job is now named {{input.title}}."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: the job is now named {{input.title}}. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"job","kind":"job","title":"{{input.title}}"}]}