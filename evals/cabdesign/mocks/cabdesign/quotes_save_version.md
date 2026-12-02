---
expect:
  project_id: string
---
{"change_id":"4d7b1e60-9a3c-4f28-b5e1-0c6a2d8f9b37","status":"applied","written":true,"idempotency_key":"auto-4d7b1e60","summary":"Claude Code: save quote version","steps":[{"n":1,"tool":"quotes_save_version","ok":true,"note":"Saved the quote Q-1042 as version 3, a draft. Nothing was sent to anyone."}],"warnings":[],"undo":"cabdesign_undo_change with this change_id","says":"Made in CabDesign: the quote Q-1042 is saved as version 3, a draft. An open CabDesign page shows it now; cabdesign_undo_change with this change_id removes it while it is the newest and has not been marked sent.","surface":"quotes","rows":[{"id":"Q-1042","kind":"quote_version","label":"Q-1042","version":3,"state":"draft","saved_total_cents":2203000}]}
