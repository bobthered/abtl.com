<script lang="ts">
	// Imports
	import { A, Container, Div, EditorialPhoto, Nav, Section, Span } from '#lib/components';
	import { ArrowDownRight } from '#lib/icons';
	import type { Snippet } from 'svelte';

	// $props()
	let {
		callToAction,
		callToActionAttributes = {},
		chapters,
		children,
		image,
		introduction,
		isStandalone = true
	}: {
		callToAction: Snippet;
		callToActionAttributes?: Record<string, string>;
		chapters: [string, string][];
		children: Snippet;
		image: string;
		introduction: Snippet;
		isStandalone?: boolean;
	} = $props();
</script>

<Div data-content-layout>
	{#if isStandalone}
		<Section variants={['surface']} data-content-title>
			<Container class="grid items-center gap-4 pt-8 pb-12 lg:grid-cols-[1.08fr_1fr] lg:py-16">
				<Div
					data-topic-introduction
					class="py-6 lg:pr-12 [&_h1]:text-5xl [&_h1]:leading-none [&_h1]:tracking-wide sm:[&_h1]:text-6xl xl:[&_h1]:text-7xl [&_p]:max-w-xl"
				>
					{@render introduction()}
					<Nav
						aria-label="On this page"
						class="mt-9 flex flex-wrap items-start gap-x-5 gap-y-2 border-t-2 border-oxide pt-4 dark:border-vermilion"
					>
						{#each chapters as [id, label], index (id)}
							<A
								href={`#${id}`}
								variants={['accent']}
								class="group flex min-h-10 items-center gap-2 text-sm font-medium"
							>
								<Span
									aria-hidden="true"
									class="font-slab text-xs font-extrabold text-oxide dark:text-tag-salmon"
								>
									0{index + 1}
								</Span>{label}<ArrowDownRight
									class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5"
									aria-hidden="true"
								/>
							</A>
						{/each}
					</Nav>
				</Div><EditorialPhoto
					src={image}
					alt=""
					class="aspect-5/4 w-full shadow-[-5px_5px_var(--color-oxide)] sm:aspect-[1.85] lg:aspect-square dark:shadow-[-5px_5px_var(--color-vermilion)]"
					imageClass="object-[50%_15%]"
				/>
			</Container>
		</Section>
	{:else}
		<Div class="py-14" data-topic-introduction>
			{@render introduction()}
		</Div>
	{/if}
	<Div data-content-body>{@render children()}</Div>
	<Section
		{...callToActionAttributes}
		variants={isStandalone ? ['sampleInvitation'] : ['dialogSection', 'sampleInvitation']}
		class={isStandalone ? '' : '-mx-6 sm:-mx-8 lg:-mx-16'}
		data-content-cta
	>
		<Container
			class="grid items-center gap-4 text-left md:grid-cols-2 [&_a]:mt-4 [&_a]:w-fit md:[&_a]:col-start-2 [&_button]:w-fit md:[&_button]:col-start-2 [&_h2]:text-4xl [&_h2]:font-normal md:[&_h2]:row-span-2 md:[&_h2]:pr-12 [&_p]:mb-0"
		>
			{@render callToAction()}
		</Container>
	</Section>
</Div>
