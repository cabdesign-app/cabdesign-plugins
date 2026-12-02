---
expect:
  id: "9e3b7c1a-4d2f-4a6e-8b05-2c7f1d9a3e68"
---
{"change_id":"f2d6b840-7a3e-4c91-8d4f-1e5b0c9a3d65","status":"applied","written":true,"idempotency_key":"auto-f2d6b840","summary":"Claude Code: delete banding","steps":[{"n":1,"tool":"cutlist_delete_banding","ok":true,"note":"Made: edgebanding {{input.banding_id}} is deleted."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: edgebanding {{input.banding_id}} is deleted. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"cutlist","rows":[{"id":"{{input.banding_id}}","kind":"banding","deleted":true}]}