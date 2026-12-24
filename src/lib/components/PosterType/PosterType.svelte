<script lang="ts">
	// Imports
	import { Span } from '#lib/components';
	import { twMerge } from 'tailwind-merge';

	// consts
	const inks = {
		blue: 'text-denim [-webkit-text-stroke-color:#123d5a] dark:text-tag-blue-light dark:[-webkit-text-stroke-color:#548eb3]',
		red: 'text-vermilion [-webkit-text-stroke-color:var(--color-oxide)] dark:text-[#ff8666] dark:[-webkit-text-stroke-color:#b93924]',
		stock:
			'text-inherit [-webkit-text-stroke-color:var(--color-ink)] dark:[-webkit-text-stroke-color:var(--color-ink-light)]'
	};

	// $props()
	let {
		class: className,
		ink,
		text
	}: { class?: string; ink: keyof typeof inks; text: string } = $props();
</script>

<!-- The printed shadow follows the same line breaks, with empty alternative text. -->
<Span
	data-print={text}
	class={twMerge(
		'relative isolate block font-poster leading-none font-normal tracking-[0.035em] wrap-anywhere uppercase [-webkit-text-stroke-width:0.022em]',
		"before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:-translate-x-[0.065em] before:translate-y-[0.085em] before:bg-[repeating-linear-gradient(125deg,#293d49a6_0_1px,transparent_1px_3px)] before:bg-clip-text before:[text-wrap:inherit] before:text-transparent before:content-[attr(data-print)_/_''] before:[-webkit-text-stroke-width:0] dark:before:bg-[repeating-linear-gradient(125deg,#faf3df99_0_1px,transparent_1px_3px)] forced-colors:before:hidden",
		inks[ink],
		className
	)}
>
	{text}
</Span>
