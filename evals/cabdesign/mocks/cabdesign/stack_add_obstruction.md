---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  kind: [door, window, outlet, bench, electrical_panel, wheel_well, keep_clear]
---
{"change_id":"b17e5a9c-6cd8-4fa3-8e4b-9a5c3f7d1e60","status":"applied","written":true,"idempotency_key":"auto-b17e5a9c","summary":"Claude Code: add obstruction","steps":[{"n":1,"tool":"stack_add_obstruction","ok":true,"note":"Made: an obstruction ({{input.kind}}) is added."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: an obstruction ({{input.kind}}) is added. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"obs-1","kind":"obstruction","obstruction_kind":"{{input.kind}}"}]}