<script lang="ts">
	// Imports
	import {
		A,
		ActionLabel,
		Br,
		Container,
		Div,
		H2,
		H3,
		H4,
		P,
		ProductStudy,
		RadioChoice,
		Range,
		Section,
		Span,
		StockTag,
		WeatherTag
	} from '#lib/components';
	import { Check, Droplets, Hand, Link, Wind } from '#lib/icons';
	import { ContentLayout } from '#lib/layouts';
	import { floatIllustration } from '#lib/attachments';
	import type { Snippet } from 'svelte';
	import { syntheticMaterials } from './materials';
	import { twMerge } from 'tailwind-merge';

	// consts
	const controlId = $props.id();

	// $props()
	let { introduction, isStandalone = false }: { introduction: Snippet; isStandalone?: boolean } =
		$props();

	// $state
	let selectedMaterial = $state<string>('tyvek');
	let windStrength = $state(0);

	// $derived
	const isStorm = $derived(windStrength >= 50);
	const material = $derived(syntheticMaterials.find((item) => item.id === selectedMaterial)!);
	const sampleHref = $derived(
		`mailto:sales@abtl.com?subject=${encodeURIComponent('Synthetic tag samples')}&body=${encodeURIComponent(`I'd like to compare synthetic tag materials.\nMaterial of interest: ${material.name}\nApplication: \nOutdoor exposure and handling: \nAttachment: \nQuantity: \nSample shipping address: `)}`
	);
</script>

