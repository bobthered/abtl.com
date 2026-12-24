<script lang="ts">
	// Imports
	import {
		ActionLabel,
		Br,
		Button,
		ColorSwatch,
		Container,
		Div,
		Figcaption,
		Figure,
		H2,
		H3,
		P,
		PosterType,
		ProductStudy,
		Section,
		Span
	} from '#lib/components';
	import { ContentLayout } from '#lib/layouts';
	import type { Snippet } from 'svelte';
	import { stockColors } from '#lib/data/stockColors.js';
	import { stockPhotoExamples } from './stockPhotoExamples';

	// consts
	const controlId = $props.id();

	// $props()
	let {
		before,
		introduction,
		isStandalone = false,
		onRequestSamples
	}: {
		before: Snippet;
		introduction: Snippet;
		isStandalone?: boolean;
		onRequestSamples: () => void;
	} = $props();

	// $state
	let selectedColorId = $state('manila');

	// $derived
	const example = $derived(stockPhotoExamples.find((item) => item.id === selectedColorId)!);
	const selectedColor = $derived(stockColors.find((color) => color.id === selectedColorId)!);
</script>

{#snippet studio()}
	<Section
		variants={['dialogSection']}
		aria-labelledby="stock-count-heading"
		data-color-section="color-studio"
	>
		<H3
			id="stock-count-heading"
			variants={['h2.variant.section']}
			class="mb-10 scroll-mt-20 text-center"
		>
			Color studio
		</H3>
		<Div class="grid items-center gap-4 lg:grid-cols-[1.15fr_1fr]">
			<Div class="order-last lg:pl-8">
				<P variants={['dialogBody']} class="mt-6">
					A color can say &ldquo;check this,&rdquo; &ldquo;keep this,&rdquo; or &ldquo;start
					here&rdquo; before anyone reads a word. Give every step in your workflow a color of its
					own.
				</P>
				<Div data-stock-color-counter class="mt-8 flex items-center gap-4">
					<Span
						class="text-6xl font-semibold tracking-tight text-primary-500 tabular-nums dark:text-primary-400"
						aria-hidden="true"
						data-count-up={stockColors.length}
						data-stock-color-total
					>
						{stockColors.length}
					</Span>
					<Span class="sr-only">{stockColors.length}</Span>
					<P class="max-w-40 text-base">stock colors.<Br />One unmistakable impression.</P>
				</Div>
				<P class="mt-8 mb-3 text-sm font-medium">Try a stock color</P>
				<Div
					class="flex max-w-sm flex-wrap gap-2"
					role="radiogroup"
					aria-label="Preview stock colors"
				>
					{#each stockColors as color (color.id)}
						<ColorSwatch
							{color}
							bind:group={selectedColorId}
							name={`${controlId}-stock`}
							label={`Preview ${color.name}`}
						/>
					{/each}
				</Div>
			</Div>
			<Figure>
				<ProductStudy color={selectedColor.id} src={example.image} alt={example.alt}>
					<P data-stock-preview-color={selectedColorId}>
						<Span class="font-medium">{selectedColor.name}</Span> &middot; {example.context}
					</P>
				</ProductStudy>
				<Figcaption class="mt-4 text-sm text-gray-600 dark:text-gray-300">
					Select a color to see a photo of that stock in use. Compare physical samples for the
					closest match.
				</Figcaption>
			</Figure>
		</Div>
	</Section>
{/snippet}

{#snippet callToAction()}
	<H2
		id="stock-samples-heading"
		class="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl"
	>
		<PosterType ink="blue" text="Compare paper samples." />
	</H2>
	<P class="max-w-lg text-lg text-gray-600 dark:text-gray-300">
		One favorite or a handful of possibilities. We'll send the stock colors you want to compare.
	</P>
	<Button variants={['large']} onclick={onRequestSamples} aria-haspopup="dialog">
		<ActionLabel>Request Samples</ActionLabel>
	</Button>
{/snippet}

<Div data-stock-color-content>
	<ContentLayout
		chapters={[
			['stock-examples-heading', 'Printed examples'],
			['stock-count-heading', 'Color studio']
		]}
		image="/images/products/colors.webp"
		callToActionAttributes={{
			'aria-labelledby': 'stock-samples-heading',
			'data-color-section': 'samples'
		}}
		{callToAction}
		{introduction}
		{isStandalone}
	>
		{@render before()}
		{#if isStandalone}
			<Section variants={['surface']}><Container>{@render studio()}</Container></Section>
		{:else}{@render studio()}{/if}
	</ContentLayout>
</Div>
