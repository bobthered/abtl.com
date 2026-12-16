<script lang="ts">
	// Imports
	import {
		A,
		Button,
		Container,
		Div,
		EditorialPhoto,
		H1,
		ImageLightbox,
		Marquee,
		P,
		Path,
		Section,
		Span,
		Svg
	} from '#lib/components';
	import {
		Anchor,
		Aperture,
		ArrowDown,
		ArrowRight,
		ArrowUpRight,
		Hexagon,
		Mountain,
		Pause,
		Play,
		Sprout,
		Waves
	} from '#lib/icons';
	import { createOrbit } from './orbit';
	import { onMount } from 'svelte';
	import { twMerge } from 'tailwind-merge';

	// consts
	const brands = [
		{ title: 'RIDGE', icon: Mountain, style: 'font-semibold tracking-[.2em]' },
		{ title: 'Terra', icon: Sprout, style: 'font-serif text-4xl tracking-tight' },
		{ title: 'Forma', icon: Aperture, style: 'font-bold italic tracking-tighter' },
		{ title: 'HIGH TIDE', icon: Waves, style: 'font-black text-xl tracking-tight' },
		{ title: 'Morrow', icon: Hexagon, style: 'tracking-tight font-semibold' },
		{ title: 'PORT & CO.', icon: Anchor, style: 'font-serif tracking-widest text-lg' }
	];

	const samples = [
		{ id: 'studies/wine', alt: 'Field & Vine bottle in the vineyard', isSquare: true },
		{ id: 'orbit/folio', alt: 'Folio coffee label on a black pouch', isSquare: false },
		{ id: 'orbit/lago', alt: 'Lago label on a frosted jar', isSquare: false },
		{ id: 'orbit/sage', alt: 'Olive leaf labels on a roll', isSquare: false },
		{ id: 'products/press', alt: 'Printed labels moving through the press', isSquare: false },
		{ id: 'orbit/black', alt: 'Black hang tag with a gold number', isSquare: false },
		{ id: 'studies/artwork', alt: 'A printed proof on the worktable', isSquare: true },
		{ id: 'campaign/terra', alt: 'Terra wine label in afternoon light', isSquare: false },
		{ id: 'studies/eyelets', alt: 'Copper tag with a reinforced eyelet', isSquare: true },
		{ id: 'studies/can', alt: 'Tide Line can at the water\u2019s edge', isSquare: true },
		{ id: 'orbit/sora', alt: 'Sora knitwear tag on cashmere', isSquare: false },
		{ id: 'products/alder', alt: 'Alder tags with three paper finishes', isSquare: false },
		{ id: 'orbit/linea', alt: 'Linea labels on a silver roll', isSquare: false },
		{ id: 'orbit/evergreen', alt: 'Green nursery tag on a fir branch', isSquare: false },
		{ id: 'orbit/field', alt: 'Field labels on three cans', isSquare: false },
		{ id: 'studies/print', alt: 'Citrus artwork on a bottle tag', isSquare: true },
		{ id: 'orbit/aurel', alt: 'Aurel label on amber glass', isSquare: false },
		{ id: 'campaign/ridge', alt: 'Ridge hang tag against alpine peaks', isSquare: true },
		{ id: 'studies/string', alt: 'Kraft tag with a cotton tie', isSquare: true },
		{ id: 'orbit/forma', alt: 'Forma jacket tag with a black cord', isSquare: false },
		{ id: 'products/terra', alt: 'Terra labels on the roll', isSquare: false },
		{ id: 'products/claim', alt: 'Numbered claim tag on a leather case', isSquare: true },
		{ id: 'orbit/haut', alt: 'Haut bottle with a textured wine label', isSquare: false },
		{ id: 'orbit/olea', alt: 'Olea label on an olive oil bottle', isSquare: false }
	];

	// helpers
	const inspect = (event: MouseEvent, index: number) => {
		const image = (event.currentTarget as HTMLElement).querySelector('img');
		if (image) selection = { index, origin: image.getBoundingClientRect(), isVisible: true };
	};

	// $state
	let isPaused = $state(false);
	let orbit = $state.raw<ReturnType<typeof createOrbit>>();
	let selection = $state<{ index: number; origin: DOMRect; isVisible: boolean }>();
	let stage = $state<HTMLDivElement | null>(null);

	// $derived
	const isStopped = $derived(isPaused || !!selection?.isVisible);

	// $effects
	onMount(() => {
		if (stage) orbit = createOrbit(stage);
		return () => orbit?.destroy();
	});
	$effect(() => orbit?.pause(isStopped));
