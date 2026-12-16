<script lang="ts">
	// Imports
	import {
		A,
		Button,
		Container,
		Div,
		H1,
		Img,
		Section,
		Span,
		StockColorOverlay,
		Video
	} from '#lib/components';
	import { ArrowLeft, ArrowRight, Pause, Play } from '#lib/icons';
	import { fade } from 'svelte/transition';
	import { getStockColor } from '#lib/data/stockColors.js';
	import { onMount } from 'svelte';
	import { twMerge } from 'tailwind-merge';

	// consts
	const control =
		'bg-transparent text-white hover:bg-white hover:text-gray-950 focus:bg-white focus:text-gray-950 focus-visible:outline-white dark:bg-transparent dark:text-white dark:hover:bg-white dark:hover:text-gray-950 dark:focus:bg-white dark:focus:text-gray-950';
	const duration = 8000;
	const slides = [
		{
			stock: getStockColor('yellow'),
			title: 'The detail that makes it yours.',
			name: 'Tags and labels',
			href: '#products',
			photo: 'products/press'
		},
		{
			stock: getStockColor('blue-dark'),
			title: 'From the first proof to the final cut.',
			name: 'Inside the press',
			href: '/capabilities/full-color-printing',
			photo: 'landing/press'
		},
		{
			stock: getStockColor('red'),
			title: 'A signature you can feel.',
			name: 'Papers and finishes',
			href: '/capabilities/finishing',
			photo: 'products/alder'
		}
	];

	// helpers
	const change = (step: number) => {
		index = (index + step + slides.length) % slides.length;
	};
	const swipe = (event: TouchEvent) => {
		if (!touch) return;
		const dx = event.changedTouches[0].clientX - touch.clientX;
		const dy = event.changedTouches[0].clientY - touch.clientY;
		if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) change(dx < 0 ? 1 : -1);
		touch = undefined;
	};

	// $state
	let animation = $state.raw<{
		clock: Animation;
		pan?: Animation;
		film: HTMLVideoElement | null;
	}>();
	let index = $state(0);
	let isFocused = $state(false);
	let isInView = $state(false);
	let isPaused = $state(false);
	let isReduced = $state(true);
	let isVisible = $state(true);
	let media = $state<HTMLDivElement | null>(null);
	let progress = $state<HTMLSpanElement | null>(null);
	let stage = $state<HTMLElement | null>(null);
	let touch: Touch | undefined;

	// $derived
	const isPlaying = $derived(isInView && isVisible && !isReduced && !isPaused && !isFocused);
	const slide = $derived(slides[index]);

	// $effects
	onMount(() => {
		const preference = matchMedia('(prefers-reduced-motion: reduce)');
		const refresh = () => {
			isReduced = preference.matches;
			isVisible = !document.hidden;
		};
		const observer = new IntersectionObserver(([entry]) => (isInView = entry.isIntersecting));
		if (stage) observer.observe(stage);
		preference.addEventListener('change', refresh);
		document.addEventListener('visibilitychange', refresh);
		refresh();
		return () => {
			preference.removeEventListener('change', refresh);
			document.removeEventListener('visibilitychange', refresh);
			observer.disconnect();
		};
	});
	$effect(() => {
		if (isReduced || !progress || !media) return;
		const track = progress.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
			duration,
			fill: 'forwards'
		});
		const film = media.querySelector('video');
		const pan = media
			.querySelector('img')
			?.animate([{ transform: 'scale(1.02)' }, { transform: 'scale(1.12)' }], {
				duration: duration + 800,
				fill: 'forwards'
			});
		animation = { clock: track, pan, film };
		track.onfinish = () => change(1);
		return () => {
			track.cancel();
			pan?.cancel();
			film?.pause();
			animation = undefined;
		};
	});
	$effect(() => {
		if (!animation) return;
		const { clock, pan, film } = animation;
		if (isPlaying) {
			clock.play();
			pan?.play();
			if (film)
				void film.play().catch(() => {
					/* Keep the poster on browsers that block autoplay. */
				});
		} else {
			clock.pause();
			pan?.pause();
			film?.pause();
		}
	});
</script>

<Section
	id="showcase"
	variants={['surface']}
	aria-label="Printing highlights"
	aria-roledescription="carousel"
	bind:element={stage}
	class="relative isolate flex min-h-[max(38rem,92svh)] flex-col overflow-hidden md:-mt-(--site-header-height) md:min-h-[max(42rem,100svh)] md:pt-(--site-header-height)"
	ontouchstart={(event) => (touch = event.touches[0])}
	ontouchend={swipe}
