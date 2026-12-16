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
		H3,
		P,
		ProductStudy,
		RadioChoice,
		Section,
		Span
	} from '#lib/components';
	import { collars, labels, tags } from './products';
	import { ContentLayout } from '#lib/layouts';
	import { onMount } from 'svelte';

	// consts
	const controlId = $props.id();

	// $state
	let isBackVisible = $state(false);
	let isReady = $state(false);
	let selectedCollarId = $state('small');
	let selectedLabelId = $state('six-year');
	let selectedTagId = $state('inspection');

	// $derived
	const selectedCollar = $derived(
		collars.find((collar) => collar.id === selectedCollarId) ?? collars[0]
	);
	const selectedLabel = $derived(
		labels.find((product) => product.id === selectedLabelId) ?? labels[0]
	);
	const selectedTag = $derived(tags.find((product) => product.id === selectedTagId) ?? tags[0]);

	// $effects
	onMount(() => {
		isReady = true;
	});
</script>

{#snippet introduction()}
	<P variants={['eyebrow']}>Markets / Fire Suppression</P>
	<H1 variants={['h2.variant.section']}>Fire inspection tags &amp; service labels</H1>
	<P class="mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
		Keep the next inspection date in view. Compare a wired tag, an adhesive service record and a
		die-cut collar on the equipment they identify.
	</P>
	<P class="mt-6 text-sm font-medium text-primary-600 dark:text-primary-300">
		For distributors and direct customers. Ask about sprinkler tags and labels, steel wiring, and
		eyelets. Extra-large purple collars are under review; availability is not confirmed.
	</P>
{/snippet}

{#snippet callToAction()}
	<H2 class="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
		Custom service records.
	</H2>
	<P class="max-w-xl text-lg text-gray-600 dark:text-gray-300">
		Send us a sample, your artwork, or a list of the tags, labels, and collars you need. We'll work
		through the sizes, information, materials, and finishing together.
	</P>
	<A href="/contact#contact-inquiry" variants={['button.base', 'button.variant.large']}>
		<ActionLabel>Plan your fire-service products</ActionLabel>
	</A>
{/snippet}

<Div data-fire-suppression-ready={isReady}>
	<ContentLayout
		chapters={[
			['tags', 'Inspection tags'],
			['labels', 'Service labels'],
			['collars', 'Neck collars']
		]}
		image="/images/studies/fire.webp"
		{callToAction}
		{introduction}
	>
		<Section id="tags" variants={['surfaceAlternate']} class="scroll-mt-28">
			<Container class="py-16 lg:py-24">
				<H2 variants={['section']} class="mb-10 text-left">Inspection tags</H2>

				<Div class="mt-8 flex flex-wrap gap-4" role="radiogroup" aria-label="Fire-service tag type">
					{#each tags as product (product.id)}<RadioChoice
							bind:group={selectedTagId}
							value={product.id}
							name={`${controlId}-tag`}
						>
							{product.name}
						</RadioChoice>{/each}
				</Div>
				<Div class="mt-8 grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
					<ProductStudy
						src="/images/studies/fire.webp"
						alt="Inspection tag wired to a fire extinguisher"
						class="lg:sticky lg:top-24"
					>
						<FlipPreview
							bind:isBack={isBackVisible}
							buttonAttributes={{ 'data-fire-tag-flip': '' }}
						>
							{#snippet details(isReverseVisible: boolean)}
								{#if selectedTag.id === 'empty-in-use'}
									{isReverseVisible ? 'In use' : 'Empty'} &middot; {selectedTag.fields.join(' / ')}
								{:else if isReverseVisible}
									Service history &middot; Date / Work completed / Initials
								{:else}
									{selectedTag.name} &middot; {selectedTag.fields.join(' / ')}
								{/if}
							{/snippet}
						</FlipPreview>
					</ProductStudy>
					<Div class="py-2 lg:pl-10">
						<P
							class="text-sm font-medium text-primary-600 dark:text-primary-300"
							aria-live="polite"
						>
							{selectedTag.name} / {isBackVisible ? 'Reverse' : 'Front'}
						</P>
						<H3 class="mt-4 text-3xl font-semibold sm:text-4xl">{selectedTag.headline}</H3><P
							class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300"
						>
							{selectedTag.description}
						</P>
						<P class="mt-6 text-sm text-gray-500 dark:text-gray-400">
							Choose the fields and wording your technicians use.
						</P>
					</Div>
				</Div>
			</Container>
		</Section>
		<Section id="labels" variants={['surface']} class="scroll-mt-28">
			<Container class="py-16 lg:py-24">
				<H2 variants={['section']} class="mb-10 text-left">Service labels</H2>
				<Div class="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
					<Div class="order-last lg:pl-10">
						<P class="mt-6 text-lg text-gray-600 dark:text-gray-300">
							From a call-for-service reminder to a maintenance record, build a label around what
							your team needs to communicate.
						</P>
						<Div
							class="mt-8 grid grid-cols-2 gap-4"
							role="radiogroup"
							aria-label="Fire-service label type"
						>
							{#each labels as product (product.id)}
								<RadioChoice
									bind:group={selectedLabelId}
									value={product.id}
									name={`${controlId}-label`}
								>
									{product.name}
								</RadioChoice>
							{/each}
						</Div>
						<Div class="mt-6 min-h-48" aria-live="polite">
							<H3 class="text-2xl font-medium">{selectedLabel.headline}</H3><P
								class="mt-4 leading-relaxed text-gray-600 dark:text-gray-300"
							>
								{selectedLabel.description}
							</P>
						</Div>
					</Div>
					<ProductStudy
						src="/images/studies/service.webp"
						alt="Service record label on a red cabinet"
						class="lg:sticky lg:top-24"
					>
						<P data-fire-label-preview={selectedLabelId}>{selectedLabel.fields.join(' / ')}</P>
					</ProductStudy>
				</Div>
				<P class="mt-8 max-w-3xl text-sm text-gray-500 dark:text-gray-400">
					Adapt the sample fields to your service records.
				</P>
			</Container>
		</Section>
		<Section id="collars" variants={['surfaceAlternate']} class="scroll-mt-28">
			<Container class="py-16 lg:py-24">
				<H2 variants={['section']} class="mb-10 text-left">Neck collars</H2>
				<Div class="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
					<ProductStudy
						src="/images/studies/collar.webp"
						alt="Die-cut verification collars on a workbench"
						class="lg:sticky lg:top-24"
					>
						<P data-fire-collar-preview={selectedCollarId}>
							{selectedCollar.name} &middot; {selectedCollar.color} type on white stock
						</P>
					</ProductStudy>
					<Div class="py-2 lg:pl-10">
						<P class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
							Extinguisher neck collars put your printed information around the neck of the
							equipment. Start with the fit, then plan the service details and company identity
							around it.
						</P>
						<P class="mt-6 leading-relaxed text-gray-600 dark:text-gray-300">
							Each size has its own type color. Every collar is white; your company name, license
							number, phone number, and other personalized information are digitally printed in
							black using variable data.
						</P>
						<Div class="mt-8 grid grid-cols-2 gap-4" role="radiogroup" aria-label="Collar size">
							{#each collars as collar (collar.id)}
								<RadioChoice
									bind:group={selectedCollarId}
									value={collar.id}
									name={`${controlId}-collar`}
								>
									<Span class={collar.className}>
										<Span class="block size-3 rounded-full bg-current" />
									</Span>{collar.name} / {collar.color}
								</RadioChoice>
							{/each}
						</Div>
						<P class="mt-6 text-sm font-medium" aria-live="polite">
							{selectedCollar.name} / {selectedCollar.color} type / Black personalization
						</P>
						<P class="mt-4 text-sm text-gray-500 dark:text-gray-400">
							Personalize the collar with your company details.
						</P>
					</Div>
				</Div>
			</Container>
		</Section>
	</ContentLayout>
</Div>
