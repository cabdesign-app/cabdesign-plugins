---
expect:
  json_text: string
---
{"change_id":"5b8e2c47-3d9a-4f16-b7e5-1a0c6f4d8e29","status":"applied","written":true,"idempotency_key":"auto-5b8e2c47","summary":"Claude Code: add materials from json","steps":[{"n":1,"tool":"materials_add_materials_from_json","ok":true,"note":"Made: the materials in the JSON are in the library."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: the materials in the JSON are in the library. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"materials","rows":[{"id":"mat-import","kind":"materials","from":"json_text"}]}