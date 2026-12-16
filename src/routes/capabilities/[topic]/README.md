# Topic pages

The navigation and homepage use regular links. Each capability has a standalone page under `/capabilities`. The color studio lives at `/resources/stock-colors`.

The registry in `src/lib/data/topics.ts` supplies titles and descriptions. Each topic owns its chapter links and interactive examples. Keep the chapter identifiers aligned with the underlying sections or headings so links work without JavaScript. The stock sample picker and image lightboxes open in dialogs.

The former `/about/[topic]` and `/tags/[topic]` URLs permanently redirect to their canonical `/capabilities/[topic]` pages, preserving query parameters. The `colors` and `printing` aliases resolve to `stock-colors` and `variable-data` respectively in both namespaces.

The former capability guide URLs `/capabilities/printing` and `/capabilities/fulfillment` redirect to `full-color-printing` and `warehousing`. The old `/about/printing` and `/tags/printing` aliases retain their original `variable-data` destination.
