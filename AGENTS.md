# Project instructions

## Svelte script formatting

Apply these conventions when creating or editing any `.svelte` file, including component, route, and layout files. Apply them to both instance and module scripts where applicable.

- Use TypeScript for new script blocks: `<script lang="ts">`.
- Organize script contents in the following order, with these comments immediately before each non-empty section:
  1. `// Imports`
  2. `// Types`
  3. `// consts`
  4. `// helpers`
  5. `// $props()`
  6. `// $state`
  7. `// $derived`
  8. `// $effects`
- Omit empty sections and their comments. Separate sections with a blank line.
- Place imports first, followed by TypeScript type aliases and interfaces, constant declarations, helper functions, the destructured `$props()` declaration, `$state` declarations, `$derived` / `$derived.by` declarations, and `$effect` / `$effect.pre` calls.
- Within each section, sort declarations alphabetically by their local variable, type, or function name. Sort named import specifiers by their local binding names and import declarations by their first local binding name. Sort destructured props by their local variable names.
- Preserve order when required by dependencies, initialization, side effects, or other runtime behavior. Correctness takes precedence over alphabetical sorting and section ordering. Add a brief comment when a necessary exception is not obvious.
- Keep side-effect-only imports in their required execution order. Effects without declared variable names should remain in a logical order that preserves behavior; do not invent variable names solely to sort them.
- Put every component-level variable initialized with `$state` or `$state.raw` in the `// $state` section, sorted alphabetically by variable name. Never group these declarations under `// consts`, even if declared with `const`.
- Keep other declarations not explicitly covered by these sections in a suitable location based on their dependencies. Do not change `let` to `const` or alter reactive behavior to satisfy formatting.
- Follow the project's formatter for indentation and spacing.

## Svelte markup formatting

- Use the shared Prettier Svelte configuration (`htmlWhitespaceSensitivity: 'ignore'`) for all component, route, and layout markup.
- Keep a single-line opening tag's `>` on that line. If the opening tag or its content spans multiple lines, start the content on the following line and keep the closing tag intact on its own line. Never split a closing tag's `>` onto another line.
- Indent nested markup consistently and run the project formatter after edits. Preserve intentional inline text spacing with explicit `{' '}` where necessary, especially around inline components and links.

## Functions

- Use arrow functions for helpers, callbacks, and other function values. Declare named helpers with `const` and keep them in the `// helpers` section in Svelte scripts.
- Use a standard function only when required by behavior or syntax, such as dynamic `this`, `arguments`, constructor usage, generators, overload declarations, or necessary declaration hoisting. Add a brief comment explaining any non-obvious exception.
- Preserve initialization order and runtime behavior when converting functions; arrow functions assigned to `const` are not available before their declaration.

## Boolean naming

- Start every boolean variable name with `is` using camelCase, for example `isMenuVisible` instead of `menuVisible`.
- Apply this convention to local variables, parameters, props, and reactive state or derived values, whether explicitly typed or inferred.
- Preserve names required by external APIs; use an `is`-prefixed local alias when binding their boolean values to project variables.

## Sveltewind components

- Never use native HTML tags in Svelte component markup. Use the corresponding Sveltewind components imported from `#lib/components` instead.
- Import shared components through `#lib/components`, the shared entry point at `src/lib/components/index.ts`. It re-exports all of `sveltewind/components`; direct imports from `sveltewind/components` belong only in this entry point.
- Keep reusable UI, brand components, and artwork intended for use across routes in `src/lib/components`, exported from its `index.ts`.
- Place page-specific sections, content, and their private components in that route's `_components` directory (for example, `src/routes/_components` for the homepage). Import them directly with relative paths; do not export them from `#lib/components`.
- Keep a component's private helpers, data, assets, and tests alongside it when moving it. Put shared non-component data in `src/lib/data`, rather than coupling routes to another page's component directory.
- Topic content belongs next to its standalone route, even when the homepage also renders that same content in a dialog. Reuse that single route-owned implementation; do not duplicate it or promote an entire page into the shared component barrel just for its dialog presentation.
- Choose ownership by purpose and intended reuse, not only the number of current imports. A private child stays with its page; a reusable illustration shared by previews and topic pages stays in the library.
- Sveltewind is intended to provide a component for every HTML tag. Verify the available exports and documentation rather than guessing component names.
- If a required HTML primitive is missing, notify the user so it can be added to Sveltewind. The user maintains Sveltewind. Do not silently fall back to native HTML or create a replacement primitive in this project.
- Before creating any project component, check Sveltewind for an existing component that meets the need, including composed components such as Calendar, Popover, and Datatable. Prefer using or composing existing Sveltewind components.
- These markup rules concern rendered HTML elements; Svelte script/style blocks, special Svelte elements, and template directives remain available. The required SvelteKit HTML document shell in `src/app.html` is not Svelte component markup.

