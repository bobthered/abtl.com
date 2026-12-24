<script lang="ts">
	// Imports
	import {
		A,
		Container,
		Div,
		Drawer,
		H1,
		Img,
		P,
		RadioChoice,
		Section,
		Span,
		StockColorOverlay
	} from '#lib/components';
	import { ArrowDown, ArrowRight } from '#lib/icons';
	import { fly } from 'svelte/transition';
	import { getStockColor, type StockColorId } from '#lib/data/stockColors.js';
	import { MediaQuery } from 'svelte/reactivity';
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { twMerge } from 'tailwind-merge';

	// consts
	const advanceDelay = 7000;
	const colors: Record<string, StockColorId> = {
		bottle: 'blue-light',
		case: 'lilac',
		roll: 'salmon',
		spools: 'pink',
		tag: 'yellow',
		tree: 'green-light'
	};
	const groupName = $props.id();
	const isDesktop = new MediaQuery('(min-width: 48rem)', true);
	// The selected product is largest, followed by progressively smaller photos.
	const positions = [
		'left-[74%] top-[53%] z-40 -rotate-6 md:left-[31%] md:top-[73%]',
		'left-[45%] top-1/2 z-30 scale-[0.82] rotate-12 md:left-[62%] md:top-[51%] md:-rotate-12',
		'left-[18%] top-[47%] z-20 scale-[0.66] -rotate-12 md:left-[41%] md:top-[29%] md:rotate-12',
		'left-1/2 top-1/2 z-10 scale-50 rotate-6 max-md:hidden md:left-[65%] md:top-[9%] md:-rotate-6'
	];
	// Advance through the loop even on a backwards thumbnail jump. Each occurrence
	// has a unique key so the same product can leave on one side and enter on the other.
	const selection = {
		get index() {
			return active;
		},
		set index(index: number) {
			if (index === active) return;
			departingName = prefersReducedMotion.current ? null : cursor;
			previous = cursor;
			cursor += (index - active + products.length) % products.length;
		}
	};

	// helpers
	const handleFocus = (event: FocusEvent) => {
		isKeyboardFocused =
			event.target instanceof HTMLElement && event.target.matches(':focus-visible');
	};
	const handleHover = (event: PointerEvent) => {
		if (event.pointerType === 'mouse') isHovered = event.type === 'pointerenter';
	};
	const handleVisibility = () => {
		isHidden = document.hidden;
	};
	const photo = (image: string) => '/images/landing/' + image + '.webp';
	// Only the selected thumbnail mounts this attachment. Its countdown survives hover changes.
	const runCountdown = (node: HTMLElement) => {
		const progress = node.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
			duration: advanceDelay,
			fill: 'both'
		});
		progress.pause();
		let remaining = advanceDelay;
		$effect(() => {
			if (isPaused) return;
			const started = performance.now();
			progress.play();
			const timer = setTimeout(() => {
				selection.index = (active + 1) % products.length;
			}, remaining);
			return () => {
				clearTimeout(timer);
				remaining = Math.max(0, remaining - (performance.now() - started));
				progress.pause();
				progress.currentTime = advanceDelay - remaining;
			};
		});
		return () => progress.cancel();
	};

	// $props()
	let { products: coreProducts }: { products: string[][] } = $props();

	// $state
	let cursor = $state(0);
	let departingName = $state<number | null>(null);
	let detail = $state(0);
	let isHidden = $state(false);
	let isHovered = $state(false);
	let isKeyboardFocused = $state(false);
	let isReady = $state(false);
	let isVisible = $state(false);
	let previous = $state(0);

	// $derived
	// The selected index and frame range depend on the product count.
	const products = $derived([
		...coreProducts,
		[
			'Luggage tags',
			'case',
			'/markets/hospitality',
			'Pair a bag with its claim ticket so guests and staff can match the right luggage at pickup.'
		],
		[
			'Tree tags',
			'tree',
			'/markets/tree-tags',
			'Mark each tree with its variety, size or inventory number. Compare standard and custom die-cut shapes.'
		]
	]);
	const active = $derived(cursor % products.length);
	const activeColor = $derived(getStockColor(colors[products[active][1]]));
	const isPaused = $derived(
		isHidden || isHovered || isKeyboardFocused || isVisible || prefersReducedMotion.current
	);
	// The photo frames depend on the responsive slot count.
	const visibleCount = $derived(isDesktop.current ? 4 : 3);
	const frames = $derived.by(() => {
		const outgoingCount = Math.min(cursor - previous, visibleCount);
		// Keep only the last set of outgoing photos, skipping any unshown products.
		const outgoing = Array.from({ length: outgoingCount }, (_, i) => previous + i);
		const incoming = Array.from({ length: visibleCount }, (_, i) => cursor + i);
		return [...outgoing, ...incoming];
	});

	const nameFrames = $derived(departingName === null ? [cursor] : [departingName, cursor]);

	// $effects
	// A motion preference change can cancel the slide before transitionend fires.
	$effect(() => {
		if (prefersReducedMotion.current) departingName = null;
	});

	onMount(() => {
		handleVisibility();
		isReady = true;
		document.addEventListener('visibilitychange', handleVisibility);
		return () => document.removeEventListener('visibilitychange', handleVisibility);
	});
