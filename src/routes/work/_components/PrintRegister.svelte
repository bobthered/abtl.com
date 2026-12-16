<script lang="ts">
	// Imports
	import {
		A,
		Canvas,
		Container,
		Div,
		H2,
		Img,
		P,
		RadioChoice,
		Range,
		Section,
		Span
	} from '#lib/components';
	import { ArrowRight, Crosshair } from '#lib/icons';
	import { twMerge } from 'tailwind-merge';

	// consts
	const designs = [
		['ridge', 'Ridge'],
		['flora', 'Flora'],
		['form', 'Forma']
	];
	const group = $props.id();
	const height = 666;
	const width = height / 2;

	// helpers
	const separate = (source: HTMLImageElement) => {
		// Illustrative process separations. The brightest channel sets the common black plate.
		const surface = new OffscreenCanvas(width, height);
		const context = surface.getContext('2d');
		if (!context) return [];
		context.drawImage(source, 0, 0, width, height);
		const { data } = context.getImageData(0, 0, width, height);
		const planes = Array.from({ length: 4 }, () => new ImageData(width, height));
		for (let i = 0; i < data.length; i += 4) {
			const peak = Math.max(data[i], data[i + 1], data[i + 2]);
			for (let channel = 0; channel < 4; channel++) {
				const ink = planes[channel].data;
				if (!data[i + 3]) continue;
				ink[i] = ink[i + 1] = ink[i + 2] = channel === 3 ? peak : 255;
				if (channel < 3 && peak) ink[i + channel] = (data[i + channel] * 255) / peak;
				ink[i + 3] = data[i + 3];
			}
		}
		return planes.map((plane) => {
			const layer = new OffscreenCanvas(width, height);
			layer.getContext('2d')?.putImageData(plane, 0, 0);
			return layer;
		});
	};

	// $state
	let alignment = $state(0);
	let artwork = $state<HTMLImageElement | null>(null);
	let canvas = $state<HTMLCanvasElement | null>(null);
	let design = $state('ridge');
	let isEnabled = $state(false);
	let isManual = $state(false);
	let layers = $state.raw<OffscreenCanvas[]>([]);

	// $effects
	$effect(() => {
		const img = artwork;
		if (!img || typeof OffscreenCanvas === 'undefined') return;
		const load = () => {
			if (img.naturalWidth) {
				const result = separate(img);
				layers = result;
				isEnabled = result.length > 0;
			}
		};
		if (img.complete) load();
		img.addEventListener('load', load);
		return () => {
			img.removeEventListener('load', load);
			layers = [];
		};
	});
	$effect(() => {
		if (!canvas || isManual) return;
		const scene = canvas;
		const media = matchMedia('(prefers-reduced-motion: reduce)');
		let frame = 0;
		const update = () => {
			frame = 0;
			const { height, top } = scene.getBoundingClientRect();
			const progress = (innerHeight * 0.8 - top) / Math.min(height, innerHeight * 0.5);
			alignment = media.matches ? 100 : Math.round(100 * Math.min(1, Math.max(0, progress)));
		};
		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};
		update();
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		media.addEventListener('change', schedule);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
			media.removeEventListener('change', schedule);
		};
	});
	$effect(() => {
		const target = canvas,
			offset = 1 - alignment / 100,
			plates = layers;
		if (!target) return;
		const ctx = target.getContext('2d');
		if (!ctx) return;
		ctx.clearRect(0, 0, target.width, target.height);
		ctx.globalCompositeOperation = 'multiply';
		plates.forEach((plate, i) => {
			ctx.save();
			ctx.translate(
				target.width / 2 + (i - 1.5) * offset * 198,
				target.height / 2 + Math.abs(i - 1.5) * offset * 18
			);
			ctx.rotate((i - 1.5) * offset * 0.14);
			ctx.drawImage(plate, -width / 2, -height / 2);
			ctx.restore();
		});
	});
</script>

<Section variants={['surfaceAlternate']}>
	<Container class="grid items-center gap-4 py-16 md:grid-cols-[1fr_1.3fr] lg:py-24">
		<Div class="pb-4 md:pr-8 lg:pr-14">
			<P variants={['eyebrow']}>Inside the press</P>
			<H2 variants={['section']}>Four inks. One image.</H2>
			<P class="my-6 max-w-md text-lg text-pretty text-gray-600 dark:text-gray-300">
				Slide the four ink layers together to see how cyan, magenta, yellow and black build a
				full-color print. Try a different design to see what each plate contributes.
			</P>
			<Div class="flex flex-col items-start gap-4">
				{#each [['/capabilities/full-color-printing', 'Explore full-color printing'], ['/resources/artwork', 'Prepare your artwork'], ['/capabilities/attachments', 'Try different attachments']] as [href, label] (href)}
					<A {href} variants={['accent']} class="group inline-flex items-center gap-2 text-sm">
						{label}<ArrowRight
							aria-hidden="true"
							class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
						/>
					</A>
				{/each}
			</Div>
		</Div>
		<Div
			data-scroll-reveal
			class="rounded-sm bg-gray-100 p-4 text-gray-950 md:p-6 lg:p-8 dark:bg-gray-800 dark:text-white"
		>
			<Div class="relative aspect-[1.5] overflow-hidden rounded-sm bg-gray-50">
				<Div
					aria-hidden="true"
					class="absolute inset-3 flex flex-col justify-between text-gray-400"
				>
					{#each ['top', 'bottom'] as edge (edge)}
						<Div class="flex justify-between">
							<Crosshair class="size-4" /><Crosshair class="size-4" />
						</Div>
					{/each}
				</Div>
				{#key design}
					<Img
						variants={['fullColor']}
						bind:element={artwork}
						loading="lazy"
						class={twMerge(
							'absolute inset-0 m-auto h-[83.25%] w-auto',
							layers.length > 0 && 'opacity-0'
						)}
						src={'/images/products/' + design + '.webp'}
						alt="Printed hang tag with four ink layers"
					/>
				{/key}
				{#if isEnabled}
					<Canvas
						bind:element={canvas}
						aria-hidden="true"
						width={1200}
						height={800}
						class="absolute inset-0 size-full"
					/>
				{/if}
			</Div>
			{#if isEnabled}
				<Div class="mt-4 flex items-center justify-between text-xs font-medium">
					<Span>Separate inks</Span><Span>Align print</Span>
				</Div>
				<Range
					class="my-1 h-5 focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-primary-500"
					aria-label="Ink alignment"
					aria-valuetext={alignment + '% aligned'}
					isLabelVisible={false}
					min={0}
					max={100}
					bind:value={alignment}
					onfocus={() => (isManual = true)}
					oninput={() => (isManual = true)}
				>
					{#snippet thumb()}<Div
							class="size-5 rounded-full bg-primary-600 shadow-md inset-ring-2 inset-ring-white"
						/>{/snippet}
				</Range>
				<Div role="radiogroup" aria-label="Tag design" class="mt-5 grid grid-cols-3 gap-2">
					{#each designs as [value, label] (value)}
						<RadioChoice
							name={group}
							{value}
							bind:group={design}
							isIndicatorVisible={false}
							class="bg-white px-2"
							contentClass="justify-center"
						>
							{label}
						</RadioChoice>
					{/each}
				</Div>
			{/if}
		</Div>
	</Container>
</Section>
