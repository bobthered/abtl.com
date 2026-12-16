<script lang="ts">
	// Imports
	import {
		A,
		ActionLabel,
		Container,
		Div,
		FlipPreview,
		H1,
		H2,
		P,
		ProductStudy,
		RadioChoice,
		Section
	} from '#lib/components';
	import { beerConcepts, wineConcepts } from './options';
	import { ContentLayout } from '#lib/layouts';
	import { onMount } from 'svelte';

	// consts
	const controlId = $props.id();

	// $state
	let beerConceptId = $state('coast');
	let elastic = $state('Black');
	let isReady = $state(false);
	let isWineBack = $state(false);
	let wineConceptId = $state('estate');

	// $derived
	const beerConcept = $derived(
		beerConcepts.find((concept) => concept.id === beerConceptId) ?? beerConcepts[0]
	);
	const wineConcept = $derived(
		wineConcepts.find((concept) => concept.id === wineConceptId) ?? wineConcepts[0]
	);

	// $effects
	onMount(() => {
		isReady = true;
	});
</script>

{#snippet introduction()}
	<P variants={['eyebrow']}>Markets / Beverage</P>
	<H1 variants={['h2.variant.section']}>Beverage labels &amp; hang tags</H1>
	<P class="mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
		A can goes from the filling line to the cooler. A growler comes back for a refill. Compare a
		printed wrap, a removable neck tag and a wine label on glass.
	</P>
{/snippet}

{#snippet callToAction()}
	<H2 class="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">Plan your next label.</H2>
	<P class="max-w-xl text-lg text-gray-600 dark:text-gray-300">
		Send your artwork, a container sample, or the tag you have in mind. We'll work through shape,
		print layout, application conditions, and attachments for your project.
	</P>
	<A href="/contact#contact-inquiry" variants={['button.base', 'button.variant.large']}>
		<ActionLabel>Plan your beverage project</ActionLabel>
	</A>
{/snippet}

<Div data-beverage-ready={isReady}>
	<ContentLayout
		chapters={[
			['beverage-beer', 'Can labels'],
			['beverage-growlers', 'Growler tags'],
			['beverage-wine', 'Wine labels']
		]}
		image="/images/products/terra.webp"
		{callToAction}
		{introduction}
	>
		<Section
			id="beverage-beer"
			variants={['surfaceAlternate']}
			aria-labelledby="beverage-beer-heading"
		>
			<Container class="py-16 lg:py-24">
				<H2 id="beverage-beer-heading" variants={['section']} class="mb-10 text-left">
					Can labels
				</H2>
				<Div class="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
					<ProductStudy
						src="/images/studies/can.webp"
						alt="Craft beer can with a coastal label"
						class="lg:sticky lg:top-24"
					>
						<P data-beer-preview>Label concept &middot; {beerConcept.title}</P>
					</ProductStudy>
					<Div class="py-2 lg:pl-10">
						<P class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
							We've produced beer can labels for craft brewers. Whether you're building a core range
							or giving a seasonal release its own look, make the artwork part of what draws people
							to the can.
						</P>
						<P class="mt-6 text-sm font-medium">Explore an artwork direction</P>
						<Div
							role="radiogroup"
							aria-label="Beer artwork direction"
							class="mt-3 grid gap-4 sm:grid-cols-3"
						>
							{#each beerConcepts as concept (concept.id)}<RadioChoice
									name={`${controlId}-beer-concept`}
									value={concept.id}
									bind:group={beerConceptId}
								>
									{concept.name}
								</RadioChoice>{/each}
						</Div>
						<P class="mt-4 min-h-12 text-sm text-gray-600 dark:text-gray-300">
							{beerConcept.description}
						</P>

						<P class="mt-6 text-gray-600 dark:text-gray-300">
							Start with your container and application process. Share when the labels are applied
							and whether they will encounter refrigeration, condensation, or moisture so we can
							discuss the right construction.
						</P>
						<P class="mt-6 text-sm text-gray-500 dark:text-gray-400">
							These design ideas are fictional. Final dimensions, materials, and required product
							copy are planned for your beverage.
						</P>
					</Div>
				</Div>
			</Container>
		</Section>

		<Section
			id="beverage-growlers"
			variants={['surface']}
			aria-labelledby="beverage-growlers-heading"
		>
			<Container class="py-16 lg:py-24">
				<H2 id="beverage-growlers-heading" variants={['section']} class="mb-10 text-left">
					Growler tags
				</H2>
				<Div class="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
					<Div class="order-last py-2 lg:pl-10">
						<P class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
							Add a tag around the growler neck with elastic. Give your brewery identity, the brew
							name, and a fill reference a place of their own, or use the space for a message from
							your taproom.
						</P>
						<P class="mt-6 text-sm font-medium">Choose an elastic color</P>
						<Div
							role="radiogroup"
							aria-label="Growler elastic color"
							class="mt-3 grid grid-cols-2 gap-4"
						>
							{#each ['Black', 'White'] as option (option)}<RadioChoice
									name={`${controlId}-elastic`}
									value={option}
									bind:group={elastic}
								>
									{option}
								</RadioChoice>{/each}
						</Div>

						<P class="mt-6 text-gray-600 dark:text-gray-300">
							The example uses our standard tag shape and a patch at the hole. Bring your growler
							sample so we can plan the tag size and elastic fit together.
						</P>
						<A href="/capabilities/attachments" class="mt-6 inline-flex">
							<ActionLabel>Explore attachments</ActionLabel>
						</A>
						<P class="mt-6 text-sm text-gray-500 dark:text-gray-400">
							The photo shows one attachment option. The tag is not a tamper seal or a substitute
							for required container labeling.
						</P>
					</Div>
					<ProductStudy
						src="/images/studies/growler.webp"
						alt="Neck tag on a glass growler"
						class="lg:sticky lg:top-24"
					>
						<P data-growler-preview>Attachment &middot; {elastic} elastic</P>
					</ProductStudy>
				</Div>
			</Container>
		</Section>

		<Section
			id="beverage-wine"
			variants={['surfaceAlternate']}
			aria-labelledby="beverage-wine-heading"
		>
			<Container class="py-16 lg:py-24">
				<H2 id="beverage-wine-heading" variants={['section']} class="mb-10 text-left">
					Wine labels
				</H2>
				<Div class="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
					<ProductStudy
						src="/images/studies/wine.webp"
						alt="Printed wine label on glass"
						class="lg:sticky lg:top-24"
					>
						<FlipPreview bind:isBack={isWineBack}>
							{#snippet details(isReverseVisible: boolean)}{#if isReverseVisible}{wineConcept.name} &middot;
									Tasting notes and winery story{:else}{wineConcept.name} &middot; Winery and wine name{/if}{/snippet}
						</FlipPreview>
					</ProductStudy>
					<Div class="py-2 lg:pl-10">
						<P class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
							A wine label can introduce the name, establish a visual character, and leave room for
							the story on the reverse. Explore two design directions, then compare both sides to
							see how the back label carries the conversation forward.
						</P>
						<Div
							role="radiogroup"
							aria-label="Wine artwork direction"
							class="mt-8 grid grid-cols-2 gap-4"
						>
							{#each wineConcepts as concept (concept.id)}<RadioChoice
									name={`${controlId}-wine-concept`}
									value={concept.id}
									bind:group={wineConceptId}
								>
									{concept.name}
								</RadioChoice>{/each}
						</Div>
						<P class="mt-4 min-h-12 text-sm text-gray-600 dark:text-gray-300">
							{wineConcept.description}
						</P>
						<P class="mt-6 text-gray-600 dark:text-gray-300">
							Plan the front and back as a connected pair. Share the bottle shape, your artwork, and
							any chilled-service or ice-bucket exposure so material and application requirements
							can be considered together.
						</P>
						<A href="/capabilities/full-color-printing" class="mt-6 inline-flex">
							<ActionLabel>Explore full-color printing</ActionLabel>
						</A>
						<P class="mt-6 text-sm text-gray-500 dark:text-gray-400">
							Fictional design concepts, not production-ready alcohol labels. Supply the approved
							product information for your project; finishes and performance are confirmed
							separately.
						</P>
					</Div>
				</Div>
			</Container>
		</Section>
	</ContentLayout>
</Div>
