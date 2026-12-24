<script lang="ts">
	// Imports
	import {
		A,
		Container,
		Div,
		H1,
		H2,
		H3,
		Main,
		P,
		PosterType,
		Section,
		Span
	} from '#lib/components';
	import { ArrowUpRight } from '#lib/icons';
	import CompanyTimeline from './_components/CompanyTimeline.svelte';
	import { processSteps } from './_data/about.js';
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
			<H1 class="text-5xl tracking-wide md:text-7xl">
				<PosterType ink="red" text="Our first tag was wood." />
			</H1>
			<P class="mt-4 max-w-lg text-lg text-gray-600 md:pl-8 dark:text-gray-300">
				In 1911, growers in western New York needed a way to identify their plants. Samuel Allen and
				James Bailey began making wooden nursery stakes in Dansville, marking each one with a wax
				crayon. They twisted wire by hand to fasten the stakes. A grower could follow a variety from
				the nursery row to its new home.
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
				<H2 variants={['section']}><PosterType ink="blue" text="At home in Caledonia." /></H2>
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
	<Section variants={['surfaceAlternate']}>
		<Container class="py-16 lg:py-24">
			<P variants={['eyebrow']}>Inside the print shop</P>
			<H2 variants={['section']}><PosterType ink="blue" text="How a tag takes shape" /></H2>
			<Div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{#each processSteps as step, index (step.href)}
					<Div class="flex flex-col items-start border-t-2 border-oxide pt-5 dark:border-vermilion">
						<Span aria-hidden="true" class="font-poster text-4xl text-oxide dark:text-tag-salmon">
							0{index + 1}
						</Span>
						<H3 class="mt-4 text-xl">{step.title}</H3>
						<P class="my-4 text-gray-600 dark:text-gray-300">{step.description}</P>
						<A class="mt-auto" variants={['accent']} href={step.href}>{step.label}</A>
					</Div>
				{/each}
			</Div>
		</Container>
	</Section>
</Main>
