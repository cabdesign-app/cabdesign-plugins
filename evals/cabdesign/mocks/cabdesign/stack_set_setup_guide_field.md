---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  field_id: string
  value: string
---
{"change_id":"e4a18dcf-9f0b-42d6-9b7e-2d8f6cab4b93","status":"applied","written":true,"idempotency_key":"auto-e4a18dcf","summary":"Claude Code: set setup guide field","steps":[{"n":1,"tool":"stack_set_setup_guide_field","ok":true,"note":"Made: setup guide field {{input.field_id}} is {{input.value}}."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: setup guide field {{input.field_id}} is {{input.value}}. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"{{input.field_id}}","kind":"setup_guide_field","value":"{{input.value}}"}]}