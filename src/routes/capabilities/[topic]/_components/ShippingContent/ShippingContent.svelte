<script lang="ts">
	// Imports
	import {
		A,
		ActionLabel,
		Br,
		Container,
		Div,
		EditorialPhoto,
		H2,
		H3,
		P,
		PosterType,
		RadioChoice,
		Section,
		ShippingGlobe,
		Span
	} from '#lib/components';
	import { ContentLayout } from '#lib/layouts';
	import {
		internationalLocations,
		shippedStateCount
	} from '../../../../../lib/components/ShippingGlobe/shippingLocations';
	import { MapPin } from '#lib/icons';
	import warehouse from '#lib/assets/tags/photos/blue-warehouse.webp';
	import type { Snippet } from 'svelte';
	import { twMerge } from 'tailwind-merge';

	// consts
	const controlId = $props.id();
	const shippingArtworkClass = 'overflow-hidden rounded-sm bg-gray-100 dark:bg-gray-800';

	// $props()
	let { introduction, isStandalone = false }: { introduction: Snippet; isStandalone?: boolean } =
		$props();

	// $state
	let selectedLocationId = $state(internationalLocations[0].id);
</script>

{#snippet constrained(children: Snippet, index: number)}
	{#if isStandalone}
		<Section variants={[index % 2 === 0 ? 'surfaceAlternate' : 'surface']}>
			<Container>{@render children()}</Container>
		</Section>
	{:else}{@render children()}{/if}
{/snippet}

{#snippet domestic()}
	<Section
		variants={['dialogSection']}
		data-shipping-section="domestic"
		aria-labelledby="shipping-domestic-heading"
	>
		<H3
			id="shipping-domestic-heading"
			variants={['h2.variant.section']}
			class="mb-10 scroll-mt-20 text-center"
		>
			<PosterType ink="blue" text="Domestic shipping" />
		</H3>
		<Div class="grid items-center gap-4 lg:grid-cols-[1.15fr_1fr]">
			<Div class="order-last lg:pl-8">
				<P variants={['dialogBody']} class="mt-6">
					We ship tags and labels to all 50 states, including Alaska and Hawaii. For a split
					delivery, list each location on a separate line with its product code, quantity and
					requested arrival date. Include the name the receiving team expects to see on the carton.
				</P>
				<Div class="mt-8 flex items-center gap-5">
					<Span
						class="text-8xl font-semibold tracking-tight text-primary-500 tabular-nums dark:text-primary-400"
						aria-hidden="true"
						data-count-up={shippedStateCount}
						data-shipping-state-count
					>
						{shippedStateCount}
					</Span>
					<P class="max-w-36">states.<Br />One place to start.</P>
					<Span class="sr-only">Shipping to all 50 states.</Span>
				</Div>
			</Div>
			<EditorialPhoto
				src="/images/studies/storage.webp"
				alt="Finished stock in the warehouse"
				loading="lazy"
				class="aspect-5/4"
			/>
		</Div>
	</Section>
{/snippet}

{#snippet international()}
	<Section
		variants={['dialogSection']}
		data-shipping-section="international"
		aria-labelledby="shipping-international-heading"
	>
		<H3
			id="shipping-international-heading"
			variants={['h2.variant.section']}
			class="mb-10 scroll-mt-20 text-center"
		>
			<PosterType ink="blue" text="International shipping" />
		</H3>
		<Div class="grid items-center gap-4 lg:grid-cols-2">
			<Div class="order-2 lg:order-1">
				<Div class={twMerge(shippingArtworkClass, 'relative')}>
					<ShippingGlobe activeLocationId={selectedLocationId} />
				</Div>
			</Div>
			<Div class="order-1 lg:order-2">
				<P variants={['dialogBody']} class="mt-6">
					Start with the destination country, city and postal code. Let us know who receives the
					cartons and whether the shipment needs a purchase order or other reference on the outside.
					Choose a destination below to see it on the globe.
				</P>
				<P class="mt-8 mb-3 text-sm font-medium">Some of our recent shipments</P>
				<Div
					class="flex flex-wrap gap-2"
					role="radiogroup"
					aria-label="Actual international destinations"
				>
					{#each internationalLocations as location (location.id)}
						<RadioChoice
							bind:group={selectedLocationId}
							value={location.id}
							name={`${controlId}-destination`}
						>
							<MapPin class="size-4" aria-hidden="true" />{location.countryName}
						</RadioChoice>
					{/each}
				</Div>
			</Div>
		</Div>
	</Section>
{/snippet}

{#snippet invitation()}
	<H2
		id="shipping-contact-heading"
		class="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl"
	>
		<PosterType ink="blue" text="Where do you need delivery?" />
	</H2>
	<P class="max-w-xl text-lg text-gray-600 dark:text-gray-300">
		Send the delivery list with your product details. Mark any date tied to an event, opening or
		production run so we can discuss timing before you approve the job.
	</P>
	<A
		href="mailto:sales@abtl.com?subject=Shipping%20inquiry&body=Destination%3A%0ATags%20or%20labels%20needed%3A%0AQuantity%3A%0ATiming%3A"
		variants={['button.base', 'button.variant.large']}
	>
		<ActionLabel>Talk about shipping</ActionLabel>
	</A>
{/snippet}

{#snippet callToAction()}
	{@render invitation()}
{/snippet}

<Div data-shipping-content>
	<ContentLayout
		chapters={[
			['shipping-domestic-heading', 'Domestic shipping'],
			['shipping-international-heading', 'International shipping']
		]}
		image={warehouse}
		callToActionAttributes={{
			'data-shipping-section': 'contact',
			'aria-labelledby': 'shipping-contact-heading'
		}}
		{callToAction}
		{introduction}
		{isStandalone}
	>
		{@render constrained(domestic, 0)}
		{@render constrained(international, 1)}
	</ContentLayout>
</Div>
