# Site theme review

Use the fixed **Compare themes** button at the bottom right of any page. Its dialog switches the whole site between **A - Current ABTL theme** and **B - White and blue** through Sveltewind's theme API. B uses a single blue palette, white surfaces, stronger headings, and blue artwork; photos retain their colors. Light/dark appearance follows the existing preference. Closing the dialog preserves the choice; Escape returns focus to the trigger.

Share explicit presentations with `/?siteTheme=current` or `/?siteTheme=monochrome` (the parameter works on any route). Valid parameters override saved choices. The selection persists across routes and reloads in local storage when allowed. With blocked storage, the current session remains usable; with JavaScript disabled, the existing A theme remains visible. The former `heroColor` and `heroVisual` experiments are retired.

The alternate component theme lives in `src/lib/themes/monochrome.ts`; `applySiteTheme` in `src/lib/theme.ts` swaps the complete Sveltewind theme and applies its Tailwind palette utilities to the document. The palette also covers inline utility colors, SVG stock examples, and canvas artwork. Blue previews are a presentation experiment, not physical stock or ink samples. Review both themes on desktop/mobile, in light/dark appearance, and on the same tasks and routes. Collect the exact URL alongside preference and task-completion feedback.

The requested reference, pancakestack.dev, could not be reached during implementation. B follows the supplied white-and-blue description rather than a verified reproduction of that site.

This is a manual comparison strategy, not a randomized conversion experiment. No exposure or conversion events are collected. Before a production experiment, define a success metric, consent-aware analytics, random assignment, and an evaluation window.

Product photography and the facility replacement remain outstanding. Confirm physical stock weights, FlexDura/Durable specifications, patch colors and material compatibility, ribbon compatibility, and any XL purple collar offering before publishing specifications. Healthcare copy describes applications to discuss, not certified medical or sterilization performance. The corporate customer application remains a future integration; the short inquiry form remains in use. News remains explicitly labeled preview content.
