<script lang="ts">
	// Imports
	import {
		A,
		Container,
		Div,
		EditorialPhoto,
		H1,
		H2,
		Main,
		P,
		PosterType,
		Section,
		Span
	} from '#lib/components';
	import { ArrowUpRight } from '#lib/icons';
	import type { PageProps } from './$types';
	import { shellfishGuides } from '#lib/data/navigation.js';

	// $props()
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<meta
		name="description"
		content="Explore Allen-Bailey tags and labels by industry, from agricultural harvests and shellfish to automotive parts, industrial equipment and retail."
	/>
</svelte:head>
<Main id="main-content" tabindex={-1}>
	<Section variants={['surface']}>
		<Container class="py-14 lg:py-20">
			<P variants={['eyebrow']}>Markets</P>
			<H1 class="max-w-4xl text-5xl tracking-tight text-balance sm:text-6xl lg:text-7xl">
				<PosterType ink="red" text="Tags &amp; labels by industry" />
			</H1>
			<P class="mt-6 max-w-2xl text-lg text-pretty text-gray-700 dark:text-gray-200">
				A harvest bin needs a lot number that travels with the crop. A suitcase needs a number that
				matches a slip in a guest's pocket. Find your industry to see how the attachment, material
				and printed record work together.
			</P>
			<Div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{#each data.directory as market (market.href)}
					<A
						href={market.href}
						variants={['ghost']}
						class="group group/photo overflow-hidden rounded-sm bg-vellum text-gray-950 inset-ring-1 inset-ring-ink/20 hover:text-primary-700 dark:bg-gray-900 dark:text-white dark:inset-ring-paper/25 dark:hover:text-primary-300"
					>
						<EditorialPhoto src={market.image} alt="" loading="lazy" class="aspect-5/3 w-full" />
						<Div class="p-5">
							<H2 class="flex justify-between gap-4 text-3xl text-inherit">
								{market.label}<ArrowUpRight
									class="size-6 shrink-0 text-primary-600 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 dark:text-primary-300"
									aria-hidden="true"
								/>
							</H2>
							<Span class="mt-2 block font-normal text-gray-600 dark:text-gray-300">
								{market.description}
							</Span>
						</Div>
					</A>
				{/each}
			</Div>
		</Container>
	</Section>
	<Section variants={['surfaceAlternate']}>
		<Container class="grid gap-4 py-14 lg:grid-cols-3">
			<H2 class="text-3xl"><PosterType ink="blue" text="Shellfish guides" /></H2>
			{#each shellfishGuides as guide (guide.href)}
				<Div>
					<A href={guide.href} variants={['accent']}>{guide.label}</A>
					<P class="mt-3 max-w-sm text-gray-600 dark:text-gray-300">
						{guide.description}
					</P>
				</Div>
			{/each}
		</Container>
	</Section>
</Main>
