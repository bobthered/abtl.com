<script lang="ts">
	// Imports
	import { Canvas, Div, EditorialPhoto, Span } from '#lib/components';
	import type { createShippingGlobe } from './renderer';
	import { onMount } from 'svelte';
	import { twMerge } from 'tailwind-merge';

	// $props()
	let { activeLocationId, class: className = '' }: { activeLocationId?: string; class?: string } =
		$props();

	// $state
	let canvas = $state<HTMLCanvasElement | null>(null);
	let isReady = $state(false);
	let northElement = $state<HTMLSpanElement | null>(null);
	let southElement = $state<HTMLSpanElement | null>(null);
	let surface = $state.raw<ReturnType<typeof createShippingGlobe> | null>(null);

	// $effects
	onMount(() => {
		if (!canvas) return;
		let isDisposed = false;
		const target = canvas;
		const observer = new IntersectionObserver(
			async ([entry]) => {
				if (!entry.isIntersecting) return;
				observer.disconnect();
				try {
					const { createShippingGlobe } = await import('./renderer');
					if (isDisposed) return;
					const next = createShippingGlobe(target, () => ({
						north: getComputedStyle(northElement!).color,
						south: getComputedStyle(southElement!).color,
						isDark: document.documentElement.dataset.theme === 'dark'
					}));
					if (isDisposed) next.dispose();
					else {
						surface = next;
						isReady = true;
					}
				} catch {
					// Keep the photo visible on browsers without WebGL.
				}
			},
			{ rootMargin: '120px' }
		);
		observer.observe(target);
		return () => {
			isDisposed = true;
			observer.disconnect();
			surface?.dispose();
			surface = null;
		};
	});
	$effect(() => {
		surface?.select(activeLocationId);
	});
</script>

<Div
	class={twMerge('relative aspect-square w-full overflow-hidden', className)}
	role="img"
	aria-label={isReady
		? 'Shipping destinations around the world'
		: 'Warehouse inventory ready for shipping'}
	data-shipping-globe
	data-globe-ready={isReady}
>
	<Span
		bind:element={northElement}
		class="hidden text-abtl-blue-600 dark:text-abtl-blue-400"
		aria-hidden="true"
	/>
	<Span
		bind:element={southElement}
		class="hidden text-abtl-blue-500 dark:text-abtl-blue-400"
		aria-hidden="true"
	/>

	{#if !isReady}
		<EditorialPhoto
			src="/images/studies/storage.webp"
			alt=""
			class="absolute inset-0"
			loading="lazy"
		/>
	{/if}
	<Canvas
		bind:element={canvas}
		class={twMerge('absolute inset-0 block h-full w-full', isReady ? '' : 'invisible')}
		aria-hidden="true"
	/>
</Div>
