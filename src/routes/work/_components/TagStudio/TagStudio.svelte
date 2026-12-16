<script lang="ts">
	// Imports
	import {
		A,
		Button,
		Canvas,
		Container,
		Div,
		H2,
		Img,
		Input,
		Label,
		P,
		PrintLoupe,
		RadioChoice,
		Section,
		Span,
		StockColorOverlay
	} from '#lib/components';
	import { ArrowLeft, ArrowRight, ArrowUpRight, FlipHorizontal2, RotateCcw } from '#lib/icons';
	import { goto, replaceState } from '$app/navigation';
	import { onMount, tick } from 'svelte';
	import { page } from '$app/state';
	import { suspendTag } from './tag';
	import type { TagDetails } from '#lib/tag-concept.js';
	import { twMerge } from 'tailwind-merge';

	// consts
	const id = $props.id();

	// helpers
	const edit = async (isOpen: boolean) => {
		if (!isOpen && page.state.tagConcept)
			replaceState('', { ...page.state, tagConcept: undefined });
		isEditing = isOpen;
		isInspecting = false;
		isBack = false;
		await tick();
		const control = isOpen ? nameField : personalize;
		control?.focus({ preventScroll: true });
		stage?.scrollIntoView({ block: 'center', behavior: 'instant' });
	};
	const quote = () => {
		const tagConcept = { ...details };
		replaceState('', { ...page.state, tagConcept });
		return goto('/contact#contact-inquiry', { state: { tagConcept } });
	};

	// $state
	let background = $state<HTMLImageElement | null>(null);
	let canvas = $state<HTMLCanvasElement | null>(null);
	let details = $state<TagDetails>({ brand: '', cord: 'Black', eyelet: 'Brass', line: '' });
	let isBack = $state(false);
	let isEditing = $state(false);
	let isInspecting = $state(false);
	let nameField = $state<HTMLInputElement | null>(null);
	let personalize = $state<HTMLButtonElement | null>(null);
	let scene = $state.raw<ReturnType<typeof suspendTag> | null>(null);
	let stage = $state<HTMLElement | null>(null);

	// $effects
	onMount(() => {
		let isDisposed = false;
		const saved = page.state.tagConcept;
		const paper = new Image();
		paper.src = '/images/campaign/woodcut.webp';
		Promise.all([paper.decode(), background?.decode()])
			.then(() => {
				if (!isDisposed && canvas && background?.naturalWidth) {
					if (saved) {
						details = { ...saved };
						isEditing = true;
					}
					scene = suspendTag(canvas, paper, details);
				}
			})
			.catch(() => {
				/* The static sample and tag guide remain available. */
			});
		return () => {
			isDisposed = true;
			scene?.destroy();
		};
	});
	$effect(() => scene?.update({ ...details }, isBack, isInspecting));
</script>

