<script lang="ts">
	// Imports

	import {
		A,
		ActionLabel,
		Container,
		Div,
		H2,
		H3,
		P,
		ProductStudy,
		RadioChoice,
		Section,
		Span
	} from '#lib/components';
	import barcodePhoto from './artwork/applications/scannable.webp';
	import { ContentLayout } from '#lib/layouts';
	import DataApplications from './DataApplications.svelte';
	import DataFormats from './DataFormats.svelte';
	import DataPlanning from './DataPlanning.svelte';
	import { fade } from 'svelte/transition';
	import { MediaQuery } from 'svelte/reactivity';
	import type { Snippet } from 'svelte';
	import { ticketExamples } from './ticketExamples';
	import { twMerge } from 'tailwind-merge';
	import VariableDataTag from './VariableDataTag.svelte';

	// consts
	const controlId = $props.id();
	const dataArtworkClass =
		'rounded-sm bg-gradient-to-br from-primary-100 via-gray-100 to-secondary-100 dark:from-primary-950 dark:via-gray-900 dark:to-secondary-950';
	const motionPreference = new MediaQuery('(prefers-reduced-motion: reduce)', true);

	// $props()
	let { introduction, isStandalone = false }: { introduction: Snippet; isStandalone?: boolean } =
		$props();

	// $state
	let selectedTicketIndex = $state(0);

	// $derived
	const selectedTicket = $derived(ticketExamples[selectedTicketIndex]);
</script>

{#snippet constrained(children: Snippet, index: number)}
	{#if isStandalone}
		<Section variants={[index % 2 === 0 ? 'surfaceAlternate' : 'surface']}>
			<Container>{@render children()}</Container>
		</Section>
	{:else}{@render children()}{/if}
{/snippet}

{#snippet studio()}
	<Section
		variants={['dialogSection']}
		data-variable-section="studio"
		aria-labelledby="variable-studio-heading"
	>
		<H3
			id="variable-studio-heading"
			variants={['h2.variant.section']}
			class="mb-10 scroll-mt-20 text-center"
		>
			Variable data studio
		</H3>
		<Div class="grid items-center gap-4 lg:grid-cols-[1.15fr_1fr]">
			<Div class="order-last lg:pl-8">
				<P variants={['dialogBody']} class="mt-6">
					One tag. A set of matching references. Print a name and number, then carry that reference
					across each detachable section in text and Data Matrix form.
				</P>
				<P class="mt-6 text-sm text-gray-500 dark:text-gray-400">
					Choose a sample record to see the printed information change.
				</P>
				<Div class="mt-6 space-y-2" role="radiogroup" aria-label="Sample data records">
					{#each ticketExamples as record, index (record.reference)}
						<RadioChoice
							bind:group={selectedTicketIndex}
							value={index}
							name={`${controlId}-record`}
							class="flex w-full items-center justify-between gap-3 rounded-sm bg-white px-4 py-4 text-left text-gray-950 inset-ring-1 inset-ring-gray-200 hover:bg-primary-50 hover:text-gray-950 focus:bg-primary-50 focus:text-gray-950 dark:bg-gray-900 dark:text-gray-50 dark:inset-ring-gray-800 dark:hover:bg-gray-800 dark:hover:text-gray-50 dark:focus:bg-gray-800 dark:focus:text-gray-50"
							aria-label={`Sample ${record.number}, reference ${record.reference}`}
						>
							<Span class="font-mono text-xs sm:text-sm">{record.number}</Span>
							<Span class="min-w-0 flex-1 text-sm">
								{record.reference}
							</Span>
						</RadioChoice>
					{/each}
				</Div>
			</Div>
			<ProductStudy
				src="/images/products/claim.webp"
				alt="Matching numbered sections on a claim ticket"
				selection={selectedTicketIndex}
			>
				<Div
					class={twMerge(
						dataArtworkClass,
						'flex min-h-128 flex-col items-center justify-center gap-8 p-6 sm:p-10'
					)}
				>
					<Div
						class="flex min-h-112 w-full items-center justify-center"
						aria-live="polite"
						aria-atomic="true"
					>
						{#key selectedTicket.reference}
							<Div
								inTransition={[fade, { duration: motionPreference.current ? 0 : 180 }]}
								class="w-44 sm:w-48"
								data-variable-output
							>
								<VariableDataTag record={selectedTicket} />
							</Div>
						{/key}
					</Div>
				</Div>
			</ProductStudy>
		</Div>
	</Section>
{/snippet}

{#snippet applications()}<DataApplications />{/snippet}
{#snippet formats()}<DataFormats record={selectedTicket} />{/snippet}
{#snippet planning()}<DataPlanning />{/snippet}

{#snippet callToAction()}
	<H2 class="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
		What changes on each piece?
	</H2>
	<P class="max-w-xl text-lg text-gray-600 dark:text-gray-300">
		Tell us what stays the same, what changes, and how your tags or labels will be used. We'll work
		through the printing details with you.
	</P>
	<A
		variants={['button.base', 'button.variant.large']}
		href="mailto:sales@abtl.com?subject=Variable%20data%20printing&body=Tags%20or%20labels%3A%0AFields%20that%20change%3A%0ACodes%20or%20numbering%3A%0AQuantity%3A%0AHow%20they%20will%20be%20used%3A"
	>
		<ActionLabel>Plan your variable data project</ActionLabel>
	</A>
{/snippet}

<Div data-variable-content>
	<ContentLayout
		chapters={[['variable-studio-heading', 'Variable data studio']]}
		image={barcodePhoto}
		callToActionAttributes={{ 'data-variable-section': 'contact' }}
		{callToAction}
		{introduction}
		{isStandalone}
	>
		{@render constrained(studio, 0)}
		{@render constrained(applications, 1)}
		{@render constrained(formats, 2)}
		{@render constrained(planning, 3)}
	</ContentLayout>
</Div>
