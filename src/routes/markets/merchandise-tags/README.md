# Merchandise Tags

Route-owned market page using ContentLayout for a title, color section, size section, and centered contact CTA. Body surfaces alternate surfaceAlternate then surface. Markets navigation lists Merchandise Tags alphabetically; the Markets root redirect is unchanged.

The owner confirmed the merchandise/marking/jewelry naming, scalloped shape, knotted string, all 21 stock colors, and numbered sizes #1 through #9. Exact length x width dimensions are stored in `_components/sizes.ts` using the owner's fractional inch values. Material, string length, prices, order quantities, and print specifications remain unspecified.

MerchandiseTag uses the shared clipped stock silhouette and reinforcement patch. The preview compares the nine lengths at a common 1:2 aspect ratio. The dimension labels retain the supplied inch measurements for each size. The source scalloped drawing remains available as a reference. AttachmentFastening positions the knotted string at the actual hole center.

The color picker reuses ColorSwatch and stockColors from the same library as Stock Colors, including all 21 names/tokens, native radios, round swatches, and contrast-aware checkmarks. A single selected color updates both preview tags. Numbered-size selection uses RadioChoice. The size panel stays fixed as the tag silhouette changes relative scale; the color preview keeps a constant size. CSS color transitions respect reduced motion and the root scrollReveal attachment handles entrances. The previews are blank stock concepts, so no unconfirmed print process or ink treatment is implied.

Route-local browser coverage checks all 21 actual fills, shared selection across previews, nine progressively larger 1:2 silhouettes with reinforcement patches without viewport resizing, native keyboard selection, knotted-string rendering, mobile/desktop light/dark layouts, and no-JavaScript defaults.
