<script lang="ts">
	// Imports
	import {
		A,
		ActionLabel,
		Button,
		Container,
		Div,
		EditorialPhoto,
		H2,
		H3,
		P,
		PosterType,
		ProductStudy,
		RadioChoice,
		Section,
		Span,
		WarehouseScene
	} from '#lib/components';
	import { Boxes, Check, RotateCcw, Truck } from '#lib/icons';
	import { ContentLayout } from '#lib/layouts';
	import type { Snippet } from 'svelte';
	import { twMerge } from 'tailwind-merge';
	import warehouse from '#lib/assets/tags/photos/blue-warehouse.webp';

	// consts
	const allocations = [2, 4, 6];
	const controlId = $props.id();
	const stages = ['Produce', 'Warehouse', 'Release'];

	// helpers
	const releaseStock = () => {
		if (stock < quantity) return;
		stock -= quantity;
		releases += 1;
	};
	const resetStock = () => {
		releases = 0;
		stock = 24;
	};

	// $props()
	let { introduction, isStandalone = false }: { introduction: Snippet; isStandalone?: boolean } =
		$props();

	// $state
	let isStocked = $state(true);
	let quantity = $state(4);
	let releases = $state(0);
	let stock = $state(24);
</script>

{#snippet constrained(children: Snippet, index: number)}
	{#if isStandalone}
		<Section variants={[index % 2 === 0 ? 'surfaceAlternate' : 'surface']}>
			<Container>{@render children()}</Container>
		</Section>
	{:else}{@render children()}{/if}
{/snippet}

{#snippet volume()}
	<Section
		variants={['dialogSection']}
		data-warehouse-section="volume"
		aria-labelledby="warehouse-volume-heading"
	>
		<H3
			id="warehouse-volume-heading"
			variants={['h2.variant.section']}
			class="mb-10 scroll-mt-20 text-center"
		>
			<PosterType ink="blue" text="Production runs" />
		</H3>
		<Div class="grid items-center gap-4 lg:grid-cols-5">
			<Div class="order-last lg:col-span-2 lg:pl-10">
				<P variants={['dialogBody']} class="mt-6">
					Compare a single production run with smaller repeat orders. Start with the designs you
					expect to keep using, then flag any phone numbers, prices or seasonal wording that may
					change before the last release. We can warehouse the finished pieces and ship portions as
					you need them.
				</P>
				<Div class="mt-8 flex items-center gap-3 text-primary-600 dark:text-primary-300">
					<Boxes class="size-5 shrink-0" aria-hidden="true" />
					<Span class="text-sm font-medium">One production run. Multiple releases.</Span>
				</Div>
			</Div>
			<EditorialPhoto
				src="/images/studies/storage.webp"
				alt="Labeled cartons on warehouse racks"
				loading="lazy"
				class="aspect-video w-full lg:col-span-3"
			/>
		</Div>
	</Section>
{/snippet}

{#snippet shelf()}
	<Section
		variants={['dialogSection']}
		data-warehouse-section="shelf"
		aria-labelledby="warehouse-shelf-heading"
	>
		<H3
			id="warehouse-shelf-heading"
			variants={['h2.variant.section']}
			class="mb-10 scroll-mt-20 text-center"
		>
			<PosterType ink="blue" text="Stock releases" />
		</H3>
		<Div class="mx-auto max-w-3xl text-center">
			<P variants={['dialogBody']} class="mt-6">
				A release sends part of an existing print run to a location you choose. Select a quantity
				and try a release below. Check the balance before you plan the next delivery.
			</P>
		</Div>
		<Div
			class="mt-10 grid gap-4 overflow-hidden rounded-sm bg-gray-100 lg:grid-cols-3 dark:bg-gray-900"
		>
			<Div class="relative min-w-0 lg:col-span-2">
				<ProductStudy src={warehouse} alt="Inventory tag in a warehouse">
					<WarehouseScene class="h-48" release={releases} {stock} />
				</ProductStudy>
			</Div>
			<Div class="flex flex-col justify-center gap-6 p-6 sm:p-8">
				<Div aria-live="polite" aria-atomic="true">
					<P variants={['eyebrow']}>On the shelf</P>
					<P class="mt-2 text-6xl font-medium tabular-nums" data-warehouse-count>
						{stock}<Span class="ml-2 text-base text-gray-500 dark:text-gray-400">cartons</Span>
					</P>
				</Div>
				<Div>
					<P class="mb-3 text-sm font-medium">Try a release</P>
					<Div class="flex flex-wrap gap-2" role="radiogroup" aria-label="Demo release quantity">
						{#each allocations as amount (amount)}
							<RadioChoice bind:group={quantity} value={amount} name={`${controlId}-quantity`}>
								{amount} cartons
							</RadioChoice>
						{/each}
					</Div>
				</Div>
				<Button onclick={releaseStock} disabled={stock < quantity} data-warehouse-release-button>
					<ActionLabel>Release from stock</ActionLabel>
				</Button>
				<P class="text-sm text-gray-600 dark:text-gray-300" role="status" data-warehouse-status>
					{releases === 0
						? 'Choose a quantity and watch it leave the shelf.'
						: `${24 - stock} cartons released. ${stock} remain for your next request.`}
				</P>
				<Button variants={['neutral-outline']} class="self-start" onclick={resetStock}>
					<RotateCcw class="size-4" aria-hidden="true" />Reset demo
				</Button>
			</Div>
		</Div>
	</Section>
{/snippet}

{#snippet timing()}
	<Section
		variants={['dialogSection']}
		data-warehouse-section="timing"
		aria-labelledby="warehouse-timing-heading"
	>
		<H3
			id="warehouse-timing-heading"
			variants={['h2.variant.section']}
			class="mb-10 scroll-mt-20 text-center"
		>
			<PosterType ink="blue" text="Delivery timing" />
		</H3>
		<Div class="grid items-center gap-4 lg:grid-cols-[1.15fr_1fr]">
			<Div class="order-last lg:pl-8">
				<P variants={['dialogBody']} class="mt-6">
					Production takes place before the need becomes urgent. Warehousing moves that step out of
					your next release, so your team can draw on finished inventory instead of waiting for it
					to be made.
				</P>
				<P class="mt-6 text-sm text-gray-500 dark:text-gray-400">
					Release availability depends on remaining stock. Shipping arrangements and transit time
					are separate from production.
				</P>
			</Div>
			<Div class="rounded-sm bg-gray-100 p-6 sm:p-10 dark:bg-gray-900">
				<Div class="flex flex-wrap gap-2" role="radiogroup" aria-label="Compare order workflows">
					<RadioChoice bind:group={isStocked} value={false} name={`${controlId}-workflow`}>
						New production
					</RadioChoice>
					<RadioChoice bind:group={isStocked} value={true} name={`${controlId}-workflow`}>
						Warehoused stock
					</RadioChoice>
				</Div>
				<Div class="mt-8 space-y-4">
					{#each stages as stage, index (stage)}
						<Div
							class={twMerge(
								'flex items-center gap-4 rounded-sm p-4 motion-safe:transition-all motion-safe:duration-500',
								isStocked && index < 2
									? 'bg-white/60 text-gray-500 dark:bg-gray-950/50 dark:text-gray-400'
									: 'bg-primary-500 text-white'
							)}
						>
							<Span
								class="flex size-9 shrink-0 items-center justify-center rounded-sm bg-current/10"
							>
								{#if isStocked && index < 2}
									<Check class="size-5" aria-hidden="true" />
								{:else if index === 2}
									<Truck class="size-5" aria-hidden="true" />
								{:else}
									<Boxes class="size-5" aria-hidden="true" />
								{/if}
							</Span>
							<Span class="flex-1 font-medium">{stage}</Span>
							<Span class="text-xs">
								{isStocked && index < 2
									? 'Already done'
									: index === 2
										? 'Next shipment'
										: 'Still ahead'}
							</Span>
						</Div>
					{/each}
				</Div>
				<P class="mt-6 text-sm" aria-live="polite" data-warehouse-workflow>
					{isStocked
						? 'The production work is behind you. Release from available stock.'
						: 'A new run starts with production, before finished goods are ready to ship.'}
				</P>
			</Div>
		</Div>
	</Section>
{/snippet}

{#snippet callToAction()}
	<H2 class="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
		<PosterType ink="blue" text="Plan your releases." />
	</H2>
	<P class="max-w-xl text-lg text-gray-600 dark:text-gray-300">
		List each design, its expected use at each branch and the dates you have in mind. If the artwork
		changes seasonally, include the last date a branch can use the current version.
	</P>
	<A
		variants={['button.base', 'button.variant.large']}
		href="mailto:sales@abtl.com?subject=Warehousing%20%26%20scheduled%20releases&body=Tags%20or%20labels%3A%0AEstimated%20total%20quantity%3A%0ATypical%20release%20quantity%3A%0ARelease%20frequency%3A%0AShip-to%20locations%3A"
	>
		<ActionLabel>Plan your stock & releases</ActionLabel>
	</A>
{/snippet}

<Div data-warehouse-content>
	<ContentLayout
		chapters={[
			['warehouse-volume-heading', 'Production runs'],
			['warehouse-shelf-heading', 'Stock releases'],
			['warehouse-timing-heading', 'Delivery timing']
		]}
		image={warehouse}
		callToActionAttributes={{ 'data-warehouse-section': 'contact' }}
		{callToAction}
		{introduction}
		{isStandalone}
	>
		{@render constrained(volume, 0)}
		{@render constrained(shelf, 1)}
		{@render constrained(timing, 2)}
	</ContentLayout>
</Div>
