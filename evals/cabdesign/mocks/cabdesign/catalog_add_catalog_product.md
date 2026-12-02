---
expect:
  kind: [material, hardware]
---
{"change_id":"5b1d8e37-2a6f-4c90-8e13-9f4a7c2d0b61","status":"applied","written":true,"idempotency_key":"auto-5b1d8e37","summary":"Claude Code: add catalog product","steps":[{"n":1,"tool":"catalog_add_catalog_product","ok":true,"note":"Made: {{input.kind}} {{input.product_id}} is in the shop's library."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: {{input.kind}} {{input.product_id}} is in the shop's library. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"catalog","rows":[{"id":"{{input.product_id}}","kind":"{{input.kind}}","version_no":{{input.version_no}}}]}