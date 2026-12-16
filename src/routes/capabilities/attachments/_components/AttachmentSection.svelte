<script lang="ts">
	// Imports
	import type { AttachmentOption } from './options';
	import {
		ColorSwatch,
		Container,
		Div,
		H2,
		P,
		ProductStudy,
		RadioChoice,
		Section,
		Span
	} from '#lib/components';
	import { onMount, untrack } from 'svelte';
	import { stockColors } from '#lib/data/stockColors.js';
	import { twMerge } from 'tailwind-merge';

	// consts
	const controlId = $props.id();

	// $props()
	let {
		index,
		isStandalone = true,
		option
	}: { index: number; isStandalone?: boolean; option: AttachmentOption } = $props();

	// $state
	let isReady = $state(false);
	let selectedPatchColor = $state('brown');
	let selectedVariant = $state<string>(untrack(() => option.variants[0] ?? ''));
	let stringFinish = $state<'looped' | 'knotted'>('looped');

	// $derived
	const patchColor = $derived(
		stockColors.find((color) => color.id === selectedPatchColor) ?? stockColors[2]
	);
	const photoSource = $derived('/images/studies/' + option.id + '.webp');
	const variant = $derived(
		option.variants.find((item) => item === selectedVariant) ?? option.variants[0] ?? ''
	);

	// $effects
	onMount(() => {
		isReady = true;
	});
</script>

<Section
	id={option.id}
	variants={isStandalone ? [index % 2 === 0 ? 'surfaceAlternate' : 'surface'] : ['dialogSection']}
	class={isStandalone ? 'scroll-mt-28' : '-mx-6 scroll-mt-28 sm:-mx-8 lg:-mx-16'}
	aria-labelledby={`${option.id}-heading`}
	data-attachment-section={option.id}
	data-attachment-ready={isReady}
>
	<Container class="py-12 sm:py-16">
		<Div class="grid items-center gap-4 lg:grid-cols-[1.3fr_1fr]">
			<Div class="order-last py-4 lg:pl-10">
				<H2 id={`${option.id}-heading`} variants={['section']}>{option.name}</H2>
				<P variants={['dialogBody']} class="mt-6 leading-relaxed">
					{option.description}
				</P>
				{#if option.id === 'patch'}
					<P class="mt-6 font-medium" aria-live="polite">
						Patch color: {patchColor.name}
					</P>
					<Div class="mt-4 flex flex-wrap gap-4" role="radiogroup" aria-label="Patch stock color">
						{#each stockColors as color (color.id)}
							<ColorSwatch
								{color}
								bind:group={selectedPatchColor}
								name={`${controlId}-patch-color`}
							/>
						{/each}
					</Div>
					<P class="mt-5 text-sm text-gray-600 dark:text-gray-300">
						Compare stock colors for your patch. Allen-Bailey selects the reinforcement for each
						job. Ask us to confirm available colors and shapes.
					</P>
				{/if}
			</Div>
			<ProductStudy
				color={option.id === 'patch' ? 'blue-light' : undefined}
				src={photoSource}
				alt={option.name + ' detail on a tag'}
			/>
		</Div>
		{#if option.id === 'string'}
			<Div
				class="mt-8 flex flex-wrap items-center gap-4"
				role="radiogroup"
				aria-label="String finishing style"
			>
				<P class="text-lg font-medium">Choose a finish</P>
				{#each ['looped', 'knotted'] as finish (finish)}
					<RadioChoice bind:group={stringFinish} value={finish} name={`${controlId}-finish`}>
						{finish === 'looped' ? 'Looped' : 'Knotted'}
					</RadioChoice>
				{/each}
			</Div>
			<P class="mt-3 text-sm text-gray-600 dark:text-gray-300" aria-live="polite">
				{stringFinish === 'looped'
					? 'Looped through the hole with two loose ends for tying.'
					: 'Passed through the hole with a knot near the free ends.'}
			</P>
		{/if}
		{#if option.variants.length}
			<Div class="mt-10 flex flex-wrap items-baseline justify-between gap-4">
				<P class="text-lg font-medium">Available options</P>
				<P aria-live="polite" class="text-sm text-gray-600 dark:text-gray-300">
					Selected option: {variant}
				</P>
			</Div>
			<Div
				class={twMerge(
					'mt-4 grid list-none grid-cols-2 gap-4 p-0',
					option.variants.length === 3
						? 'sm:grid-cols-3'
						: option.variants.length === 2
							? 'lg:max-w-3xl'
							: 'lg:grid-cols-4'
				)}
				role="radiogroup"
				aria-label={`${option.name} options`}
			>
				{#each option.variants as item (item)}
					<RadioChoice
						bind:group={selectedVariant}
						value={item}
						name={`${controlId}-material`}
						class={twMerge(
							'relative block w-full rounded-sm bg-gray-50 p-5 text-left text-gray-950 inset-ring-1 inset-ring-gray-200 hover:bg-gray-100 hover:text-gray-950 dark:bg-gray-950 dark:text-gray-50 dark:inset-ring-gray-800 dark:hover:bg-gray-900 dark:hover:text-gray-50',
							item === variant
								? 'inset-ring-2 inset-ring-primary-500 dark:inset-ring-primary-400'
								: ''
						)}
						aria-label={item}
						data-attachment-choice={item}
					>
						<Span class="block text-base font-medium">{item}</Span>
					</RadioChoice>
				{/each}
			</Div>
		{/if}
		<Div class="mt-8 grid gap-4 border-t border-gray-200 pt-6 lg:grid-cols-3 dark:border-gray-700">
			<P class="text-lg font-medium">{option.question}</P>
			<P class="leading-relaxed text-gray-600 lg:col-span-2 dark:text-gray-300">
				{option.guidance}
			</P>
		</Div>
	</Container>
</Section>
