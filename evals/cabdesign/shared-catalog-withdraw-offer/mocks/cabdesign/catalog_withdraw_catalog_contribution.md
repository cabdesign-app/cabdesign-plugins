---
expect:
  submission_id: "4c2f9a7e-1b3d-4e5f-8a90-6d7c1e2b3f45"
---
{"change_id":"3b9e6c28-5f1a-4d73-8e40-2a6c9d1f7b35","status":"applied","written":true,"idempotency_key":"auto-3b9e6c28","summary":"Claude Code: withdraw catalog contribution","steps":[{"n":1,"tool":"catalog_withdraw_catalog_contribution","ok":true,"note":"Made: the offer {{input.submission_id}} is withdrawn."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: the offer {{input.submission_id}} is withdrawn. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"catalog","rows":[{"id":"{{input.submission_id}}","kind":"offer","state":"withdrawn"}]}