<script lang="ts">
	// Imports
	import { Container, Div, H2, H3, Li, Ol, P, PosterType, Section } from '#lib/components';
	import { milestones } from '../_data/about.js';
	import StoryPhoto from './StoryPhoto.svelte';
</script>

<Section variants={['surfaceAlternate']} id="our-story" aria-labelledby="our-story-title">
	<Container class="py-20">
		<H2 id="our-story-title" variants={['section']} class="mb-12">
			<PosterType ink="blue" text="From the archives." />
		</H2>
		<Ol class="m-0 list-none p-0">
			{#each milestones.slice(1) as milestone (milestone.year)}
				<Li
					class="grid items-start gap-4 border-t border-gray-200 py-10 md:grid-cols-12 dark:border-gray-700"
				>
					<P
						class="font-poster text-4xl tracking-wide text-oxide md:col-span-3 lg:text-5xl dark:text-tag-salmon"
					>
						{milestone.year}
					</P>
					<Div class="md:col-span-5 md:pr-8">
						<H3 class="text-2xl">{milestone.title}</H3>
						<P class="mt-4 text-gray-600 dark:text-gray-300">{milestone.description}</P>
					</Div>
					{#if milestone.photo}
						<Div class="md:col-span-4">
							<StoryPhoto
								{...milestone.photo}
								caption={null}
								imageClass="aspect-video h-auto min-h-0 flex-none"
								lightboxCaption={milestone.title}
							/>
						</Div>
					{/if}
				</Li>
			{/each}
		</Ol>
	</Container>
</Section>
