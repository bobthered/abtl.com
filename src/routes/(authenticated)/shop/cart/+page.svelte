<script lang="ts">
	// Imports
	import { A, ActionLabel, Container, H1, Main, P, Section } from '#lib/components';
	import { ShoppingCart } from '#lib/icons';
</script>

<svelte:head>
	<title>Your Cart | Allen-Bailey</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>
<Main id="main-content" tabindex={-1}>
	<Section variants={['surface']}>
		<Container class="flex min-h-[68svh] flex-col items-center justify-center py-20 text-center">
			<ShoppingCart class="size-12 text-primary-500" aria-hidden="true" />
			<H1 class="mt-6 text-5xl">Your cart is empty.</H1><P
				class="mt-4 max-w-xl text-gray-600 dark:text-gray-300"
			>
				Find a previous product to review your next order. Demo reorder reviews do not add items to
				a cart yet.
			</P>
			<A href="/shop" variants={['button.base']} class="mt-8">
				<ActionLabel>Find products to reorder</ActionLabel>
			</A>
		</Container>
	</Section>
</Main>
