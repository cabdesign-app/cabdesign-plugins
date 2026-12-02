---
expect:
  surface: [designer, cutlist, hardware, materials, shop, stack]
  summary: string
  idempotency_key: string
---
{"change_id":"e19a6c27-4b8f-4d02-9e3a-5c7b1f0d8a46","status":"applied","written":true,"idempotency_key":"{{input.idempotency_key}}","summary":"{{input.summary}}","steps":[{"n":1,"tool":"(each step as sent)","ok":true,"note":"Made as sent, in order; each step's new ids are in its ids."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign as one change: {{input.summary}}. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts the whole job back.","rows":[{"id":"{{input.idempotency_key}}","kind":"job","surface":"{{input.surface}}","summary":"{{input.summary}}"}]}