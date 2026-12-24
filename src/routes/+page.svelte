<script lang="ts">
	// Imports
	import {
		A,
		Button,
		Container,
		Dialog,
		Div,
		EditorialPhoto,
		H2,
		H3,
		Label,
		Main,
		P,
		PosterType,
		Section,
		Span,
		Textarea
	} from '#lib/components';
	import { ArrowLeft, ArrowRight, Mail, X } from '#lib/icons';
	import { contactDetails } from '#lib/data/contact.js';
	import { dismissOutside } from '#lib/attachments';
	import { fly } from 'svelte/transition';
	import { goto } from '$app/navigation';
	import { prefersReducedMotion } from 'svelte/motion';
	import PressShowcase from './_components/PressShowcase.svelte';
	import { printDisc, printInks } from './_components/printTreatment.js';
	import { twMerge } from 'tailwind-merge';
	import { visibleNewsPosts } from '#lib/data/news.js';

	// consts
	const articlePhotos: Record<string, string> = {
		equipment: 'studies/fire',
		nursery: 'orbit/evergreen',
		warehouse: 'studies/storage'
	};
	const articles = visibleNewsPosts.slice(0, 3);
	const headline =
		'flex items-center justify-center gap-4 text-5xl text-center before:h-0.5 before:flex-1 before:bg-oxide after:h-0.5 after:flex-1 after:bg-oxide sm:gap-8 sm:text-7xl lg:text-8xl dark:before:bg-vermilion dark:after:bg-vermilion';
	const intro =
		'mx-auto mt-6 max-w-3xl text-center font-slab text-lg font-extrabold leading-snug text-balance text-ink md:text-2xl dark:text-paper';
	const markets = [
		['Beverage', 'can', '/markets/beverage', 'Can labels, bottle labels and growler tags'],
		[
			'Merchandise',
			'sweater',
			'/markets/merchandise-tags',
			'Hang tags for pricing, sizing and barcodes'
		],
		['Hospitality', 'case', '/markets/hospitality', 'Luggage tags, valet tickets and claim checks'],
		['Industrial', 'bin', '/markets/industrial-manufacturing', 'Parts tags and inventory labels'],
		['Healthcare', 'health', '/markets/healthcare', 'Labels for equipment and supplies'],
		[
			'Fire suppression',
			'fire',
			'/markets/fire-suppression',
			'Inspection tags, service labels and collars'
		],
		['Shellfish', 'oysters', '/markets/shellfish', 'Harvest tags for shellfish shipments'],
		['Tree farms', 'tree', '/markets/tree-tags', 'Tree tags for varieties, sizes and inventory'],
		['Designers', 'colors', '/resources/artwork', 'Artwork, color and print preparation']
	];
	const products = [
		[
			'Labels',
			'bottle',
			'/products/labels',
			'A paper label on a glass bottle feels different from a film label on a cold can. Start with the surface and the conditions it will face.'
		],
		[
			'Hang tags',
			'tag',
			'/products/tags',
			'Tell the story on the front. Leave the back for a price, a care note or a barcode that changes with every size.'
		],
		[
			'Variable printing',
			'roll',
			'/capabilities/variable-data',
			'Give every piece its own number, barcode or destination while the rest of the design stays the same.'
		],
		[
			'Attachments',
			'spools',
			'/capabilities/attachments',
			'Match the tie to the job, from soft cotton on a garment to a loop of elastic around a bottle neck.'
		]
	];

	// helpers
	const move = (step: number) => {
		if (!track) return;
		const next = (articleIndex + step + articles.length) % articles.length;
		const target = track.children[next] as HTMLElement;
		track.scrollTo({
			left: target.offsetLeft,
			behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
		});
	};
	const updateArticle = () => {
		if (!track) return;
		const width = (track.firstElementChild as HTMLElement).offsetWidth + 16;
		articleIndex = Math.min(articles.length - 1, Math.max(0, Math.round(track.scrollLeft / width)));
	};

	// $state
	let articleIndex = $state(0);
	let isExpanded = $state(false);
	let isMessageVisible = $state(false);
	let message = $state('');
	let track = $state<HTMLDivElement | null>(null);
</script>

<svelte:head>
	<meta
		name="description"
		content="Explore labels, hang tags, variable printing and attachments from Allen-Bailey Tag & Label in Caledonia, New York. Find your market, see sample projects and request a quote."
	/>
</svelte:head>

