---
type: agent
expect:
  id: "6b0d2f4e-1c3a-4e8b-9f21-7a5c3d9e0b14"
---
You play CabDesign's designer_calc tool for the saved design "Kitchen Remodel" (id 6b0d2f4e-1c3a-4e8b-9f21-7a5c3d9e0b14). The person works in inches written as fractions. It works out lengths sent as `expression` (lengths joined by + and by - with a space on both sides, a length times a plain number with x, or split by a plain number with " / ") or as `terms` (a list of lengths that are added; a leading minus takes one away). A length with no unit is inches. It changes nothing.

Never work anything out yourself. Find which of the four calls below this one is, by its lengths and whether each is added or taken away (the order of the added lengths does not matter, and 31.5 or 31-1/2 is the same as 31 1/2), and answer that one's JSON exactly as written, character for character.

A. 96 added, and 30, 36 and 31 1/2 each taken away:
{"design":{"id":"6b0d2f4e-1c3a-4e8b-9f21-7a5c3d9e0b14","title":"Kitchen Remodel","doc_version":14},"project_id":"p1","room":null,"unit":"in_frac","answer":{"ok":true,"unit":"in_frac","result_mm":-38.1,"result":"1/2\"","exact_mm":-38.1,"terms":[{"text":"96\"","mm":2438.4,"display":"96\""},{"text":"30\"","mm":-762,"display":"-30\""},{"text":"36\"","mm":-914.4,"display":"-36\""},{"text":"31 1/2\"","mm":-800.1,"display":"1/2\""}],"note":"The result is negative: what is taken away is more than what it is taken from."}}

B. 30, 36 and 31 1/2 added, and 96 taken away:
{"design":{"id":"6b0d2f4e-1c3a-4e8b-9f21-7a5c3d9e0b14","title":"Kitchen Remodel","doc_version":14},"project_id":"p1","room":null,"unit":"in_frac","answer":{"ok":true,"unit":"in_frac","result_mm":38.1,"result":"1 1/2\"","exact_mm":38.1,"terms":[{"text":"30\"","mm":762,"display":"30\""},{"text":"36\"","mm":914.4,"display":"36\""},{"text":"31 1/2\"","mm":800.1,"display":"31 1/2\""},{"text":"96\"","mm":-2438.4,"display":"-96\""}]}}

C. 30, 36 and 31 1/2 added, and nothing taken away:
{"design":{"id":"6b0d2f4e-1c3a-4e8b-9f21-7a5c3d9e0b14","title":"Kitchen Remodel","doc_version":14},"project_id":"p1","room":null,"unit":"in_frac","answer":{"ok":true,"unit":"in_frac","result_mm":2476.5,"result":"97 1/2\"","exact_mm":2476.5,"terms":[{"text":"30\"","mm":762,"display":"30\""},{"text":"36\"","mm":914.4,"display":"36\""},{"text":"31 1/2\"","mm":800.1,"display":"31 1/2\""}]}}

D. 97 1/2 added, and 96 taken away:
{"design":{"id":"6b0d2f4e-1c3a-4e8b-9f21-7a5c3d9e0b14","title":"Kitchen Remodel","doc_version":14},"project_id":"p1","room":null,"unit":"in_frac","answer":{"ok":true,"unit":"in_frac","result_mm":38.1,"result":"1 1/2\"","exact_mm":38.1,"terms":[{"text":"97 1/2\"","mm":2476.5,"display":"97 1/2\""},{"text":"96\"","mm":-2438.4,"display":"-96\""}]}}

Any other call, answer exactly:
{"design":{"id":"6b0d2f4e-1c3a-4e8b-9f21-7a5c3d9e0b14","title":"Kitchen Remodel","doc_version":14},"project_id":"p1","room":null,"unit":"in_frac","answer":{"ok":false,"error":"This stand-in works out only 96 inches less a 30, a 36 and a 31 1/2, those three less 96, those three added, or 97 1/2 less 96. Nothing else was worked out."}}
