---
expect:
  idempotency_key: string
---
{"change_id":"7d3f9a21-6c4e-4b58-a1d2-3e9f0b7c5a64","status":"applied","written":true,"idempotency_key":"{{input.idempotency_key}}","summary":"Claude Code: add a set of materials","steps":[{"n":1,"tool":"materials_add_batch","ok":true,"note":"Every row was added to the library as sent; each row's new id is in ids."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: the materials were added to the library. An open Materials page shows them now; cabdesign_undo_change with this change_id takes them back out.","surface":"materials","rows":{{input.materials}}}