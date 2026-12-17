<script lang="ts">
	// Imports
	import type { ComponentProps, Snippet } from 'svelte';
	import { Div, Img, StockColorOverlay, Video } from '#lib/components';
	import { page } from '$app/state';
	import { type StockColorId, stockForPhoto } from '#lib/data/stockColors.js';
	import { twMerge } from 'tailwind-merge';

	// Types
	type Props = Pick<
		ComponentProps<typeof Img>,
		'decoding' | 'draggable' | 'element' | 'fetchpriority' | 'height' | 'loading' | 'width'
	> & {
		alt: string;
		children?: Snippet;
		class?: string;
		color?: StockColorId;
		imageClass?: string;
		/** Keep active editing surfaces in their original colors. */
		isRevealed?: boolean;
		overlayClass?: string;
		src: string;
		videoSrc?: string;
	};

	// $props()
	let {
		alt,
		children,
		class: className,
		color,
		element = $bindable(null),
		imageClass,
		isRevealed = false,
		overlayClass,
		src,
		videoSrc,
		...attributes
	}: Props = $props();

	// $derived
	const mediaClass = $derived(
		twMerge(
			'block size-full object-cover',
			isRevealed
				? 'grayscale-0'
				: 'grayscale group-hover/photo:grayscale-0 group-focus-visible/photo:grayscale-0 group-has-focus-visible/photo:grayscale-0 group-has-aria-pressed/photo:grayscale-0 motion-safe:transition-[filter] motion-safe:duration-500 motion-safe:ease-out',
			imageClass
		)
	);
	const overlay = $derived(stockForPhoto(src, page.data.overlaySeed ?? 0, color));
</script>

<Div class={twMerge('group/photo relative isolate overflow-hidden rounded-sm', className)}>
	{#if children}
		<Div class={mediaClass}>{@render children()}</Div>
	{:else if videoSrc}
		<Video
			src={videoSrc}
			poster={src}
			muted
			playsinline
			loop
			aria-hidden="true"
			class={mediaClass}
		/>
	{:else}
		<Img {...attributes} {alt} {src} bind:element class={mediaClass} />
	{/if}
	{#if !isRevealed}
		<StockColorOverlay
			color={overlay}
			class={twMerge(
				'left-0 group-hover/photo:opacity-0 group-focus-visible/photo:opacity-0 group-has-focus-visible/photo:opacity-0 group-has-aria-pressed/photo:opacity-0 motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-out',
				overlayClass
			)}
		/>
	{/if}
</Div>
