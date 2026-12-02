---
expect:
  material_id: string
---
{"change_id":"c6e1a94b-5f27-4d83-a2b9-0d4e8f1c7a36","status":"applied","written":true,"idempotency_key":"auto-c6e1a94b","summary":"Claude Code: delete material look","steps":[{"n":1,"tool":"materials_delete_material_look","ok":true,"note":"Made: the look of material {{input.material_id}} is cleared."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: the look of material {{input.material_id}} is cleared. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"materials","rows":[{"id":"{{input.material_id}}","kind":"material","look_cleared":"{{input.side}}"}]}