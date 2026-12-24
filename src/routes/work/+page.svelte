<script lang="ts">
	// Imports
	import {
		A,
		Container,
		Div,
		EditorialPhoto,
		H2,
		Main,
		P,
		PosterType,
		Section,
		ShippingGlobe
	} from '#lib/components';
	import { ArrowRight } from '#lib/icons';
	import Collection from './_components/Collection.svelte';
	import PrintRegister from './_components/PrintRegister.svelte';
	import Projects from './_components/Projects.svelte';
	import Reach from './_components/Reach.svelte';
	import SiteHero from './_components/SiteHero/SiteHero.svelte';
	import TagStudio from './_components/TagStudio/TagStudio.svelte';
</script>

<svelte:head>
	<meta
		name="description"
		content="Inspect sample projects and explore our interactive print studio. Compare materials, personalize a sample and request a quote."
	/>
</svelte:head>

<Main id="main-content" tabindex={-1}>
	<SiteHero />
	<Collection />
	<Section variants={['surfaceAlternate']} class="group/photo relative isolate overflow-hidden">
		<EditorialPhoto
			src="/images/products/alder.webp"
			alt="Three patched Alder hang tags with gold lettering and embossed pine branches"
			loading="lazy"
			class="absolute inset-0 -z-20 size-full rounded-none"
			imageClass="object-bottom"
		/>
		<Div
			class="absolute inset-0 -z-10 bg-linear-to-b from-black/70 via-black/10 to-transparent"
			aria-hidden="true"
		/>
		<Container
			class="flex min-h-[clamp(25rem,49vw,52rem)] flex-col items-center pt-9 pb-32 text-center md:pt-12 lg:pt-16"
		>
			<H2 variants={['section']} class="text-white lg:text-6xl dark:text-white">
				Details you can feel.
			</H2>
			<A
				href="/capabilities/finishing"
				variants={['ghost']}
				class="group mt-4 inline-flex min-h-11 items-center gap-2 text-base font-medium text-white hover:text-primary-200"
			>
				Explore finishing<ArrowRight
					class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
					aria-hidden="true"
				/>
			</A>
		</Container>
	</Section>
	<Reach />
	<Projects />
	<PrintRegister />
	<TagStudio />
	<Section variants={['surfaceAlternate']}>
		<Container class="grid items-center gap-4 overflow-hidden py-16 md:grid-cols-2 lg:py-20">
			<Div class="max-w-lg">
				<P variants={['eyebrow']}>Warehousing and shipping</P>
				<H2 variants={['section']}>
					<PosterType ink="blue" text="One print run. Multiple destinations." />
				</H2>
				<P class="mt-6 max-w-md text-lg leading-relaxed text-gray-600 dark:text-gray-300">
					Send part of your order to the store, keep a reserve in Caledonia and release the next
					batch when your team needs it.
				</P>
				<Div class="mt-6 flex flex-wrap items-center gap-4">
					{#each [['/capabilities/warehousing', 'Explore warehousing'], ['/capabilities/shipping', 'See where we ship']] as [href, label] (href)}
						<A
							{href}
							variants={['accent']}
							class="group inline-flex min-h-11 items-center gap-2 text-sm"
						>
							{label}<ArrowRight
								aria-hidden="true"
								class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
							/>
						</A>
					{/each}
				</Div>
			</Div>
			<ShippingGlobe class="mx-auto max-w-lg" />
		</Container>
	</Section>
	<Section variants={['surface']}>
		<Container class="grid items-center gap-4 py-16 md:grid-cols-2 lg:py-20">
			<Div>
				<H2 variants={['section']}><PosterType ink="blue" text="Put your design in print." /></H2>
				<P class="mt-5 max-w-md text-lg text-gray-600 dark:text-gray-300">
					Which sample came closest? Tell us what you would keep, what you would change and where
					the finished piece will go. Include the quantity and delivery date if you know them.
				</P>
				<A variants={['button.base']} href="/contact#contact-inquiry" class="mt-8">
					Start a project <ArrowRight class="size-4" aria-hidden="true" />
				</A>
			</Div>
			<EditorialPhoto
				src="/images/campaign/ridge-collection.webp"
				alt="An ivory Ridge hang tag and matching navy roll labels"
				loading="lazy"
				width={1425}
				height={950}
				class="aspect-3/2 w-full"
			/>
		</Container>
	</Section>
</Main>
