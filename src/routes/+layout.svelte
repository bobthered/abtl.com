<script lang="ts">
	// Imports
	import './layout.css';
	import {
		A,
		Button,
		Container,
		Div,
		Footer,
		H2,
		Header,
		Logo,
		Nav,
		P,
		Popover,
		SearchField,
		ShopNavigation,
		SiteNavigation,
		Span,
		ThemeComparison
	} from '#lib/components';
	import { allNavigation, mobileNavigation, shellfishGuides } from '#lib/data/navigation.js';
	import { ArrowRight, ArrowUp, ChevronDown, Menu, Minus, Plus, Search, X } from '#lib/icons';
	import {
		backgroundImages,
		scrollReveal,
		setBackgroundImagesNavigation,
		setScrollRevealNavigation
	} from '#lib/attachments';
	import { browser } from '$app/env';
	import type { ComponentProps } from 'svelte';
	import { contactDetails } from '#lib/data/contact.js';
	import { createPageTitle } from '#lib/pageTitle.js';
	import {
		createPhotoPalette,
		providePhotoPalette
	} from '#lib/components/EditorialPhoto/photoPalette.js';
	import { fade, slide } from 'svelte/transition';
	import favicon from '#lib/assets/favicon.svg';
	import faviconDark from '#lib/assets/favicon-dark.svg';
	import { goto } from '$app/navigation';
	import { initializeTheme } from '#lib/theme.js';
	import type { LayoutProps } from './$types';
	import { onMount } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { subtleReveal } from 'sveltewind/transitions';
	import { twMerge } from 'tailwind-merge';

	// Types
	type ColorMode = 'dark' | 'light';

	// consts
	const footerClass =
		'justify-start py-1 text-sm font-normal text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white';
	const footerGroups = [
		{
			title: 'Company',
			links: [
				{ href: '/about', label: 'About us' },
				{ href: '/work', label: 'Our work' },
				{ href: '/news', label: 'News' },
				{ href: '/careers', label: 'Careers' },
				{ href: '/contact', label: 'Contact' }
			]
		},
		{ title: 'Explore', links: allNavigation.filter((item) => item.children.length) },
		{
			title: 'Connect',
			links: [
				{ href: '/contact#contact-inquiry', label: 'Get a quote' },
				{ href: '/resources/stock-colors', label: 'Request samples' },
				{ href: 'https://www.linkedin.com/company/abtaglabel', label: 'LinkedIn' }
			]
		}
	];
	const mobileLinkClass =
		'flex min-h-12 w-full items-center justify-start px-0 py-4 text-xl font-medium';
	const pages = [
		...allNavigation.flatMap(({ href, label, description, children }) => [
			{ href, label, description },
			...children
		]),
		...shellfishGuides,
		{ href: '/careers', label: 'Careers', description: 'jobs' },
		{ href: '/work#studio', label: 'Tag studio', description: 'personalize a tag' },
		{ href: '/sign-in', label: 'Sign in', description: 'Order online' }
	];
	const searchGroups = [
		{
			title: 'Markets',
			items: pages.filter((item) =>
				['/markets/beverage', '/markets/merchandise-tags', '/markets/tree-tags'].includes(item.href)
			)
		},
		{
			title: 'Popular topics',
			items: pages.filter((item) =>
				[
					'/products/labels',
					'/products/tags',
					'/resources/artwork',
					'/work#studio',
					'/capabilities/attachments',
					'/resources/stock-colors'
				].includes(item.href)
			)
		}
	];

	// helpers
	const cancelSearchClose = () => clearTimeout(searchTimer);

	const closeSearch = () => {
		isSearchVisible = false;
		searchTrigger?.focus({ preventScroll: true });
	};

	const handlePointerMove = (event: PointerEvent) => {
		pointerY = event.pointerType === 'mouse' ? event.clientY : null;
	};

	const handleScroll = () => {
		const next = Math.max(0, window.scrollY);
		if (next !== scrollY) isScrollingDown = next > 8 && next > scrollY;
		scrollY = next;
	};

	const initializeFaviconTheme = () => {
		const updateFaviconTheme = () => {
			colorMode = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
		};
		updateFaviconTheme();
		const observer = new MutationObserver(updateFaviconTheme);
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ['data-theme']
		});
		return () => observer.disconnect();
	};

	const initializeMenuBreakpoint = () => {
		const desktop = window.matchMedia('(min-width: 1280px)');
		const closeDesktopMenu = () => {
			if (desktop.matches) isMenuVisible = false;
		};
		desktop.addEventListener('change', closeDesktopMenu);
		return () => desktop.removeEventListener('change', closeDesktopMenu);
	};

	const initializeMotionPreference = () => {
		const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
		const updatePreference = () => {
			isReducedMotion = preference.matches;
		};
		updatePreference();
		preference.addEventListener('change', updatePreference);
		return () => preference.removeEventListener('change', updatePreference);
	};

	const openSearch = (isPinned: boolean) => {
		cancelSearchClose();
		if (!isSearchVisible) query = '';
		siteNavigation?.close();
		isSearchPinned = isPinned;
		isSearchVisible = true;
	};

	const scheduleSearchClose = () => {
		cancelSearchClose();
		searchTimer = setTimeout(() => {
			if (!isSearchPinned && !searchTrigger?.matches(':focus-visible')) isSearchVisible = false;
		}, 160);
	};

	// $props()
	let { children, data }: LayoutProps = $props();

	// $state
	let colorMode = $state<ColorMode>('light');
	let isGroupOpen = $state<Record<number, boolean>>({});
	let isMegaVisible = $state(false);
	let isMenuVisible = $state(false);
	let isMobileSubmenuVisible = $state<Record<string, boolean>>({});
	let isNavigationVisible = $state(false);
	let isReducedMotion = $state(false);
	let isScrollingDown = $state(false);
	let isSearchPinned = $state(false);
	let isSearchVisible = $state(false);
	let pointerY = $state<number | null>(null);
	let query = $state('');
	let scrollY = $state(0);
	let searchForm = $state<HTMLFormElement | null>(null);
	let searchTimer = $state<ReturnType<typeof setTimeout> | undefined>();
	let searchTrigger = $state<HTMLButtonElement | null>(null);
	let siteNavigation = $state<ReturnType<typeof SiteNavigation>>();
	let viewportHeight = $state(0);

	// $derived
	const faviconHref = $derived(colorMode === 'dark' ? faviconDark : favicon);
	const isDropdownVisible = $derived(isMegaVisible || isSearchVisible);
	const isHeaderHidden = $derived(
		isScrollingDown &&
			!isDropdownVisible &&
			!isMenuVisible &&
			(pointerY === null || pointerY > viewportHeight / 4)
	);
	const isHome = $derived(data.pathname === '/');
	const matches = $derived.by(() => {
		const term = query.toLowerCase().trim();
		if (!term) return [];
		return pages
			.filter((item) =>
				(item.label + ' ' + item.description + ' ' + item.href).toLowerCase().includes(term)
			)
			.sort(
				(a, b) =>
					Number(b.label.toLowerCase().includes(term)) -
					Number(a.label.toLowerCase().includes(term))
			);
	});
	const pageTitle = $derived(
		createPageTitle(browser ? (page.shallow?.url ?? page.url).pathname : data.pathname)
	);

	const photoPalette = $derived(createPhotoPalette(data.overlaySeed));

	// $effects
	providePhotoPalette(() => photoPalette);
	onNavigate(() => {
		setScrollRevealNavigation(true);
		setBackgroundImagesNavigation(true);
		return () => {
			isScrollingDown = false;
			isSearchVisible = false;
			setScrollRevealNavigation(false);
			setBackgroundImagesNavigation(false);
		};
	});

	initializeTheme();
	$effect(() => {
		if (!isSearchVisible) {
			isSearchPinned = false;
			return;
		}
		if (!isSearchPinned || !searchForm) return;
		const form = searchForm;
		const frame = requestAnimationFrame(() => form.querySelector('input')?.focus());
		return () => cancelAnimationFrame(frame);
	});
	onMount(() => {
		scrollY = Math.max(0, window.scrollY);
		return cancelSearchClose;
	});
	onMount(initializeFaviconTheme);
	onMount(initializeMenuBreakpoint);
	onMount(initializeMotionPreference);

	$effect(() => {
		if (!isMenuVisible) {
			isNavigationVisible = false;
			isMobileSubmenuVisible = {};
			return;
		}
		// Start the nested transition after Popover has mounted its content.
		queueMicrotask(() => {
			isNavigationVisible = isMenuVisible;
		});
	});

	$effect(() => {
		if (!isMenuVisible) return;
		const root = document.documentElement;
		const isAlreadyLocked = root.classList.contains('overflow-hidden');
		root.classList.add('overflow-hidden');
		return () => {
			if (!isAlreadyLocked) root.classList.remove('overflow-hidden');
		};
	});
