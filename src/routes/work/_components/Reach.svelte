<script lang="ts">
	// Imports
	import {
		Container,
		Div,
		EditorialPhoto,
		H2,
		P,
		PosterType,
		Section,
		Span
	} from '#lib/components';

	// consts
	const metrics = [
		{
			image: '/images/about/archive-press-operator-wide.webp',
			value: 100,
			suffix: '+',
			label: 'Years in print',
			copy: 'Our first nursery stakes were made in 1911.'
		},
		{
			image: '/images/studies/storage.webp',
			value: 50,
			suffix: '',
			label: 'U.S. states served',
			copy: 'We also ship to international destinations.'
		},
		{
			image: '/images/products/colors.webp',
			value: 21,
			suffix: '',
			label: 'Stock colors',
			copy: 'From natural manila to fluorescent pink.'
		},
		{
			image: '/images/landing/spools.webp',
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
		<H2 variants={['section']} class="max-w-2xl">
			<PosterType ink="blue" text="One print shop. National reach." />
		</H2>
		<Div class="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
			{#each metrics as metric (metric.label)}
				<Div class="group pr-3 pb-6 lg:pr-10" data-scroll-reveal>
					<EditorialPhoto src={metric.image} alt="" loading="lazy" class="mb-6 aspect-5/3" />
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
