# Component ownership

Import shared UI from `#lib/components`. This directory contains reusable components:
Logo, MarketLayout, BentoItem, BentoMedia, ImageLightbox, LightboxImage, Marquee, StockTag, the retained site-wide FloatingTags
effect and settings, EditorialPhoto, ProductStudy, ShippingGlobe and WarehouseScene.

The Work page owns SiteHero, Collection, Reach, Projects, PrintRegister and TagStudio under `src/routes/work/_components`. The gallery uses direct links to standalone pages. PrintRegister creates a browser preview of the four process inks from a transparent tag image. PrintLoupe is shared by Projects, TagStudio and ProductStudy. Place it alongside an object-cover photo with percentage-based object positioning in a positioned wrapper matching the displayed image. BentoSection, TagRain and TagMachine are retained experiments. StockTagColumns tests still use BentoSection to check the artwork in a tile.

Topic pages own their content and sample pickers. BentoTopicContent selects the capability or stock color content, and ContentLayout provides the shared introduction, chapter navigation and closing action. Shared stock colors and the topic registry live in `src/lib/data`.

SampleStories pairs a series of expandable examples with photographs. Use it on product pages where the reader is comparing options. Keep long-form guides open for reading and link directly to their chapters.

Use `PosterType` inside semantic headings for the red or blue display face and hatched shadow. Keep controls and body text in the regular reading face.

Use `EditorialPhoto` for full-color photos with a fine halftone screen. The root layout shares a seeded palette through Svelte context. Each photo registers itself, so callers don’t need to pass grid positions. Initial choices avoid similar recent colors. After layout, one ResizeObserver checks horizontal and vertical neighbors, keeping existing tints unless they clash. The palette uses OKLab distances and stock color families. If no color meets the separation threshold, it chooses the most distinct available tint. Copies of the same image share a color. Keep the coordinates in `EditorialPhoto/photoPalette.ts` in sync with stock color changes in `src/routes/layout.css`. Pass `color="blue-dark"` to specify a tint. White and gray fall back to a random tint. Hover or focus removes the dots. The image stays in full color throughout. Add `group/photo` to a surrounding link or button to extend the effect to the entire control on hover or keyboard focus. Set `isRevealed` while editing a preview.

ProductStudy combines EditorialPhoto with a print loupe. Supply the photo, alt text and optional stock color. Its optional children render below the photograph and announce changes to the selection. Keep swatches, machine-readable codes and enlarged originals legible. See the [image prompts](../data/product-studies.md).
