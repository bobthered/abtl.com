<script lang="ts">
	// Imports
	import { A, Container, Div, H1, H2, Main, P, Section } from '#lib/components';
	import { ArrowUpRight } from '#lib/icons';
	import CompanyTimeline from './_components/CompanyTimeline.svelte';
	import StoryPhoto from './_components/StoryPhoto.svelte';
</script>

<svelte:head>
	<meta
		name="description"
		content="The history of Allen-Bailey Tag & Label, from wooden nursery stakes in Dansville to printed tags and labels in Caledonia, New York."
	/>
</svelte:head>
<Main id="main-content" tabindex={-1}>
	<Section variants={['surface']}>
		<Container class="grid items-end gap-4 py-14 md:grid-cols-2 lg:py-20">
			<H1 class="text-5xl tracking-[-0.065em] md:text-7xl">Our first tag was wood.</H1>
			<P class="mt-4 max-w-lg text-lg text-gray-600 md:pl-8 dark:text-gray-300">
				In 1911, growers in western New York needed a way to identify their plants. Samuel Allen and
				James Bailey began making wooden nursery stakes in Dansville, marking each one with a wax
				crayon.
			</P>
		</Container>
		<Container class="pb-16">
			<StoryPhoto
				src="/images/about/archive-wooden-nursery-tag-wide.webp"
				alt="A wooden nursery tag from the Allen-Bailey archives"
				caption={null}
				isPriority
				class="h-80 md:h-[55svh]"
			/>
		</Container>
	</Section>
	<CompanyTimeline />
	<Section variants={['surface']}>
		<Container class="py-20">
			<StoryPhoto
				src="/images/about/golden-hour-industrial-complex-aerial.webp"
				alt="Aerial view of industrial buildings surrounded by fields and trees"
				caption={null}
				class="h-72 md:h-112"
			/>
			<Div class="mt-10 grid gap-4 lg:grid-cols-2">
				<H2 variants={['section']}>At home in Caledonia.</H2>
				<Div>
					<P class="max-w-lg text-lg text-gray-600 dark:text-gray-300">
						Today we manufacture tags and labels in Caledonia, New York, for customers across all 50
						states and overseas.
					</P>
					<A href="/careers" variants={['accent']} class="mt-6 inline-flex items-center gap-2">
						Careers at Allen-Bailey <ArrowUpRight class="size-4" aria-hidden="true" />
					</A>
				</Div>
			</Div>
		</Container>
	</Section>
</Main>
