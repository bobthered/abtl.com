<script lang="ts">
	// Imports
	import { Button, Div, P } from '#lib/components';
	import { FlipHorizontal2 } from '#lib/icons';
	import type { Snippet } from 'svelte';
	import { twMerge } from 'tailwind-merge';

	// $props()
	let {
		buttonAttributes = {},
		class: className = '',
		details,
		isBack = $bindable(false)
	}: {
		buttonAttributes?: Record<string, string>;
		class?: string;
		details: Snippet<[boolean]>;
		isBack?: boolean;
	} = $props();
</script>

<Div
	class={twMerge('flex w-full flex-wrap items-center justify-between gap-4', className)}
	data-flip-preview
	data-flip-side={isBack ? 'back' : 'front'}
>
	<Div class="min-w-40 flex-1" data-flip-viewport>
		<P class="text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
			{isBack ? 'Back' : 'Front'}
		</P>
		<Div class="mt-1">{@render details(isBack)}</Div>
	</Div>
	<Div class="flex shrink-0 justify-center">
		<Button
			{...buttonAttributes}
			variants={['neutral-outline']}
			onclick={() => (isBack = !isBack)}
			aria-pressed={isBack}
			data-flip-button
		>
			<FlipHorizontal2 class="size-5 rotate-90" aria-hidden="true" />{isBack
				? 'View front'
				: 'View back'}
		</Button>
	</Div>
</Div>
