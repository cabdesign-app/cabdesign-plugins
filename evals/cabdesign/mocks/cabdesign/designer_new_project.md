---
expect:
  name: string
---
{"change_id":"3f8b2c61-7d4e-4a19-b0c5-9e6a1d2f7c38","status":"applied","written":true,"idempotency_key":"auto-3f8b2c61","summary":"Claude Code: new project","steps":[{"n":1,"tool":"designer_new_project","ok":true,"note":"Started the project {{input.name}} from the shop's standards and opened it; the project that was open is saved.","ids":{"project_id":"p2"}}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: new project. result is the new project as it stands now; cabdesign_undo_change with this change_id puts it back.","design":{"id":"6b0d2f4e-1c3a-4e8b-9f21-7a5c3d9e0b14","title":"Kitchen Remodel","doc_version":15},"project_id":"p2","result":{"projectName":"{{input.name}}","walls":[],"cabinets":[],"islands":[]}}
