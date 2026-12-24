<script lang="ts">
	// Imports
	import {
		A,
		Button,
		Container,
		Div,
		EditorialPhoto,
		H2,
		H3,
		P,
		PosterType,
		PrintLoupe,
		Section,
		Span
	} from '#lib/components';
	import { ArrowLeft, ArrowRight } from '#lib/icons';

	// consts
	const projects = [
		{
			name: 'Terra',
			brief: 'Wine labels',
			headline: 'A family of wines, one vineyard.',
			text: 'A vineyard illustration ties the range together. The variety and vintage change with each bottling, keeping the name in the same place on every shelf.',
			number: '6',
			unit: 'label designs',
			detail: '3 varieties across 2 vintages',
			href: '/markets/beverage',
			link: 'Explore beverage labels',
			photo: 'terra',
			alt: 'Terra vineyard illustration printed on a wine label'
		},
		{
			name: 'Forma',
			brief: 'Apparel tags',
			headline: 'A size that reads at a glance.',
			text: 'A single orange tag gives the collection a consistent face. The reverse carries a different size and barcode for each combination of style and fit.',
			number: '24',
			unit: 'product codes',
			detail: '4 styles in 6 sizes',
			href: '/capabilities/variable-data',
			link: 'Explore variable data',
			photo: 'form',
			alt: 'Orange Forma hang tag attached to a zipper'
		}
	];
	const stories = [
		{
			brand: 'Port & Co.',
			role: 'Guest services',
			title: 'Two halves of a luggage claim.',
			body: 'The front desk hands the guest a numbered stub and loops its matching tag around the bag. At checkout, the desk can identify the right suitcase even when three identical ones arrive together.',
			image: 'products/claim',
			alt: 'A paper luggage claim check secured to a leather bag',
			metric: '2 matching pieces',
			href: '/markets/hospitality',
			link: 'Hospitality tags'
		},
		{
			brand: 'High Tide',
			role: 'Brewery operations',
			title: 'A new release without a new bottle.',
			body: 'A brewery rotates its seasonal pours every month. The team keeps the same glass growlers and changes the neck tag to show the current release and tasting notes.',
			image: 'studies/growler',
			alt: 'A neck tag fastened around a glass growler',
			metric: '12 seasonal releases',
			href: '/markets/beverage#beverage-growlers',
			link: 'Bottle neck tags'
		},
		{
			brand: 'Morrow',
			role: 'Nursery operations',
			title: 'A number that stays with the tree.',
			body: 'Buyers reserve trees in the field weeks before collection. A weather-resistant tag carries the same number as the reservation through cutting, loading and pickup.',
			image: 'studies/pine',
			alt: 'Numbered orange tag tied to an evergreen',
			metric: '1 ID from field to pickup',
			href: '/markets/tree-tags',
			link: 'Tree tags'
		}
	];

	// helpers
	const advance = (step: number) => {
		if (!track) return;
		const next = (active + step + stories.length) % stories.length;
		track.scrollTo({
			left: next * (track.clientWidth + parseFloat(getComputedStyle(track).columnGap)),
			behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
		});
	};
	const sync = () => {
		if (!track || !track.clientWidth) return;
		const position =
			track.scrollLeft / (track.clientWidth + parseFloat(getComputedStyle(track).columnGap));
		active = Math.min(stories.length - 1, Math.max(0, Math.round(position)));
	};

	// $state
	let active = $state(0);
	let images = $state<(HTMLImageElement | null)[]>(projects.map(() => null));
	let track = $state<HTMLDivElement | null>(null);
</script>

