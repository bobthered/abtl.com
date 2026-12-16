<script lang="ts">
	// Imports
	import { AttachmentFastening, G, Path, Svg } from '#lib/components';
	import { type MerchandiseSize, merchandiseSizes } from './sizes';
	import patchSvg from '#lib/assets/tag-patch.svg?raw';
	import shapeSvg from '#lib/assets/tag-shape.svg?raw';
	import { twMerge } from 'tailwind-merge';

	// consts
	const patch = patchSvg.match(/\sd="([^"]+)"/)![1];
	const silhouette = shapeSvg.match(/\sd="([^"]+)"/)![1];

	// $props()
	let {
		colorClass,
		colorId,
		isSizeComparison = false,
		size = merchandiseSizes[3]
	}: {
		colorClass: string;
		colorId: string;
		isSizeComparison?: boolean;
		size?: MerchandiseSize;
	} = $props();

	// $derived
	const artworkHeight = $derived(isSizeComparison ? size.length * 104 : 300);
	const artworkWidth = $derived(artworkHeight / 2);
	// Match the hole center in the shared stock drawing.
	const holePosition = $derived({
		x: 240 - artworkWidth / 2 + (117.745 * artworkWidth) / 237,
		y: 496 - artworkHeight + (35.5908 * artworkHeight) / 474
	});
</script>

<Svg
	viewBox="0 0 480 520"
	class="size-full overflow-visible"
	aria-hidden="true"
	focusable="false"
	data-merchandise-color={colorId}
	data-merchandise-size={size.number}
>
	<G
		transform={`translate(${240 - artworkWidth / 2} ${496 - artworkHeight}) scale(${artworkWidth / 237} ${artworkHeight / 474})`}
	>
		<Path
			d={silhouette}
			fill-rule="evenodd"
			clip-rule="evenodd"
			class={twMerge(
				'fill-current stroke-gray-950/15 drop-shadow-xl transition-colors duration-300 motion-reduce:transition-none',
				colorClass
			)}
			data-merchandise-outline
		/>
		<Path
			d={patch}
			transform="translate(94.1475 0.057)"
			fill-rule="evenodd"
			class="fill-tag-brown"
			data-merchandise-patch
		/>
	</G>
	<!-- Align the shared string's attachment point (90.5, 124.5) with the actual hole. -->
	<G
		transform={`translate(${holePosition.x - 90.5 * 0.85} ${holePosition.y - 124.5 * 0.85}) scale(0.85)`}
	>
		<AttachmentFastening kind="knotted" variant="#5 white" />
	</G>
</Svg>
