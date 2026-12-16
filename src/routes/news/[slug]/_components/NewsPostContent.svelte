<script lang="ts">
	// Imports
	import { A, Div, H1, Img, P, Span, Time } from '#lib/components';
	import type { NewsPost } from '#lib/data/news.js';

	// $props()
	let { headingId, post }: { headingId?: string; post: NewsPost } = $props();
</script>

<Div class="py-6">
	<Div class="mx-auto max-w-4xl text-center">
		<P variants={['eyebrow']}>
			{post.category}{#if !post.isPublished}<Span>&nbsp;/ Preview</Span>{/if}
		</P>
		<H1 id={headingId} class="text-4xl lg:text-6xl">{post.title}</H1>
		<P class="mx-auto mt-6 max-w-2xl text-xl text-gray-600 dark:text-gray-300">
			{post.description}
		</P>
		{#if post.publishedAt}<Time
				class="mt-5 block text-sm text-gray-600 dark:text-gray-300"
				datetime={post.publishedAt}
			>
				{post.publishedAt.slice(0, 10)}
			</Time>{/if}
	</Div>
	<Img
		src={post.image}
		alt={post.alt}
		class="my-12 aspect-video w-full rounded-sm object-cover lg:aspect-2/1"
	/>
	<Div class="mx-auto max-w-2xl">
		{#each post.body as paragraph, index (index)}<P class="mt-6 text-lg leading-relaxed">
				{paragraph}
			</P>{/each}
		<A href="/news" variants={['accent']} class="mt-12 inline-block underline">All stories</A>
	</Div>
</Div>