>
	<Container class="flex w-full flex-1 items-center pt-16 pb-14 md:pt-28 md:pb-12">
		<Div data-scroll-reveal class="max-w-2xl" aria-live={isPlaying ? 'off' : 'polite'}>
			<H1
				class="text-5xl leading-none font-bold tracking-[-0.06em] text-balance text-gray-950 md:text-[clamp(2.5rem,5.7vw,5.75rem)] md:text-white dark:text-white"
			>
				{#key slide}<Span inTransition={[fade, { duration: isReduced ? 0 : 500 }]}>
						{slide.title}
					</Span>{/key}
			</H1>
		</Div>
	</Container>
	<Div class="relative flex min-h-[51svh] items-end md:static md:min-h-0" data-scroll-reveal="off">
		{#key slide}
			<Div
				bind:element={media}
				class="absolute inset-0 isolate -z-20"
				transition={[fade, { duration: isReduced ? 0 : 650 }]}
			>
				<Div class="absolute inset-0 overflow-hidden bg-gray-950">
					{#if slide.photo === 'landing/press'}
						<Video
							src="/images/landing/press.webm"
							muted
							playsinline
							loop
							aria-hidden="true"
							poster="/images/landing/press.webp"
							class="absolute inset-0 size-full object-cover"
						/>
					{:else}
						<Img
							alt=""
							fetchpriority="high"
							src={'/images/' + slide.photo + '.webp'}
							class="absolute inset-0 size-full object-cover"
						/>
					{/if}
				</Div>
				<StockColorOverlay
					color={slide.stock.id}
					class="left-1/2 max-md:-top-[34svh] md:left-[56%] md:w-1/4 dark:max-md:opacity-40"
				/>
			</Div>
		{/key}
		<Div
			class="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-black/65 via-black/5 to-transparent md:bg-linear-to-r md:from-black/80 md:via-black/55 md:via-50% md:to-transparent md:to-75%"
		/>
		<Div
			class="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden h-56 bg-linear-to-b from-black/75 to-transparent md:block"
		/>
		<Div class="w-full bg-black/50 pt-5 pb-9 md:pt-6">
			<Container>
				<Div class="flex items-center justify-between gap-1 md:gap-4">
					<A
						href={slide.href}
						variants={['ghost']}
						class="group flex min-h-11 items-center gap-2 text-base font-medium text-white hover:text-primary-200 focus:text-primary-200 md:text-lg dark:text-white dark:hover:text-primary-200 dark:focus:text-primary-200"
						onfocus={() => (isFocused = true)}
						onblur={() => (isFocused = false)}
					>
						{slide.name}<ArrowRight
							class="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
							aria-hidden="true"
						/>
					</A>
					<Div class="flex shrink-0 [@media(scripting:none)]:hidden">
						<Button
							aria-label="Previous highlight"
							class={control}
							variants={['ghost', 'icon']}
							onclick={() => change(-1)}
						>
							<ArrowLeft class="size-5" aria-hidden="true" />
						</Button>
						{#if !isReduced}
							<Button
								aria-label={isPaused ? 'Play highlights' : 'Pause highlights'}
								class={control}
								variants={['ghost', 'icon']}
								onclick={() => (isPaused = !isPaused)}
							>
								{#if isPaused}<Play class="size-4" aria-hidden="true" />{:else}<Pause
										class="size-4"
										aria-hidden="true"
									/>{/if}
							</Button>
						{/if}
						<Button
							aria-label="Next highlight"
							class={control}
							variants={['ghost', 'icon']}
							onclick={() => change(1)}
						>
							<ArrowRight class="size-5" aria-hidden="true" />
						</Button>
					</Div>
				</Div>
				<Div class="mt-4 grid h-0.5 grid-cols-3 bg-white/50" aria-hidden="true">
					{#each slides as item, i (item.name)}
						<Span
							class={twMerge(
								'block',
								item.stock.className,
								(i < index || (isReduced && i === index)) && 'bg-current'
							)}
						>
							{#if index === i}<Span
									bind:element={progress}
									class="block h-full origin-left bg-current"
								/>{/if}
						</Span>
					{/each}
				</Div>
				<Span class="mt-4 block font-mono text-sm font-medium text-white">
					{'0' + (index + 1)} &nbsp;|&nbsp; 03
				</Span>
			</Container>
		</Div>
	</Div>
</Section>
