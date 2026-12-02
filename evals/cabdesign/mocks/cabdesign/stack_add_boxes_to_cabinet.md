---
expect:
  id: "c41e7a92-58d0-4b6f-a3e2-0f9b81d4c6a5"
  cabinet_id: string
---
{"change_id":"9e3c5a71-2d8f-4b06-8c4e-5f7a1b2d0c93","status":"applied","written":true,"idempotency_key":"auto-9e3c5a71","summary":"Claude Code: add boxes to cabinet","steps":[{"n":1,"tool":"stack_add_boxes_to_cabinet","ok":true,"note":"Made: boxes are added to cabinet {{input.cabinet_id}}."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: boxes are added to cabinet {{input.cabinet_id}}. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"stack","rows":[{"id":"{{input.cabinet_id}}","kind":"cabinet","boxes_added":{{input.boxes}}}]}