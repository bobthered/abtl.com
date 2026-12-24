<script lang="ts">
	// Imports
	import type { ComponentProps, Snippet } from 'svelte';
	import { Div, Img, StockColorOverlay, Video } from '#lib/components';
	import { getPhotoPalette } from './photoPalette.js';
	import type { StockColorId } from '#lib/data/stockColors.js';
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
		/** Show the original media without a filter or stock overlay. */
		isRevealed?: boolean;
		overlayClass?: string;
		src: string;
		videoSrc?: string;
	};

	// consts
	const palette = getPhotoPalette();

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

	// $state
	let wrapper = $state<HTMLDivElement | null>(null);

	// $derived
	const mediaClass = $derived(
		twMerge(
			'block size-full object-cover',
			isRevealed
				? 'filter-none'
				: 'grayscale group-hover/photo:grayscale-0 group-focus-visible/photo:grayscale-0 group-has-focus-visible/photo:grayscale-0 group-has-aria-pressed/photo:grayscale-0 motion-safe:transition-[filter] motion-safe:duration-500 motion-safe:ease-out',
			imageClass
		)
	);
	let overlay = $derived(isRevealed ? undefined : palette().assign(src, color));

	// $effects
	$effect(() => {
		if (!wrapper || isRevealed) return;
		return palette().register(wrapper, {
			src,
			color,
			update: (tint) => {
				overlay = tint;
			}
		});
	});
</script>

<Div
	bind:element={wrapper}
	class={twMerge('group/photo relative isolate overflow-hidden rounded-sm', className)}
>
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
	{#if overlay}
		<StockColorOverlay
			color={overlay}
			class={twMerge(
				'left-0 group-hover/photo:opacity-0 group-focus-visible/photo:opacity-0 group-has-focus-visible/photo:opacity-0 group-has-aria-pressed/photo:opacity-0 motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-out',
				overlayClass
			)}
		/>
	{/if}
</Div>
