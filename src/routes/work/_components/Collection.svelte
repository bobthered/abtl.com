<script lang="ts">
	// Imports
	import {
		A,
		BentoItem,
		BentoMedia,
		Container,
		Div,
		EditorialPhoto,
		H2,
		H3,
		P,
		Section
	} from '#lib/components';
	import { ArrowRight, ArrowUpRight } from '#lib/icons';
	import { twMerge } from 'tailwind-merge';

	// consts
	const cards = [
		{
			name: 'Hang tags',
			href: '/products/tags',
			copy: 'Choose a shape, stock and attachment to suit the product.',
			span: 'md:col-span-7',
			photo: 'tags'
		},
		{
			name: 'Labels',
			href: '/products/labels',
			copy: 'Design for the surface, from glass bottles to shipping cartons.',
			span: 'md:col-span-5',
			photo: 'labels'
		},
		{
			name: 'Manifold tags',
			href: '/products/manifold-tags',
			copy: 'Keep matching records with the item and the customer.',
			span: 'md:col-span-5',
			photo: 'claim'
		},
		{
			name: 'Stock colors',
			href: '/resources/stock-colors',
			copy: 'Compare 21 paper colors and request physical samples.',
			span: 'md:col-span-7',
			photo: 'colors'
		}
	];
</script>

<Section id="collection" variants={['surface']} aria-label="Product collection">
	<Container class="py-20 lg:py-28">
		<P variants={['eyebrow']}>Products</P>
		<Div class="mb-12 flex flex-wrap items-end justify-between gap-4">
			<H2 variants={['section']} class="max-w-2xl">Start with the product.</H2>
			<A
				href="/products"
				variants={['accent']}
				class="group inline-flex min-h-11 items-center gap-2 text-sm"
			>
				All products<ArrowRight
					class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
					aria-hidden="true"
				/>
			</A>
		</Div>
		<Div class="grid gap-4 md:grid-cols-12">
			{#each cards as card (card.href)}
				<BentoItem
					href={card.href}
					isExpandVisible={false}
					class={twMerge('group group/photo gap-0', card.span)}
				>
					<BentoMedia class="h-56 w-full md:h-64 lg:h-80">
						<EditorialPhoto
							isInteractive
							class="size-full"
							imageClass={card.photo === 'tags' || card.photo === 'claim' ? 'object-[50%_12%]' : ''}
							loading="lazy"
							src={'/images/products/' + card.photo + '.webp'}
							alt=""
						/>
					</BentoMedia>
					<Div class="w-full px-6 py-7 md:px-8">
						<H3
							class="flex items-center justify-between gap-4 text-2xl text-gray-950 dark:text-white"
						>
							{card.name}<ArrowUpRight
								aria-hidden="true"
								class="size-5 text-primary-600 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 dark:text-primary-300"
							/>
						</H3>
						<P class="mt-2 max-w-md font-normal text-gray-600 dark:text-gray-300">{card.copy}</P>
					</Div>
				</BentoItem>
			{/each}
		</Div>
	</Container>
</Section>
