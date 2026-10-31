<script lang="ts">
	// Imports
	import { applySiteTheme, type SiteTheme } from '#lib/theme.js';
	import { Button, Dialog, Div, H2, P, RadioChoice } from '#lib/components';
	import { onMount, untrack } from 'svelte';
	import { Palette, X } from '#lib/icons';

	// consts
	const controlId = $props.id();

	// helpers
	const saveSelection = (selection: SiteTheme) => {
		untrack(() => applySiteTheme(selection));
		try {
			localStorage.setItem('abtl-site-theme', selection);
		} catch {
			/* Optional storage. */
		}
	};
	onMount(() => {
		const override = new URLSearchParams(window.location.search).get('siteTheme');
		let saved: string | null = null;
		try {
			saved = localStorage.getItem('abtl-site-theme');
		} catch {
			/* Optional storage. */
		}
		selection = (override ?? saved) === 'monochrome' ? 'monochrome' : 'current';
		isReady = true;
	});

	// $state
	let isDialogVisible = $state(false);
	let isReady = $state(false);
	let selection = $state<SiteTheme>('current');

	// $effects
	$effect(() => {
		if (isReady) saveSelection(selection);
	});
</script>

{#if isReady}
	<Button
		class="fixed right-4 bottom-4 z-40 shadow-lg sm:right-6 sm:bottom-6"
		onclick={() => (isDialogVisible = true)}
		aria-haspopup="dialog"
		data-scroll-reveal="off"
	>
		<Palette class="size-4" aria-hidden="true" /> Compare themes
	</Button>
{/if}
<Dialog
	bind:isVisible={isDialogVisible}
	aria-labelledby={`${controlId}-title`}
	aria-describedby={`${controlId}-description`}
	class="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto"
	data-scroll-reveal="off"
>
	<Div class="mb-4 flex items-center justify-between gap-4">
		<H2 id={`${controlId}-title`} class="text-2xl">Compare site themes</H2>
		<Button
			variants={['ghost', 'icon']}
			aria-label="Close theme comparison"
			onclick={() => (isDialogVisible = false)}
		>
			<X class="size-5" aria-hidden="true" />
		</Button>
	</Div>
	<P id={`${controlId}-description`}>
		Choose a presentation for the whole site. Your choice stays with you as you browse. Photos keep
		their original colors.
	</P>
	<Div role="radiogroup" aria-label="Site theme" class="mt-6 grid gap-4">
		<RadioChoice bind:group={selection} name={`${controlId}-theme`} value="current">
			A - Current ABTL theme
		</RadioChoice>
		<RadioChoice bind:group={selection} name={`${controlId}-theme`} value="monochrome">
			B - White and blue
		</RadioChoice>
	</Div>
	<P class="mt-4 text-sm">
		Light and dark appearance follow your existing preference. This comparison changes the site
		palette and component styling.
	</P>
	<Div class="mt-6 flex justify-end">
		<Button onclick={() => (isDialogVisible = false)}>Done</Button>
	</Div>
</Dialog>
