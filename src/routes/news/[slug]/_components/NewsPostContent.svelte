<script lang="ts">
	// Imports
	import { A, Div, EditorialPhoto, H1, H2, P, PosterType, Span, Time } from '#lib/components';
	import type { NewsPost } from '#lib/data/news.js';

	// $props()
	let { headingId, post }: { headingId?: string; post: NewsPost } = $props();
</script>

<Div class="py-6">
	<Div class="mx-auto max-w-4xl text-center">
		<P variants={['eyebrow']}>
			{post.category}{#if !post.isPublished}<Span>&nbsp;/ Preview</Span>{/if}
		</P>
		<H1 id={headingId} class="text-4xl lg:text-6xl"><PosterType ink="red" text={post.title} /></H1>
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
	<EditorialPhoto src={post.image} alt={post.alt} class="my-12 aspect-video w-full lg:aspect-2/1" />
	<Div class="mx-auto max-w-2xl">
		{#each post.body as paragraph, index (index)}
			{#if post.subheads?.[index]}<H2 class="mt-10 text-4xl text-ink dark:text-paper">
					{post.subheads[index]}
				</H2>{/if}
			<P class="mt-3 text-lg leading-relaxed">
				{paragraph}
			</P>{/each}
		{#if post.trial}
			<Div class="mt-10 border-y-2 border-oxide py-7 dark:border-vermilion">
				<H2 class="text-4xl"><PosterType ink="blue" text="Try it on your sample" /></H2>
				<P class="my-5 text-lg">{post.trial.copy}</P>
				<A href={post.trial.href} variants={['accent']}>{post.trial.label}</A>
			</Div>
		{/if}
		<A href="/news" variants={['accent']} class="mt-12 inline-block underline">All stories</A>
	</Div>
</Div>
