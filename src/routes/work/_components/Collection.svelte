<script lang="ts">
	// Imports
	import {
		A,
		BentoItem,
		BentoMedia,
		Circle,
		Container,
		Div,
		G,
		H2,
		H3,
		Img,
		P,
		Path,
		Rect,
		Section,
		Svg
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
	const motion =
		'origin-center [transform-box:fill-box] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out';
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
			{#each cards as card, i (card.href)}
				<BentoItem
					href={card.href}
					isExpandVisible={false}
					class={twMerge('group gap-0', card.span)}
				>
					<BentoMedia class="h-56 w-full md:h-64 lg:h-80">
						<Img
							class={twMerge(
								'absolute inset-0 size-full object-cover',
								(card.photo === 'tags' || card.photo === 'claim') && 'object-[50%_12%]'
							)}
							loading="lazy"
							src={'/images/products/' + card.photo + '.webp'}
							alt=""
						/>
						<Svg
							viewBox="0 0 320 220"
							preserveAspectRatio="xMaxYMax slice"
							aria-hidden="true"
							class="absolute inset-0 size-full text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity motion-safe:duration-500"
						>
							{#if i === 0}
								<G
									class={twMerge(
										motion,
										'-translate-y-3 motion-safe:group-hover:translate-y-0 motion-safe:group-focus-visible:translate-y-0'
									)}
								>
									{#each Array(16).keys() as j (j)}
										<Path
											d={'M-10 ' +
												(135 + j * 5) +
												'Q60 ' +
												(60 + j * 5) +
												' 102 ' +
												(184 + j * 5) +
												' T270 ' +
												(162 + j * 5) +
												'T360 150'}
											stroke="currentColor"
											stroke-width=".6"
											fill="none"
											opacity=".65"
										/>
									{/each}
								</G>
							{:else if i === 1}
								<G
									class={twMerge(
										motion,
										'motion-safe:group-hover:-translate-x-8 motion-safe:group-focus-visible:-translate-x-8'
									)}
								>
									{#each Array(13).keys() as j (j)}
										<Circle
											cx="330"
											cy="200"
											r={40 + 6 * j}
											stroke="currentColor"
											stroke-width=".7"
											fill="none"
										/>
									{/each}
								</G>
							{:else if i === 2}
								<G
									class={twMerge(
										motion,
										'motion-safe:group-hover:translate-x-10 motion-safe:group-focus-visible:translate-x-10'
									)}
								>
									{#each Array(30).keys() as j (j)}
										<Rect
											x={j * 3 - 30}
											y="160"
											width={j % 3 === 1 ? 1 : 2}
											height="46"
											fill="currentColor"
										/>
									{/each}
								</G>
							{:else}
								<G
									class={twMerge(
										motion,
										'motion-safe:group-hover:rotate-12 motion-safe:group-focus-visible:rotate-12'
									)}
								>
									{#each Array(26).keys() as j (j)}
										<Path
											d={'M182 248 L' + j * 13 + ' 65'}
											stroke="currentColor"
											stroke-width=".7"
										/>
									{/each}
								</G>
							{/if}
						</Svg>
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
