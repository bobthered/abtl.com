<script lang="ts">
	// Imports
	import { A, Button, Container, Div, Nav, P } from '#lib/components';
	import { afterNavigate } from '$app/navigation';
	import { ChevronDown, ChevronRight } from '#lib/icons';
	import { fly } from 'svelte/transition';
	import { mainNavigation as navigation } from '#lib/data/navigation.js';
	import { onMount, tick, untrack } from 'svelte';
	import { quickLinks } from './quickLinks.js';
	import { subtleReveal } from 'sveltewind/transitions';
	import { SvelteSet } from 'svelte/reactivity';
	import { twMerge } from 'tailwind-merge';

	// Types
	type SubmenuPanel = {
		id: number;
		index: number;
		isVisible: boolean;
		section: (typeof navigation)[number];
	};

	// consts
	const cleanupTimers = new SvelteSet<ReturnType<typeof setTimeout>>();
	const companyLinks = navigation.filter((item) => !item.children.length);
	const headingClass = 'mb-2 text-xs font-bold text-primary-700 dark:text-primary-300';
	const linkClass =
		'flex min-h-10 items-center text-base font-normal tracking-tight text-gray-950 hover:text-primary-700 focus:text-primary-700 dark:text-gray-100 dark:hover:text-primary-300 dark:focus:text-primary-300';
	const resourceLinks = navigation.find((item) => item.href === '/resources')?.children ?? [];

	// helpers
	const animateLink = (index: number) => (node: HTMLElement) => {
		if (isReducedMotion) return;
		const entrance = node.animate(
			[
				{ opacity: 0, translate: '-12px 0' },
				{ opacity: 1, translate: '0 0' }
			],
			{
				duration: 240,
				delay: index * 38,
				easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
				fill: 'backwards'
			}
		);
		const finish = () => entrance.finish();
		node.addEventListener('focus', finish);
		return () => {
			node.removeEventListener('focus', finish);
			entrance.cancel();
		};
	};
	const animateMenuHeight = (isMotionReduced: boolean) => (node: HTMLElement) => {
		const content = node.firstElementChild as HTMLElement;
		let animation: Animation | undefined;
		let observedPanel: HTMLElement | undefined;
		let targetHeight = 0;
		const resize = () => {
			const panel = content.querySelector<HTMLElement>(`[data-nav-panel-id="${panelId}"]`);
			if (!panel || activeIndex < 0) return;
			if (observedPanel !== panel) {
				observer.disconnect();
				observer.observe(panel);
				observedPanel = panel;
			}
			const maximum = parseFloat(getComputedStyle(node).maxHeight);
			// Scroll only for actual viewport limits, never the temporary animated height.
			isMenuScrollable = panel.offsetHeight > maximum;
			const height = Math.min(panel.offsetHeight, maximum);
			if (height === targetHeight) return;
			const from = node.getBoundingClientRect().height;
			animation?.cancel();
			targetHeight = height;
			animation = node.animate([{ height: `${from}px` }, { height: `${height}px` }], {
				duration: isMotionReduced || !from ? 0 : 320,
				easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
				fill: 'forwards'
			});
		};
		const observer = new ResizeObserver(() => resize());
		// Svelte starts the slide after a preparation frame. Start sizing on that same frame.
		const handleIntro = (event: Event) => {
			if (event.target instanceof HTMLElement && event.target.hasAttribute('data-nav-panel'))
				resize();
		};
		node.addEventListener('introstart', handleIntro, true);
		untrack(resize);
		window.addEventListener('resize', resize);
		return () => {
			observer.disconnect();
			node.removeEventListener('introstart', handleIntro, true);
			window.removeEventListener('resize', resize);
			animation?.cancel();
		};
	};
	const cancelClose = () => {
		clearTimeout(closeTimer);
	};
	export const close = () => {
		cancelClose();
		clearTimeout(childTimer);
		activeChild = '';
		marketPointerX = undefined;
		activeIndex = -1;
		for (const panel of panels) panel.isVisible = false;
	};
	const handleFocusOut = (event: FocusEvent) => {
		// During native Tab navigation activeElement may still be the document body.
		if (!root?.contains(event.relatedTarget as Node | null)) close();
	};
	const handleKey = async (event: KeyboardEvent, index: number) => {
		if (event.key === 'Escape') {
			event.preventDefault();
			close();
			root?.querySelector<HTMLButtonElement>(`[data-nav-trigger="${index}"]`)?.focus();
		} else if (event.key === 'ArrowDown') {
			event.preventDefault();
			await open(index);
			await tick();
			root?.querySelector<HTMLAnchorElement>('[data-nav-panel]:not([inert]) a')?.focus();
		} else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
			event.preventDefault();
			const next =
				(index + (event.key === 'ArrowRight' ? 1 : -1) + navigation.length) % navigation.length;
			root?.querySelector<HTMLElement>(`[data-nav-trigger="${next}"]`)?.focus();
			if (navigation[next].children.length) open(next);
			else close();
		}
	};
	const hoverChild = (event: PointerEvent, href: string, isMarkets: boolean) => {
		if (event.type === 'pointermove' && activeChild === href) {
			marketPointerX = event.clientX;
			return;
		}
		if (event.pointerType !== 'mouse' || root?.querySelector('[role="group"] :focus-visible'))
			return;
		if (!isMarkets) {
			revealChild(href, 140);
			return;
		}
		// Only defer while crossing rows toward the shortcuts on the right.
		const isMovingRight = marketPointerX !== undefined && event.clientX > marketPointerX + 3;
		if (event.type === 'pointermove') marketPointerX = event.clientX;
		revealChild(href, isMovingRight ? 70 : 0);
	};
	const open = async (index: number) => {
		cancelClose();
		if (index === activeIndex) return;
		direction = activeIndex < 0 || index > activeIndex ? 1 : -1;
		clearTimeout(childTimer);
		activeChild = '';
		marketPointerX = undefined;
		activeIndex = index;
		const departingIds = new Set(panels.map((panel) => panel.id));
		for (const panel of panels) panel.isVisible = false;
		const id = ++panelId;
		panels.push({ id, index, isVisible: false, section: navigation[index] });
		// Toggle the primitive's own visibility after mount so its local Svelte transition runs.
		await tick();
		const incoming = panels.find((panel) => panel.id === id);
		if (incoming && activeIndex === index && panelId === id) {
			incoming.isVisible = true;
		}
		const timer = setTimeout(
			() => {
				panels = panels.filter((panel) => !departingIds.has(panel.id));
				cleanupTimers.delete(timer);
			},
			isReducedMotion ? 0 : 400
		);
		cleanupTimers.add(timer);
	};

	const revealChild = (href: string, delay = 0) => {
		clearTimeout(childTimer);
		if (activeChild === href) return;
		if (!activeChild || !delay) activeChild = href;
		else childTimer = setTimeout(() => (activeChild = href), delay);
	};
	const scheduleClose = () => {
		cancelClose();
		closeTimer = setTimeout(() => {
			if (!root?.contains(document.activeElement)) close();
		}, 160);
	};

	afterNavigate(close);
	onMount(() => {
		const desktop = matchMedia('(min-width: 1280px)');
		const handleBreakpoint = () => {
			if (!desktop.matches) close();
		};
		desktop.addEventListener('change', handleBreakpoint);
		return () => {
			cancelClose();
			clearTimeout(childTimer);
			for (const timer of cleanupTimers) clearTimeout(timer);
			desktop.removeEventListener('change', handleBreakpoint);
		};
	});

	// $props()
	let {
		isReducedMotion = false,
		onVisibilityChange
	}: {
		isReducedMotion?: boolean;
		onVisibilityChange?: (isVisible: boolean) => void;
	} = $props();

	// $state
	let activeChild = $state('');
	let activeIndex = $state(-1);
	let childTimer = $state<ReturnType<typeof setTimeout> | undefined>();
	let closeTimer = $state<ReturnType<typeof setTimeout> | undefined>();
	let direction = $state(1);
	let isMenuScrollable = $state(false);
	let marketPointerX = $state<number | undefined>();
	let panelId = $state(0);
	let panels = $state<SubmenuPanel[]>([]);
	let root = $state<HTMLDivElement | null>(null);

	// $derived
	const isMegaVisible = $derived(activeIndex >= 0 && navigation[activeIndex].children.length > 0);

	// $effects
	$effect(() => onVisibilityChange?.(isMegaVisible));
