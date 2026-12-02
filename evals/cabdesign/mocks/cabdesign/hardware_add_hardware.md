---
expect:
  name: string
---
{"change_id":"6f1b8d42-7a3c-4e95-b2d0-9c4e1a7f3b58","status":"applied","written":true,"idempotency_key":"auto-6f1b8d42","surface":"hardware","steps":[{"n":1,"ref":null,"tool":"hardware_add_hardware","ok":true,"note":"Added {{input.name}} to the Hardware Library.","ids":{"made":["hw-8"]}}],"rows":[{"id":"hw-8","name":"{{input.name}}","sku":"{{input.sku}}"}],"result":null,"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: add hardware. rows is the row as it was written; cabdesign_undo_change with this change_id puts it back."}
