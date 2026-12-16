# Fire Suppression

The first rebuilt market page uses `ContentLayout`, matching capabilities title spacing, alternating body surfaces, and the centered closing invitation. Market navigation now contains this page only; retired placeholder market paths return 404. The `/markets` server redirect preserves query strings. About application links point to the new market or appropriate existing product/capability pages.

`_components/products.ts` records the 14 owner-supplied product types: five tags, eight labels, and collars. The product explorer uses native RadioChoice controls with per-instance group names. All product names remain in server-rendered content; live previews require JavaScript.

ProductStudy shows reference photography for inspection tags, service labels and neck collars. The radio groups select field examples or a collar size and type color. FlipPreview switches between the two sides of the selected tag. Use the supplied data in products.ts for the controls. Confirm dimensions and artwork with the customer.
