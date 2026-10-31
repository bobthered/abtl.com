<script lang="ts">
	// Imports
	import { Path, Svg } from '#lib/components';
	import { twMerge } from 'tailwind-merge';

	// $props()
	let {
		class: className = '',
		isPatchVisible = true
	}: { class?: string; isPatchVisible?: boolean } = $props();
</script>

<Svg
	viewBox="0 0 237 474"
	aria-hidden="true"
	focusable="false"
	class={twMerge(
		'block aspect-1/2 h-auto w-full overflow-visible drop-shadow-md drop-shadow-black/15 dark:drop-shadow-black/40',
		className
	)}
>
	<Path
		d="M236.749 36.6593V473.751H0V36.6593L28.1844 0H208.566L236.749 36.6593ZM117.745 46.8706C123.973 46.8706 129.019 41.8198 129.019 35.5908C129.019 29.3619 123.973 24.311 117.745 24.311C111.518 24.311 106.471 29.3619 106.471 35.5908C106.471 41.8198 111.518 46.8706 117.745 46.8706Z"
		fill-rule="evenodd"
		class="fill-current stroke-gray-950/15 stroke-1"
	/>
	{#if isPatchVisible}
		<Path
			transform="translate(94.1475 0.057)"
			d="M23.5975 46.7957C17.3903 46.7957 12.3594 41.7541 12.3594 35.5338C12.3594 29.3147 17.3903 24.2719 23.5975 24.2719C29.8022 24.2719 34.8356 29.3147 34.8356 35.5338C34.8356 41.7541 29.8022 46.7957 23.5975 46.7957ZM39.6455 8.60281V0H7.49207V8.60281C7.49207 12.2004 0 24.7136 0 32.3779C0 40.0423 8.1164 53.3376 8.1164 56.1531H39.0212C39.0212 53.3376 47.1376 40.0423 47.1376 32.3779C47.1376 24.7136 39.6455 12.2004 39.6455 8.60281Z"
			fill-rule="evenodd"
			class="fill-tag-brown stroke-gray-950/15 stroke-1"
		/>
	{/if}
</Svg>
