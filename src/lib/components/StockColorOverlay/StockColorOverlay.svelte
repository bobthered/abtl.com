<script lang="ts">
	// Imports
	import { Div } from '#lib/components';
	import { getStockColor, type StockColorId } from '#lib/data/stockColors.js';
	import { twMerge } from 'tailwind-merge';

	// $props()
	let { class: className, color }: { class?: string; color: StockColorId } = $props();
</script>

<Div
	aria-hidden="true"
	data-stock-overlay={color}
	class={twMerge(
		'pointer-events-none absolute inset-y-0 w-1/3 bg-current opacity-70 mix-blend-hard-light',
		getStockColor(color).className,
		className
	)}
/>
