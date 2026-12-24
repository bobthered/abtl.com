<script lang="ts">
	// Imports
	import {
		A,
		Details,
		Div,
		EditorialPhoto,
		H2,
		H3,
		P,
		PosterType,
		Span,
		Summary
	} from '#lib/components';
	import { ArrowRight, Plus } from '#lib/icons';
	import { twMerge } from 'tailwind-merge';

	// Types
	type Story = [string, string, string, string, string];

	// consts
	const name = $props.id();

	// $props()
	let { heading, stories }: { heading: string; stories: Story[] } = $props();

	// $state
	let current = $state(0);
</script>

<Div class="grid items-center gap-4 lg:grid-cols-[1fr_1.12fr]">
	<Div class="lg:pr-12 xl:pr-20">
		<H2 variants={['section']} class="mb-9"><PosterType ink="blue" text={heading} /></H2>
		<Div data-scroll-reveal>
			{#each stories as [title, copy, href, link, image], index (title)}
				<Details
					{name}
					open={index === 0}
					ontoggle={(event) => {
						if (event.currentTarget.open) current = index;
					}}
					class="group border-t border-gray-200 dark:border-gray-700"
				>
					<Summary
						class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-primary-500 [&::-webkit-details-marker]:hidden"
					>
						<H3
							class="flex items-baseline gap-4 text-xl tracking-tight group-open:text-primary-600 group-hover:text-primary-600 sm:text-2xl dark:group-open:text-primary-300 dark:group-hover:text-primary-300"
						>
							<Span
								class="font-mono text-xs font-normal tracking-normal text-gray-500 dark:text-gray-400"
							>
								0{index + 1}
							</Span>{title}
						</H3>
						<Plus
							class="size-5 shrink-0 group-open:rotate-45 motion-safe:transition-transform motion-safe:duration-300"
							aria-hidden="true"
						/>
					</Summary>
					<Div class="pb-8 sm:pl-8">
						<P class="max-w-lg leading-relaxed text-gray-600 dark:text-gray-300">{copy}</P>
						<A
							{href}
							variants={['accent']}
							class="group/link mt-5 inline-flex items-center gap-2 text-sm"
						>
							{link}<ArrowRight
								class="size-4 motion-safe:transition-transform motion-safe:group-hover/link:translate-x-1"
								aria-hidden="true"
							/>
						</A>
						<EditorialPhoto
							src={image}
							alt=""
							loading="lazy"
							class="mt-6 aspect-5/3 w-full lg:hidden"
							imageClass="object-[50%_15%]"
						/>
					</Div>
				</Details>
			{/each}
		</Div>
	</Div>
	<Div
		class="relative hidden aspect-[1.08] overflow-hidden rounded-sm bg-gray-100 lg:block dark:bg-gray-800"
		data-scroll-reveal
	>
		{#each stories as story, index (story[0])}
			<EditorialPhoto
				src={story[4]}
				alt=""
				loading="lazy"
				imageClass="object-[50%_15%]"
				class={twMerge(
					'absolute inset-0 size-full motion-safe:transition-opacity motion-safe:duration-500',
					index === current ? 'opacity-100' : 'pointer-events-none opacity-0'
				)}
			/>
		{/each}
	</Div>
</Div>
