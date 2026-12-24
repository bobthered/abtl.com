<script lang="ts">
	// Imports
	import { A, ActionLabel, H1, H2, P, PosterType } from '#lib/components';
	import { ContentLayout } from '#lib/layouts';
	import type { Snippet } from 'svelte';

	// $props()
	let {
		actionLabel = 'Request a quote',
		actionText,
		actionTitle,
		chapters,
		children,
		description,
		extra,
		image,
		market,
		title
	}: {
		actionLabel?: string;
		actionText: string;
		actionTitle: string;
		chapters: [string, string][];
		children: Snippet;
		description: string;
		extra?: Snippet;
		image: string;
		market: string;
		title: string;
	} = $props();
</script>

<ContentLayout {chapters} {image}>
	{#snippet introduction()}
		<P variants={['eyebrow']}>
			<A href="/markets" variants={['ghost']} class="text-inherit hover:underline">Markets</A> / {market}
		</P>
		<H1 variants={['h2.variant.section']}><PosterType ink="red" text={title} /></H1>
		<P class="mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-300">{description}</P>
		{@render extra?.()}
	{/snippet}
	{@render children()}
	{#snippet callToAction()}
		<H2 class="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
			<PosterType ink="blue" text={actionTitle} />
		</H2>
		<P class="max-w-xl text-lg text-gray-600 dark:text-gray-300">{actionText}</P>
		<A href="/contact#contact-inquiry" variants={['button.base', 'button.variant.large']}>
			<ActionLabel>{actionLabel}</ActionLabel>
		</A>
	{/snippet}
</ContentLayout>
