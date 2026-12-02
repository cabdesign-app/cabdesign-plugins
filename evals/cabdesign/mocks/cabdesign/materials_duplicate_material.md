---
expect:
  material_id: string
---
{"change_id":"a83d5e17-2c4f-4b96-9e01-7f6b3c8d2a45","status":"applied","written":true,"idempotency_key":"auto-a83d5e17","summary":"Claude Code: duplicate material","steps":[{"n":1,"tool":"materials_duplicate_material","ok":true,"note":"Made: material {{input.material_id}} is copied."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: material {{input.material_id}} is copied. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"materials","rows":[{"id":"mat-copy","kind":"material","copy_of":"{{input.material_id}}"}]}