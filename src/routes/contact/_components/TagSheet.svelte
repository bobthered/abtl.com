<script lang="ts">
	// Imports
	import { A, Canvas, Div } from '#lib/components';
	import { Download } from '#lib/icons';
	import { drawTag, type TagDetails } from '#lib/tag-concept.js';

	// helpers
	const compose = (canvas: HTMLCanvasElement, texture: HTMLImageElement, design: TagDetails) => {
		const context = canvas.getContext('2d');
		if (!context) return;
		context.clearRect(0, 0, 1600, 1300);
		for (const isBack of [false, true]) {
			const x = isBack ? 1140 : 460;
			drawTag(
				context,
				texture,
				design,
				{ angle: isBack ? 0.07 : -0.07, yaw: isBack ? Math.PI : 0, light: 0 },
				x,
				190,
				0.685,
				x + (isBack ? 20 : -20),
				1100
			);
		}
		// Fill the punched openings as well as the surrounding paper.
		context.save();
		context.globalCompositeOperation = 'destination-over';
		context.fillStyle = '#f2f0ed';
		context.fillRect(0, 0, 1600, 1300);
		context.restore();
		context.fillStyle = '#18263b';
		context.textAlign = 'center';
		context.font = '500 32px "Inter Variable", sans-serif';
		context.fillText(
			'Allen-Bailey Tag & Label   /   Concept only   /   ' +
				design.eyelet +
				' eyelet   /   ' +
				design.cord +
				' elastic',
			800,
			1222
		);
	};

	// $props()
	let { details }: { details: TagDetails } = $props();

	// $state
	let sheet = $state<HTMLCanvasElement | null>(null);
	let url = $state('');

	// $effects
	$effect(() => {
		const canvas = sheet;
		const design = { ...details };
		if (!canvas) return;
		let isDisposed = false;
		let href = '';
		const texture = new Image();
		texture.src = '/images/campaign/woodcut.webp';
		texture
			.decode()
			.then(() => {
				if (isDisposed) return;
				compose(canvas, texture, design);
				canvas.toBlob((blob) => {
					if (isDisposed || !blob) return;
					href = URL.createObjectURL(blob);
					url = href;
				}, 'image/png');
			})
			.catch(() => {
				/* The editable inquiry remains available if the artwork fails to load. */
			});
		return () => {
			isDisposed = true;
			if (href) URL.revokeObjectURL(href);
			url = '';
		};
	});
</script>

<Div class="mt-6" data-scroll-reveal>
	<Canvas
		width={1600}
		height={1300}
		bind:element={sheet}
		class={url ? 'h-auto w-full max-w-sm rounded-sm' : 'hidden'}
		role="img"
		aria-label={'Front and back of the ' +
			(details.brand.trim() || 'Ridge') +
			' tag with ' +
			details.eyelet +
			' eyelet and ' +
			details.cord +
			' elastic'}
	/>
	{#if url}
		<A
			variants={['accent']}
			class="mt-3 inline-flex items-center gap-2 text-sm"
			href={url}
			download="allen-bailey-tag-concept.png"
		>
			<Download class="size-4" aria-hidden="true" />Save both sides (PNG)
		</A>
	{/if}
</Div>