</script>

<Section
	id="showcase"
	variants={['surface']}
	aria-label="Custom tags and labels"
	class="relative isolate overflow-clip"
>
	<Container
		class="relative grid min-h-[calc(100svh-var(--site-header-height))] grid-cols-1 grid-rows-[auto_1fr_auto] items-center gap-4 py-9 md:grid-cols-[46%_1fr] md:grid-rows-[1fr_auto] md:py-14"
	>
		<Div
			aria-hidden="true"
			data-scroll-reveal="off"
			class="pointer-events-none absolute bottom-0 left-1/2 h-[40%] w-screen -translate-x-1/2 bg-white md:inset-y-0 md:left-[65%] md:h-full md:translate-x-0"
		/>
		<StockColorOverlay
			color={activeColor.id}
			class="top-auto left-1/2 z-50 h-[40%] w-screen -translate-x-1/2 motion-safe:transition-colors motion-safe:duration-500 md:inset-y-0 md:left-[65%] md:h-full md:translate-x-0"
		/>
		<Div class="md:pt-16">
			<H1
				class="text-[clamp(2.25rem,11.25vw,3.5rem)] leading-[1.04] font-bold tracking-tight text-gray-950 md:text-[clamp(2.5rem,4.8vw,4.75rem)] dark:text-white"
			>
				<Span
					aria-live={isPaused ? 'polite' : 'off'}
					class={twMerge(
						'relative -mx-1 -my-[0.25em] grid overflow-clip px-1 py-[0.25em] text-shadow-[0_1px_2px_rgb(0_0_0/0.3)] dark:text-shadow-none',
						'mask-[linear-gradient(to_bottom,transparent,black_0.25em,black_calc(100%-0.25em),transparent)]',
						activeColor.className
					)}
				>
					{#each nameFrames as frame (frame)}
						{@const [name, image] = products[frame % products.length]}
						{@const isDeparting = frame !== cursor}
						<Span
							aria-hidden={isDeparting ? true : undefined}
							class={twMerge(
								'col-start-1 row-start-1 block motion-safe:transition-[translate,filter] motion-safe:duration-500 motion-safe:ease-in-out',
								isDeparting
									? twMerge('translate-y-[140%] blur-xs', getStockColor(colors[image]).className)
									: nameFrames.length > 1 &&
											'motion-safe:starting:-translate-y-[140%] motion-safe:starting:blur-xs'
							)}
							ontransitionend={(event) => {
								if (isDeparting && event.propertyName === 'translate') departingName = null;
							}}
						>
							{name}
						</Span>
					{/each}
				</Span>
				The detail that makes it yours.
			</H1>
			<P class="mt-5 max-w-md text-gray-700 lg:text-lg dark:text-gray-200">
				From the label on a bottle to the tag on a coat, see how Allen-Bailey helps you put your
				name on what you make.
			</P>
			<A
				href="#products"
				variants={['ghost']}
				class="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-gray-950 dark:text-white"
			>
				Explore products <ArrowDown class="size-4" aria-hidden="true" />
			</A>
		</Div>
		<Div
			data-scroll-reveal="off"
			class="relative h-full min-h-64 max-md:left-1/2 max-md:w-screen max-md:-translate-x-1/2 max-md:overflow-clip md:col-start-2 md:row-span-2 md:row-start-1 md:min-h-[32rem]"
		>
			{#each frames as frame (frame)}
				{@const index = frame % products.length}
				{@const [title, image, href] = products[index]}
				{@const offset = frame - cursor}
				{@const isVisibleProduct = offset >= 0}
				<A
					{href}
					aria-label={'View ' + title + ' details'}
					aria-haspopup={isReady && isVisibleProduct ? 'dialog' : undefined}
					inert={!isVisibleProduct}
					onpointerenter={handleHover}
					onpointerleave={handleHover}
					onfocusin={handleFocus}
					onfocusout={() => {
						isKeyboardFocused = false;
					}}
					aria-hidden={!isVisibleProduct}
					variants={['ghost']}
					class={twMerge(
						// Keep the hit area within the photo, excluding transparent margins.
						'group absolute flex h-[57.4%] w-[35.7%] -translate-1/2 cursor-pointer items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-600 motion-safe:duration-700 motion-safe:ease-in-out md:h-[47.6%] md:w-[43.4%]',
						isVisibleProduct
							? positions[offset]
							: 'top-1/2 left-[145%] z-40 scale-115 -rotate-12 md:top-[165%] md:left-[24%]',
						isVisibleProduct &&
							'motion-safe:starting:scale-35 max-md:motion-safe:starting:-left-[40%] md:motion-safe:starting:-top-[60%]',
						'motion-safe:transition-[left,top,scale,rotate]',
						!isVisibleProduct && 'pointer-events-none'
					)}
					onclick={(event) => {
						if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
						event.preventDefault();
						detail = index;
						isVisible = true;
					}}
				>
					<Img
						class="pointer-events-none size-[142.857%] max-w-none shrink-0 object-contain drop-shadow-xl motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
						alt=""
						src={photo(image)}
						draggable={false}
						fetchpriority={index === 0 ? 'high' : 'auto'}
					/>
				</A>
			{/each}
		</Div>
		{#if isReady}
			<Div data-scroll-reveal="off" class="relative z-[51] min-w-0 pb-10 md:pb-4">
				<P class="mb-3 text-sm font-semibold text-gray-950 dark:text-gray-950 md:dark:text-white">
					Choose a product
				</P>
				<Div
					role="radiogroup"
					onpointerenter={handleHover}
					onpointerleave={handleHover}
					onfocusin={handleFocus}
					onfocusout={() => {
						isKeyboardFocused = false;
					}}
					aria-label="Featured product"
					class={twMerge(
						'flex w-full max-w-full items-center rounded-sm bg-white p-1 shadow-lg shadow-black/5 md:w-fit lg:gap-1 dark:bg-gray-900',
						activeColor.className
					)}
				>
					{#each products as [title, image], index (image)}
						<RadioChoice
							name={groupName}
							value={index}
							bind:group={selection.index}
							aria-label={title}
							isIndicatorVisible={false}
							isSurfaceVisible={false}
							class={twMerge(
								'min-w-0 rounded-sm p-0.5 motion-safe:transition-colors motion-safe:duration-500 max-md:flex-1 lg:p-1.5',
								active === index
									? 'bg-current text-inherit dark:text-inherit'
									: 'hover:bg-gray-100 dark:hover:bg-gray-800'
							)}
							contentClass="flex-nowrap justify-center gap-0"
						>
							<Img
								alt=""
								src={photo(image)}
								class={twMerge(
									'size-8 min-w-0 object-contain motion-safe:transition-[scale,filter] motion-safe:duration-400 motion-safe:ease-in-out lg:size-10',
									active === index ? 'scale-105' : 'scale-80 dark:invert'
								)}
							/>
							<Span
								class={twMerge(
									'hidden shrink-0 overflow-hidden text-center text-sm whitespace-nowrap text-gray-950 motion-safe:transition-[width,opacity] motion-safe:duration-400 motion-safe:ease-in-out xl:block',
									active === index ? 'w-32 opacity-100' : 'w-0 opacity-0'
								)}
							>
								{title}
							</Span>
							{#if active === index}
								<Span
									aria-hidden="true"
									class="absolute inset-x-1 bottom-0.5 h-0.5 overflow-hidden rounded-full bg-gray-950/15 motion-reduce:hidden"
								>
									<Span {@attach runCountdown} class="block size-full origin-left bg-gray-950/80" />
								</Span>
							{/if}
						</RadioChoice>
					{/each}
				</Div>
			</Div>
		{/if}
	</Container>
</Section>
<Drawer
	bind:isVisible
	position="right"
	title={products[detail][0]}
	data-scroll-reveal="off"
	onclick={(event) => {
		if (
			event.target === event.currentTarget &&
			event.clientX < event.currentTarget.getBoundingClientRect().left
		)
			isVisible = false;
	}}
	class="w-[92vw] max-w-md backdrop:bg-black/25 backdrop:backdrop-blur-sm"
	transition={[fly, { x: '100%', opacity: 1, duration: prefersReducedMotion.current ? 0 : 350 }]}
>
	<Div
		class="relative isolate grid h-[42dvh] place-items-center overflow-hidden rounded-sm bg-white"
	>
		<Img
			src={photo(products[detail][1])}
			class="size-full min-h-0 object-contain p-6 drop-shadow-xl"
			alt=""
		/>
		<StockColorOverlay color={colors[products[detail][1]]} class="right-0" />
	</Div>
	<P class="my-6 text-lg">{products[detail][3]}</P>
	<A variants={['button.base']} href={products[detail][2]} class="w-full">
		Explore {products[detail][0]}<ArrowRight aria-hidden="true" class="size-4" />
	</A>
</Drawer>
