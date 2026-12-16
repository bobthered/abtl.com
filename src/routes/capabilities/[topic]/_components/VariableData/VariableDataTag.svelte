<script lang="ts">
	// Imports
	import { Div, Img, P, Span } from '#lib/components';
	import type { TicketExample } from './ticketExamples';

	// $props()
	let { record }: { record: TicketExample } = $props();
</script>

<Div data-variable-ticket={record.reference}>
	<P class="mb-3 font-medium">{record.name} &middot; {record.pieces} pieces</P>
	<Div class="grid grid-cols-2 gap-4 sm:grid-cols-3">
		{#each [...record.codes, { image: record.masterCode, reference: record.reference }] as code (code.reference)}
			<Div class="flex flex-wrap items-center gap-2">
				<Img
					class="size-12 rounded-sm bg-white p-1"
					src={code.image}
					alt={`Data Matrix for ${record.number}/${code.reference}`}
					data-variable-matrix={code.reference}
					data-encoded-value={`${record.number}/${code.reference}`}
				/>
				<P class="text-xs tabular-nums">
					{record.number}<Span class="block font-semibold" data-variable-reference>
						{code.reference}
					</Span>
				</P>
			</Div>
		{/each}
	</Div>
</Div>
