<script lang="ts">
	// Imports
	import AttachmentsContent from '../../attachments/_components/AttachmentsContent.svelte';
	import { Container, Div, H1, H2, H3, P, PosterType, Section } from '#lib/components';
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
		<H1 id="bento-dialog-heading" variants={['h2.variant.section']}>
			<PosterType ink="red" text={topic.title} />
		</H1>
	{:else}
		<H2 id="bento-dialog-heading" variants={['section']}>
			<PosterType ink="red" text={topic.title} />
		</H2>
	{/if}
	<P id="bento-dialog-description" class="mt-6 max-w-xl text-lg text-gray-600 dark:text-gray-300">
		{#if topic.id === 'colors'}
			Pick out a rush job on a crowded rack or match a hang tag to a collection. Compare 21 paper
			colors, then check a physical sample with your ink and the lighting where the tag will hang.
		{:else if topic.id === 'shipping'}
			One receiving dock or a list of branches? We ship tags and labels to all 50 states and
			internationally. Plan which version goes to each address and when the receiving team needs it.
		{:else if topic.id === 'variable-data'}
			A repair shop tears off a receipt and leaves a tag on the item. Both carry the same number.
			Try a sample record to see how one value can appear as text and a scannable code on multiple
			parts.
		{:else if topic.id === 'warehousing'}
			Your branches use the same label at different rates. Print the common design together, hold
			finished stock in Caledonia and request a release when a branch needs more.
		{:else if topic.id === 'full-color-printing'}
			A photograph on the face, a second illustration on the back. See how cyan, magenta, yellow and
			black build each image and how our eight-color capability lets both sides carry full-color
			artwork.
		{:else if topic.id === 'synthetic-materials'}
			A tag on a nursery branch bends in the wind. One on a wire reel rubs against its tie. Compare
			Tyvek, Valeron, Polyart, Tundra and V-Max with the handling, exposure and attachment in mind.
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
