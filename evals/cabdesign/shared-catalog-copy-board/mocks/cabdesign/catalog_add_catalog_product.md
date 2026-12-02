---
expect:
  product_id: "8d3f1c27-5a9e-4b62-9f40-1e7c2a6d8b53"
  kind: material
---
{"change_id": "5e2a9c17-3d4b-4f86-a1e0-7b9c2d6f4a35", "status": "applied", "written": true, "idempotency_key": "auto-5e2a9c17", "summary": "Claude Code: add catalog product", "steps": [{"n": 1, "tool": "catalog_add_catalog_product", "ok": true, "note": "Made: copied Larchmont Panels LP-4471 Smoked Elm from the CabDesign catalog into the Materials library, with no price."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: copied Larchmont Panels LP-4471 Smoked Elm from the CabDesign catalog into the Materials library, with no price. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.", "answer": {"ok": true, "status": "added", "kind": "material", "product": "Larchmont Panels LP-4471 Smoked Elm", "in_library": true, "price": null}, "rows": [{"id": "mat-larchmont-lp4471", "name": "Larchmont Panels LP-4471 Smoked Elm", "type": "sheet", "thickness_mm": 18, "manufacturer": "Larchmont Panels", "cost_per_sheet": null, "updated_at": "2026-12-02T22:10:00Z"}]}
