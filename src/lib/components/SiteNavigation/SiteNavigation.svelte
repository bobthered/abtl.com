<script lang="ts">
	// Imports
	import { A, Button, Container, Div, Nav, P } from '#lib/components';
	import { afterNavigate } from '$app/navigation';
	import { ArrowRight, ChevronDown } from '#lib/icons';
	import { fly } from 'svelte/transition';
	import { mainNavigation as navigation } from '#lib/data/navigation.js';
	import { onMount, tick, untrack } from 'svelte';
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
	const resourceLinks = navigation.find((item) => item.href === '/resources')?.children ?? [];
	// Nonreactive bridge: hover measures the incoming panel before the browser paints.
	let resizeMenu: ((id?: number) => void) | undefined;

	// helpers
	const animateMenuHeight = (isMotionReduced: boolean) => (node: HTMLElement) => {
		const content = node.firstElementChild as HTMLElement;
		let animation: Animation | undefined;
		let observedPanel: HTMLElement | undefined;
		let targetHeight = 0;
		const resize = (id = panelId) => {
			const panel = content.querySelector<HTMLElement>(`[data-nav-panel-id="${id}"]`);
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
		const handleResize = () => resize();
		resizeMenu = resize;
		// Panel changes call the bridge directly; they must not remount this attachment.
		untrack(() => resize());
		window.addEventListener('resize', handleResize);
		return () => {
			observer.disconnect();
			window.removeEventListener('resize', handleResize);
			animation?.cancel();
			if (resizeMenu === resize) resizeMenu = undefined;
		};
	};
	const cancelClose = () => {
		clearTimeout(closeTimer);
	};
	const close = () => {
		cancelClose();
		activeIndex = -1;
		for (const panel of panels) panel.isVisible = false;
	};
	const handleFocusOut = () => {
		queueMicrotask(() => {
			if (!root?.contains(document.activeElement)) close();
		});
	};
	const handleKey = async (event: KeyboardEvent, index: number) => {
		if (event.key === 'Escape') {
			event.preventDefault();
			close();
			root?.querySelector<HTMLButtonElement>(`[data-nav-trigger="${index}"]`)?.focus();
		} else if (event.key === 'ArrowDown') {
			event.preventDefault();
			open(index);
			await tick();
			root?.querySelector<HTMLAnchorElement>('[data-nav-panel] a')?.focus();
		} else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
			event.preventDefault();
			const next =
				(index + (event.key === 'ArrowRight' ? 1 : -1) + navigation.length) % navigation.length;
			root?.querySelector<HTMLElement>(`[data-nav-trigger="${next}"]`)?.focus();
			if (navigation[next].children.length) open(next);
			else close();
		}
	};
	const open = async (index: number) => {
		cancelClose();
		if (index === activeIndex) return;
		direction = activeIndex < 0 || index > activeIndex ? 1 : -1;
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
			await tick();
			// Begin sizing with the incoming slide, without waiting for an observer or outro.
			if (activeIndex === index && panelId === id) resizeMenu?.(id);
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
			for (const timer of cleanupTimers) clearTimeout(timer);
			desktop.removeEventListener('change', handleBreakpoint);
		};
	});

	// $props()
	let {
		isOverImage = false,
		isReducedMotion = false
	}: { isOverImage?: boolean; isReducedMotion?: boolean } = $props();

	// $state
	let activeIndex = $state(-1);
	let closeTimer = $state<ReturnType<typeof setTimeout> | undefined>();
	let direction = $state(1);
	let isMenuScrollable = $state(false);
	let panelId = $state(0);
	let panels = $state<SubmenuPanel[]>([]);
	let root = $state<HTMLDivElement | null>(null);

	// $derived
	const isMegaVisible = $derived(activeIndex >= 0 && navigation[activeIndex].children.length > 0);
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
	class="hidden xl:block"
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
						'gap-1 px-2 text-sm font-medium text-gray-950 hover:text-primary-600 focus:text-primary-600 motion-safe:hover:translate-y-0 dark:text-white dark:hover:text-primary-300 dark:focus:text-primary-300',
						activeIndex === index && 'text-primary-600 dark:text-primary-300',
						isOverImage &&
							'text-white hover:bg-white/15 hover:text-white focus:bg-white/15 focus:text-white focus-visible:outline-white dark:text-white dark:hover:bg-white/15 dark:hover:text-white dark:focus:bg-white/15 dark:focus:text-white'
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
							'size-3.5 opacity-70 motion-safe:transition-transform',
							activeIndex === index && 'rotate-180'
						)}
					/>
				</Button>
			{:else}
				<A
					href={item.href}
					data-nav-trigger={index}
					variants={['ghost', 'navigation']}
					class={twMerge(
						'px-2 text-gray-950 hover:text-primary-600 dark:text-white dark:hover:text-primary-300',
						isOverImage &&
							'text-white hover:text-white hover:underline focus-visible:outline-white dark:hover:text-white'
					)}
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
							<Div
								data-nav-panel
								data-nav-panel-id={panel.id}
								isVisible={panel.isVisible}
								data-direction={direction}
								data-nav-active={panel.index === activeIndex}
								class="absolute top-0 left-0 w-full min-w-0 py-10"
								inTransition={[
									fly,
									{ x: isReducedMotion ? 0 : direction * 96, duration: isReducedMotion ? 0 : 320 }
								]}
								outTransition={[
									fly,
									{ x: isReducedMotion ? 0 : -direction * 96, duration: isReducedMotion ? 0 : 320 }
								]}
							>
								<Container class="grid grid-cols-[1fr_2.5fr] gap-4">
									<Div class="py-2 pr-10">
										<P class="mb-3 text-2xl font-medium text-gray-950 dark:text-white">
											{panel.section.label}
										</P><P class="mb-5 text-gray-600 dark:text-gray-300">
											{panel.section.description}
										</P><A
											href={panel.section.href}
											onclick={close}
											variants={['accent']}
											class="inline-flex items-center gap-2 text-sm"
										>
											Explore {panel.section.label}
											<ArrowRight aria-hidden="true" class="size-4" />
										</A>
									</Div>
									<Nav
										aria-label={`${panel.section.label} pages`}
										class="grid grid-cols-2 gap-4"
										aria-labelledby={`nav-trigger-${panel.index}`}
									>
										{#each panel.section.children as child (child.href)}
											<A
												href={child.href}
												variants={['ghost', 'navigationItem']}
												class="px-3 py-2 text-lg tracking-tight text-gray-950 hover:bg-gray-50 hover:text-primary-600 focus:bg-gray-50 focus:text-primary-600 motion-safe:transition-transform motion-safe:hover:translate-x-1 dark:text-white dark:hover:bg-transparent dark:hover:text-primary-300 dark:focus:bg-transparent"
												onclick={close}
											>
												{child.label}
											</A>
										{/each}
									</Nav>
									{#if panel.section.href !== '/resources'}
										<Div
											class="col-span-2 mt-3 flex flex-wrap items-center gap-4 border-t border-gray-200 pt-4 dark:border-gray-700"
										>
											<P class="mr-4 text-sm font-semibold text-orange-700 dark:text-orange-300">
												Resources
											</P>
											{#each resourceLinks as resource (resource.href)}
												<A
													href={resource.href}
													variants={['ghost']}
													onclick={close}
													class="py-2 text-sm hover:underline"
												>
													{resource.label}
												</A>
											{/each}
										</Div>
									{/if}
								</Container>
							</Div>{/each}
					</Div>
				</Div>
			</Div>
		</Div>
	</Div>
</Div>
