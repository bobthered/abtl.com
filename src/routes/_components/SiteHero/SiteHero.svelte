<script lang="ts">
	// Imports
	import {
		A,
		ActionLabel,
		Container,
		Div,
		H1,
		P,
		RadioChoice,
		Section,
		Span
	} from '#lib/components';
	import { estimateAnnualProduction } from '#lib/productionMetric.js';
	import { onMount } from 'svelte';
	import { twMerge } from 'tailwind-merge';
	import TagRain from '../TagRain/TagRain.svelte';

	// consts
	const controlId = $props.id();
	const formatter = new Intl.NumberFormat('en-US');
	const heroTextClass =
		'relative -left-3 box-decoration-clone rounded-sm bg-gray-50/70 px-3 py-1 dark:bg-gray-950/70 backdrop-blur';

	// helpers
	const initializeMotion = () => {
		if (!element) return;
		timestamp = Date.now();
		const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
		const updatePreference = () => {
			isReducedMotion = preference.matches;
		};
		const updateVisibility = () => {
			isDocumentVisible = !document.hidden;
		};
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (entry.target === element) isInView = entry.isIntersecting;
			}
		});
		observer.observe(element);
		updatePreference();
		updateVisibility();
		preference.addEventListener('change', updatePreference);
		document.addEventListener('visibilitychange', updateVisibility);
		return () => {
			observer.disconnect();
			preference.removeEventListener('change', updatePreference);
			document.removeEventListener('visibilitychange', updateVisibility);
		};
	};
	onMount(initializeMotion);
	onMount(() => {
		const params = new URLSearchParams(window.location.search);
		try {
			colorTreatment =
				params.get('heroColor') ?? localStorage.getItem('abtl-hero-color') ?? 'classic';
			visualTreatment =
				params.get('heroVisual') ?? localStorage.getItem('abtl-hero-visual') ?? 'falling';
		} catch {
			/* Storage is optional. */
		}
		if (!['classic', 'purple'].includes(colorTreatment)) colorTreatment = 'classic';
		if (!['falling', 'quiet'].includes(visualTreatment)) visualTreatment = 'falling';
	});

	// $state
	let colorTreatment = $state('classic');
	let visualTreatment = $state('falling');
	let element = $state<HTMLElement | null>(null);
	let isDocumentVisible = $state(true);
	let isInView = $state(true);
	let isReducedMotion = $state(true);
	let timestamp = $state<number | null>(null);

	// $derived
	const estimatedTotal = $derived(timestamp === null ? null : estimateAnnualProduction(timestamp));
	const isMotionActive = $derived(!isReducedMotion && isDocumentVisible && isInView);

	// $effects
	$effect(() => {
		try {
			localStorage.setItem('abtl-hero-color', colorTreatment);
			localStorage.setItem('abtl-hero-visual', visualTreatment);
		} catch {
			/* Storage is optional. */
		}
	});
	$effect(() => {
		if (!isMotionActive) return;
		timestamp = Date.now();
		const timer = window.setInterval(() => {
			timestamp = Date.now();
		}, 250);
		return () => window.clearInterval(timer);
	});
</script>

<Section
	bind:element
	variants={['surface']}
	class="relative isolate overflow-hidden"
	aria-labelledby="hero-heading"
	data-tag-hero
>
	{#if visualTreatment === 'falling'}<TagRain isActive={isMotionActive} />{/if}
	<Container
		class="pointer-events-none flex min-h-[max(40rem,calc(100svh-var(--site-header-height)-5rem))] items-stretch lg:min-h-[max(45rem,calc(100svh-var(--site-header-height)-5rem))]"
	>
		<Div
			data-tag-drop-zone
			aria-hidden="true"
			inert
			class="absolute inset-y-0 right-6 w-2/5 sm:right-8 lg:right-16 lg:w-1/3"
		/>
		<Div
			class="pointer-events-auto relative flex w-full max-w-3xl flex-col justify-center py-20 sm:py-24 lg:w-3/5 lg:py-28"
			data-hero-copy
		>
			<Div>
				<Div
					class="mb-8 rounded-sm bg-gray-100/90 p-4 dark:bg-gray-900/90"
					data-scroll-reveal="off"
				>
					<P class="mb-3 text-sm font-medium">Compare homepage presentations</P>
					<Div class="flex flex-wrap gap-2" role="radiogroup" aria-label="Homepage color">
						<RadioChoice bind:group={colorTreatment} value="classic" name={`${controlId}-color`}>
							A - Classic
						</RadioChoice>
						<RadioChoice bind:group={colorTreatment} value="purple" name={`${controlId}-color`}>
							B - ABTL purple
						</RadioChoice>
					</Div>
					<Div class="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Homepage visual">
						<RadioChoice bind:group={visualTreatment} value="falling" name={`${controlId}-visual`}>
							A - Falling tags
						</RadioChoice>
						<RadioChoice bind:group={visualTreatment} value="quiet" name={`${controlId}-visual`}>
							B - Quiet presentation
						</RadioChoice>
					</Div>
				</Div>
				<P
					class="mb-8 flex items-baseline gap-2 text-sm font-medium whitespace-nowrap text-gray-600 dark:text-gray-300"
					title="Estimated at a steady pace toward 90 million tags by the end of 2026."
				>
					<Span class={heroTextClass}>
						Customer tags this year:
						<Span
							class="font-semibold text-abtl-blue-700 tabular-nums dark:text-primary-300"
							data-production-counter
							aria-live="off"
						>
							{estimatedTotal === null ? 'Calculating...' : formatter.format(estimatedTotal)}
						</Span>
					</Span>
				</P>
				<H1
					id="hero-heading"
					class={twMerge(
						'text-5xl leading-tight font-light tracking-tight text-gray-950 sm:text-6xl lg:text-7xl dark:text-gray-50',
						colorTreatment === 'purple' ? 'text-primary-700 dark:text-primary-300' : ''
					)}
				>
					<Span class="block"><Span class={heroTextClass}>Built for</Span></Span>
					<Span class="block"><Span class={heroTextClass}>Endless possibilities.</Span></Span>
				</H1>
				<P class="mt-6 max-w-xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
					<Span class={heroTextClass}>
						Every tag and label has a job to do. We produced over 90 million in the last year,
						helping businesses identify, organize, and keep things moving. What can we make for
						yours?
					</Span>
				</P>
				<Div class="mt-8 flex flex-wrap items-center gap-4 sm:mt-10 sm:gap-6">
					<A
						href="mailto:sales@abtl.com?subject=Tag%20project%20quote"
						variants={['button.base', 'button.variant.large']}
					>
						<ActionLabel>Get a quote</ActionLabel>
					</A>
					<A
						class="backdrop-blur"
						href="#possibilities"
						variants={['button.base', 'button.variant.large', 'button.variant.neutral-outline']}
					>
						<ActionLabel>Find your tags &amp; labels</ActionLabel>
					</A>
				</Div>
				<P class="mt-6 text-xs leading-relaxed text-gray-500 sm:text-sm dark:text-gray-400">
					<Span class={heroTextClass}>
						Stock and custom tags. Labels. Manifold sets. A place for every detail.
					</Span>
				</P>
			</Div>
		</Div>
	</Container>
</Section>
