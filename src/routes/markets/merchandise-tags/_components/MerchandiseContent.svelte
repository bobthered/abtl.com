<script lang="ts">
	// Imports
	import {
		A,
		ActionLabel,
		ColorSwatch,
		Container,
		Div,
		H2,
		MarketLayout,
		P,
		PosterType,
		ProductStudy,
		RadioChoice,
		Section,
		Span
	} from '#lib/components';
	import { merchandiseSizes } from './sizes';
	import { onMount } from 'svelte';
	import { stockColors } from '#lib/data/stockColors.js';
	import textile from '#lib/assets/tags/photos/ivory.webp';

	// consts
	const controlId = $props.id();

	// $state
	let isReady = $state(false);
	let selectedColorId = $state('manila');
	let selectedSizeNumber = $state(4);

	// $derived
	const selectedColor = $derived(
		stockColors.find((color) => color.id === selectedColorId) ?? stockColors[0]
	);
	const selectedSize = $derived(
		merchandiseSizes.find((size) => size.number === selectedSizeNumber) ?? merchandiseSizes[3]
	);

	// $effects
	onMount(() => {
		isReady = true;
	});
</script>

{#snippet extra()}<P class="mt-4">
		<A variants={['accent']} href="/markets/retail">
			Compare retail labelers, fasteners and price labels
		</A>
	</P>
{/snippet}

<Div data-merchandise-ready={isReady}>
	<MarketLayout
		chapters={[
			['merchandise-colors', 'Tag colors'],
			['merchandise-sizes', 'Sizes #1 through #9']
		]}
		image={textile}
		market="Merchandise Tags"
		title="Merchandise &amp; jewelry tags"
		description="From a bracelet clasp to a denim seam, find a tag that leaves room for the price. Compare nine sizes, knotted string and all 21 stock colors."
		actionTitle="Choose a tag for your range."
		actionText="Send a sample or tell us the numbered size, stock color and quantity. Include the longest price or item code and show us where the tie goes so we can plan the space for writing."
		actionLabel="Plan your merchandise tags"
		{extra}
	>
		<Section
			id="merchandise-colors"
			variants={['surfaceAlternate']}
			aria-labelledby="merchandise-colors-heading"
		>
			<Container class="py-16 lg:py-24">
				<H2 id="merchandise-colors-heading" variants={['section']} class="mb-10 text-left">
					<PosterType ink="blue" text="Tag colors" />
				</H2>
				<Div class="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
					<Div class="order-last py-2 lg:pl-10">
						<P class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
							Two clipped corners frame the reinforcement patch. The string passes through the hole
							and is knotted near its ends, ready to become part of your product's presentation.
						</P>
						<P class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
							Choose a quiet neutral or make the tag stand out. Try the same 21 stock colors
							available across our stock-color collection.
						</P>
						<P class="mt-8 mb-3 text-sm font-medium">Choose your stock color</P>
						<Div
							role="radiogroup"
							aria-label="Merchandise stock color"
							class="flex max-w-sm flex-wrap gap-2"
						>
							{#each stockColors as color (color.id)}<ColorSwatch
									{color}
									bind:group={selectedColorId}
									name={`${controlId}-stock`}
									label={`Preview ${color.name}`}
								/>{/each}
						</Div>
						<P class="mt-4 text-sm text-gray-600 dark:text-gray-300">
							Selected color: <Span
								class="font-medium text-gray-950 dark:text-gray-50"
								data-merchandise-color-name
							>
								{selectedColor.name}
							</Span>
						</P>
						<A href="/resources/stock-colors" class="mt-6 inline-flex">
							<ActionLabel>Explore the stock-color collection</ActionLabel>
						</A>
					</Div>
					<ProductStudy
						color={selectedColor.id}
						src="/images/studies/retail.webp"
						alt="Mint price tag tied to denim"
						class="lg:sticky lg:top-24"
					>
						<P data-merchandise-color-preview>{selectedColor.name} &middot; Knotted string</P>
					</ProductStudy>
				</Div>
			</Container>
		</Section>

		<Section
			id="merchandise-sizes"
			variants={['surface']}
			aria-labelledby="merchandise-sizes-heading"
		>
			<Container class="py-16 lg:py-24">
				<H2 id="merchandise-sizes-heading" variants={['section']} class="mb-10 text-left">
					<PosterType ink="blue" text="Sizes #1 through #9" />
				</H2>
				<Div class="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
					<ProductStudy
						color={selectedColor.id}
						src="/images/studies/string.webp"
						alt="Cord through a merchandise tag"
						class="lg:sticky lg:top-24"
					>
						<P data-merchandise-size-preview>
							Size #{selectedSize.number} &middot; {selectedColor.name} &middot; {selectedSize.dimensions}
						</P>
					</ProductStudy>
					<Div class="py-2 lg:pl-10">
						<P class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
							From a discreet marking tag to a more prominent merchandise detail, choose from nine
							numbered sizes. Select a size to check its length and width.
						</P>
						<Div
							role="radiogroup"
							aria-label="Merchandise tag size"
							class="mt-8 grid grid-cols-3 gap-4"
						>
							{#each merchandiseSizes as size (size.number)}<RadioChoice
									name={`${controlId}-size`}
									value={size.number}
									bind:group={selectedSizeNumber}
								>
									#{size.number}
								</RadioChoice>{/each}
						</Div>
						<P class="mt-6 text-lg font-medium" data-merchandise-size-name>
							Size #{selectedSize.number}
						</P>
						<P
							class="mt-2 text-lg text-primary-600 dark:text-primary-300"
							data-merchandise-dimensions
						>
							{selectedSize.dimensions}
						</P>
						<P class="mt-2 text-sm text-gray-600 dark:text-gray-300">Length x width, in inches</P>
						<P class="mt-3 text-gray-600 dark:text-gray-300">
							Your chosen stock color stays with the preview as you compare sizes.
						</P>
						<P class="mt-6 text-sm text-gray-500 dark:text-gray-400">
							Screen colors are representations; compare physical stock when color matching matters.
						</P>
					</Div>
				</Div>
			</Container>
		</Section>
	</MarketLayout>
</Div>
