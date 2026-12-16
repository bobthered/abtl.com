<script lang="ts">
	// Imports
	import AttachmentsContent from '../../attachments/_components/AttachmentsContent.svelte';
	import { Container, Div, H1, H2, H3, P, Section } from '#lib/components';
	import { onMount } from 'svelte';
	import ProcessPrintingContent from './ProcessPrinting/ProcessPrintingContent.svelte';
	import ShippingContent from './ShippingContent/ShippingContent.svelte';
	import type { Snippet } from 'svelte';
	import StockColorContent from '../../../resources/stock-colors/_components/StockColors/StockColorContent.svelte';
	import StockSampleDialog from '../../../resources/stock-colors/_components/StockColors/StockSampleDialog.svelte';
	import StockTagExamples from '../../../resources/stock-colors/_components/StockColors/StockTagExamples.svelte';
	import SyntheticContent from './SyntheticMaterials/SyntheticContent.svelte';
	import type { Topic } from '#lib/data/topics.js';
	import { twMerge } from 'tailwind-merge';
	import VariableDataContent from './VariableData/VariableDataContent.svelte';
	import WarehousingContent from './Warehousing/WarehousingContent.svelte';

	// $props()
	let { isStandalone = false, topic }: { isStandalone?: boolean; topic: Topic } = $props();

	// $state
	let isReady = $state(false);
	let isSamplesVisible = $state(false);

	// $effects
	onMount(() => {
		isReady = true;
	});
</script>

{#snippet constrained(children: Snippet)}
	{#if isStandalone}
		<Container>{@render children()}</Container>
	{:else}
		{@render children()}
	{/if}
{/snippet}

{#snippet introduction()}
	<P variants={['eyebrow']}>
		{topic.id === 'colors' ? 'Resources' : 'Capabilities'}
	</P>
	{#if isStandalone}
		<H1 id="bento-dialog-heading" variants={['h2.variant.section']}>{topic.title}</H1>
	{:else}
		<H2 id="bento-dialog-heading" variants={['section']}>{topic.title}</H2>
	{/if}
	<P id="bento-dialog-description" class="mt-6 max-w-xl text-lg text-gray-600 dark:text-gray-300">
		{#if topic.id === 'colors'}
			Make the next step easy to spot. Use color to distinguish a process, organize a collection, or
			give your tags a look of their own.
		{:else if topic.id === 'shipping'}
			Made for the work you do. Ready for the places you do it. We ship tags and labels to all 50
			states and internationally.
		{:else if topic.id === 'variable-data'}
			Same design. Changing information. Print the codes, numbers, and personal details that make
			each tag or label work for its purpose.
		{:else if topic.id === 'warehousing'}
			Get the efficiencies of a larger production run without taking the whole shipment at once. We
			make your tags and labels, warehouse them, and release finished stock when you need it.
		{:else if topic.id === 'full-color-printing'}
			Bring full-color artwork to your tags and labels. Four-color process builds the image; our
			eight-color capability brings that possibility to both the face and back.
		{:else if topic.id === 'synthetic-materials'}
			Tyvek, Valeron, Polyart, Tundra, and V-Max. Discuss synthetic materials for tags and labels,
			with the durability and attachment options to suit the work ahead.
		{:else}{topic.description}{/if}
	</P>
{/snippet}

{#snippet examplesIntroduction()}
	<Div class="border-t border-gray-200 pt-12 sm:pt-16 dark:border-gray-800" data-color-divider />
	<H3 id="stock-examples-heading" class="scroll-mt-20 text-4xl">Printed examples</H3>
	<P variants={['dialogBody']} class="mt-4">
		Illustrative examples of stock colors at work, from the parts shelf to the service bench.
	</P>
{/snippet}

{#snippet colorExamples()}
	<Section
		variants={isStandalone ? ['surfaceAlternate', 'dialogSection'] : ['dialogSection']}
		aria-labelledby="stock-examples-heading"
		data-color-section="examples"
		class="border-t-0 pt-0 sm:pt-0"
	>
		{@render constrained(examplesIntroduction)}
		<Div
			class={twMerge(
				isStandalone ? [] : ['-mx-6 flex min-w-0 sm:-mx-8 lg:-mx-16'],
				'mt-8 flex min-w-0'
			)}
		>
			<StockTagExamples />
		</Div>
	</Section>
{/snippet}

<Div data-topic-ready={isReady}>
	{#if topic.id === 'attachments'}
		<AttachmentsContent {isStandalone} />
	{:else if topic.id === 'colors'}
		<StockColorContent
			{introduction}
			{isStandalone}
			before={colorExamples}
			onRequestSamples={() => (isSamplesVisible = true)}
		/>
	{:else if topic.id === 'shipping'}
		<ShippingContent {introduction} {isStandalone} />
	{:else if topic.id === 'variable-data'}
		<VariableDataContent {introduction} {isStandalone} />
	{:else if topic.id === 'warehousing'}
		<WarehousingContent {introduction} {isStandalone} />
	{:else if topic.id === 'full-color-printing'}
		<ProcessPrintingContent {introduction} {isStandalone} />
	{:else if topic.id === 'synthetic-materials'}
		<SyntheticContent {introduction} {isStandalone} />
	{/if}
</Div>

{#if topic.id === 'colors'}
	<StockSampleDialog bind:isVisible={isSamplesVisible} />
{/if}
