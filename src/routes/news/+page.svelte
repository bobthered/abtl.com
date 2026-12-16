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
		content="News, stories and perspectives from Allen-Bailey Tag & Label."
	/>
</svelte:head>

<Main id="main-content" tabindex={-1}>
	<Section variants={['surface']}>
		<Container class="py-16 lg:py-24">
			<H1 class="mb-12 text-6xl md:text-8xl">Newsroom</H1>
			{#each data.posts as post, index (post.id)}
				<A
					variants={['ghost']}
					href={`/news/${post.id}`}
					class="group group/photo grid items-center gap-4 border-t border-gray-200 py-8 text-left md:grid-cols-12 dark:border-gray-700"
				>
					<EditorialPhoto
						isInteractive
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
