<script lang="ts">
	// Imports
	import {
		Container,
		Div,
		Ellipse,
		G,
		H2,
		P,
		Path,
		Rect,
		Section,
		Span,
		Svg
	} from '#lib/components';

	// consts
	const metrics = [
		{
			value: 100,
			suffix: '+',
			label: 'Years in print',
			copy: 'Our first nursery stakes were made in 1911.'
		},
		{
			value: 50,
			suffix: '',
			label: 'U.S. states served',
			copy: 'We also ship to international destinations.'
		},
		{
			value: 21,
			suffix: '',
			label: 'Stock colors',
			copy: 'From natural manila to fluorescent pink.'
		},
		{
			value: 5,
			suffix: '',
			label: 'Attachment options',
			copy: 'Patch, eyelet, wire, string or elastic.'
		}
	];
</script>

<Section variants={['surface']}>
	<Container class="py-20 lg:py-28">
		<P variants={['eyebrow']}>Allen-Bailey in numbers</P>
		<H2 variants={['section']} class="max-w-2xl">One print shop. National reach.</H2>
		<Div class="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
			{#each metrics as metric, i (metric.label)}
				<Div class="group pr-3 pb-6 lg:pr-10" data-scroll-reveal>
					<Svg
						class="mb-5 h-24 w-32 overflow-visible text-primary-600 dark:text-primary-300"
						viewBox="0 0 120 100"
						fill="none"
						stroke="currentColor"
						stroke-width=".85"
						aria-hidden="true"
					>
						<G
							class="origin-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:rotate-12"
						>
							{#each Array(19).keys() as j (j)}
								{#if i === 0}
									<Rect
										width="64"
										height="30"
										x={9 + j * 0.95}
										y={12 + j * 2.25}
										transform="rotate(-21 55 50)"
										rx="2"
										opacity={0.34 + j * 0.035}
									/>
								{:else if i === 1}
									<Ellipse cx="48" cy="50" rx={j * 2.3} ry="43" transform="rotate(27 48 50)" />
								{:else if i === 2}
									<Path
										d="M27 78V13L36 5H56L65 13V78Z"
										transform={'rotate(' + (j * 4 - 35) + ' 45 79)'}
										opacity={0.4 + j * 0.03}
									/>
								{:else}
									<Ellipse
										cx={28 + j * 3}
										cy="50"
										rx="21"
										ry="42"
										transform={'rotate(' + (j * 3 - 44) + ' ' + (28 + j * 3) + ' 50)'}
									/>
								{/if}
							{/each}
						</G>
					</Svg>
					<Div
						class="text-5xl font-medium tracking-[-.065em] text-gray-950 sm:text-6xl dark:text-gray-50"
					>
						<Span class="sr-only">{metric.value}{metric.suffix}</Span>
						<Span data-count-up={metric.value} aria-hidden="true">{metric.value}</Span><Span
							aria-hidden="true"
						>
							{metric.suffix}
						</Span>
					</Div>
					<P class="mt-5 font-semibold">{metric.label}</P>
					<P class="mt-2 text-sm text-gray-600 dark:text-gray-300">{metric.copy}</P>
				</Div>
			{/each}
		</Div>
	</Container>
</Section>
