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
	import type { PageProps } from './$types';

	// $props()
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<meta
		name="description"
		content="Read practical print notes on choosing a tag, checking a barcode, packing a carton and planning deliveries."
	/>
</svelte:head>

<Main id="main-content" tabindex={-1}>
	<Section variants={['surface']}>
		<Container class="py-16 lg:py-24">
			<H1 class="mb-5 text-6xl md:text-8xl"><PosterType ink="red" text="Newsroom" /></H1>
			<P class="mb-12 max-w-2xl text-lg text-gray-700 dark:text-gray-200">
				How does a price tag hang on a crowded rack? Can a receiving clerk scan a carton once the
				tape goes on? These short guides walk through checks you can make with a paper proof and the
				item it belongs to.
			</P>
			{#each data.posts as post, index (post.id)}
				<A
					variants={['ghost']}
					href={`/news/${post.id}`}
					class="group group/photo grid items-center gap-4 border-t border-oxide/60 py-8 text-left md:grid-cols-12 dark:border-vermilion/70"
				>
					<EditorialPhoto
						src={post.image}
						alt={post.alt}
						class="aspect-video w-full md:col-span-4"
						loading={index === 0 ? 'eager' : 'lazy'}
					/>
					<Div class="md:col-span-8 md:pl-8 lg:pl-16">
						<P variants={['eyebrow']}>
							{post.category}{#if !post.isPublished}<Span>&nbsp;/ Preview</Span>{/if}
						</P>
						<H2
							class="text-3xl group-hover:text-primary-600 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 lg:text-4xl dark:group-hover:text-primary-300"
						>
							{post.title}
						</H2>
						<P class="mt-4 max-w-2xl font-normal text-gray-600 dark:text-gray-300">
							{post.description}
						</P>
					</Div>
				</A>
			{:else}
				<P>There are no published stories yet.</P>
			{/each}
		</Container>
	</Section>
</Main>
