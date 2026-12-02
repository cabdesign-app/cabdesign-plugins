---
expect:
  name: string
---
{"change_id":"7e4c1b38-9a2d-4f65-b8e3-2c6f0a9d1e57","status":"applied","written":true,"idempotency_key":"auto-7e4c1b38","summary":"Claude Code: save version","steps":[{"n":1,"tool":"designer_save_version","ok":true,"note":"Made: saved as the version {{input.name}}; Version history in the project menu lists it."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: save version. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"designer","rows":[{"id":"ver-1","kind":"version","name":"{{input.name}}"}]}