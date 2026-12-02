---
expect:
  name: string
---
{"change_id":"5d2a8f14-6c3b-4e97-a1d0-8b7e2c9f4a61","status":"applied","written":true,"idempotency_key":"auto-5d2a8f14","summary":"Claude Code: rename project","steps":[{"n":1,"tool":"designer_rename_project","ok":true,"note":"Made: the project is now named {{input.name}}."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: rename project. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back."}
