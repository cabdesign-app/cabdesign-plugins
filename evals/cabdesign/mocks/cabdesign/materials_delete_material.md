---
expect:
  material_id: string
---
{"change_id":"4f2b9c61-8d3e-4a57-b1c0-6e9a2d5f7b38","status":"applied","written":true,"idempotency_key":"auto-4f2b9c61","summary":"Claude Code: delete material","steps":[{"n":1,"tool":"materials_delete_material","ok":true,"note":"Made: material {{input.material_id}} is deleted from the library."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: material {{input.material_id}} is deleted from the library. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"materials","rows":[{"id":"{{input.material_id}}","kind":"material","deleted":true}]}