{#snippet constrained(children: Snippet, index: number)}
	{#if isStandalone}
		<Section variants={[index % 2 === 0 ? 'surfaceAlternate' : 'surface']}>
			<Container>{@render children()}</Container>
		</Section>
	{:else}{@render children()}{/if}
{/snippet}

{#snippet weather()}
	<Section
		variants={['dialogSection']}
		data-synthetic-section="weather"
		aria-labelledby="synthetic-weather-heading"
	>
		<H3
			id="synthetic-weather-heading"
			variants={['h2.variant.section']}
			class="mb-10 scroll-mt-20 text-center"
		>
			Weather resistance
		</H3>
		<Div class="grid items-center gap-4 lg:grid-cols-5">
			<Div class="order-last lg:col-span-2 lg:pl-10">
				<P variants={['dialogBody']} class="mt-6">
					A tag outside has more to contend with than a little rain. Handling, movement, and the way
					it is attached all matter. Our waterproof synthetic materials give outdoor identification
					a tougher starting point.
				</P>
				<Div class="mt-8 space-y-5">
					<Div class="flex gap-4">
						<Droplets class="mt-1 size-5 shrink-0 text-primary-500" aria-hidden="true" />
						<Div>
							<H4 class="text-base font-medium">Waterproof materials</H4>
							<P class="mt-1 text-sm text-gray-600 dark:text-gray-300">
								Stock options made for applications beyond the indoors.
							</P>
						</Div>
					</Div>
					<Div class="flex gap-4">
						<Hand class="mt-1 size-5 shrink-0 text-primary-500" aria-hidden="true" />
						<Div>
							<H4 class="text-base font-medium">Durability for the way you work</H4>
							<P class="mt-1 text-sm text-gray-600 dark:text-gray-300">
								Match tear resistance and feel to the handling your tag will see.
							</P>
						</Div>
					</Div>
					<Div class="flex gap-4">
						<Link class="mt-1 size-5 shrink-0 text-primary-500" aria-hidden="true" />
						<Div>
							<H4 class="text-base font-medium">A considered connection</H4>
							<P class="mt-1 text-sm text-gray-600 dark:text-gray-300">
								Confirm hole and attachment compatibility for each material. Patching is not
								appropriate for every synthetic stock.
							</P>
						</Div>
					</Div>
				</Div>
			</Div>
			<Div class="lg:col-span-3">
				<ProductStudy
					src="/images/studies/synthetic.webp"
					alt="Water beading on an outdoor identification tag"
					selection={JSON.stringify([windStrength])}
				>
					<Div variants={['illustration']} data-illustration-surface class="">
						<Div class="absolute inset-x-6 top-6 z-10 flex items-center justify-between gap-4">
							<Span class="text-xs font-medium tracking-widest uppercase">Out in the elements</Span>
							<Span class="flex items-center gap-2 text-xs">
								<Span
									class={twMerge(
										'size-1.5 rounded-full',
										isStorm ? 'bg-secondary-500' : 'bg-primary-500'
									)}
								/>{isStorm ? 'Wind + rain' : 'A passing shower'}
							</Span>
						</Div>
						<Div {@attach floatIllustration}>
							<WeatherTag class="min-h-100 sm:min-h-128" isBackdropVisible={false} {windStrength} />
						</Div>
					</Div>
				</ProductStudy>
				<Div class="relative space-y-4 px-6 pb-6">
					<P class="flex items-center justify-between gap-4 text-sm">
						<Span class="flex items-center gap-2">
							<Wind class="size-4" aria-hidden="true" />Wind strength
						</Span>
						<Span aria-hidden="true">{windStrength}%</Span>
					</P>
					<Range
						bind:value={windStrength}
						min={0}
						max={100}
						step={1}
						isLabelVisible={false}
						aria-label="Wind strength"
						aria-valuetext={`${windStrength}%`}
						class="h-6 w-full rounded-sm focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-primary-600 dark:focus-within:outline-primary-300"
						data-weather-control
					>
						{#snippet thumb()}
							<Div
								class="my-1 aspect-square h-4 rounded-full bg-primary-500 ring-2 ring-gray-950 dark:ring-gray-50"
								data-wind-thumb
							/>
						{/snippet}
					</Range>
				</Div>
			</Div>
		</Div>
	</Section>
{/snippet}

{#snippet explorer()}
	<Section
		variants={['dialogSection']}
		data-synthetic-section="materials"
		aria-labelledby="synthetic-material-heading"
	>
		<H3
			id="synthetic-material-heading"
			variants={['h2.variant.section']}
			class="mb-10 scroll-mt-20 text-center"
		>
			Compare materials
		</H3>
		<Div class="grid gap-4 lg:grid-cols-2">
			<Div></Div>
			<P variants={['dialogBody']} class="lg:self-end">
				Plan synthetic tags and labels around their use. Ask about flood coating for a solid
				background color on a synthetic material, and confirm the stock, ink coverage, and finish
				with our team. These five are waterproof stock options for outdoor use. The differences are
				in the construction, surface, handling, and value. Explore a starting point, then compare
				samples for your application.
			</P>
		</Div>
		<Div
			class="mt-10 flex flex-wrap gap-2"
			role="radiogroup"
			aria-label="Explore synthetic materials"
		>
			{#each syntheticMaterials as option (option.id)}
				<RadioChoice
					bind:group={selectedMaterial}
					value={option.id}
					name={`${controlId}-material`}
					data-synthetic-material={option.id}
				>
					{option.name}
				</RadioChoice>
			{/each}
		</Div>
		<Div
			class="mt-6 grid gap-4 overflow-hidden rounded-sm bg-gray-100 lg:grid-cols-5 dark:bg-gray-900"
		>
			<ProductStudy
				src="/images/studies/pine.webp"
				alt="Weather-exposed nursery tag"
				selection={JSON.stringify([selectedMaterial])}
				class="lg:col-span-2"
			>
				<Div
					variants={['illustration']}
					data-illustration-surface
					class="flex min-h-80 items-center justify-center p-8"
				>
					<Span class="absolute top-5 left-6 text-xs font-medium tracking-widest uppercase">
						Material / 0{syntheticMaterials.indexOf(material) + 1}
					</Span>
					<Div {@attach floatIllustration} class="relative w-36">
						<Div
							class="relative w-full -rotate-6 drop-shadow-lg hover:rotate-0 motion-safe:transition-transform motion-safe:duration-500"
						>
							<StockTag class="w-full text-white" />
							<Div class="absolute inset-x-4 top-1/3 text-gray-950">
								<Span class="text-xs font-medium text-gray-950 dark:text-gray-950">
									SYNTHETIC STOCK
								</Span>
								<P class="mt-3 text-2xl font-semibold text-gray-950 dark:text-gray-950">
									{material.name}
								</P>
								<Span class="mt-4 block h-1 w-12 bg-primary-500" />
								<P class="mt-4 text-xs text-gray-950 dark:text-gray-950">
									Made for life<Br />out in the open.
								</P>
							</Div>
						</Div>
					</Div>
				</Div>
			</ProductStudy>
			<Div
				class="flex flex-col justify-center p-6 sm:p-10 lg:col-span-3"
				aria-live="polite"
				aria-atomic="true"
				data-material-detail
			>
				<H4 class="text-2xl sm:text-3xl">{material.heading}</H4>
				<P class="mt-4 leading-relaxed text-gray-600 dark:text-gray-300">
					{material.description}
				</P>
				<Div class="mt-8 grid gap-4 sm:grid-cols-2">
					<Div>
						<P class="flex items-center gap-2 text-sm font-semibold">
							<Check class="size-4 text-primary-500" aria-hidden="true" />Why consider it
						</P>
						<P class="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
							{material.strength}
						</P>
					</Div>
					<Div>
						<P class="text-sm font-semibold">What to weigh</P>
						<P class="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
							{material.consideration}
						</P>
					</Div>
				</Div>
				<Div class="mt-6 border-t border-gray-300 pt-6 dark:border-gray-700">
					<P class="text-sm font-semibold">Application starting point</P>
					<P class="mt-2 text-sm text-gray-600 dark:text-gray-300">
						{material.application}
					</P>
				</Div>
				{#if material.source}
					<A
						href={material.source}
						class="mt-6 inline-flex items-center gap-1 self-start text-xs"
						target="_blank"
						rel="noreferrer"
					>
						<ActionLabel>{material.sourceName}</ActionLabel>
					</A>
				{/if}
			</Div>
		</Div>
		<A
			href="/capabilities/attachments"
			variants={['button.base', 'button.variant.neutral-outline']}
			class="mt-8"
		>
			<ActionLabel>Explore reinforcement &amp; attachments</ActionLabel>
		</A>
	</Section>
{/snippet}

{#snippet callToAction()}
	<H2 class="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
		Request material samples.
	</H2>
	<P class="max-w-xl text-lg text-gray-600 dark:text-gray-300">
		Request individual materials or a selection of synthetic samples. Tell us where your tags will
		work and how they'll be attached.
	</P>
	<A variants={['button.base', 'button.variant.large']} href={sampleHref} data-synthetic-samples>
		<ActionLabel>Request Synthetic Samples</ActionLabel>
	</A>
{/snippet}

<Div data-synthetic-content>
	<ContentLayout
		chapters={[
			['synthetic-weather-heading', 'Weather resistance'],
			['synthetic-material-heading', 'Compare materials']
		]}
		image="/images/studies/synthetic.webp"
		callToActionAttributes={{ 'data-synthetic-section': 'samples' }}
		{callToAction}
		{introduction}
		{isStandalone}
	>
		{@render constrained(weather, 0)}
		{@render constrained(explorer, 1)}
	</ContentLayout>
</Div>
