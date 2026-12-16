<script lang="ts">
	// Imports
	import {
		A,
		Button,
		Container,
		Dialog,
		Div,
		H2,
		H3,
		Img,
		Label,
		Main,
		P,
		Section,
		Span,
		Textarea
	} from '#lib/components';
	import { ArrowLeft, ArrowRight, Mail, X } from '#lib/icons';
	import { contactDetails } from '#lib/data/contact.js';
	import { goto } from '$app/navigation';
	import PressShowcase from './_components/PressShowcase.svelte';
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
		'border-b border-gray-300 pb-7 text-lg font-medium tracking-tight text-primary-700 dark:border-gray-700 dark:text-primary-300';
	const intro =
		'mt-9 max-w-2xl text-xl leading-snug tracking-tight text-gray-900 md:text-2xl dark:text-gray-100';
	const markets = [
		[
			'Beverage',
			'can',
			'/markets/beverage',
			'From a cold can to a wine bottle, match the label to the surface, the filling line and the time it spends on ice.'
		],
		[
			'Merchandise',
			'sweater',
			'/markets/merchandise-tags',
			'Put a size, price and barcode where shoppers can find them. Compare stock colors and choose a tie that suits the fabric.'
		],
		[
			'Hospitality',
			'case',
			'/markets/hospitality',
			'Pair a luggage tag with a matching claim check, mark a valet key or let a guest request a quiet morning.'
		],
		[
			'Industrial',
			'bin',
			'/markets/industrial-manufacturing',
			'Follow a part from the shop floor to the shipping dock. Plan the writing area, numbering and attachment together.'
		],
		[
			'Healthcare',
			'health',
			'/markets/healthcare',
			'Identify equipment, supplies and storage locations. Reserve a clear space for the code your team scans.'
		],
		[
			'Fire suppression',
			'fire',
			'/markets/fire-suppression',
			'Keep inspection dates and service records with the equipment. Explore write-on tags, collars and adhesive records.'
		],
		[
			'Shellfish',
			'oysters',
			'/markets/shellfish',
			'Keep harvest details with each shipment. Compare single tags, pinfed forms and sheets for laser printing.'
		],
		[
			'Tree farms',
			'tree',
			'/markets/tree-tags',
			'Mark varieties, prices and inventory in the field. Compare stock options and see how a tie fits around the branch.'
		],
		[
			'Designers',
			'colors',
			'/resources/artwork',
			'Plan bleeds, choose colors and leave room for the hole and patch. Check your artwork before sending the file.'
		]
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
	<PressShowcase />
	<Section id="products" variants={['surfaceAlternate']}>
		<Container class="pt-16 pb-20 lg:py-32">
			<H2 class={headline}>Our products</H2>
			<P class={intro}>
				A bottle on ice. A coat on the rack. A part on the line. What you print matters, and so does
				how it stays with your product.
			</P>
			<Div class="mt-16 space-y-16 md:mt-24 md:space-y-20">
				{#each products as [title, image, href, description], index (href)}
					<Div class="grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-[auto_1fr]">
						<Div class={twMerge('mb-5', index % 2 === 1 && 'md:col-start-2 md:pl-12')}>
							<Span class="font-mono text-base font-medium text-primary-700 dark:text-primary-300">
								0{index + 1}
							</Span>
							<H3
								class="mt-2 text-4xl leading-tight font-medium tracking-tight text-gray-950 lg:text-6xl dark:text-white"
							>
								{title}
							</H3>
						</Div>
						<A
							{href}
							variants={['ghost']}
							aria-label={'Explore ' + title}
							class={twMerge(
								'group relative grid aspect-square w-full place-items-center overflow-hidden rounded-sm bg-slate-100 md:row-span-2 md:row-start-1 dark:bg-gray-800',
								index % 2 === 1 ? 'md:col-start-1' : 'md:col-start-2'
							)}
						>
							<Img
								alt=""
								width={640}
								height={640}
								loading="lazy"
								src={'/images/landing/' + image + '.webp'}
								class="size-3/4 object-contain drop-shadow-xl motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:-translate-y-2 motion-safe:group-focus-visible:-translate-y-2"
							/>
						</A>
						<Div
							class={twMerge(
								'mt-5 flex max-w-md flex-col items-start self-end',
								index % 2 === 1 && 'md:col-start-2 md:pl-12'
							)}
						>
							<P class="text-lg leading-snug text-gray-900 md:text-xl dark:text-gray-100">
								{description}
							</P>
							<A
								{href}
								aria-label={'Learn more about ' + title}
								variants={['button.base', 'button.variant.aqua']}
								class="mt-7"
							>
								Learn more
							</A>
						</Div>
					</Div>
				{/each}
			</Div>
		</Container>
	</Section>
	<Section variants={['surface']} class="bg-white dark:bg-gray-900">
		<Container class="pb-16 lg:pb-32">
			<Div
				class="grid gap-4 border-y border-gray-300 py-12 md:grid-cols-[2.4fr_1fr] lg:py-24 dark:border-gray-700"
			>
				<P
					class="max-w-4xl text-3xl leading-tight font-light tracking-tight text-cyan-950 md:pr-10 lg:text-5xl xl:text-[3.375rem] dark:text-cyan-100"
				>
					&ldquo;Our guests hand us a suitcase and get a little slip of paper. At the end of a long
					trip, those two numbers need to match at a glance.&rdquo;
				</P>
				<Div
					class="mt-6 border-t border-gray-300 pt-6 md:mt-0 md:border-t-0 md:border-l md:pt-4 md:pl-10 dark:border-gray-700"
				>
					<P class="text-lg font-semibold text-gray-950 dark:text-white">Port &amp; Co.</P>
					<P class="text-base text-gray-700 dark:text-gray-300">Illustrative hotel brief</P>
					<A
						href="/work"
						variants={['ghost']}
						class="group mt-5 inline-flex min-h-11 items-center gap-3 text-lg text-gray-950 hover:underline dark:text-white dark:hover:text-cyan-200"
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
	<Section variants={['surfaceAlternate']} class="bg-gray-50 dark:bg-gray-950" id="markets">
		<Container class="py-16 lg:pb-32">
			<H2 class={headline}>Our markets</H2>
			<P class={intro}>
				Where will your tag or label go? Explore how different industries choose materials, attach
				tags and keep information legible through everyday use.
			</P>
			<Div class="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
				{#each markets as [title, image, href, description], index (title)}
					<A
						{href}
						variants={['ghost']}
						class={twMerge(
							'group @container relative block overflow-hidden rounded-sm bg-slate-200 text-gray-950 focus-visible:outline-offset-4 dark:bg-gray-800 dark:text-white',
							index >= 3 && !isExpanded && 'hidden sm:block [@media(scripting:none)]:block'
						)}
					>
						<Div class="mb-22 grid aspect-square place-items-center">
							<Img
								alt=""
								loading="lazy"
								src={'/images/landing/' + image + '.webp'}
								class="size-3/5 object-contain drop-shadow-lg group-hover:-translate-y-1/4 group-hover:scale-80 group-focus-visible:-translate-y-1/4 group-focus-visible:scale-80 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out @max-xs:group-hover:-translate-y-1/3 @max-xs:group-hover:scale-65 @max-xs:group-focus-visible:-translate-y-1/3 @max-xs:group-focus-visible:scale-65"
								width={420}
								height={420}
							/>
						</Div>
						<Div
							class="absolute inset-x-0 bottom-0 bg-white text-gray-950 group-hover:bg-cyan-950 group-hover:text-white group-focus-visible:bg-cyan-950 group-focus-visible:text-white motion-safe:transition-colors motion-safe:duration-300 dark:bg-gray-900 dark:text-white dark:group-hover:bg-cyan-950 dark:group-focus-visible:bg-cyan-950"
						>
							<H3
								class="flex min-h-22 items-center justify-between gap-4 px-5 text-2xl font-normal tracking-tight text-inherit dark:text-inherit"
							>
								{title}
								<ArrowRight
									class="size-7 shrink-0 text-primary-700 group-hover:text-primary-300 group-focus-visible:text-primary-300 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1 dark:text-primary-300"
									strokeWidth={1.25}
									aria-hidden="true"
								/>
							</H3>
							<Div
								class="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] motion-safe:transition-[grid-template-rows] motion-safe:duration-500 motion-safe:ease-out"
							>
								<Div class="min-h-0 overflow-hidden">
									<Span
										class="block px-5 pb-6 text-base leading-snug text-pretty opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:group-hover:delay-100 motion-safe:group-focus-visible:delay-100 xl:text-lg @max-xs:pb-5 @max-xs:text-sm"
									>
										{description}
									</Span>
								</Div>
							</Div>
						</Div>
					</A>
				{/each}
			</Div>
			<Button
				variants={['aqua']}
				aria-expanded={isExpanded}
				class="mt-10 sm:hidden [@media(scripting:none)]:hidden"
				onclick={() => (isExpanded = !isExpanded)}
			>
				{isExpanded ? 'Show fewer markets' : 'Load more'}
			</Button>
		</Container>
	</Section>
	<Section
		variants={['surface']}
		class="relative isolate flex min-h-[max(36rem,85svh)] items-end overflow-hidden"
	>
		<Img
			src="/images/landing/proof.webp"
			alt="A printer checking a sheet of wine labels"
			loading="lazy"
			class="absolute inset-0 -z-20 size-full object-cover object-[62%_center]"
			width={1774}
			height={887}
		/>
		<Div
			aria-hidden="true"
			class="absolute inset-0 -z-10 bg-linear-to-tr from-black/85 via-black/30 to-transparent"
		/>
		<Container class="w-full py-16 lg:py-24">
			<H2
				class="max-w-xl text-4xl leading-tight font-normal tracking-tight text-balance text-white lg:text-6xl dark:text-white"
			>
				From a nursery in 1911 to our print floor today.
			</H2>
			<A href="/about" variants={['button.base', 'button.variant.aqua']} class="mt-9">About us</A>
		</Container>
	</Section>
	{#if articles.length}
		<Section
			variants={['surfaceAlternate']}
			aria-roledescription="carousel"
			aria-label="Related articles"
			class="overflow-hidden bg-white dark:bg-gray-900"
		>
			<Container class="py-16 lg:py-24">
				<H2 class={headline}>Related articles</H2>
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
									'group block w-full shrink-0 rounded-sm focus-visible:-outline-offset-2 md:w-[47%]',
									i === articles.length ? 'hidden md:block' : 'snap-start'
								)}
							>
								<Img
									src={articlePhotos[post.id]
										? '/images/' + articlePhotos[post.id] + '.webp'
										: post.image}
									alt=""
									loading="lazy"
									class="aspect-3/2 w-full rounded-sm object-cover"
								/>
								<H3
									class="mt-6 text-xl leading-tight font-medium tracking-tight text-gray-950 group-hover:underline md:text-2xl dark:text-white"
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
	<Section variants={['surface']} class="bg-cyan-950 dark:bg-gray-800">
		<Container
			class="flex flex-col items-start justify-between gap-4 pt-16 pb-28 md:flex-row lg:pb-40"
		>
			<H2
				class="max-w-xl text-4xl leading-tight font-normal tracking-tight text-white lg:text-6xl dark:text-white"
			>
				What are you printing?<Span class="block text-cyan-200">Let's talk.</Span>
			</H2>
			<A
				href="/contact"
				variants={['button.base', 'button.variant.neutral-outline']}
				class="mt-5 text-white inset-ring-white/70 hover:bg-white hover:text-cyan-950 focus:bg-white focus:text-cyan-950 md:mt-0 dark:text-white dark:inset-ring-white/60 dark:hover:bg-white dark:hover:text-gray-950 dark:focus:bg-white dark:focus:text-gray-950"
			>
				Contact us
			</A>
		</Container>
	</Section>
	<A
		data-scroll-reveal="off"
		href="/contact#contact-inquiry"
		variants={['button.base', 'button.variant.ocean']}
		aria-label="Leave us a message"
		aria-haspopup="dialog"
		onclick={(event) => {
			if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
			event.preventDefault();
			isMessageVisible = true;
		}}
		class="fixed right-4 bottom-4 z-10 px-3 py-2 shadow-lg inset-ring-1 inset-ring-white/25"
	>
		<Mail class="size-5" aria-hidden="true" /><Span class="hidden sm:inline">
			Leave us a message
		</Span>
	</A>
</Main>
<Dialog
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
		<Button
			variants={['ocean']}
			onclick={() => goto('/contact#contact-inquiry', { state: { inquiryDraft: message } })}
		>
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