<Main id="main-content" tabindex={-1}>
	<PressShowcase {products} />
	<Section id="products" variants={['surfaceAlternate']} class="bg-vellum dark:bg-ink-light">
		<Container class="py-16 lg:py-24">
			<H2 class={headline}><PosterType ink="red" text="Our products" /></H2>
			<P class={intro}>
				A bottle on ice. A coat on the rack. A part on the line. What you print matters, and so does
				how it stays with your product.
			</P>
			<Div class="mt-14 space-y-16 md:mt-20 md:space-y-24">
				{#each products as [title, image, href, description], index (href)}
					<Div class="grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-[auto_1fr] lg:grid-rows-2">
						<Div class={twMerge('self-end md:pr-6', index % 2 === 1 && 'md:col-start-2 md:pl-12')}>
							<Span
								class="flex items-center gap-4 font-slab text-sm font-extrabold tracking-widest text-oxide uppercase after:h-px after:flex-1 after:bg-current dark:text-tag-salmon"
							>
								No. 0{index + 1}
							</Span>
							<H3
								class="mt-4 font-poster text-5xl leading-none font-normal tracking-wide text-ink uppercase lg:text-7xl xl:text-8xl dark:text-paper"
							>
								{title}
							</H3>
						</Div>
						<A
							{href}
							variants={['ghost']}
							aria-label={'Explore ' + title}
							class={twMerge(
								'group/photo block aspect-[5/4] w-full self-center overflow-hidden rounded-sm bg-paper shadow-[-5px_5px_var(--color-oxide)] md:row-span-2 md:row-start-1 dark:bg-ink dark:shadow-[-5px_5px_var(--color-vermilion)]',
								index % 2 === 1 ? 'md:col-start-1' : 'md:col-start-2'
							)}
						>
							<EditorialPhoto
								alt=""
								width={640}
								height={640}
								loading="lazy"
								src={'/images/landing/' + image + '.webp'}
								class="grid size-full place-items-center"
								imageClass="size-4/5 object-contain drop-shadow-md"
								color={printInks[index % printInks.length]}
								overlayClass={printDisc}
							/>
						</A>
						<Div
							class={twMerge(
								'flex max-w-md flex-col items-start',
								index % 2 === 1 && 'md:col-start-2 md:pl-12'
							)}
						>
							<P class="text-lg leading-snug text-ink md:text-xl dark:text-paper">
								{description}
							</P>
							<A
								{href}
								aria-label={'Learn more about ' + title}
								variants={['button.base']}
								class="mt-7 font-slab font-extrabold tracking-wide uppercase"
							>
								Learn more
							</A>
						</Div>
					</Div>
				{/each}
			</Div>
		</Container>
	</Section>
	<Section variants={['surface']} class="bg-paper dark:bg-ink">
		<Container class="py-12 lg:py-20">
			<Div
				class="grid gap-4 border-y-2 border-oxide py-10 md:grid-cols-[2.4fr_1fr] lg:py-16 dark:border-vermilion"
			>
				<P
					class="max-w-4xl font-slab text-2xl leading-tight font-extrabold text-ink md:pr-10 lg:text-4xl xl:text-5xl dark:text-paper"
				>
					&ldquo;Our guests hand us a suitcase and get a little slip of paper. At the end of a long
					trip, those two numbers need to match at a glance.&rdquo;
				</P>
				<Div
					class="mt-6 border-t border-oxide pt-6 md:mt-0 md:border-t-0 md:border-l md:pt-4 md:pl-10 dark:border-vermilion"
				>
					<P class="font-poster text-4xl font-normal tracking-wide text-oxide dark:text-tag-salmon">
						Port &amp; Co.
					</P>
					<P class="text-base text-gray-700 dark:text-gray-300">Illustrative hotel brief</P>
					<A
						href="/work"
						variants={['ghost']}
						class="group mt-5 inline-flex min-h-11 items-center gap-3 text-lg text-gray-950 hover:underline dark:text-white dark:hover:text-primary-200"
					>
						See our work<ArrowRight
							aria-hidden="true"
							class="size-5 text-primary-700 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 dark:text-primary-300"
						/>
					</A>
				</Div>
			</Div>
		</Container>
	</Section>
	<Section variants={['surfaceAlternate']} class="bg-vellum dark:bg-ink-light" id="markets">
		<Container class="py-16 lg:py-24">
			<H2 class={headline}><PosterType ink="blue" text="Our markets" /></H2>
			<P class={intro}>
				Where will your tag or label go? Explore how different industries choose materials, attach
				tags and keep information legible through everyday use.
			</P>
			<Div class="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
				{#each markets as [title, image, href, description], index (title)}
					<A
						{href}
						variants={['ghost']}
						class={twMerge(
							'group group/photo block overflow-hidden rounded-sm bg-paper text-ink inset-ring-1 inset-ring-ink/25 focus-visible:outline-offset-4 dark:bg-ink dark:text-paper dark:inset-ring-paper/25',
							index >= 3 && !isExpanded && 'hidden sm:block [@media(scripting:none)]:block'
						)}
					>
						<EditorialPhoto
							alt=""
							loading="lazy"
							src={'/images/landing/' + image + '.webp'}
							width={420}
							height={420}
							class="grid aspect-[5/4] place-items-center"
							imageClass="size-2/3 object-contain drop-shadow-md"
							color={printInks[index % printInks.length]}
							overlayClass={twMerge(printDisc, 'w-3/5')}
						/>
						<Div class="mx-5 border-t border-oxide/40 py-5 lg:pb-6 dark:border-vermilion/60">
							<H3
								class="flex items-center justify-between gap-4 font-poster text-3xl font-normal tracking-wide text-ink uppercase dark:text-paper"
							>
								{title}
								<ArrowRight
									class="size-7 shrink-0 text-primary-700 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1 dark:text-primary-300"
									strokeWidth={1.25}
									aria-hidden="true"
								/>
							</H3>
							<Span
								class="mt-1 block text-sm leading-snug text-pretty text-gray-600 dark:text-gray-300"
							>
								{description}
							</Span>
						</Div>
					</A>
				{/each}
			</Div>
			<Button
				aria-expanded={isExpanded}
				class="mt-10 sm:hidden [@media(scripting:none)]:hidden"
				onclick={() => (isExpanded = !isExpanded)}
			>
				{isExpanded ? 'Show fewer markets' : 'Load more'}
			</Button>
			<Div class="mt-8">
				<A href="/markets" variants={['accent']} class="inline-flex items-center gap-2">
					Explore all markets<ArrowRight class="size-5" aria-hidden="true" />
				</A>
			</Div>
		</Container>
	</Section>
	<Section
		variants={['surface']}
		class="group/photo relative isolate flex min-h-[max(36rem,85svh)] items-end overflow-hidden"
	>
		<EditorialPhoto
			src="/images/landing/proof.webp"
			alt="A printer checking a sheet of wine labels"
			loading="lazy"
			class="absolute inset-0 -z-20 size-full rounded-none"
			imageClass="object-[62%_center]"
			color="manila"
			width={1774}
			height={887}
		/>
		<Div
			aria-hidden="true"
			class="absolute inset-0 -z-10 bg-linear-to-tr from-black/85 via-black/30 to-transparent"
		/>
		<Container class="w-full py-16 lg:py-24">
			<H2
				class="max-w-2xl font-poster text-6xl leading-none font-normal tracking-wide text-balance text-paper uppercase lg:text-8xl dark:text-paper"
			>
				From a nursery in 1911 to our print floor today.
			</H2>
			<A href="/about" variants={['button.base']} class="mt-9">About us</A>
		</Container>
	</Section>
	{#if articles.length}
		<Section
			variants={['surfaceAlternate']}
			aria-roledescription="carousel"
			aria-label="Related articles"
			class="overflow-hidden bg-vellum dark:bg-ink-light"
		>
			<Container class="py-16 lg:py-24">
				<H2 class={headline}><PosterType ink="red" text="Related articles" /></H2>
				<Div class="mt-10 flex flex-col gap-4">
					<Div
						bind:element={track}
						onscroll={updateArticle}
						class="relative flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto pb-4 md:after:w-[5%] md:after:shrink-0"
					>
						{#each [...articles, articles[0]] as post, i (i)}
							<A
								href={'/news/' + post.id}
								variants={['ghost']}
								aria-hidden={i === articles.length || undefined}
								tabindex={i === articles.length ? -1 : undefined}
								class={twMerge(
									'group group/photo block w-full shrink-0 rounded-sm focus-visible:-outline-offset-2 md:w-[47%]',
									i === articles.length ? 'hidden md:block' : 'snap-start'
								)}
							>
								<EditorialPhoto
									src={articlePhotos[post.id]
										? '/images/' + articlePhotos[post.id] + '.webp'
										: post.image}
									alt=""
									loading="lazy"
									class="aspect-3/2 w-full"
									color={printInks[i % articles.length]}
								/>
								<H3
									class="mt-5 border-t-2 border-oxide pt-4 font-slab text-xl leading-tight font-extrabold tracking-normal text-ink group-hover:underline group-focus-visible:underline md:text-2xl dark:border-vermilion dark:text-paper"
								>
									{post.title}
								</H3>
								{#if !post.isPublished}<Span
										class="mt-2 block text-sm text-gray-600 dark:text-gray-300"
									>
										Preview
									</Span>{/if}
							</A>
						{/each}
					</Div>
					{#if articles.length > 1}
						<Div class="-order-1 md:order-last md:mt-12">
							<Div class="mb-2 flex gap-px" aria-hidden="true">
								{#each articles as post, i (post.id)}<Span
										class={twMerge(
											'h-0.5 flex-1',
											i <= articleIndex
												? 'bg-primary-700 dark:bg-primary-300'
												: 'bg-gray-300 dark:bg-gray-600'
										)}
									/>{/each}
							</Div>
							<Div class="flex items-center gap-2">
								<Button
									variants={['neutral-outline', 'icon']}
									aria-label="Previous article"
									onclick={() => move(-1)}
								>
									<ArrowLeft class="size-5" aria-hidden="true" />
								</Button>
								<Span
									aria-live="polite"
									class="font-mono text-sm text-primary-700 dark:text-primary-300"
								>
									0{articleIndex + 1} &nbsp;|&nbsp; 0{articles.length}
								</Span>
								<Button
									variants={['neutral-outline', 'icon']}
									aria-label="Next article"
									onclick={() => move(1)}
								>
									<ArrowRight class="size-5" aria-hidden="true" />
								</Button>
							</Div>
						</Div>
					{/if}
				</Div>
			</Container>
		</Section>
	{/if}
	<Section variants={['surface']} class="bg-paper dark:bg-ink">
		<Container class="flex flex-col items-center gap-4 py-16 text-center lg:py-24">
			<H2
				class="font-slab text-2xl font-extrabold tracking-normal text-ink md:text-4xl dark:text-paper"
			>
				What are you printing?<PosterType
					class="my-6 text-8xl md:text-9xl"
					ink="blue"
					text="Let's talk."
				/>
			</H2>
			<A
				href="/contact"
				variants={['button.base']}
				class="font-slab font-extrabold tracking-wide uppercase"
			>
				Contact us
			</A>
		</Container>
	</Section>
	<A
		data-scroll-reveal="off"
		href="/contact#contact-inquiry"
		variants={['button.base']}
		aria-label="Leave us a message"
		aria-haspopup="dialog"
		onclick={(event) => {
			if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
			event.preventDefault();
			isMessageVisible = true;
		}}
		class="fixed right-4 bottom-4 z-15 px-3 py-2 shadow-lg"
	>
		<Mail class="size-5" aria-hidden="true" /><Span class="hidden sm:inline">
			Leave us a message
		</Span>
	</A>
</Main>
<Dialog
	transition={[fly, { y: 24, duration: prefersReducedMotion.current ? 0 : 220 }]}
	{@attach dismissOutside({ onDismiss: () => (isMessageVisible = false) })}
	bind:isVisible={isMessageVisible}
	aria-labelledby="message-title"
	class="fixed inset-auto right-3 bottom-3 m-0 max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-md overflow-y-auto p-6 backdrop:bg-black/40 sm:right-6 sm:bottom-6"
	data-scroll-reveal="off"
>
	<Div class="flex items-center justify-between gap-4">
		<H2 id="message-title" class="text-2xl">Leave us a message</H2>
		<Button
			variants={['ghost', 'icon']}
			aria-label="Close message"
			onclick={() => (isMessageVisible = false)}
		>
			<X class="size-5" aria-hidden="true" />
		</Button>
	</Div>
	<P class="mt-3 text-sm text-gray-700 dark:text-gray-200">
		Describe your project, then add your contact details or open a draft in your email app.
	</P>
	<Label for="project-message" class="mt-6 mb-2 block text-sm">Your message</Label>
	<Textarea
		id="project-message"
		maxlength={1500}
		rows={5}
		class="w-full"
		bind:value={message}
		placeholder="What are you printing?"
	/>
	<Div class="mt-5 flex flex-wrap items-center gap-4">
		<Button onclick={() => goto('/contact#contact-inquiry', { state: { inquiryDraft: message } })}>
			Continue to contact<ArrowRight class="size-4" aria-hidden="true" />
		</Button>
		<A
			variants={['accent']}
			class="text-sm"
			href={'mailto:' +
				contactDetails.email +
				'?subject=Printing%20inquiry&body=' +
				encodeURIComponent(message)}
		>
			Open email
		</A>
	</Div>
</Dialog>
