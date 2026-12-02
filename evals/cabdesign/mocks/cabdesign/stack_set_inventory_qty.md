---
expect:
  code: string
---
{"change_id":"5d2a7c41-9e3b-4f08-b6a1-2c8e0f4d7b19","status":"applied","written":true,"idempotency_key":"auto-5d2a7c41","summary":"Claude Code: set inventory qty","steps":[{"n":1,"tool":"stack_set_inventory_qty","ok":true,"note":"Made: {{input.code}} is set to {{input.qty}} owned."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: {{input.code}} is set to {{input.qty}} owned. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"{{input.code}}","kind":"inventory","qty":{{input.qty}}}]}