<script lang="ts">
	// Imports
	import {
		A,
		Container,
		Div,
		EditorialPhoto,
		H1,
		H2,
		H3,
		Main,
		Nav,
		P,
		PosterType,
		SampleStories,
		Section,
		Span
	} from '#lib/components';
	import { ArrowDownRight, ArrowUpRight } from '#lib/icons';
	import { contactDetails } from '#lib/data/contact.js';
	import type { LandingPageContent } from '#lib/data/landingPages.js';

	// $props()
	let { content }: { content: LandingPageContent } = $props();

	// $derived
	const isCareers = $derived(content.eyebrow === 'Careers');
</script>

<svelte:head><meta name="description" content={content.description} /></svelte:head>

<Main id="main-content" tabindex={-1}>
	{#key content.title}
		<Section variants={['surface']}>
			<Container class="grid items-end gap-4 py-14 lg:grid-cols-5 lg:py-20">
				<Div class="lg:col-span-3 lg:pr-10" data-scroll-reveal>
					<P variants={['eyebrow']}>{content.eyebrow}</P>
					<H1
						class="text-5xl leading-none tracking-wide text-balance sm:text-6xl lg:text-7xl xl:text-8xl"
					>
						<PosterType ink="red" text={content.title} />
					</H1>
				</Div>
				<Div class="lg:col-span-2" data-scroll-reveal>
					<P class="max-w-lg text-lg leading-relaxed text-pretty text-gray-600 dark:text-gray-300">
						{content.description}
					</P>
					<A
						variants={['accent']}
						href="#details"
						class="group mt-5 inline-flex items-center gap-3 text-sm"
					>
						{content.examples
							? 'Explore options'
							: isCareers
								? 'Explore the work'
								: 'Read the guide'}
						<ArrowDownRight
							class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:translate-y-1"
							aria-hidden="true"
						/>
					</A>
				</Div>
			</Container>
			{#if !content.examples}
				<Container class="pb-12 lg:pb-20">
					<EditorialPhoto
						src={content.image}
						alt=""
						fetchpriority="high"
						class="h-72 w-full md:h-[45svh]"
						imageClass="object-[50%_15%]"
					/>
				</Container>
			{/if}
		</Section>
		<Section id="details" variants={['surfaceAlternate']}>
			<Container class="py-14 lg:py-20">
				{#if content.examples}
					<SampleStories
						heading={content.heading}
						stories={content.cards.map((card, i) => [...card, content.examples![i]])}
					/>
				{:else}
					<Div class="grid items-start gap-4 lg:grid-cols-5">
						<Div class="lg:sticky lg:top-28 lg:col-span-2 lg:pr-16">
							<H2 variants={['section']}><PosterType ink="blue" text={content.heading} /></H2>
							<Nav aria-label="On this page" class="mt-7 mb-8 flex flex-col items-start gap-2">
								{#each content.cards as [title], index (title)}
									<A
										href={'#step-' + index}
										variants={['ghost']}
										class="group flex items-center gap-4 py-1 text-sm font-medium text-gray-600 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-300"
									>
										<Span class="font-slab text-xs font-extrabold text-oxide dark:text-tag-salmon">
											0{index + 1}
										</Span>{title}<ArrowDownRight
											class="size-4 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity"
											aria-hidden="true"
										/>
									</A>
								{/each}
							</Nav>
						</Div>
						<Div class="lg:col-span-3">
							{#each content.cards as [title, body, href, label], index (title)}
								<Div
									id={'step-' + index}
									data-scroll-reveal
									class="border-t border-oxide/40 py-9 first:border-none first:pt-0 dark:border-gray-700"
								>
									<H3 class="text-3xl">{title}</H3>
									<P
										class="my-5 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300"
									>
										{body}
									</P>
									<A {href} variants={['accent']} class="inline-flex items-center gap-2 text-sm">
										{label}<ArrowUpRight class="size-4" aria-hidden="true" />
									</A>
								</Div>
							{/each}
						</Div>
					</Div>
				{/if}
			</Container>
		</Section>
		<Section variants={['surface']}>
			<Container class="grid items-center gap-4 py-14 md:grid-cols-2 lg:py-20">
				{#if content.examples}<EditorialPhoto
						src={content.image}
						loading="lazy"
						alt=""
						class="aspect-5/3 w-full"
						imageClass="object-[50%_15%]"
					/>
				{:else}<H2 class="text-4xl tracking-tight md:pr-12 lg:text-6xl">
						<PosterType ink="blue" text={content.detailTitle} />
					</H2>{/if}
				<Div class="md:pl-12">
					{#if content.examples}<H2 variants={['section']}>
							<PosterType ink="blue" text={content.detailTitle} />
						</H2>{/if}
					<P class="my-5 max-w-lg text-lg leading-relaxed text-gray-600 dark:text-gray-300">
						{content.detail}
					</P>
					{#if content.fieldTest}
						<P
							class="mb-6 max-w-lg border-l-2 border-oxide pl-5 text-base text-ink dark:border-vermilion dark:text-paper"
						>
							{content.fieldTest}
						</P>
					{/if}
					<A href={content.detailHref} variants={['accent']} class="inline-flex items-center gap-2">
						{content.detailLabel}<ArrowUpRight class="size-4" aria-hidden="true" />
					</A>
				</Div>
			</Container>
		</Section>
		<Section variants={['surfaceAlternate']}>
			<Container class="flex flex-wrap items-center justify-between gap-4 py-16">
				<Div>
					<H2 class="text-4xl"><PosterType ink="blue" text={content.cta} /></H2><P
						class="mt-4 max-w-xl text-gray-600 dark:text-gray-300"
					>
						{content.ctaText}
					</P>
				</Div>
				<A
					href={isCareers ? contactDetails.phoneHref : '/contact#contact-inquiry'}
					variants={['button.base']}
				>
					{isCareers ? 'Call ' + contactDetails.phone : 'Contact our team'}
					<ArrowUpRight aria-hidden="true" class="size-4" />
				</A>
			</Container>
		</Section>
	{/key}
</Main>
