---
expect:
  name: string
---
{"change_id":"5d2a8f14-6c3b-4e97-a1d0-8b7e2c9f4a61","status":"applied","written":true,"idempotency_key":"auto-5d2a8f14","summary":"Claude Code: rename project","steps":[{"n":1,"tool":"designer_rename_project","ok":true,"note":"Made: the project is now named {{input.name}}."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: rename project. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","design":{"id":"6b0d2f4e-1c3a-4e8b-9f21-7a5c3d9e0b14","title":"{{input.name}}","doc_version":15},"project_id":"p1","result":{"projectName":"{{input.name}}"}}
