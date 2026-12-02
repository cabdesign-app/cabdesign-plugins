---
expect:
  quote_id: string
  state: [sent, accepted, declined]
---
{"change_id": "2d8b5f31-7a4c-4e90-b6d2-1c9a3e0f7b58", "status": "applied", "written": true, "idempotency_key": "auto-2d8b5f31", "summary": "Claude Code: quotes mark quote", "steps": [{"n": 1, "tool": "quotes_mark_quote", "ok": true, "note": "Made: Q-1042 v2 is marked {{input.state}}. Nothing was sent to the customer."}], "warnings": [], "undo": "none: a quote state only moves forward", "says": "Made in CabDesign: Q-1042 v2 is marked {{input.state}}. Nothing was sent to the customer. A quote state only moves forward, so this has no Undo.","surface":"quotes","rows":[{"id":"{{input.quote_id}}","kind":"quote","state":"{{input.state}}"}]}