## State selection controls

- Use Sveltewind `Radio` or `Select` components whenever a control selects one value from predefined options, including preview settings, materials, formats, sample records, destinations, quantities, and workflow modes. Do not implement exclusive option selection as a group of `Button` components with click handlers or `aria-pressed`.
- Prefer `Radio` for a small, visible set of choices; use `Select` when a compact dropdown better suits the number or length of options. Use the shared `RadioChoice` component for styled radio cards or tiles rather than duplicating its implementation.
- Preserve native selection semantics and keyboard behavior. Give radio groups accessible names and unique shared input names per group and component instance, and bind the selected value to state. Custom Radio handle snippets must retain the native input; show a checkmark only when selected and no icon when unselected, respecting intentional indicator visibility options.
- Use appropriate multi-select controls for independent or multiple selections; do not force them into a single-choice Radio group. Keep buttons for actions such as opening dialogs, submitting, resetting, advancing a carousel, or flipping a preview. A standalone on/off toggle is not a predefined-option group.

## Icons

- Use `@lucide/svelte` for UI icons whenever an icon is needed. Import icons through `#lib/icons`, the shared entry point at `src/lib/icons/index.ts`, which re-exports all of `@lucide/svelte`. Direct Lucide imports belong only in this entry point; keep icon exports out of `src/lib/components`.
- Before creating a custom icon, check Lucide for a suitable existing icon. Place any needed site-specific icons in `src/lib/icons` and export them from its `index.ts` so they use the same import path. Use Sveltewind SVG primitives for custom icon markup.
- Replace hand-coded SVG UI icons with the corresponding Lucide component. Keep shared icon styling in the theme where practical, hide decorative icons from assistive technology, and give icon-only controls accessible labels. Custom brand artwork and illustrations are not UI icons.

## Styling