</script>

<svelte:window
	onpointerdown={(event) => {
		if (!root?.contains(event.target as Node)) close();
	}}
	onkeydown={(event) => {
		if (event.key === 'Escape' && activeIndex >= 0) {
			const previous = activeIndex;
			close();
			root?.querySelector<HTMLButtonElement>(`[data-nav-trigger="${previous}"]`)?.focus();
		}
	}}
/>
<Div
	bind:element={root}
	class="hidden h-full items-center xl:flex"
	onpointerenter={cancelClose}
	onpointerleave={scheduleClose}
	onfocusout={handleFocusOut}
	data-scroll-reveal="off"
>
	<Nav aria-label="Main navigation" class="flex items-center gap-1">
		{#each navigation as item, index (item.href)}
			{#if item.children.length}
				<Button
					id={`nav-trigger-${index}`}
					data-nav-trigger={index}
					variants={['ghost']}
					class={twMerge(
						'gap-1 px-1.5 text-sm font-medium text-gray-950 hover:text-primary-600 focus:text-primary-600 min-[85rem]:px-2 dark:text-white dark:hover:text-primary-300 dark:focus:text-primary-300',
						activeIndex === index && 'text-primary-600 dark:text-primary-300'
					)}
					aria-expanded={activeIndex === index}
					aria-controls={activeIndex === index ? 'desktop-subnavigation' : undefined}
					onpointerenter={(event) => {
						if (event.pointerType !== 'touch') open(index);
					}}
					onclick={() => (activeIndex === index ? close() : open(index))}
					onkeydown={(event) => handleKey(event, index)}
				>
					{item.label}<ChevronDown
						aria-hidden="true"
						class={twMerge(
							'size-3.5 motion-safe:transition-transform',
							activeIndex === index && 'rotate-180'
						)}
					/>
				</Button>
			{:else}
				<A
					href={item.href}
					data-nav-trigger={index}
					variants={['ghost', 'navigation']}
					class="px-1.5 text-sm text-gray-950 hover:text-primary-600 min-[85rem]:px-2 dark:text-white dark:hover:text-primary-300"
					onpointerenter={close}
					onfocus={close}
					onkeydown={(event) => handleKey(event, index)}
				>
					{item.label}
				</A>
			{/if}
		{/each}
	</Nav>
	<Div
		id="desktop-subnavigation-position"
		class="absolute top-full left-1/2 w-screen -translate-x-1/2"
	>
		<Div
			id="desktop-subnavigation"
			isVisible={isMegaVisible}
			transition={[subtleReveal, { duration: isReducedMotion ? 0 : 240 }]}
		>
			<Div
				class="relative overflow-hidden border-t border-gray-200 bg-white text-gray-950 shadow-xl shadow-gray-950/5 dark:border-gray-800 dark:bg-gray-900 dark:text-white"
			>
				<Div
					class={twMerge(
						'max-h-[calc(100dvh-8rem)] overflow-x-hidden overscroll-contain',
						isMenuScrollable ? '[scrollbar-gutter:stable] overflow-y-auto' : 'overflow-y-hidden'
					)}
					data-nav-viewport
					{@attach animateMenuHeight(isReducedMotion)}
				>
					<Div class="relative grid overflow-x-clip">
						{#each panels as panel (panel.id)}
							{@const isMarkets = panel.section.href === '/markets'}
							{@const isResources = panel.section.href === '/resources'}
							<Div
								data-nav-panel
								data-nav-panel-id={panel.id}
								isVisible={panel.isVisible}
								data-direction={direction}
								data-nav-active={panel.index === activeIndex}
								class="absolute top-0 left-0 w-full min-w-0 pt-14 pb-16"
								inTransition={[
									fly,
									{ x: isReducedMotion ? 0 : direction * 96, duration: isReducedMotion ? 0 : 320 }
								]}
								outTransition={[
									fly,
									{ x: isReducedMotion ? 0 : -direction * 96, duration: isReducedMotion ? 0 : 320 }
								]}
							>
								<Container
									class={twMerge(
										'grid grid-cols-[4fr_1fr] gap-4',
										!isMarkets && 'min-[1400px]:px-47 xl:px-40'
									)}
								>
									<Div>
										<P class={headingClass}>{panel.section.label}</P>
										<Nav
											class={isMarkets
												? 'relative grid grid-flow-col grid-cols-2 grid-rows-8 gap-x-4 pr-[36%]'
												: 'relative'}
											aria-labelledby={`nav-trigger-${panel.index}`}
										>
											{#each panel.section.children as child (child.href)}
												{@const links = quickLinks[child.href]}
												{@const isActive = activeChild === child.href}
												<A
													href={child.href}
													variants={['ghost']}
													class={twMerge(
														'flex min-h-12.5 w-2/5 items-center gap-2 pr-3 text-xl leading-tight font-medium tracking-tight text-gray-950 hover:text-primary-700 focus:text-primary-700 dark:text-white dark:hover:text-primary-300 dark:focus:text-primary-300',
														isMarkets &&
															'w-full justify-between rounded-sm px-3 hover:bg-gray-50 dark:hover:bg-gray-900',
														isMarkets && isActive && 'bg-gray-50 dark:bg-gray-900',
														isActive && 'text-primary-700 dark:text-primary-300'
													)}
													onpointerenter={(event) => hoverChild(event, child.href, isMarkets)}
													onpointermove={isMarkets
														? (event) => hoverChild(event, child.href, true)
														: undefined}
													onfocus={() => revealChild(child.href)}
													onclick={close}
												>
													{child.label}
													{#if links}
														<ChevronRight
															aria-hidden="true"
															strokeWidth={1.25}
															class="size-5 shrink-0 text-primary-600 dark:text-primary-300"
														/>
													{/if}
												</A>
												{#if isActive && links}
													<Div
														role="group"
														aria-label={child.label}
														class={twMerge(
															'absolute inset-y-0 right-0 w-3/5 pt-1 pr-6',
															isMarkets &&
																'w-[34%] rounded-sm bg-gray-50 px-6 py-5 dark:bg-gray-900'
														)}
														onpointerenter={() => clearTimeout(childTimer)}
													>
														{#if isMarkets}
															<P class={headingClass}>{child.label}</P>
															<P class="mb-3 text-sm text-gray-600 dark:text-gray-300">
																{child.description}
															</P>
														{/if}
														{#each links as [label, href], linkIndex (href)}
															<A
																variants={['ghost']}
																class={linkClass}
																{@attach animateLink(linkIndex)}
																href={href.startsWith('#') ? child.href + href : href}
																onclick={close}
															>
																{label}
															</A>
														{/each}
													</Div>
												{/if}
											{/each}
											{#if isMarkets}
												{#if !activeChild}
													<Div
														class="absolute inset-y-0 right-0 w-[34%] rounded-sm bg-gray-50 px-6 py-5 dark:bg-gray-900"
													>
														<P class={headingClass}>Explore by industry</P>
														<P class="text-sm text-gray-600 dark:text-gray-300">
															Choose a market to explore its products, materials and printing
															options.
														</P>
													</Div>
												{/if}
												<Div class="absolute right-6 bottom-5">
													<A href="/markets" variants={['accent']} class="text-sm" onclick={close}>
														Browse all markets
													</A>
												</Div>
											{/if}
										</Nav>
									</Div>
									<Div class="border-l border-gray-200 pl-10 dark:border-gray-700">
										<P class={headingClass}>{isResources ? 'Company' : 'Resources'}</P>
										{#each isResources ? companyLinks : resourceLinks as resource (resource.href)}
											<A
												href={resource.href}
												variants={['ghost']}
												onclick={close}
												class={linkClass}
											>
												{resource.label}
											</A>
										{/each}
									</Div>
								</Container>
							</Div>{/each}
					</Div>
				</Div>
			</Div>
		</Div>
	</Div>
</Div>