</script>

<svelte:window
	bind:innerHeight={viewportHeight}
	onscroll={handleScroll}
	onpointermove={handlePointerMove}
	onpointerout={(event) => {
		if (!event.relatedTarget) pointerY = null;
	}}
/>
<svelte:head>
	<title>{pageTitle}</title>
	<link rel="icon" type="image/svg+xml" sizes="any" href={faviconHref} />
</svelte:head>

<A
	href="#main-content"
	variants={['ghost']}
	class="fixed top-3 left-3 z-30 -translate-y-24 rounded-sm bg-gray-50 px-5 py-3 text-primary-600 focus:translate-y-0 dark:bg-gray-950 dark:text-primary-300"
>
	Skip to content
</A>
<Div
	id="site-top"
	{@attach backgroundImages}
	{@attach scrollReveal}
	class={twMerge('pt-(--site-header-height)', isHome && 'bg-paper dark:bg-ink')}
>
	<Div
		aria-hidden="true"
		class={twMerge(
			'pointer-events-none fixed inset-0 z-19 bg-black/75 motion-safe:transition-opacity motion-safe:duration-300 dark:bg-gray-950/85',
			isDropdownVisible ? 'opacity-100' : 'opacity-0'
		)}
	/>
	<Header
		class={twMerge(
			'fixed inset-x-0 top-0 z-20 overflow-x-clip border-0 motion-safe:transition-[translate,box-shadow] motion-safe:duration-300 motion-safe:ease-out',
			isDropdownVisible
				? 'bg-white dark:bg-gray-900'
				: scrollY > 8
					? 'bg-white/95 shadow-sm shadow-gray-950/5 backdrop-blur-xl dark:bg-gray-950/95'
					: 'bg-transparent backdrop-blur-none dark:bg-transparent',
			isHome &&
				!isDropdownVisible &&
				'border-b border-oxide bg-paper dark:border-vermilion dark:bg-ink',
			isHeaderHidden &&
				'pointer-events-none -translate-y-full shadow-none has-focus-visible:pointer-events-auto has-focus-visible:translate-y-0'
		)}
	>
		<Container class="flex h-(--site-header-height) items-center justify-between gap-2 sm:gap-4">
			<A
				href="/"
				aria-label="Allen-Bailey Tag and Label home"
				variants={['ghost']}
				class="justify-self-start"
			>
				<Logo variants={['site', 'onSurface']} class="w-14 min-[360px]:w-17 sm:w-20 xl:w-28" />
			</A>
			<SiteNavigation
				bind:this={siteNavigation}
				{isReducedMotion}
				onVisibilityChange={(isVisible) => {
					isMegaVisible = isVisible;
					if (isVisible) isSearchVisible = false;
				}}
			/>
			<Div class="flex h-full items-center gap-1 justify-self-end whitespace-nowrap xl:gap-2">
				<Div class="hidden items-center gap-2 xl:flex">
					{#if data.isShopSignedIn}<ShopNavigation {isReducedMotion} />{:else}
						<A
							variants={['ghost']}
							href="/sign-in"
							class="group inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-gray-950 hover:text-primary-700 dark:text-white dark:hover:text-primary-200"
						>
							Sign in <ArrowRight
								aria-hidden="true"
								class="size-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
							/>
						</A><A
							href="/contact#contact-inquiry"
							variants={['button.base']}
							class="group gap-2 px-4"
						>
							Get a quote<ArrowRight
								aria-hidden="true"
								class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
							/>
						</A>{/if}
				</Div>
				<A
					href="/contact#contact-inquiry"
					variants={['button.base']}
					class="min-h-10 px-2 py-2 whitespace-nowrap min-[360px]:px-3 xl:hidden max-[360px]:[&_svg]:hidden"
				>
					Get a quote <ArrowRight aria-hidden="true" class="size-3.5" />
				</A>
				<Div
					class="flex h-full items-center"
					onpointerenter={cancelSearchClose}
					onpointerleave={scheduleSearchClose}
					onfocusout={(event) => {
						if (!event.currentTarget.contains(event.relatedTarget as Node | null))
							isSearchVisible = false;
					}}
					onkeydown={(event) => {
						if (event.key === 'Escape' && isSearchVisible) {
							event.preventDefault();
							closeSearch();
						}
					}}
				>
					<Popover
						id="site-search"
						trigger={siteSearch}
						popover="manual"
						role="dialog"
						aria-labelledby="site-search-title"
						bind:isVisible={isSearchVisible}
						data-scroll-reveal="off"
						transition={[subtleReveal, { duration: isReducedMotion ? 0 : 240 }]}
						class="fixed inset-x-0! top-(--site-header-height)! bottom-auto! m-0! max-h-[calc(100dvh-var(--site-header-height))] w-full max-w-none overflow-y-auto overscroll-contain rounded-none border-t border-gray-200 bg-white p-0 text-gray-950 shadow-xl inset-ring-0 shadow-gray-950/5 data-anchored:[position-anchor:auto] data-anchored:[position-area:none] dark:border-gray-800 dark:bg-gray-900 dark:text-white"
					>
						{@render searchPanel()}
					</Popover>
				</Div>
				<Div class="flex xl:hidden">
					<Popover
						id="mobile-navigation"
						bind:isVisible={isMenuVisible}
						trigger={openMenuTrigger}
						transition={[fade, { duration: isReducedMotion ? 0 : 200 }]}
						class="inset-0! m-0! h-dvh max-h-none w-full max-w-none overflow-y-auto rounded-none bg-white p-0 text-gray-950 shadow-none inset-ring-0 data-anchored:[position-anchor:auto] data-anchored:[position-area:none] xl:hidden dark:bg-gray-950 dark:text-white"
					>
						<Container class="flex items-center justify-between gap-6 py-4">
							<A
								href="/"
								onclick={() => {
									isMenuVisible = false;
								}}
								aria-label="Allen-Bailey Tag and Label home"
								variants={['ghost', 'brand']}
							>
								<Logo variants={['site', 'onSurface']} />
							</A>
							{@render mobileMenuTrigger({
								onclick: () => {
									isMenuVisible = false;
								},
								'aria-controls': 'mobile-navigation',
								'aria-expanded': true
							})}
						</Container>
						<Container>
							<Nav
								aria-label="Mobile navigation"
								class="flex flex-col"
								isVisible={isNavigationVisible}
								transition={[subtleReveal, { duration: isReducedMotion ? 0 : 200 }]}
							>
								{#each mobileNavigation as item (item.href)}
									{#if item.children.length}
										<Div class="border-b border-gray-200 dark:border-gray-800">
											<Button
												type="button"
												variants={['ghost']}
												class={twMerge(mobileLinkClass, 'justify-between')}
												aria-expanded={isMobileSubmenuVisible[item.href] ?? false}
												aria-controls={isMobileSubmenuVisible[item.href]
													? `mobile-submenu-${item.label.toLowerCase()}`
													: undefined}
												onclick={() =>
													(isMobileSubmenuVisible[item.href] = !isMobileSubmenuVisible[item.href])}
											>
												{item.label}<ChevronDown
													class={twMerge(
														'size-4 transition-transform duration-200 motion-reduce:transition-none',
														isMobileSubmenuVisible[item.href] ? 'rotate-180' : ''
													)}
													aria-hidden="true"
												/>
											</Button>
											<Div
												id={`mobile-submenu-${item.label.toLowerCase()}`}
												isVisible={isMobileSubmenuVisible[item.href] ?? false}
												transition={[slide, { duration: isReducedMotion ? 0 : 240 }]}
												class="flex flex-col gap-2 pb-4 pl-4"
											>
												{#each item.children as child (child.href)}
													<A
														href={child.href}
														variants={['ghost', 'navigation']}
														class="justify-start"
														onclick={() => (isMenuVisible = false)}
													>
														{child.label}
													</A>
												{/each}
											</Div>
										</Div>
									{:else}
										<A
											href={item.href}
											variants={['ghost', 'navigation']}
											class={mobileLinkClass}
											onclick={() => (isMenuVisible = false)}
										>
											{item.label}
										</A>
									{/if}
								{/each}
								{#if data.isShopSignedIn}<ShopNavigation
										{isReducedMotion}
										onSelect={() => {
											isMenuVisible = false;
										}}
									/>{:else}<A
										href="/sign-in"
										variants={['button.base']}
										class="mt-4 w-fit"
										onclick={() => (isMenuVisible = false)}
									>
										Sign in
									</A>{/if}
							</Nav>
						</Container>
					</Popover>
				</Div>
			</Div>
		</Container>
	</Header>

	{@render children()}

	<Footer
		class={twMerge(
			'border-t border-gray-200 bg-gray-50 p-0 dark:border-gray-800 dark:bg-gray-950',
			isHome && 'border-oxide bg-paper dark:border-vermilion dark:bg-ink'
		)}
	>
		<Container class="pt-14 pb-14 md:pt-24">
			<Div class="grid gap-4 md:grid-cols-[1fr_2fr_auto]">
				<Div class="mb-8">
					<P
						class="max-w-xs text-3xl leading-tight font-light tracking-tight text-gray-950 lg:text-4xl dark:text-white"
					>
						Allen-Bailey<Span class="block">Tag &amp; Label</Span>
					</P>
					<Div class="mt-7 flex flex-col items-start">
						<A variants={['ghost']} href={contactDetails.mapsHref} class={footerClass}>
							<Span class="block">
								{contactDetails.street}<Span class="block">{contactDetails.locality}</Span>
							</Span>
						</A>
						<A href={contactDetails.phoneHref} variants={['ghost']} class={footerClass}>
							{contactDetails.phone}
						</A>
						<A href={'mailto:' + contactDetails.email} variants={['ghost']} class={footerClass}>
							{contactDetails.email}
						</A>
					</Div>
				</Div>
				<Nav aria-label="Footer navigation" class="grid items-start gap-4 md:grid-cols-3">
					{#each footerGroups as group, i (group.title)}
						<Div class="border-t border-gray-300 md:border-t-0 dark:border-gray-700">
							<P class="hidden text-base font-semibold md:block [@media(scripting:none)]:block">
								{group.title}
							</P>
							<Button
								variants={['ghost']}
								class="w-full justify-between px-0 text-gray-950 md:hidden dark:text-white [@media(scripting:none)]:hidden"
								aria-expanded={!!isGroupOpen[i]}
								aria-controls={'footer-list-' + i}
								onclick={() => (isGroupOpen[i] = !isGroupOpen[i])}
							>
								{group.title}{#if isGroupOpen[i]}<Minus
										aria-hidden="true"
										class="size-4"
									/>{:else}<Plus aria-hidden="true" class="size-4" />{/if}
							</Button>
							<Div
								id={'footer-list-' + i}
								class={twMerge(
									'mt-2 flex flex-col items-start gap-1',
									!isGroupOpen[i] && 'hidden md:flex [@media(scripting:none)]:flex'
								)}
							>
								{#each group.links as link (link.href)}<A
										href={link.href}
										variants={['ghost']}
										class={footerClass}
									>
										{link.label}
									</A>{/each}
							</Div>
						</Div>
					{/each}
				</Nav>
				<A
					href="#site-top"
					variants={['ghost']}
					class="flex h-fit min-h-11 items-center gap-2 text-sm text-gray-950 hover:underline dark:text-white"
				>
					<ArrowUp class="size-4 text-primary-700 dark:text-primary-300" aria-hidden="true" />Back
					to top
				</A>
			</Div>
			<A
				href="/"
				aria-label="Allen-Bailey Tag and Label home"
				variants={['ghost', 'brand']}
				class="mt-12 w-fit lg:mt-20"
			>
				<Logo variants={['site', 'onSurface']} aria-hidden="true" class="w-20 sm:w-24" />
			</A>
			<Div
				class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-gray-300 pt-5 pb-6 sm:pr-48 dark:border-gray-700"
			>
				<P class="text-xs text-gray-600 dark:text-gray-300">
					&copy; {new Date().getFullYear()} Allen-Bailey Tag &amp; Label
				</P>
				<ThemeComparison />
			</Div>
		</Container>
	</Footer>
</Div>

{#snippet openMenuTrigger(props: ComponentProps<typeof Button>)}
	{@render mobileMenuTrigger(props, true)}
{/snippet}
{#snippet mobileMenuTrigger(props: ComponentProps<typeof Button>, isOpener = false)}
	<Button
		{...props}
		inert={isOpener && isMenuVisible}
		aria-label={isMenuVisible ? 'Close navigation menu' : 'Open navigation menu'}
		variants={['ghost', 'icon']}
		class="text-gray-950 hover:text-primary-600 dark:text-white dark:hover:text-primary-200"
	>
		{#if isMenuVisible}
			<X aria-hidden="true" strokeWidth={1.6} class="size-6" />
		{:else}
			<Menu aria-hidden="true" strokeWidth={1.6} class="size-6" />
		{/if}
	</Button>
{/snippet}

{#snippet siteSearch(props: ComponentProps<typeof Button>)}
	<Button
		{...props}
		bind:element={searchTrigger}
		variants={['icon']}
		aria-label="Search site"
		aria-haspopup="dialog"
		class="bg-gray-200 text-gray-950 hover:bg-primary-100 hover:text-gray-950 focus:bg-primary-100 focus:text-gray-950 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 dark:hover:text-white dark:focus:bg-gray-600 dark:focus:text-white [@media(scripting:none)]:hidden"
		onpointerenter={(event) => {
			if (
				!isSearchVisible &&
				event.pointerType === 'mouse' &&
				window.matchMedia('(min-width: 1280px)').matches
			)
				openSearch(false);
		}}
		onclick={(event) => {
			event.preventDefault();
			if (isSearchVisible && isSearchPinned) closeSearch();
			else openSearch(true);
		}}
	>
		<Search class="size-5" aria-hidden="true" />
	</Button>
{/snippet}
{#snippet searchPanel()}
	<Container class="pt-8 pb-12 xl:px-40 xl:pt-14 xl:pb-16">
		<Div class="mb-5 flex items-center justify-between gap-4">
			<H2 id="site-search-title" class="text-2xl">Search Allen-Bailey</H2>
			<Button aria-label="Close search" variants={['ghost', 'icon']} onclick={closeSearch}>
				<X aria-hidden="true" class="size-5" />
			</Button>
		</Div>
		<SearchField
			onfocusin={() => {
				isSearchPinned = true;
			}}
			bind:element={searchForm}
			label="Search by keyword"
			placeholder="Search the site"
			bind:value={query}
			onSearch={() => {
				if (matches.length) {
					isSearchVisible = false;
					void goto(matches[0].href);
				}
			}}
		/>
		{#if !query.trim()}
			<Div class="mt-10 grid gap-4 sm:grid-cols-2">
				{#each searchGroups as group (group.title)}
					<Div>
						<P class="mb-4 text-sm font-medium text-primary-700 dark:text-primary-300">
							{group.title}
						</P>
						<Div class="flex flex-wrap gap-2">
							{#each group.items as item (item.href)}
								<A
									href={item.href}
									onclick={() => (isSearchVisible = false)}
									variants={['button.base', 'button.variant.neutral']}
									class="px-4"
								>
									{item.label}
								</A>
							{/each}
						</Div>
					</Div>
				{/each}
			</Div>
		{:else}
			<P class="mt-6 text-sm text-gray-600 dark:text-gray-300" role="status">
				{matches.length}
				{matches.length === 1 ? 'match' : 'matches'}
			</P>
			<Div class="mt-3">
				{#each matches as item (item.href)}
					<A
						href={item.href}
						variants={['ghost', 'navigationItem']}
						class="flex w-full justify-between"
						onclick={() => (isSearchVisible = false)}
					>
						{item.label}<ArrowRight class="size-4" aria-hidden="true" />
					</A>
				{:else}
					<P>
						Try another term or <A
							href="/contact"
							variants={['accent']}
							onclick={() => (isSearchVisible = false)}
						>
							ask our team
						</A>.
					</P>
				{/each}
			</Div>
		{/if}
	</Container>
{/snippet}
