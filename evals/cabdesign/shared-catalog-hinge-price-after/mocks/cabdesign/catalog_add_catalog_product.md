---
expect:
  product_id: "2a7e4c91-6b3d-4f58-8e20-9c1d5f7a3b64"
  kind: hardware
---
{"change_id": "9c4e1a73-2f6d-4b58-b3a9-0e7d5c1f8a26", "status": "applied", "written": true, "idempotency_key": "auto-9c4e1a73", "summary": "Claude Code: add catalog product", "steps": [{"n": 1, "tool": "catalog_add_catalog_product", "ok": true, "note": "Made: copied the Hollis SoftStop 110 Hinge, full overlay (maker code HS-110-FO) from the CabDesign catalog into your Hardware Library. The copy has no price: set yours on it."}], "warnings": [], "undo": "cabdesign_undo_change with this change_id", "says": "Made in CabDesign: copied the Hollis SoftStop 110 Hinge, full overlay (maker code HS-110-FO) from the CabDesign catalog into your Hardware Library. The copy has no price: set yours on it. An open CabDesign page shows it now; cabdesign_undo_change with this change_id puts it back.", "answer": {"ok": true, "status": "added", "kind": "hardware", "in_library": true, "price": null}, "rows": [{"id": "hw-own-hollis-hs110fo", "name": "Hollis SoftStop 110 Hinge, full overlay", "hardware_type": "hinge", "manufacturer": "Hollis", "sku": "HS-110-FO", "unit_price": null, "is_built_in": false}]}