<Section variants={['surface']} id="studio" aria-label="Tag studio" bind:element={stage}>
	<Container class="grid items-center gap-4 py-16 md:grid-cols-2 lg:py-24">
		<Div
			data-scroll-reveal
			class="group/photo relative isolate aspect-square overflow-hidden rounded-sm bg-gray-100 md:aspect-[.88] lg:aspect-square"
		>
			<Div
				class={twMerge(
					'absolute inset-0',
					!isEditing &&
						!isInspecting &&
						'grayscale group-hover/photo:grayscale-0 group-has-focus-visible/photo:grayscale-0 motion-safe:transition-[filter] motion-safe:duration-500'
				)}
			>
				<Img
					variants={['fullColor']}
					bind:element={background}
					src="/images/campaign/alps.webp"
					loading="lazy"
					class="absolute inset-0 size-full object-cover object-[84%_50%]"
					alt=""
				/>
				{#if !scene}
					<Img
						variants={['fullColor']}
						src="/images/campaign/ridge.webp"
						loading="lazy"
						class="absolute inset-0 size-full object-cover object-center"
						alt="Ridge outdoor hang tag against snowy mountains"
					/>
				{/if}
				<Canvas
					data-live-tag
					bind:element={canvas}
					role="img"
					aria-hidden={!scene}
					aria-label={(isBack ? 'Back' : 'Front') +
						' of ' +
						(details.brand.trim() || 'Ridge') +
						' tag, ' +
						(details.line.trim() || 'Outdoor goods') +
						', ' +
						details.eyelet +
						' eyelet and ' +
						details.cord +
						' elastic'}
					class="pointer-events-none absolute inset-0 size-full"
				/>
			</Div>
			{#if !isEditing && !isInspecting}<StockColorOverlay
					color="green-light"
					class="left-0 w-1/5 group-hover/photo:opacity-0 group-has-focus-visible/photo:opacity-0 motion-safe:transition-opacity motion-safe:duration-500"
				/>{/if}
			{#if scene && background}
				<PrintLoupe image={background} bind:isInspecting overlay={canvas} />
				<Button
					type="button"
					variants={['ghost']}
					onclick={() => {
						isInspecting = false;
						isBack = !isBack;
					}}
					class="absolute right-36 bottom-4 min-h-10 gap-2 bg-white/90 px-3 py-2 text-xs text-gray-950 shadow-sm backdrop-blur-md hover:bg-white focus:bg-white focus:text-gray-950 dark:bg-white/90 dark:text-gray-950 dark:hover:bg-white dark:hover:text-gray-950 dark:focus:bg-white dark:focus:text-gray-950"
				>
					<FlipHorizontal2 aria-hidden="true" class="size-4" />{isBack ? 'Show front' : 'Flip tag'}
				</Button>
			{/if}
		</Div>
		<Div class="pt-4 md:pt-0 md:pl-6 lg:pl-16 xl:pl-24">
			{#if isEditing}
				<Div class="max-w-md" data-scroll-reveal>
					<Div class="flex items-center justify-between gap-4">
						<Button
							variants={['ghost']}
							class="px-0 text-gray-800 hover:bg-transparent dark:text-white"
							onclick={() => edit(false)}
						>
							<ArrowLeft aria-hidden="true" class="size-4" />Back to samples
						</Button>
						<Button
							variants={['ghost']}
							class="px-0 text-gray-800 hover:bg-transparent dark:text-white"
							onclick={() => {
								details = { brand: '', line: '', cord: 'Black', eyelet: 'Brass' };
								isBack = false;
								isInspecting = false;
							}}
						>
							<RotateCcw aria-hidden="true" class="size-4" />Reset
						</Button>
					</Div>
					<H2 class="mt-2 mb-5 text-3xl">Customize your sample</H2>
					<Div class="grid gap-4">
						<Div>
							<Label class="mb-1 block text-sm font-medium" for={id + 'brand'}>
								Name on the tag
							</Label>
							<Input
								id={id + 'brand'}
								bind:element={nameField}
								bind:value={details.brand}
								placeholder="Ridge"
								autocomplete="off"
								maxlength={18}
								class="w-full bg-white/90 dark:bg-gray-900"
							/>
						</Div>
						<Div>
							<Label class="mb-1 block text-sm font-medium" for={id + 'line'}>Second line</Label>
							<Input
								id={id + 'line'}
								bind:value={details.line}
								placeholder="Outdoor goods"
								autocomplete="off"
								maxlength={32}
								class="w-full bg-white/90 dark:bg-gray-900"
							/>
						</Div>
						{#each [{ label: 'Eyelet', field: 'eyelet', options: [['Brass', 'bg-linear-to-br from-amber-200 via-amber-500 to-amber-800'], ['Zinc', 'bg-linear-to-br from-white via-gray-300 to-gray-500']] }, { label: 'Elastic', field: 'cord', options: [['Black', 'bg-gray-950'], ['White', 'bg-white']] }] as row (row.field)}
							<Div
								role="radiogroup"
								aria-label={row.label}
								class="grid grid-cols-[4rem_1fr_1fr] items-center gap-2"
							>
								<Span class="text-sm font-medium">{row.label}</Span>
								{#each row.options as [value, swatch] (value)}
									<RadioChoice
										name={id + row.field}
										{value}
										bind:group={details[row.field as 'cord' | 'eyelet']}
										class="bg-white/80 px-3 py-2 dark:bg-gray-900"
										contentClass="gap-2"
										isIndicatorVisible={false}
									>
										<Span
											class={twMerge(
												'size-4 rounded-full inset-ring-1 inset-ring-gray-500/30',
												swatch
											)}
										/>{value}
									</RadioChoice>
								{/each}
							</Div>
						{/each}
					</Div>
					<Button onclick={quote} class="mt-6 min-h-12 w-full">
						Get a quote for this tag <ArrowUpRight class="size-4" aria-hidden="true" />
					</Button>
					<P class="mt-3 text-sm text-gray-700 dark:text-gray-200">
						Concept preview. You can edit the request before sending.
					</P>
				</Div>
			{:else}
				<P variants={['eyebrow']}>Tag studio</P>
				<H2 variants={['section']}>See your name in print.</H2>
				<P class="mt-6 max-w-md text-lg text-gray-600 dark:text-gray-300">
					Try a two-sided hang tag with your own wording. Compare brass and zinc eyelets over a
					kraft patch, change the elastic and save a concept to share with your team.
				</P>
				{#if scene}
					<Button bind:element={personalize} class="group mt-8" onclick={() => edit(true)}>
						Personalize this tag<ArrowRight
							aria-hidden="true"
							class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
						/>
					</Button>
				{:else}
					<A
						variants={['accent']}
						href="/products/tags"
						class="mt-8 inline-flex items-center gap-2"
					>
						Explore hang tags <ArrowRight class="size-4" aria-hidden="true" />
					</A>
				{/if}
			{/if}
		</Div>
	</Container>
</Section>
