<script lang="ts">
	// Imports
	import { Div, P, RadioChoice } from '#lib/components';

	// consts
	const choiceId = $props.id();

	// $props()
	let { choices, question }: { choices: [string, string][]; question: string } = $props();

	// $state
	let selection = $state(0);
</script>

<P class="mt-6 text-sm font-medium">{question}</P>
<Div role="radiogroup" aria-label={question} class="mt-3 grid gap-4 sm:grid-cols-2">
	{#each choices as [label], index (label)}
		<RadioChoice name={choiceId} value={index} bind:group={selection}>
			{label}
		</RadioChoice>
	{/each}
</Div>
<P aria-live="polite" class="mt-4 min-h-12 text-sm text-gray-600 dark:text-gray-300">
	{choices[selection][1]}
</P>