<Section variants={['surfaceAlternate']} id="projects">
	<Container class="py-20 lg:py-28">
		<P variants={['eyebrow']}>Illustrative case studies</P>
		<H2 variants={['section']} class="max-w-3xl">
			<PosterType ink="blue" text="One design, many variations." />
		</H2>
		<Div class="mt-12 grid gap-4 md:grid-cols-2">
			{#each projects as project, i (project.name)}
				<Div class="pb-9 md:pb-0">
					<Div
						data-scroll-reveal
						class="group/photo relative aspect-[1.38] overflow-hidden rounded-sm lg:aspect-[1.55]"
					>
						<EditorialPhoto
							bind:element={images[i]}
							loading="lazy"
							alt={project.alt}
							src={'/images/campaign/' + project.photo + '.webp'}
							class="size-full"
							imageClass="object-[100%_16%]"
						/>
						{#if images[i]}<PrintLoupe image={images[i]} />{/if}
						<Span
							class="pointer-events-none absolute top-4 left-4 rounded-sm bg-white/95 px-3 py-2 text-xs font-medium text-gray-950"
						>
							{project.name} &#32;/&#32; {project.brief}
						</Span>
					</Div>
					<Div class="pt-7 md:pr-7 xl:pr-14">
						<H3 class="text-2xl lg:text-3xl">{project.headline}</H3>
						<P class="mt-4 max-w-lg text-gray-600 dark:text-gray-300">{project.text}</P>
						<Div
							class="my-6 flex flex-wrap items-center gap-4 border-t border-gray-200 pt-6 dark:border-gray-700"
						>
							<P class="text-5xl font-medium tracking-tighter text-gray-950 dark:text-white">
								{project.number}
							</P>
							<P class="text-sm text-gray-600 dark:text-gray-300">
								<Span class="block font-semibold text-gray-950 dark:text-white">
									{project.unit}
								</Span>{project.detail}
							</P>
						</Div>
						<A
							href={project.href}
							variants={['accent']}
							class="group inline-flex items-center gap-2 text-sm"
						>
							{project.link}<ArrowRight
								aria-hidden="true"
								class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
							/>
						</A>
					</Div>
				</Div>
			{/each}
		</Div>
	</Container>
</Section>

<Section variants={['surface']} aria-label="Customer stories" aria-roledescription="carousel">
	<Container class="py-20 lg:py-28">
		<Div class="mb-10 flex flex-wrap items-end justify-between gap-4">
			<Div>
				<P variants={['eyebrow']}>Illustrative customer stories</P><H2 variants={['section']}>
					<PosterType ink="blue" text="In the hands of a customer." />
				</H2>
			</Div>
			<Div role="group" aria-label="Story controls" class="flex items-center gap-2">
				<Span aria-live="polite" class="mr-3 text-sm text-gray-600 tabular-nums dark:text-gray-300">
					{active + 1} / {stories.length}<Span class="sr-only">&#32;{stories[active].brand}</Span>
				</Span>
				<Button
					variants={['neutral-outline', 'icon']}
					aria-label="Previous story"
					onclick={() => advance(-1)}
				>
					<ArrowLeft class="size-5" aria-hidden="true" />
				</Button>
				<Button
					variants={['neutral-outline', 'icon']}
					aria-label="Next story"
					onclick={() => advance(1)}
				>
					<ArrowRight class="size-5" aria-hidden="true" />
				</Button>
			</Div>
		</Div>
		<Div
			bind:element={track}
			onscroll={sync}
			data-scroll-reveal
			class="flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto overscroll-x-contain"
		>
			{#each stories as story (story.brand)}
				<Div
					class="grid w-full shrink-0 snap-start items-stretch gap-4 overflow-hidden rounded-sm bg-white md:grid-cols-[1fr_1.1fr] dark:bg-gray-900"
				>
					<EditorialPhoto
						loading="lazy"
						alt={story.alt}
						src={'/images/' + story.image + '.webp'}
						class="aspect-5/4 w-full md:aspect-auto md:h-full md:max-h-[34rem]"
						imageClass="object-[50%_15%]"
					/>
					<Div class="flex flex-col justify-center p-6 pt-3 md:p-10 lg:p-16">
						<P class="mb-8 text-sm font-medium text-gray-600 dark:text-gray-300">
							{story.brand} &#32;/&#32; {story.role}
						</P>
						<H3 class="text-3xl lg:text-4xl">{story.title}</H3>
						<P class="mt-5 max-w-lg text-gray-600 lg:text-lg dark:text-gray-300">{story.body}</P>
						<P class="mt-7 font-medium">{story.metric}</P>
						<A
							variants={['accent']}
							href={story.href}
							class="group mt-6 inline-flex w-fit items-center gap-2 text-sm"
						>
							{story.link}<ArrowRight
								class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
								aria-hidden="true"
							/>
						</A>
					</Div>
				</Div>
			{/each}
		</Div>
		<P class="mt-5 text-sm text-gray-600 dark:text-gray-300">
			The brands, projects and figures in these examples are fictional.
		</P>
	</Container>
</Section>
