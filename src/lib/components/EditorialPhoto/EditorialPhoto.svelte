<script lang="ts">
	// Imports
	import type { ComponentProps } from 'svelte';
	import { Div, Img, StockColorOverlay } from '#lib/components';
	import { type StockColorId, stockForPhoto } from '#lib/data/stockColors.js';
	import { twMerge } from 'tailwind-merge';

	// Types
	type Props = Pick<
		ComponentProps<typeof Img>,
		'decoding' | 'draggable' | 'element' | 'fetchpriority' | 'height' | 'loading' | 'width'
	> & {
		alt: string;
		class?: string;
		color?: StockColorId;
		imageClass?: string;
		/** The enclosing link, button or inspection area owns the group/photo interaction. */
		isInteractive?: boolean;
		overlayClass?: string;
		src: string;
	};

	// $props()
	let {
		alt,
		class: className,
		color,
		element = $bindable(null),
		imageClass,
		isInteractive = false,
		overlayClass,
		src,
		...attributes
	}: Props = $props();
</script>

<Div class={twMerge('relative isolate overflow-hidden rounded-sm', className)}>
	<Img
		{...attributes}
		{alt}
		{src}
		bind:element
		class={twMerge(
			'block size-full object-cover',
			isInteractive &&
				'group-hover/photo:grayscale-0 group-focus-visible/photo:grayscale-0 group-has-focus-visible/photo:grayscale-0 group-has-aria-pressed/photo:grayscale-0 motion-safe:transition-[filter] motion-safe:duration-500 motion-safe:ease-out',
			imageClass
		)}
	/>

	<StockColorOverlay
		color={color ?? stockForPhoto(src)}
		class={twMerge(
			'left-0',
			isInteractive &&
				'group-hover/photo:opacity-0 group-focus-visible/photo:opacity-0 group-has-focus-visible/photo:opacity-0 group-has-aria-pressed/photo:opacity-0 motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-out',
			overlayClass
		)}
	/>
</Div>
