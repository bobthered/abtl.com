<script lang="ts">
	// Imports
	import { Button, Div, EditorialPhoto, P, PrintLoupe } from '#lib/components';
	import { Camera, SlidersHorizontal } from '#lib/icons';
	import { onMount, type Snippet, untrack } from 'svelte';
	import { twMerge } from 'tailwind-merge';

	// consts
	const id = $props.id();

	// $props()
	let {
		alt,
		children,
		class: className = '',
		isFullColor = false,
		photo,
		selection,
		src
	}: {
		alt: string;
		children: Snippet;
		class?: string;
		isFullColor?: boolean;
		photo?: Snippet;
		selection?: string | number;
		src: string;
	} = $props();

	// $state
	let image = $state<HTMLImageElement | null>(null);
	let isEditing = $state(false);
	let isReady = $state(false);
	let previousSelection = $state(untrack(() => selection));

	// $effects
	onMount(() => {
		isReady = true;
	});
	$effect(() => {
		// A change in a sibling control should immediately show its live result.
		if (previousSelection !== selection) {
			previousSelection = selection;
			isEditing = true;
		}
	});
</script>

<Div class={twMerge('min-w-0 self-start', className)} data-product-study data-scroll-reveal>
	<Div class="relative isolate overflow-hidden rounded-sm">
		<Div
			{id}
			inert={!isEditing}
			aria-hidden={!isEditing}
			class={isEditing ? 'visible' : 'invisible'}
		>
			{@render children()}
		</Div>
		{#if !isEditing}
			<Div class="group/photo absolute inset-0">
				{#if photo}
					{@render photo()}
				{:else}
					<EditorialPhoto
						{isFullColor}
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
					{#if isReady && image}<PrintLoupe {image} />{/if}
				{/if}
			</Div>
		{/if}
	</Div>
	<Div class="mt-3 flex flex-wrap items-center justify-between gap-2">
		<P class="text-sm text-gray-600 dark:text-gray-300" aria-live="polite">
			{isEditing ? 'Interactive preview' : 'Photo concept'}
		</P>
		{#if isReady}
			<Button
				data-study-toggle
				type="button"
				aria-controls={id}
				aria-expanded={isEditing}
				onclick={() => (isEditing = !isEditing)}
				class="group px-4"
			>
				{#if isEditing}
					<Camera aria-hidden="true" class="size-4" />View photo
				{:else}
					<SlidersHorizontal
						aria-hidden="true"
						class="size-4 motion-safe:transition-transform motion-safe:group-hover:-rotate-12"
					/>Customize
				{/if}
			</Button>
		{/if}
	</Div>
</Div>
