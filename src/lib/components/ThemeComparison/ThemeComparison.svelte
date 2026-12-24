<script lang="ts">
	// Imports
	import { applySiteTheme, type SiteTheme } from '#lib/theme.js';
	import { Button, Dialog, Div, H2, P, RadioChoice } from '#lib/components';
	import { dismissOutside } from '#lib/attachments';
	import { fly } from 'svelte/transition';
	import { onMount, untrack } from 'svelte';
	import { Palette, X } from '#lib/icons';
	import { prefersReducedMotion } from 'svelte/motion';

	// Types
	type Appearance = 'dark' | 'light' | 'os';

	// consts
	const controlId = $props.id();

	// helpers
	const saveAppearance = (value: Appearance) => {
		document.documentElement.dataset.appearance = value;
		document.documentElement.dataset.theme =
			value === 'os'
				? window.matchMedia('(prefers-color-scheme: dark)').matches
					? 'dark'
					: 'light'
				: value;
		try {
			localStorage.setItem('theme', value);
		} catch {
			/* Optional storage. */
		}
	};
	const saveSelection = (selection: SiteTheme) => {
		untrack(() => applySiteTheme(selection));
		try {
			localStorage.setItem('abtl-site-theme', selection);
		} catch {
			/* Optional storage. */
		}
	};
	onMount(() => {
		const savedAppearance = document.documentElement.dataset.appearance;
		appearance = savedAppearance === 'dark' || savedAppearance === 'light' ? savedAppearance : 'os';
		const preference = window.matchMedia('(prefers-color-scheme: dark)');
		const updateAppearance = () => {
			if (appearance === 'os') saveAppearance('os');
		};
		preference.addEventListener('change', updateAppearance);
		const override = new URLSearchParams(window.location.search).get('siteTheme');
		let saved: string | null = null;
		try {
			saved = localStorage.getItem('abtl-site-theme');
		} catch {
			/* Optional storage. */
		}
		selection = (override ?? saved) === 'monochrome' ? 'monochrome' : 'current';
		isReady = true;
		return () => preference.removeEventListener('change', updateAppearance);
	});

	// $state
	let appearance = $state<Appearance>('os');
	let isDialogVisible = $state(false);
	let isReady = $state(false);
	let selection = $state<SiteTheme>('current');

	// $effects
	$effect(() => {
		if (isReady) saveAppearance(appearance);
	});
	$effect(() => {
		if (isReady) saveSelection(selection);
	});
</script>

{#if isReady}
	<Button
		variants={['ghost']}
		class="px-0 text-sm text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white"
		onclick={() => (isDialogVisible = true)}
		aria-haspopup="dialog"
		data-scroll-reveal="off"
	>
		<Palette class="size-4" aria-hidden="true" /> Appearance
	</Button>
{/if}
<Dialog
	transition={[fly, { y: 12, duration: prefersReducedMotion.current ? 0 : 220 }]}
	{@attach dismissOutside({ onDismiss: () => (isDialogVisible = false) })}
	bind:isVisible={isDialogVisible}
	aria-labelledby={`${controlId}-title`}
	aria-describedby={`${controlId}-description`}
	class="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto"
	data-scroll-reveal="off"
>
	<Div class="mb-4 flex items-center justify-between gap-4">
		<H2 id={`${controlId}-title`} class="text-2xl">Appearance</H2>
		<Button
			variants={['ghost', 'icon']}
			aria-label="Close theme comparison"
			onclick={() => (isDialogVisible = false)}
		>
			<X class="size-5" aria-hidden="true" />
		</Button>
	</Div>
	<P id={`${controlId}-description`}>
		Standard uses several accent colors for the controls. Monochrome uses blue. Both keep the photos
		in full color. Hover over a photo or focus its link or button to see it without the fine dot
		pattern.
	</P>
	<Div role="radiogroup" aria-label="Site theme" class="mt-6 grid gap-4">
		<RadioChoice bind:group={selection} name={`${controlId}-theme`} value="current">
			Standard
		</RadioChoice>
		<RadioChoice bind:group={selection} name={`${controlId}-theme`} value="monochrome">
			Monochrome
		</RadioChoice>
	</Div>
	<Div role="radiogroup" aria-label="Appearance" class="mt-6 flex flex-wrap gap-2">
		<RadioChoice bind:group={appearance} name={`${controlId}-appearance`} value="dark">
			Dark
		</RadioChoice>
		<RadioChoice bind:group={appearance} name={`${controlId}-appearance`} value="light">
			Light
		</RadioChoice>
		<RadioChoice bind:group={appearance} name={`${controlId}-appearance`} value="os">
			OS
		</RadioChoice>
	</Div>
	<P class="mt-4 text-sm">OS follows your device appearance and updates automatically.</P>
	<Div class="mt-6 flex justify-end">
		<Button onclick={() => (isDialogVisible = false)}>Done</Button>
	</Div>
</Dialog>
