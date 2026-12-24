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
		PosterType,
		RadioChoice,
		Section,
		Span,
		StockColorOverlay
	} from '#lib/components';
	import { ArrowDown, ArrowRight, Sparkle } from '#lib/icons';
	import { dismissOutside } from '#lib/attachments';
	import { fly } from 'svelte/transition';
	import { getStockColor, type StockColorId } from '#lib/data/stockColors.js';
	import { MediaQuery } from 'svelte/reactivity';
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { printDisc } from './printTreatment.js';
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
	// Fit each name to the same masked line, including the offset hatching.
	const nameSizes: Record<string, string> = {
		bottle: 'text-[30cqw]',
		case: 'scale-y-125 text-[20cqw]',
		roll: 'scale-y-150 text-[15cqw]',
		spools: 'scale-y-125 text-[20cqw]',
		tag: 'text-[26cqw]',
		tree: 'text-[27cqw]'
	};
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
	const animateName = (frame: number, isDeparting: boolean) => (node: HTMLElement) => {
		if (prefersReducedMotion.current) return;
		const centered = { transform: 'translateY(0)', filter: 'blur(0px)' };
		const edge = {
			transform: isDeparting ? 'translateY(140%)' : 'translateY(-140%)',
			filter: 'blur(5px)'
		};
		const animation = node.animate(isDeparting ? [centered, edge] : [edge, centered], {
			duration: 550,
			easing: 'cubic-bezier(0.45, 0, 0.55, 1)',
			fill: 'both'
		});
		animation.onfinish = () => {
			if (isDeparting && departingName === frame) departingName = null;
		};
		return () => animation.cancel();
	};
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
	// A motion preference change can cancel the slide before the exit completes.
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
	class="relative isolate overflow-clip bg-paper dark:bg-ink"
