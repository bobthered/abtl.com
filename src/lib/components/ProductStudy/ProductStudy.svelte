<script lang="ts">
	// Imports
	import { Div, EditorialPhoto, PrintLoupe } from '#lib/components';
	import type { Snippet } from 'svelte';
	import type { StockColorId } from '#lib/data/stockColors.js';
	import { twMerge } from 'tailwind-merge';

	// $props()
	let {
		alt,
		children,
		class: className = '',
		color,
		src
	}: {
		alt: string;
		children?: Snippet;
		class?: string;
		color?: StockColorId;
		src: string;
	} = $props();

	// $state
	let image = $state<HTMLImageElement | null>(null);
</script>

<Div class={twMerge('min-w-0 self-start', className)} data-product-study data-scroll-reveal>
	<Div class="group/photo relative isolate aspect-square overflow-hidden rounded-sm">
		<EditorialPhoto
			{color}
			isInteractive
			bind:element={image}
			{src}
			{alt}
			loading="lazy"
			decoding="async"
			class="size-full"
			imageClass="object-[50%_15%]"
			overlayClass="w-1/5"
		/>
		{#if image}<PrintLoupe {image} />{/if}
	</Div>
	{#if children}
		<Div
			class="mt-4 text-sm leading-relaxed wrap-anywhere text-gray-700 dark:text-gray-200"
			aria-live="polite"
		>
			{@render children()}
		</Div>
	{/if}
</Div>
