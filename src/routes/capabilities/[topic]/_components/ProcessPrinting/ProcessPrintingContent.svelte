<script lang="ts">
	// Imports
	import {
		A,
		ActionLabel,
		Button,
		Canvas,
		Container,
		Div,
		EditorialPhoto,
		FlipPreview,
		H2,
		H3,
		P,
		PosterType,
		ProductStudy,
		Section,
		Span
	} from '#lib/components';
	import { Check, Layers, RotateCcw } from '#lib/icons';
	import { ContentLayout } from '#lib/layouts';
	import { separateInks } from '#lib/separateInks.js';
	import type { Snippet } from 'svelte';
	import { twMerge } from 'tailwind-merge';

	// consts
	const inks = [
		{ code: 'C', color: 'bg-process-cyan', name: 'Cyan' },
		{ code: 'M', color: 'bg-process-magenta', name: 'Magenta' },
		{ code: 'Y', color: 'bg-process-yellow', name: 'Yellow' },
		{ code: 'K', color: 'bg-process-black', name: 'Black' }
	];

	// helpers
	const restoreInks = () => {
		isCyan = true;
		isMagenta = true;
		isYellow = true;
		isBlack = true;
	};
	const toggleInk = (index: number) => {
		if (index === 0) isCyan = !isCyan;
		else if (index === 1) isMagenta = !isMagenta;
		else if (index === 2) isYellow = !isYellow;
		else isBlack = !isBlack;
	};

	// $props()
	let { introduction, isStandalone = false }: { introduction: Snippet; isStandalone?: boolean } =
		$props();

	// $state
	let canvas = $state<HTMLCanvasElement | null>(null);
	let isBack = $state(false);
	let isBlack = $state(true);
	let isCyan = $state(true);
	let isMagenta = $state(true);
	let isSeparated = $state(false);
	let isYellow = $state(true);
	let layers = $state.raw<OffscreenCanvas[]>([]);
	let photo = $state<HTMLImageElement | null>(null);

	// $derived
	const channels = $derived([isCyan, isMagenta, isYellow, isBlack]);
	const enabledCount = $derived(channels.filter((isEnabled) => isEnabled).length);

	// $effects
	$effect(() => {
		if (!canvas || !photo || typeof OffscreenCanvas === 'undefined' || layers.length) return;
		const image = photo;
		const load = () => {
			if (image.naturalWidth) layers = separateInks(image, 640, 640);
		};
		if (image.complete) load();
		else image.addEventListener('load', load);
		return () => image.removeEventListener('load', load);
	});
	$effect(() => {
		const context = canvas?.getContext('2d');
		if (!context || !layers.length) return;
		context.globalCompositeOperation = 'source-over';
		context.fillStyle = 'white';
		context.fillRect(0, 0, 640, 640);
		context.globalCompositeOperation = 'multiply';
		layers.forEach((layer, index) => {
			if (!channels[index]) return;
			if (isSeparated)
				context.drawImage(layer, (index % 2) * 320, Math.floor(index / 2) * 320, 320, 320);
			else context.drawImage(layer, 0, 0);
		});
	});
</script>