- Use Tailwind CSS v4 utilities for all project styling, directly on Sveltewind components and the HTML document shell where needed.
- Use `twMerge` imported from `tailwind-merge` whenever consolidating class lists, including base classes, conditional classes, and caller-provided class props. Do not combine classes with array `.join()`, string concatenation, or interpolated class-list templates. Static class strings and choosing a single complete class string remain allowed; ordinary data, text, and SVG-coordinate joins are unaffected.
- Pass classes to `twMerge` in intentional override order: defaults first, then state/variant classes, then caller overrides where permitted. Preserve state requirements such as hiding unready artwork. Keep Sveltewind's existing theme resolution for component defaults and variants, and configure Prettier to sort classes inside `twMerge` calls.
- Inside sections that need constrained content widths, use Sveltewind's `Container` component. Keep section backgrounds full width and place the width-constrained content inside `Container`; use it for shared header content too. Configure shared container widths through the Sveltewind theme rather than repeating width utilities on `Section`, `Header`, or `Div`.
- Use `gap-4` (1rem) as the default gap for content grids and collections of cards throughout the site, including responsive breakpoints and carousel/marquee item spacing. Preserve intentional compact control spacing and illustration-specific spacing; document any new layout exception.
- Prefer standard Tailwind spacing, sizing, typography, color tokens, and named responsive breakpoints. Use arbitrary values only when no suitable standard utility exists and the requirement justifies it.
- Use Sveltewind's default styles and built-in variants first (for example, Button `ghost` for a transparent button). Reuse component styles through references such as `variants={['button.base', 'button.variant.ghost']}` on `A`.
- Create or use a custom theme variant only when the same styling is reused in multiple distinct areas of code or across separate pages/routes. Check existing usages before adding a variant; a one-off element, repeated loop items, or one private component implementation alone does not justify a global variant. Do not create variants solely for hypothetical future reuse.
- Keep one-off layouts, illustration details, and private component styling as Tailwind utilities in the owning component. If several elements within that component share lengthy styling, use an alphabetized local class constant instead of a theme variant. Keep reusable component defaults and existing Sveltewind variant overrides in the theme when they implement shared site conventions.
- Put genuinely shared custom variants in `src/lib/theme.ts`, use generic names that describe appearance or behavior, and prefer existing defaults/variants over duplicate styling. Remove unused custom variants and update all consumers when consolidating or renaming a variant. Audit dynamic variant arrays and cross-component references such as `button.variant.neutral-outline` as well as literal usages.
- Alternate top-level page section backgrounds in visual order using the shared Section variants: `surface` (`bg-gray-50 dark:bg-gray-950`) first, then `surfaceAlternate` (`bg-white dark:bg-gray-900`), repeating. Count sections rendered by child components, including a separate marquee, in this order; do not count nested content sections, dialogs, or the shared header/footer. Explicit backgrounds such as `contrast` or primary-colored sections may replace a section's assigned surface without restarting the alternation. Keep structural variants background-free where practical, and ensure any text masks or canvas surfaces match their containing section's background. Recheck the sequence when adding, removing, or reordering sections.
- Use `rounded-sm` consistently for rectangular UI surfaces, including buttons, icon controls, cards, tiles, dialogs, popovers, inputs, and image panels. Configure shared radii in the theme and keep component overrides consistent. Reserve `rounded-full` for inherently circular shapes such as radio indicators or avatars; use `rounded-none` only for edges that must sit flush against a viewport or adjoining surface.
- Use Tailwind rings for full component edges. Prefer `inset-ring-1` with the appropriate color token for a border-like edge; use an outer `ring` when the design calls for emphasis outside the component. Rings should not change layout dimensions.
- Reserve outlines for accessible focus indicators, preferably `focus-visible:outline-*` with a suitable outline offset and sufficient contrast in light and dark mode. Preserve inherited focus indicators or provide an equally visible replacement.
- Do not use borders unless an individual-side separator is necessary, such as `border-b` on a header or `border-t` between sections. Border-reset utilities remain allowed when removing inherited borders.
- Keep standard buttons, icon buttons and button-styled links at a uniform 2.5rem height through the shared theme, including mobile header actions. Use square icon controls. Allow taller controls when labels wrap or text is enlarged. Keep artwork and card triggers sized to their content.
- Give every dialog and drawer an appropriate entrance and exit using the component's transition prop. Honor reduced motion. Dismiss on an outside click or tap using dismissOutside, preserving Escape, explicit close controls and focus return. Keep the dialog mounted through its exit and never dismiss for gestures starting inside the content.
- Name button color variants by their background color family, followed by any style modifier, such as `neutral-outline`. Avoid page-specific button variant names.
- Respect reduced-motion preferences with Tailwind variants.
- Use shared `BentoItem` and `BentoMedia` from `#lib/components` for cards and media that expand on hover or keyboard focus. Keep expanding surface geometry, timing and gradient outlines in these components. Reveal fixed-size media bleed with clipping; never resize an image's object-cover box or an artwork/canvas viewport during hover, since this causes apparent zoom and repeated resize work even without a scale transform. Preserve resting layout dimensions and reduced-motion behavior. Use `LightboxImage` for photo triggers so About images and stock-color examples inherit the same interaction.
- Use the root layout's shared `scrollReveal` attachment for subtle, once-per-mount entrance animations. Discover semantic content, text, controls, SVG/canvas artwork, decorative groups, and CSS visual surfaces automatically from rendered DOM in main content, dialogs, and the footer, including dynamically mounted routes and portalled content. New pages must inherit entrances without adding reveal attributes or maintaining page-specific selectors. Reveal outer content groups as units to avoid nested entrances; automatically target stationary marquee wrappers instead of moving tracks or repeated copies. Keep regression coverage for unmarked future content as well as existing routes and dialogs when changing the attachment; routine page edits must not require an entrance audit. `data-scroll-reveal` remains an optional grouping override, never a prerequisite. Use `data-scroll-reveal="off"` only for intentional exceptions, including continuously animated hero artwork, compact utility dialogs with their own entrance, and topic-close controls that must remain immediately usable. Align illustration-specific entrance triggers with the shared viewport inset. The trigger is the element top reaching 80% of viewport height; calculate the 20% inset from viewport height in pixels and refresh it on resize. Keep pending content transparent only after client enhancement, and expose it immediately for keyboard focus, reduced motion, or attachment cleanup.
- Stagger simultaneous entrance rows adaptively: larger batches have a longer first-to-last wave but shorter gaps between starts. Direct controls in semantic `role="group"` containers stagger automatically across wrapped rows. Use `data-scroll-stagger` on an illustration or other exceptional group to stagger its direct children (including SVG elements) through the shared attachment; do not add separate per-page observers or animate both the group and its children. Preserve hover transforms, keyboard access, reduced motion, and no-JavaScript visibility.
- Opt static, nonnegative integer metrics into shared count-ups with `data-count-up={target}` on a text-only element. Render the final formatted value for SSR and provide an accessible final value (or use an existing screen-reader description). Do not opt live counters, prices, identifiers, dates, or interactive values into DOM-managed count-ups. Preserve reduced-motion behavior and existing hover transforms.
- Do not create custom CSS classes, selector rules, inline styles, or component `<style>` blocks. Do not use `@apply` to recreate custom CSS classes.
- Keep `src/routes/layout.css` limited to Tailwind/Sveltewind imports and Tailwind configuration directives such as `@source`, `@theme`, and `@custom-variant`.

