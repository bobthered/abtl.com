# Component ownership

Import shared UI from `#lib/components`. This directory contains reusable components:
Logo, BentoItem, BentoMedia, ImageLightbox, LightboxImage, Marquee, StockTag, the retained site-wide FloatingTags
effect and settings, and topic artwork that can appear in both gallery previews and
topic pages (BentoPreview, StockTagColumns, ShippingGlobe, ProcessArtwork,
VariableDataPreview, WarehouseScene, WeatherTag).

The homepage owns SiteHero, Collection, Reach, Projects, PrintRegister and TagStudio under `src/routes/_components`. The gallery uses direct links to standalone pages. PrintRegister creates a browser preview of the four process inks from a transparent tag image. PrintLoupe is shared by Projects, TagStudio and ProductStudy. Place it alongside an object-cover photo with percentage-based object positioning in a positioned wrapper matching the displayed image. BentoSection, TagRain and TagMachine are retained experiments. StockTagColumns tests still use BentoSection to check the artwork in a tile.

Topic pages own their content and sample pickers. BentoTopicContent selects the capability or stock color content, and ContentLayout provides the shared introduction, chapter navigation and closing action. Shared stock colors and the topic registry live in `src/lib/data`.

SampleStories pairs a series of expandable examples with photographs. Use it on product pages where the reader is comparing options. Keep long-form guides open for reading and link directly to their chapters.

ProductStudy pairs a photo with its interactive preview. Give it a selection value when external settings should open the preview, or a photo snippet when the settings update the photo directly. The hidden preview stays mounted and inert so a visitor can switch views without losing their work. See the [image prompts](../data/product-studies.md) before replacing any photo used with an overlay.

Product illustration panels share the Div `illustration` theme variant for their neutral surface and radius. Apply `floatIllustration` from `#lib/attachments` to an inner artwork wrapper, keeping controls/captions stationary and existing rotation or canvas interactions on its children. The shared motion pauses during interaction, offscreen, in hidden tabs, and for reduced motion.
