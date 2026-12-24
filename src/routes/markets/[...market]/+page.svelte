<script lang="ts">
	// Imports
	import {
		A,
		Container,
		Div,
		H2,
		H3,
		Main,
		MarketLayout,
		P,
		PosterType,
		ProductStudy,
		Section
	} from '#lib/components';
	import { ArrowUpRight } from '#lib/icons';
	import MarketChoices from './_components/MarketChoices.svelte';
	import type { PageProps } from './$types';

	// $props()
	let { data }: PageProps = $props();

	// $derived
	const content = $derived(data.content);
</script>

<svelte:head><meta name="description" content={content.intro} /></svelte:head>
<Main id="main-content" tabindex={-1}>
	{#key content.title}
		<MarketLayout
			market={data.label}
			title={content.title}
			description={content.intro}
			image={content.image}
			chapters={content.examples.map(({ heading }, i) => ['example-' + i, heading])}
			actionTitle={content.heading}
			actionText={content.detail}
		>
			{#snippet extra()}
				{#if data.guide}<P class="mt-4">
						<A variants={['accent']} href="/markets/shellfish">Explore shellfish tags</A>
					</P>{/if}
			{/snippet}
			{#each content.examples as example, i (example.heading)}
				<Section
					id={'example-' + i}
					variants={i % 2 === 0 ? ['surfaceAlternate'] : ['surface']}
					aria-labelledby={'example-heading-' + i}
				>
					<Container class="py-16 lg:py-24">
						<H2 id={'example-heading-' + i} variants={['section']} class="mb-10 text-left">
							<PosterType ink="blue" text={example.heading} />
						</H2>
						<Div class="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
							<ProductStudy src={example.image} alt={example.alt} class="lg:sticky lg:top-24" />
							<Div class="py-2 lg:pl-10">
								<P class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
									{example.body}
								</P>
								<MarketChoices choices={example.choices} question={example.question} />
								<A
									href={example.href}
									variants={['accent']}
									class="mt-6 inline-flex items-center gap-2"
								>
									{example.label}<ArrowUpRight class="size-4" aria-hidden="true" />
								</A>
								{#if content.note && i === content.examples.length - 1}
									<H3 class="mt-10 text-2xl">{content.note[0]}</H3>
									<P class="mt-3 text-gray-600 dark:text-gray-300">{content.note[1]}</P>
									<A href={content.note[3]} variants={['accent']} class="mt-4 inline-flex">
										{content.note[2]}
									</A>
								{/if}
							</Div>
						</Div>
					</Container>
				</Section>
			{/each}
		</MarketLayout>
	{/key}
</Main>
