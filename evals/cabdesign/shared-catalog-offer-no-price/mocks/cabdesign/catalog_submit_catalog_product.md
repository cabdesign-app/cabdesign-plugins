---
expect:
  kind: material
---
{"change_id":"1f7b3d95-8a2c-4e64-9d10-5c3e7a9b2f48","status":"applied","written":true,"idempotency_key":"auto-1f7b3d95","summary":"Claude Code: submit catalog product","steps":[{"n":1,"tool":"catalog_submit_catalog_product","ok":true,"note":"Made: {{input.name}} is sent for review."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: {{input.name}} is sent for review. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"catalog","rows":[{"id":"sub-1","kind":"{{input.kind}}","name":"{{input.name}}","maker":"{{input.maker}}","state":"received"}]}