>
	<Container
		class="relative grid min-h-[calc(100svh-var(--site-header-height))] grid-cols-1 grid-rows-[auto_1fr_auto] items-center gap-1 py-3 md:grid-cols-[46%_1fr] md:grid-rows-[1fr_auto] md:gap-4 md:py-7"
	>
		<Div class="mx-auto w-full max-w-lg min-w-0 text-center">
			<!-- Leave room for the artwork, picker and floating message link on short phones. -->
			<H1
				class="@container mx-auto text-ink max-md:max-w-[clamp(15rem,100svh-27rem,32rem)] dark:text-paper"
			>
				<Span
					aria-live={isPaused ? 'polite' : 'off'}
					class={twMerge(
						'relative -mx-[0.12em] -my-[0.25em] grid h-[1.5em] overflow-clip px-[0.12em] py-[0.25em] text-[30cqw] leading-none',
						'mask-[linear-gradient(to_bottom,transparent,black_24%,black_76%,transparent)]',
						activeColor.className
					)}
				>
					{#each nameFrames as frame (frame)}
						{@const [name, image] = products[frame % products.length]}
						{@const isDeparting = frame !== cursor}
						<Span
							aria-hidden={isDeparting ? true : undefined}
							class={twMerge(
								'col-start-1 row-start-1 grid min-w-0 items-center',
								isDeparting && getStockColor(colors[image]).className
							)}
							{@attach animateName(frame, isDeparting)}
						>
							<PosterType
								text={name}
								ink="stock"
								class={twMerge('whitespace-nowrap', nameSizes[image])}
							/>
						</Span>
					{/each}
				</Span>
				<Span
					class="mt-[1cqw] mb-[3cqw] block border-y-2 border-oxide py-[2.5cqw] font-slab text-[4.1cqw] leading-tight font-extrabold tracking-wider uppercase dark:border-vermilion"
				>
					Allen-Bailey Tag &amp; Label &nbsp;&middot;&nbsp; Est. 1911
				</Span>
				<PosterType
					text="The detail that makes it yours."
					ink="red"
					class="text-[16.5cqw] text-balance"
				/>
			</H1>
			<P
				class="mx-auto mt-4 max-w-md text-sm leading-snug text-pretty text-ink max-md:mt-2 md:text-base lg:text-lg dark:text-paper"
			>
				From the label on a bottle to the tag on a coat, put your name on what you make.
			</P>
			<A
				href="#products"
				variants={['ghost']}
				class="mt-2 inline-flex min-h-11 items-center gap-2 font-slab text-sm font-extrabold tracking-widest text-oxide uppercase hover:underline max-md:mt-0 dark:text-tag-salmon"
			>
				Explore products <ArrowDown class="size-4" aria-hidden="true" />
			</A>
		</Div>
		<Div
			data-scroll-reveal="off"
			class="relative isolate h-full min-h-36 max-md:left-1/2 max-md:w-screen max-md:-translate-x-1/2 max-md:overflow-clip md:col-start-2 md:row-span-2 md:row-start-1 md:min-h-[32rem]"
		>
			<StockColorOverlay
				color={activeColor.id}
				class={twMerge(
					printDisc,
					'h-[min(85%,48vw)] w-auto motion-safe:transition-colors motion-safe:duration-500 max-md:left-[72%] md:h-auto md:w-[min(88%,70svh)] md:bg-size-[5px_5px] md:after:ring-2'
				)}
			/>
			<Div
				aria-hidden="true"
				class="pointer-events-none absolute inset-0 -z-10 text-oxide dark:text-vermilion"
			>
				<Sparkle
					class="absolute top-[5%] left-[25%] size-5 fill-current md:top-[12%] md:left-[9%] md:size-12"
					strokeWidth={1}
				/>
				<Sparkle
					class="absolute top-[12%] left-[21%] size-3 fill-current md:top-[19%] md:left-[6%] md:size-5"
					strokeWidth={1}
				/>
				<Sparkle
					class="absolute right-[5%] bottom-[10%] size-5 fill-current md:right-[9%] md:bottom-[12%] md:size-10"
					strokeWidth={1}
				/>
			</Div>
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
						class="pointer-events-none size-[142.857%] max-w-none shrink-0 object-contain drop-shadow-[-2px_3px_0_var(--color-vellum)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105 md:drop-shadow-[-4px_5px_0_var(--color-vellum)]"
						alt=""
						src={photo(image)}
						draggable={false}
						fetchpriority={index === 0 ? 'high' : 'auto'}
					/>
				</A>
			{/each}
		</Div>
		{#if isReady}
			<Div
				data-scroll-reveal="off"
				class="relative max-w-lg min-w-0 pb-14 md:justify-self-center md:pb-2"
			>
				<P
					class="mb-2 text-center font-slab text-xs font-extrabold tracking-[0.16em] text-ink uppercase dark:text-paper"
				>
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
						'flex w-full max-w-full items-center rounded-sm bg-transparent p-1 shadow-[-3px_3px_var(--color-ink)] inset-ring-1 inset-ring-ink/40 md:w-fit lg:gap-1 dark:inset-ring-paper/60',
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
								'min-h-10 min-w-0 rounded-sm p-0.5 motion-safe:transition-colors motion-safe:duration-500 max-md:flex-1 lg:px-1.5',
								active === index
									? 'bg-current text-inherit dark:text-inherit'
									: 'bg-transparent dark:bg-transparent'
							)}
							contentClass="flex-nowrap justify-center gap-0"
						>
							<Img
								alt=""
								src={photo(image)}
								class={twMerge(
									'size-8 min-w-0 object-contain motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-in-out lg:size-9',
									active === index ? 'scale-105' : 'scale-80'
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
	{@attach dismissOutside({ onDismiss: () => (isVisible = false) })}
	class="w-[92vw] max-w-md bg-vellum backdrop:bg-black/25 backdrop:backdrop-blur-sm dark:bg-ink [&_h2]:font-poster [&_h2]:text-4xl [&_h2]:font-normal [&_h2]:tracking-wide"
	transition={[fly, { x: '100%', opacity: 1, duration: prefersReducedMotion.current ? 0 : 350 }]}
>
	<Div
		class="relative isolate grid h-[42dvh] place-items-center overflow-hidden rounded-sm bg-paper dark:bg-ink-light"
	>
		<Img
			src={photo(products[detail][1])}
			class="size-full min-h-0 object-contain p-6 drop-shadow-xl"
			alt=""
		/>
		<StockColorOverlay
			color={colors[products[detail][1]]}
			class={twMerge(printDisc, 'w-[min(70%,33dvh)]')}
		/>
	</Div>
	<P class="my-6 text-lg">{products[detail][3]}</P>
	<A variants={['button.base']} href={products[detail][2]} class="w-full">
		Explore {products[detail][0]}<ArrowRight aria-hidden="true" class="size-4" />
	</A>
</Drawer>
