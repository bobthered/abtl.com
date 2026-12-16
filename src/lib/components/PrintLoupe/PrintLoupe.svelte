<script lang="ts">
	// Imports
	import { Button, Canvas, Span } from '#lib/components';
	import { twMerge } from 'tailwind-merge';
	import { ZoomIn, ZoomOut } from '#lib/icons';

	// consts
	const directions: Record<string, number[]> = {
		ArrowDown: [0, 1],
		ArrowLeft: [-1, 0],
		ArrowRight: [1, 0],
		ArrowUp: [0, -1]
	};
	const hint = $props.id();

	// helpers
	const clamp = (value: number) => Math.min(1, Math.max(0, value));
	const handleKey = (event: KeyboardEvent) => {
		if (!isInspecting) return;
		if (event.key === 'Escape') isInspecting = false;
		const direction = directions[event.key];
		if (!direction) return;
		event.preventDefault();
		x = clamp(x + direction[0] * 0.045);
		y = clamp(y + direction[1] * 0.045);
	};
	const move = (event: PointerEvent) => {
		if (!isInspecting || !canvas) return;
		const rect = canvas.getBoundingClientRect();
		x = clamp((event.clientX - rect.left) / rect.width);
		y = clamp((event.clientY - rect.top) / rect.height);
	};
	const paint = (source: HTMLImageElement, surface: HTMLCanvasElement, u: number, v: number) => {
		const context = surface.getContext('2d');
		if (!context || !source.naturalWidth) return;
		const { width, height } = surface.getBoundingClientRect();
		if (!width || !height) return;
		const dpr = Math.min(2, devicePixelRatio);
		const w = Math.round(width * dpr),
			h = Math.round(height * dpr);
		if (surface.width !== w || surface.height !== h) {
			surface.width = w;
			surface.height = h;
		}
		context.setTransform(dpr, 0, 0, dpr, 0, 0);
		context.clearRect(0, 0, width, height);
		// Match the percentage focal point and cover crop of the rendered photograph.
		const [anchorX, anchorY] = getComputedStyle(source)
			.objectPosition.split(' ')
			.map((value) => parseFloat(value) / 100);
		const scale = Math.max(width / source.naturalWidth, height / source.naturalHeight);
		const sw = source.naturalWidth * scale,
			sh = source.naturalHeight * scale;
		const radius = Math.min(144, width * 0.22, height * 0.235);
		const cx = Math.max(radius + 5, Math.min(width - radius - 5, u * width));
		const cy = Math.max(radius + 5, Math.min(height - radius - 5, v * height));
		const zoom = 2;
		const left = Math.min(
			cx - radius,
			Math.max(cx + radius - sw * zoom, cx + ((width - sw) * anchorX - u * width) * zoom)
		);
		const top = Math.min(
			cy - radius,
			Math.max(cy + radius - sh * zoom, cy + ((height - sh) * anchorY - v * height) * zoom)
		);
		context.save();
		context.beginPath();
		context.arc(cx, cy, radius, 0, 2 * Math.PI);
		context.shadowColor = 'rgba(0, 0, 0, .45)';
		context.shadowBlur = 22 * dpr;
		context.shadowOffsetY = 6 * dpr;
		context.fill();
		context.shadowColor = 'transparent';
		context.clip();
		context.drawImage(source, left, top, sw * zoom, sh * zoom);
		if (overlay) {
			// Include any live artwork registered to the full photograph.
			context.drawImage(
				overlay,
				cx - u * width * zoom,
				cy - v * height * zoom,
				width * zoom,
				height * zoom
			);
		}
		context.lineWidth = 7;
		context.strokeStyle = 'white';
		context.stroke();
		context.restore();
	};
	const release = (event: PointerEvent) => {
		const dx = event.clientX - start.x,
			dy = event.clientY - start.y;
		isDrag = Math.hypot(dx, dy) > 10;
	};

	// $props()
	let {
		image,
		isInspecting = $bindable(false),
		overlay
	}: {
		image: HTMLImageElement;
		isInspecting?: boolean;
		overlay?: HTMLCanvasElement | null;
	} = $props();

	// $state
	let canvas = $state<HTMLCanvasElement | null>(null);
	let isDrag = $state(false);
	let start = $state({ x: 0, y: 0 });
	let x = $state(0.5);
	let y = $state(0.5);

	// $effects
	$effect(() => {
		if (!canvas) return;
		const artwork = overlay;
		const source = image;
		const surface = canvas;
		const draw = () => paint(source, surface, x, y);
		const resize = new ResizeObserver(draw);
		resize.observe(surface);
		source.addEventListener('load', draw);
		artwork?.addEventListener('artworkupdate', draw);
		return () => {
			resize.disconnect();
			source.removeEventListener('load', draw);
			artwork?.removeEventListener('artworkupdate', draw);
		};
	});
	$effect(() => {
		const source = image;
		const surface = canvas,
			u = x,
			v = y;
		if (!surface) return;
		const frame = requestAnimationFrame(() => paint(source, surface, u, v));
		return () => cancelAnimationFrame(frame);
	});
</script>

{#if isInspecting}
	<Canvas
		data-print-lens
		bind:element={canvas}
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 size-full"
	/>
{/if}
<Button
	type="button"
	variants={['ghost']}
	aria-label="Inspect print"
	aria-describedby={hint}
	aria-pressed={isInspecting}
	class={twMerge(
		'group absolute inset-y-0 right-0 flex h-full w-full items-end justify-end rounded-none bg-transparent! p-4 shadow-none! focus-visible:-outline-offset-4 motion-safe:hover:translate-y-0 motion-safe:active:scale-100',
		isInspecting ? 'cursor-crosshair touch-none' : 'cursor-zoom-in touch-pan-y'
	)}
	onkeydown={handleKey}
	onpointerdown={(event) => {
		isDrag = false;
		start = { x: event.clientX, y: event.clientY };
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
	}}
	onpointermove={move}
	onpointerup={release}
	onclick={(event) => {
		if (event.detail && isDrag) return;
		isInspecting = !isInspecting;
		x = 0.5;
		y = 0.5;
	}}
>
	<Span id={hint} class="sr-only">
		Move the lens with your pointer or arrow keys. Press Escape to close.
	</Span>
	<Span
		class="inline-flex min-h-10 items-center gap-2 rounded-sm bg-white/90 px-3 text-xs font-medium text-gray-950 shadow-sm backdrop-blur-md group-hover:bg-white motion-safe:transition-transform motion-safe:group-hover:-translate-y-1"
	>
		{#if isInspecting}
			<ZoomOut class="size-4" aria-hidden="true" />Close lens
		{:else}
			<ZoomIn class="size-4" aria-hidden="true" />Inspect print
		{/if}
	</Span>
</Button>