{#snippet constrained(children: Snippet, index: number)}
	{#if isStandalone}
		<Section variants={[index % 2 === 0 ? 'surfaceAlternate' : 'surface']}>
			<Container>{@render children()}</Container>
		</Section>
	{:else}{@render children()}{/if}
{/snippet}

{#snippet process()}
	<Section
		variants={['dialogSection']}
		data-process-section="process"
		aria-labelledby="process-heading"
	>
		<H3
			id="process-heading"
			variants={['h2.variant.section']}
			class="mb-10 scroll-mt-20 text-center"
		>
			<PosterType ink="blue" text="Four-color process" />
		</H3>
		<Div class="grid items-center gap-4 lg:grid-cols-5">
			<Div class="order-last lg:col-span-2 lg:pl-10">
				<P variants={['dialogBody']} class="mt-6">
					Find a green leaf on the fragrance tag. Turn off yellow and watch the leaf shift toward
					blue. Turn yellow back on, then try removing black. Look closely at the edges and the
					small print.
				</P>
				<P class="mt-6 text-sm text-gray-500 dark:text-gray-400">
					Four-color process brings that illustration to print using cyan, magenta, yellow, and
					black. Separate the photo into four plates, then switch individual inks on and off.
				</P>
				<Div class="mt-8 grid grid-cols-2 gap-4" role="group" aria-label="Process ink channels">
					{#each inks as ink, index (ink.code)}
						<Button
							variants={['neutral', ...(channels[index] ? ['selected'] : [])]}
							class="justify-start gap-3"
							aria-pressed={channels[index]}
							onclick={() => toggleInk(index)}
							data-process-ink={ink.code}
						>
							<Span
								class={twMerge(
									'size-6 shrink-0 rounded-full inset-ring-1 inset-ring-gray-950/10',
									ink.color
								)}
								aria-hidden="true"
							/>
							<Span class="flex-1 text-left">{ink.name}</Span>
							<Check
								class={twMerge('size-4', channels[index] ? 'opacity-100' : 'opacity-0')}
								aria-hidden="true"
							/>
						</Button>
					{/each}
				</Div>
				<Div class="mt-6 flex flex-wrap gap-3">
					<Button
						onclick={() => (isSeparated = !isSeparated)}
						aria-pressed={!isSeparated}
						data-process-register
					>
						<Layers class="size-4" aria-hidden="true" />{isSeparated
							? 'Bring colors together'
							: 'Separate the colors'}
					</Button>
					<Button variants={['ghost']} onclick={restoreInks}>
						<RotateCcw class="size-4" aria-hidden="true" />All four inks
					</Button>
				</Div>
			</Div>
			<Div class="lg:col-span-3" data-print-study>
				<Div class="group/photo relative isolate aspect-square overflow-hidden rounded-sm bg-white">
					<EditorialPhoto
						src="/images/studies/print.webp"
						alt="Botanical print on a fragrance tag"
						bind:element={photo}
						class="size-full"
						loading="lazy"
					/>
					{#if isSeparated || enabledCount !== 4}<Canvas
							bind:element={canvas}
							width={640}
							height={640}
							aria-hidden="true"
							class="absolute inset-0 size-full"
						/>{/if}
				</Div>
				<Div class="mt-4 text-sm" aria-live="polite">
					<Div class="flex justify-between gap-4">
						<Span data-process-count>{enabledCount} of 4 inks active</Span><Span>
							{isSeparated ? 'Layers separated' : 'Layers aligned'}
						</Span>
					</Div>
				</Div>
			</Div>
		</Div>
	</Section>
{/snippet}

{#snippet sides()}
	<Section
		variants={['dialogSection']}
		data-process-section="sides"
		aria-labelledby="process-sides-heading"
	>
		<H3
			id="process-sides-heading"
			variants={['h2.variant.section']}
			class="mb-10 scroll-mt-20 text-center"
		>
			<PosterType ink="blue" text="Two-sided printing" />
		</H3>
		<Div class="grid items-center gap-4 lg:grid-cols-5">
			<Div class="order-last lg:col-span-2 lg:pl-10">
				<P variants={['dialogBody']} class="mt-6">
					A fragrance tag can carry a botanical illustration on the front and a guide to the
					collection on the back. Each side uses four inks. Tie a two-sided paper proof to a sample
					to check which way the back reads when a shopper turns the tag.
				</P>
				<Div class="mt-8 grid grid-cols-2 gap-4">
					<Div class="rounded-sm bg-gray-100 p-5 dark:bg-gray-900">
						<P class="text-5xl font-semibold">4</P>
						<P class="mt-3 text-sm font-medium">Face / CMYK</P>
						<Div class="mt-4 flex gap-1" aria-hidden="true">
							{#each inks as ink (ink.code)}
								<Span class={twMerge('h-2 flex-1 rounded-sm', ink.color)} />
							{/each}
						</Div>
					</Div>
					<Div class="rounded-sm bg-gray-100 p-5 dark:bg-gray-900">
						<P class="text-5xl font-semibold">4</P>
						<P class="mt-3 text-sm font-medium">Back / CMYK</P>
						<Div class="mt-4 flex gap-1" aria-hidden="true">
							{#each inks as ink (ink.code)}
								<Span class={twMerge('h-2 flex-1 rounded-sm', ink.color)} />
							{/each}
						</Div>
					</Div>
				</Div>
			</Div>
			<ProductStudy
				src="/images/studies/artwork.webp"
				alt="Color references on a print proof"
				class="lg:col-span-3"
			>
				<FlipPreview bind:isBack buttonAttributes={{ 'data-process-flip': '' }}>
					{#snippet details(isReverseVisible: boolean)}{#if isReverseVisible}Fragrance story
							&middot; Four process inks{:else}Botanical collection &middot; Four process inks{/if}{/snippet}
				</FlipPreview>
			</ProductStudy>
		</Div>
	</Section>
{/snippet}

{#snippet callToAction()}
	<H2 class="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
		<PosterType ink="blue" text="Bring your artwork." />
	</H2>
	<P class="max-w-xl text-lg text-gray-600 dark:text-gray-300">
		Send a front and back file at the intended size. Include a photograph or a physical reference if
		a particular color needs to match the rest of your packaging.
	</P>
	<Div class="grid w-full max-w-3xl gap-4 py-4 text-left sm:grid-cols-3">
		{#each [{ title: 'The artwork', text: 'Illustration, photography, or a mix. Share the look you want to achieve.' }, { title: 'The printed piece', text: 'Tags or labels, stock, size, and quantity. Let the application guide the choices.' }, { title: 'Both sides', text: 'Plan the image and information together, with up to eight total printing colors.' }] as detail (detail.title)}
			<Div>
				<H3 class="text-lg">{detail.title}</H3>
				<P class="mt-3 text-sm text-gray-600 dark:text-gray-300">
					{detail.text}
				</P>
			</Div>
		{/each}
	</Div>
	<A
		variants={['button.base', 'button.variant.large']}
		href="mailto:sales@abtl.com?subject=Full-color%20printing%20project&body=Tags%20or%20labels%3A%0AQuantity%3A%0AFace%20artwork%3A%0ABack%20artwork%3A%0AStock%20or%20application%3A"
	>
		<ActionLabel>Plan your full-color project</ActionLabel>
	</A>
{/snippet}

<Div data-process-content>
	<ContentLayout
		chapters={[
			['process-heading', 'Four-color process'],
			['process-sides-heading', 'Two-sided printing']
		]}
		image="/images/products/press.webp"
		callToActionAttributes={{ 'data-process-section': 'contact' }}
		{callToAction}
		{introduction}
		{isStandalone}
	>
		{@render constrained(process, 0)}
		{@render constrained(sides, 1)}
	</ContentLayout>
</Div>
