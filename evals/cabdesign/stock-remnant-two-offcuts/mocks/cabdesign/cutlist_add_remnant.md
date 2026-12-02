---
expect:
  id: "9e3b7c1a-4d2f-4a6e-8b05-2c7f1d9a3e68"
  library_material_id: string
  length: string
  width: string
---
{"change_id":"8a1f4c27-5e3b-4d90-b6a2-1c7e9d0f3b58","status":"applied","written":true,"idempotency_key":"auto-8a1f4c27","summary":"Claude Code: add remnant","steps":[{"n":1,"tool":"cutlist_add_remnant","ok":true,"note":"Made: the offcut of {{input.library_material_id}} is in stock."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: the offcut of {{input.library_material_id}} is in stock. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.","surface":"cutlist","rows":[{"id":"stock-new","kind":"remnant","library_material_id":"{{input.library_material_id}}","length":"{{input.length}}","width":"{{input.width}}","qty":"{{input.qty}}"}]}