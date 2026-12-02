---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  band: [lower, upper]
---
{"change_id":"5b2e9d46-7f1c-4a38-9d0b-3c6e8a4f1b27","status":"applied","written":true,"idempotency_key":"auto-5b2e9d46","summary":"Claude Code: add cabinet","steps":[{"n":1,"tool":"stack_add_cabinet","ok":true,"note":"Made: a cabinet is added to the job."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: a cabinet is added to the job. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"cab-new","kind":"cabinet","label":"{{input.label}}","band":"{{input.band}}"}]}