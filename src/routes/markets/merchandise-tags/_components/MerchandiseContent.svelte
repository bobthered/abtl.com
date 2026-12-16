<script lang="ts">
	// Imports
	import {
		A,
		ActionLabel,
		Br,
		ColorSwatch,
		Container,
		Div,
		H1,
		H2,
		P,
		ProductStudy,
		RadioChoice,
		Section,
		Span
	} from '#lib/components';
	import { ContentLayout } from '#lib/layouts';
	import { merchandiseSizes } from './sizes';
	import MerchandiseTag from './MerchandiseTag.svelte';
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

{#snippet introduction()}
	<P variants={['eyebrow']}>Markets / Merchandise Tags</P>
	<H1 variants={['h2.variant.section']}>Merchandise &amp; jewelry tags</H1>
	<P class="mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
		From a bracelet clasp to a denim seam, find a tag that leaves room for the price. Compare nine
		sizes, knotted string and all 21 stock colors.
	</P>
{/snippet}

{#snippet callToAction()}
	<H2 class="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
		Choose a tag for your range.
	</H2>
	<P class="max-w-xl text-lg text-gray-600 dark:text-gray-300">
		Tell us your preferred stock color and numbered size, or send a sample of the tag you use. We'll
		help work through the details for your merchandise.
	</P>
	<A href="/contact#contact-inquiry" variants={['button.base', 'button.variant.large']}>
		<ActionLabel>Plan your merchandise tags</ActionLabel>
	</A>
{/snippet}

<Div data-merchandise-ready={isReady}>
	<ContentLayout
		chapters={[
			['merchandise-colors', 'Tag colors'],
			['merchandise-sizes', 'Sizes #1 through #9']
		]}
		image={textile}
		{callToAction}
		{introduction}
	>
		<Section
			id="merchandise-colors"
			variants={['surfaceAlternate']}
			aria-labelledby="merchandise-colors-heading"
		>
			<Container class="py-16 lg:py-24">
				<H2 id="merchandise-colors-heading" variants={['section']} class="mb-10 text-left">
					Tag colors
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
						src="/images/studies/retail.webp"
						alt="Mint price tag tied to denim"
						selection={JSON.stringify([selectedColorId])}
						class="lg:sticky lg:top-24"
					>
						<Div
							variants={['illustration']}
							class="flex h-128 flex-col items-center p-6 sm:h-144"
							data-merchandise-color-preview
						>
							<Div class="min-h-0 w-full flex-1">
								<MerchandiseTag colorClass={selectedColor.className} colorId={selectedColor.id} />
							</Div>
							<P class="mt-4 shrink-0 text-center text-sm text-gray-600 dark:text-gray-300">
								Merchandise tag / {selectedColor.name}<Br />Knotted string
							</P>
						</Div>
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
					Sizes #1 through #9
				</H2>
				<Div class="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
					<ProductStudy
						src="/images/studies/string.webp"
						alt="Cord through a merchandise tag"
						selection={JSON.stringify([selectedColorId, selectedSizeNumber])}
						class="lg:sticky lg:top-24"
					>
						<Div
							variants={['illustration']}
							class="flex h-128 flex-col items-center p-6 sm:h-144"
							data-merchandise-size-preview
						>
							<Div class="min-h-0 w-full flex-1">
								<MerchandiseTag
									colorClass={selectedColor.className}
									colorId={selectedColor.id}
									size={selectedSize}
									isSizeComparison
								/>
							</Div>
							<P
								class="mt-4 min-h-16 shrink-0 text-center text-sm text-gray-600 dark:text-gray-300"
							>
								Size #{selectedSize.number} / {selectedColor.name}<Br />{selectedSize.dimensions} (length
								x width)
							</P>
						</Div>
					</ProductStudy>
					<Div class="py-2 lg:pl-10">
						<P class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
							From a discreet marking tag to a more prominent merchandise detail, choose from nine
							numbered sizes. The preview compares lengths using a common shape. See the listed
							dimensions for the actual width of each size.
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
							The preview preserves the relative tag dimensions; it is not actual size on screen.
							String length is illustrative. Screen colors are representations; compare physical
							stock when color matching matters.
						</P>
					</Div>
				</Div>
			</Container>
		</Section>
	</ContentLayout>
</Div>
