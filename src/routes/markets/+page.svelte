<script lang="ts">
	// Imports
	import { A, Container, Div, H1, H2, Main, P, Section, Span } from '#lib/components';
	import { ArrowUpRight } from '#lib/icons';
	import { navigation, shellfishGuides } from '#lib/data/navigation.js';

	// consts
	const markets = navigation.find(({ href }) => href === '/markets')!.children;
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
				Tags &amp; labels by industry
			</H1>
			<Div class="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
				{#each markets as market (market.href)}
					<A
						href={market.href}
						variants={['ghost']}
						class="group rounded-sm bg-white p-6 text-gray-950 hover:text-primary-700 dark:bg-gray-900 dark:text-white dark:hover:text-primary-300"
					>
						<H2 class="flex justify-between gap-4 text-2xl text-inherit">
							{market.label}<ArrowUpRight
								class="size-6 shrink-0 text-primary-600 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 dark:text-primary-300"
								aria-hidden="true"
							/>
						</H2>
						<Span class="mt-4 block font-normal text-gray-600 dark:text-gray-300">
							{market.description}
						</Span>
					</A>
				{/each}
			</Div>
		</Container>
	</Section>
	<Section variants={['surfaceAlternate']}>
		<Container class="grid gap-4 py-14 lg:grid-cols-3">
			<H2 class="text-3xl">Shellfish guides</H2>
			{#each shellfishGuides as guide (guide.href)}<Div>
					<A href={guide.href} variants={['accent']}>{guide.label}</A><P
						class="mt-3 max-w-sm text-gray-600 dark:text-gray-300"
					>
						{guide.description}
					</P>
				</Div>{/each}
		</Container>
	</Section>
</Main>
