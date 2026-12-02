---
expect:
  name: string
---
{"change_id":"2b9f6e05-3d1a-4c78-9e42-6a0c8d5b1f93","status":"applied","written":true,"idempotency_key":"auto-2b9f6e05","summary":"Claude Code: add cabinet group","steps":[{"n":1,"tool":"designer_add_cabinet_group","ok":true,"note":"Made: the cabinet group {{input.name}}.","ids":{"group_id":"grp-island"}}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: add cabinet group. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back."}
