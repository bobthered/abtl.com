<script lang="ts">
	// Imports
	import {
		A,
		ActionLabel,
		Container,
		Div,
		FlipPreview,
		H2,
		Input,
		Label,
		MarketLayout,
		P,
		PosterType,
		ProductStudy,
		Section
	} from '#lib/components';
	import nursery from '#lib/assets/tags/photos/green-light.webp';
	import { onMount } from 'svelte';

	// consts
	const controlId = $props.id();

	// $state
	let company = $state('Your Tree Farm');
	let isReady = $state(false);
	let isStandardBack = $state(false);
	let isTreeBack = $state(false);
	let number = $state('T-1048');
	let treeName = $state('Fraser Fir');

	// $effects
	onMount(() => {
		isReady = true;
	});
</script>

{#snippet extra()}<P class="mt-4">
		<A variants={['accent']} href="/markets/agriculture">Explore seed, harvest and pallet tags</A>
	</P>
{/snippet}

<Div data-tree-tags-ready={isReady}>
	<MarketLayout
		chapters={[
			['tree-standard', 'Standard tree tags'],
			['tree-die-cut', 'Custom die cuts']
		]}
		image={nursery}
		market="Tree Tags"
		title="Tree tags for farms &amp; nurseries"
		description="Help shoppers spot a Fraser fir in a row of evergreens. Try your farm name and a tree number on a classic tag or a custom silhouette. Ask about Polyart and Tyvek for outdoor use."
		actionTitle="Order your tree tags."
		actionText="What should a shopper see from the aisle? Send your longest variety name, a sample price or number, and a photo of the branch or trunk. Include the season and how long the tag will stay outdoors."
		actionLabel="Plan your tree tags"
		{extra}
	>
		<Section
			id="tree-standard"
			variants={['surfaceAlternate']}
			aria-labelledby="tree-standard-heading"
		>
			<Container class="py-16 lg:py-24">
				<H2 id="tree-standard-heading" variants={['section']} class="mb-10 text-left">
					<PosterType ink="blue" text="Standard tree tags" />
				</H2>
				<Div class="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
					<ProductStudy
						src="/images/studies/pine.webp"
						alt="Orange inventory tag on an evergreen"
						class="lg:sticky lg:top-24"
					>
						<FlipPreview bind:isBack={isStandardBack}>
							{#snippet details(isReverseVisible: boolean)}{#if isReverseVisible}{number} &middot; Planting
									date / Row / Lot{:else}{company} &middot; {treeName} &middot; {number}{/if}{/snippet}
						</FlipPreview>
					</ProductStudy>
					<Div class="py-2 lg:pl-10">
						<P class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
							Our standard tag shape gives your identity and tree details a clear place to live. Try
							your farm name, a tree type, and a record number, then compare the fields on each
							side.
						</P>

						<Div class="mt-8 grid gap-4">
							<Div>
								<Label for={`${controlId}-company`} class="mb-2 block text-sm font-medium">
									Farm or company name
								</Label><Input
									id={`${controlId}-company`}
									bind:value={company}
									maxlength={22}
									class="w-full"
									autocomplete="off"
								/>
							</Div>
							<Div class="grid grid-cols-2 gap-4">
								<Div>
									<Label for={`${controlId}-tree`} class="mb-2 block text-sm font-medium">
										Tree type
									</Label><Input
										id={`${controlId}-tree`}
										bind:value={treeName}
										maxlength={22}
										class="w-full"
										autocomplete="off"
									/>
								</Div><Div>
									<Label for={`${controlId}-number`} class="mb-2 block text-sm font-medium">
										Record number
									</Label><Input
										id={`${controlId}-number`}
										bind:value={number}
										maxlength={12}
										class="w-full"
										autocomplete="off"
									/>
								</Div>
							</Div>
						</Div>
						<P class="mt-6 text-sm text-gray-600 dark:text-gray-300">
							Changing identifiers? Variable data can give each tree tag its own information.
						</P><A href="/capabilities/variable-data" class="mt-4 inline-flex">
							<ActionLabel>Explore variable data</ActionLabel>
						</A>
						<P class="mt-6 text-sm text-gray-500 dark:text-gray-400">
							Live concept preview. Your entries stay in this page and are not submitted or saved.
						</P>
					</Div>
				</Div>
			</Container>
		</Section>
		<Section id="tree-die-cut" variants={['surface']} aria-labelledby="tree-die-cut-heading">
			<Container class="py-16 lg:py-24">
				<H2 id="tree-die-cut-heading" variants={['section']} class="mb-10 text-left">
					<PosterType ink="blue" text="Custom die cuts" />
				</H2>
				<Div class="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
					<Div class="order-last py-2 lg:pl-10">
						<P class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
							Choose a custom die cut with wider clipped corners for your seasonal artwork. Bring
							your own design or work through the silhouette, fastening area, and printed details
							with us.
						</P><P class="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
							Your personalized details carry into this example, too. Explore the front and back to
							see how your identity and tree information can work within the shape.
						</P><P class="mt-6 text-sm text-gray-500 dark:text-gray-400">
							Final shapes, dimensions, and printed details are planned around your product.
						</P>
					</Div>
					<ProductStudy
						src="/images/studies/diecut.webp"
						alt="Red snowflake tag with a reinforced hole on a fir branch"
						class="lg:sticky lg:top-24"
					>
						<FlipPreview bind:isBack={isTreeBack}>
							{#snippet details(isReverseVisible: boolean)}{#if isReverseVisible}{company} &middot; {number}
									&middot; Care instructions{:else}{treeName} &middot; {number}{/if}{/snippet}
						</FlipPreview>
					</ProductStudy>
				</Div>
			</Container>
		</Section>
	</MarketLayout>
</Div>
