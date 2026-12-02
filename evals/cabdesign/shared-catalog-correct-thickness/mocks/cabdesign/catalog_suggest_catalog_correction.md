---
expect:
  kind: material
  maker_code: "LP-4471"
---
{"change_id":"6d8a2f41-9c5e-4b37-a2f0-3e1b7d4c9a58","status":"applied","written":true,"idempotency_key":"auto-6d8a2f41","summary":"Claude Code: suggest catalog correction","steps":[{"n":1,"tool":"catalog_suggest_catalog_correction","ok":true,"note":"Made: the correction for {{input.name}} is sent for review."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: the correction for {{input.name}} is sent for review. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"catalog","rows":[{"id":"sub-1","kind":"{{input.kind}}","name":"{{input.name}}","maker":"{{input.maker}}","state":"received"}]}