</script>

<Section
	variants={['surface']}
	class="relative isolate -mt-(--site-header-height) overflow-hidden bg-white pt-(--site-header-height) dark:bg-gray-950"
>
	<Div class="relative flex min-h-[clamp(43rem,52vw,56rem)] items-center justify-center">
		<Container
			data-scroll-reveal
			class="pointer-events-none relative z-10 flex flex-col items-center py-48 text-center [&_a]:pointer-events-auto"
		>
			<A
				href="/capabilities/shipping"
				variants={['ghost']}
				aria-label="Shipping coverage across all 50 U.S. states"
				class="group mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-primary-600 dark:text-gray-200"
			>
				<Span
					class="flex items-center font-semibold text-primary-600 tabular-nums dark:text-primary-300"
				>
					<Span data-count-up={100}>100</Span>%
				</Span>
				U.S. shipping coverage
				<ArrowUpRight
					class="size-3.5 text-primary-600 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 dark:text-primary-300"
					aria-hidden="true"
				/>
			</A>
			<H1
				class="text-4xl leading-tight font-medium tracking-tight text-gray-950 sm:text-5xl lg:text-6xl dark:text-white"
			>
				Your brand,
				<Span
					class="relative inline-block font-serif text-[1.13em] leading-none font-normal tracking-tight italic"
				>
					in print.<Svg
						aria-hidden="true"
						viewBox="0 0 220 22"
						class="pointer-events-none absolute top-full -left-[4%] w-[108%] overflow-visible text-primary-500 dark:text-primary-400"
					>
						<Path
							fill="currentColor"
							d="M2 16Q61 -2 165 3Q207 5 218 11Q218 13 214 13C177 6 131 6 103 8Q138 6 170 10C131 9 73 12 40 20Q34 19 37 17Q48 13 73 10Q31 13 5 19Z"
						/>
					</Svg>
				</Span>
			</H1>
			<P
				class="mt-7 max-w-md text-base leading-relaxed text-pretty text-gray-600 sm:text-lg dark:text-gray-300"
			>
				Tags and labels, printed in Caledonia, New York.<Span
					class="block [@media(scripting:none)]:hidden"
				>
					Select a photo to see the details.
				</Span>
			</P>
			<Div class="mt-8 flex flex-wrap items-center justify-center gap-4 lg:gap-6">
				<A
					href="/contact#contact-inquiry"
					variants={['button.base']}
					class="group min-h-12 gap-3 px-4 lg:px-5"
				>
					Request a quote <ArrowRight
						aria-hidden="true"
						class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
					/>
				</A>
				<A
					href="#collection"
					variants={['ghost']}
					class="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-300"
				>
					Explore products <ArrowDown
						aria-hidden="true"
						class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-y-1"
					/>
				</A>
			</Div>
		</Container>
		<Div
			bind:element={stage}
			role="group"
			aria-label="Explore print samples"
			data-scroll-reveal="off"
			class="absolute inset-0 grid grid-cols-6 place-items-center content-between py-6"
		>
			{#each samples as sample, index (sample.id)}
				<Button
					aria-label={'Inspect ' + sample.alt}
					aria-haspopup="dialog"
					variants={['ghost']}
					disabled={!orbit}
					onclick={(event) => inspect(event, index)}
					class={twMerge(
						'group group/photo cursor-zoom-in bg-transparent! p-0 shadow-none! ring-0! inset-ring-0! hover:z-1 focus-visible:z-30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500 motion-safe:active:scale-100',
						sample.isSquare
							? 'aspect-square h-auto w-[clamp(2.875rem,13vw,4rem)] md:w-[clamp(4.5rem,7.65vw,9rem)]'
							: 'aspect-3/2 h-auto w-[clamp(3.75rem,17vw,6rem)] md:w-[clamp(6rem,10.5vw,13rem)]',
						orbit
							? 'absolute top-1/2 left-1/2 -translate-1/2'
							: 'disabled:opacity-100 [@media(scripting:enabled)]:invisible',
						!orbit && index >= 6 && index < 18 && 'hidden'
					)}
				>
					<EditorialPhoto
						isInteractive
						src={'/images/orbit/thumbs/' + sample.id.replace('/', '-') + '.webp'}
						alt={sample.alt}
						width={sample.isSquare ? 268 : 360}
						height={sample.isSquare ? 268 : 240}
						draggable="false"
						class="pointer-events-none block size-full shadow-[0_10px_20px_-8px_rgba(22,28,45,.26)] ring-1 ring-black/5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110 dark:ring-white/15"
					/>
				</Button>
			{/each}
		</Div>
		<Div
			aria-hidden="true"
			data-scroll-reveal="off"
			class="pointer-events-none absolute inset-y-0 left-1/2 z-2 w-[180%] -translate-x-1/2 bg-radial-[ellipse_closest-side] from-white from-45% via-white/95 via-54% to-transparent to-67% md:w-[min(76rem,120%)] md:from-40% md:via-51% md:to-82% dark:from-gray-950 dark:via-gray-950/95"
		/>
	</Div>
</Section>
{#each selection ? [selection] : [] as selected (selected)}
	{@const sample = samples[selected.index]}
	<ImageLightbox
		bind:isVisible={selected.isVisible}
		origin={selected.origin}
		alt={sample.alt}
		caption={sample.alt}
		src={'/images/' + sample.id + '.webp'}
	/>
{/each}
<Section
	variants={['surfaceAlternate']}
	aria-label="Sample brands"
	class="overflow-hidden dark:bg-gray-950"
>
	<Container class="pt-5 pb-10 md:pt-8 md:pb-12">
		<Div class="flex items-center gap-4">
			<P class="text-xs font-medium tracking-wide text-gray-600 dark:text-gray-300">
				Illustrative brands from our sample collection
			</P>
			<Span class="h-px flex-1 bg-gray-200 dark:bg-gray-800" aria-hidden="true" />
			<Button
				variants={['ghost', 'icon']}
				class="text-gray-600 motion-reduce:hidden dark:text-gray-200"
				aria-label={isPaused ? 'Resume animations' : 'Pause animations'}
				onclick={() => (isPaused = !isPaused)}
			>
				{#if isPaused}<Play class="size-4" aria-hidden="true" />{:else}<Pause
						class="size-4"
						aria-hidden="true"
					/>{/if}
			</Button>
		</Div>
		<Marquee
			ariaLabel="Fictional sample brands"
			items={brands}
			isPaused={isStopped}
			isRandomStart={false}
			pixelsPerSecond={26}
			class="mask-x-from-90%"
		>
			{#snippet renderItem(brand)}
				{@const Mark = brand.icon}
				<Span
					class={twMerge(
						'mx-6 flex h-16 items-center gap-2 text-2xl whitespace-nowrap text-gray-700 md:mx-10 dark:text-gray-200',
						brand.style
					)}
				>
					<Mark class="size-8" strokeWidth={1.65} aria-hidden="true" />{brand.title}
				</Span>
			{/snippet}
		</Marquee>
	</Container>
</Section>
