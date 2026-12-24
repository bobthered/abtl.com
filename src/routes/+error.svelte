<script lang="ts">
	// Imports
	import { A, Container, Div, H1, Main, P, PosterType, Section } from '#lib/components';
	import { ArrowRight } from '#lib/icons';
	import { page } from '$app/state';

	// $derived
	const isMissing = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{isMissing ? 'Page not found' : 'Page unavailable'} | Allen-Bailey Tag &amp; Label</title>
	<meta name="robots" content="noindex" />
</svelte:head>
<Main id="main-content" tabindex={-1}>
	<Section variants={['surface']}>
		<Container
			variants={['section']}
			class="flex min-h-[70svh] items-center justify-center text-center"
		>
			<Div class="py-6">
				<P variants={['eyebrow']}>Error {page.status}</P>
				<H1 class="text-5xl sm:text-6xl">
					<PosterType ink="red" text={isMissing ? 'Page not found' : 'Page unavailable'} />
				</H1>
				<P variants={['description']}>
					{isMissing
						? 'The page may have moved. Browse our tags and labels or contact our team for help.'
						: 'Please try again later or contact us for help with your project.'}
				</P>
				<Div class="flex flex-wrap justify-center gap-4">
					<A href="/" variants={['button.base']}>
						Back to home <ArrowRight class="size-4" aria-hidden="true" />
					</A>
					<A href="/markets" variants={['button.base', 'button.variant.neutral-outline']}>
						Browse by industry
					</A>
					<A href="/contact" variants={['button.base', 'button.variant.neutral-outline']}>
						Contact us
					</A>
				</Div>
			</Div>
		</Container>
	</Section>
</Main>
