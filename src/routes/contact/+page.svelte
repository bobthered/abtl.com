<script lang="ts">
	// Imports
	import {
		A,
		Address,
		Br,
		Container,
		Div,
		H1,
		H2,
		Main,
		P,
		PosterType,
		Section
	} from '#lib/components';
	import { ArrowUpRight } from '#lib/icons';
	import { contactDetails } from '#lib/data/contact.js';
	import InquiryForm from './_components/InquiryForm.svelte';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import type { PageProps } from './$types';
	import TagSheet from './_components/TagSheet.svelte';

	// $props()
	let { data, form }: PageProps = $props();

	// $state
	let editedMessage = $state<string>();
	let isReady = $state(false);

	// $derived
	const concept = $derived(page.state.tagConcept);
	const tagInquiry = $derived(
		concept
			? [
					'I would like a quote for custom hang tags based on the Ridge concept.',
					'',
					'Printed name: ' + (concept.brand.trim() || 'Ridge'),
					'Second line: ' + (concept.line.trim() || 'Outdoor goods'),
					'Eyelet: ' + concept.eyelet,
					'Elastic: ' + concept.cord,
					'',
					'Please advise on stock, sizing and artwork.'
				].join('\n')
			: (page.state.inquiryDraft ?? '')
	);

	// $effects
	onMount(() => {
		isReady = true;
	});
</script>

<svelte:head>
	<meta
		name="description"
		content="Request a quote or samples, contact Allen-Bailey sales or find our address in Caledonia, New York."
	/>
</svelte:head>
<Main id="main-content" tabindex={-1} data-contact-ready={isReady}>
	<Section variants={['surface']} id="contact-inquiry" class="scroll-mt-16">
		<Container class="grid items-start gap-4 py-14 lg:grid-cols-5 lg:py-24">
			<Div class="mb-8 lg:sticky lg:top-24 lg:col-span-2 lg:pr-12">
				<P variants={['eyebrow']}>Allen-Bailey Tag &amp; Label</P><H1 class="text-5xl lg:text-6xl">
					<PosterType ink="red" text="Request a quote" />
				</H1>
				<P class="mt-5 max-w-md text-lg text-gray-600 dark:text-gray-300">
					{#if concept}Your design details are in the message. Add a size, quantity and delivery
						date if you know them.{:else}Tell us what you need to tag or label. Include the size,
						quantity and delivery date if you know them.{/if}
				</P>
				{#if concept}<TagSheet details={concept} />{:else}
					<P
						class="mt-5 max-w-md border-l-2 border-oxide pl-4 text-gray-700 dark:border-vermilion dark:text-gray-200"
					>
						For a new piece, describe where it goes and what it needs to withstand. For a repeat
						job, give the order reference and flag any changes to the artwork, numbering or delivery
						address.
					</P>
				{/if}
				<Div id="contact-phone" class="mt-8 flex flex-col items-start gap-2">
					<A href={contactDetails.phoneHref} variants={['accent']} class="text-2xl tracking-tight">
						{contactDetails.phone}
					</A>
					<A href="mailto:sales@abtl.com" variants={['accent']}>{contactDetails.email}</A>
				</Div>
				{#if !data.isDeliveryConfigured}
					<A
						href={'mailto:sales@abtl.com?subject=Quote%20request' +
							(tagInquiry ? '&body=' + encodeURIComponent(editedMessage ?? tagInquiry) : '')}
						class="mt-6"
						variants={['button.base']}
					>
						Email a quote request <ArrowUpRight class="size-4" aria-hidden="true" />
					</A>
				{/if}
				<Address id="contact-location" class="mt-9 text-sm leading-relaxed not-italic">
					{contactDetails.company}<Br />{contactDetails.street}<Br />{contactDetails.locality}<Br />
					<A
						href={contactDetails.mapsHref}
						variants={['accent']}
						target="_blank"
						rel="noopener noreferrer"
						class="mt-3 inline-flex items-center gap-2"
					>
						Open directions <ArrowUpRight class="size-4" aria-hidden="true" />
					</A>
				</Address>
			</Div>
			<Div
				class="rounded-sm bg-vellum p-5 shadow-xl shadow-gray-950/5 sm:p-10 lg:col-span-3 dark:bg-gray-900"
			>
				<H2 id="contact-inquiry-heading" class="mb-5 text-3xl">
					<PosterType ink="blue" text="Project details" />
				</H2>
				<InquiryForm
					{form}
					onEdit={(message) => (editedMessage = message)}
					{tagInquiry}
					isDeliveryConfigured={data.isDeliveryConfigured}
				/>
			</Div>
		</Container>
	</Section>
</Main>
