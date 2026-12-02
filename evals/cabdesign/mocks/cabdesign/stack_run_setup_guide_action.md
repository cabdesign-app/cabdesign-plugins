---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  action: string
---
{"change_id":"f5b29ed0-a01c-43e7-8c8f-3e9a7dbc5ca4","status":"applied","written":true,"idempotency_key":"auto-f5b29ed0","summary":"Claude Code: run setup guide action","steps":[{"n":1,"tool":"stack_run_setup_guide_action","ok":true,"note":"Made: the setup guide action {{input.action}} is done."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: the setup guide action {{input.action}} is done. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"setup-guide","kind":"setup_guide","action":"{{input.action}}"}]}