## Completion and commit messages

- Routine project inspection, file edits, dependency installation, and local development, formatting, build, and test commands are authorized as needed to complete the user's requests. Do not ask for conversational confirmation for these actions; platform-enforced approvals still apply.
- Never create Git commits or run `git push`. The user handles all commits and pushes. Read-only Git commands for reviewing status, history, and diffs are allowed.
- After completing each user request, include the complete suggested Git commit message in a single fenced `text` code block in the final response, ready to copy and paste. Include both the subject and any body; never show only the subject when the full message has a body, and never substitute a link or reference to `CHANGELOG.md` for the full message.
- Before suggesting a commit message, review Git status, staged and unstaged diffs, and relevant untracked files. The message must encompass all current uncommitted work, including changes from earlier requests and user edits, rather than only the latest request.
- Use a concise subject that describes the overall change, followed by a blank line and a descriptive body whenever pending work includes multiple distinct changes, components, routes, assets, or supporting documentation. Use separate body paragraphs or bullet lines for meaningful groups of changes, explaining what changed and why. A subject-only message is appropriate only for a single small, self-contained change whose subject fully describes the work.
- Describe concrete behavior and affected areas in the body; do not compress multiple changes into a vague subject or enumerate every file mechanically. Include relevant validation or limitations only when supported by checks actually performed. Concise response preferences must not truncate the commit message body.
- Every suggested commit message must start with exactly one of `fix: `, `feat: `, or `refactor: `, followed by a concise description of the completed changes.
- Providing a commit message does not authorize creating a Git commit.

## Changelog maintenance

- Maintain the root `CHANGELOG.md` at the end of every task that changes repository files, before providing the final suggested commit message. Advice and read-only tasks do not require a changelog edit.
- Keep exactly one pending entry under `Unreleased`. Its subject and body must match the final suggested commit message and encompass all current uncommitted work, including earlier tasks and user edits. Revise this entry across tasks until the user commits; do not append a separate entry for every prompt.
- Record the full current HEAD hash in an HTML comment immediately under `Unreleased`, using `<!-- pending-base: <full hash> -->`. This is the baseline for detecting commits made by the user between tasks, not a hash assigned to the pending changes.
- Before updating the pending entry, compare its baseline with Git history and review newly committed changes. Reconcile those commits into dated historical entries using their actual subjects, author dates, short hashes, and evidence-backed summaries. If the user changed the suggested message or split the work across commits, reflect the actual commits. Avoid duplicating commits already documented. Then update the baseline to the current HEAD and describe only the remaining uncommitted work in the pending entry.
- Preserve historical entries when pending work is committed. Keep history newest first, grouped by author date, with a reference for each commit. If the baseline is missing or no longer an ancestor of HEAD, reconcile against the recorded commit references instead of assuming all pending work was committed.
- Base summaries on commit messages and diffs. Include relevant untracked files when reviewing pending work. Distinguish historical experiments, removals, and replacements from current functionality; do not invent releases, version numbers, test results, or company claims.
- Include the changelog and instruction changes themselves in the pending summary when relevant. Changelog maintenance does not authorize staging files, creating commits, or pushing; the user commits the changelog together with the associated changes.

## Tag imagery

- Every tag depicted in an image must have a 2:1 long-to-short side ratio. Make the tag face exactly twice as tall as it is wide in portrait or twice as wide as it is tall in landscape. Measure the tag itself before perspective or rotation, excluding its cord, shadow and surrounding scene.
- Clip both top corners with straight diagonal cuts. Keep both bottom corners square at 90 degrees. Never round any corner.
- Always show a reinforcement patch around the hole at the top of each tag, including when an eyelet or tie is present. An eyelet alone does not replace the patch.
- Apply these rules to generated photos, illustrations, interactive previews and exports. Check every tag in a group individually.

## Project scope

- This repository contains the customer-facing Allen-Bailey Tag & Label website and storefront.
- Company-facing content management and internal administration belong to a separate project.
- Prioritize fast loading, responsive layouts, accessibility, and purposeful animation.
- Do not invent product specifications, certifications, customer endorsements, or company claims.
- Keep shipment/order volumes private, including overall and destination-specific totals. Store internal shipment counts and reconciliation data under `src/lib/server`; public geographic exports may include destinations and coordinates only. Do not disclose volumes in copy, browser-loaded data, public endpoints, or volume-based marker sizing/animation.
