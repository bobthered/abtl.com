<script lang="ts">
	// Imports
	import {
		BentoItem,
		BentoPreview,
		Button,
		Card,
		Container,
		Dialog,
		Div,
		H2,
		P,
		PosterType,
		Section
	} from '#lib/components';
	import BentoTopicContent from '../../capabilities/[topic]/_components/BentoTopicContent.svelte';
	import { cubicIn, cubicOut } from 'svelte/easing';
	import { dismissOutside } from '#lib/attachments';
	import { fade, fly } from 'svelte/transition';
	import { onMount, tick, untrack } from 'svelte';
	import { type Topic, topicHref, topics } from '#lib/data/topics.js';
	import { X } from '#lib/icons';

	// consts
	// Widths belong to positions, so every topic can occupy every slot.
	const slotClasses = [
		'sm:col-span-2 lg:col-span-4',
		'lg:col-span-2',
		'lg:col-span-2',
		'lg:col-span-2',
		'lg:col-span-2',
		'sm:col-span-2 lg:col-span-6'
	];

	// helpers
	const closeDialog = () => {
		isDialogVisible = false;
	};
	const initializeMotion = () => {
		isReady = true;
		const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
		const updatePreference = () => {
			isReducedMotion = preference.matches;
		};
		const updateViewport = () => {
			viewportHeight = window.innerHeight;
		};
		updatePreference();
		updateViewport();
		preference.addEventListener('change', updatePreference);
		window.addEventListener('resize', updateViewport);
		return () => {
			preference.removeEventListener('change', updatePreference);
			window.removeEventListener('resize', updateViewport);
		};
	};
	const openDialog = (event: MouseEvent, topic: Topic) => {
		if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
			return;
		event.preventDefault();
		if (onNavigate) onNavigate(topic);
		else void revealDialog(topic);
	};
	const revealDialog = async (topic: Topic) => {
		isCardVisible = false;
		selectedTopic = topic;
		isDialogVisible = true;
		// Mount the overlay first so Card's local visibility transition runs on every opening.
		await tick();
		isCardVisible = true;
		await tick();
		// Focusing a translated card must not scroll the overlay to its animated position.
		dialogElement
			?.querySelector<HTMLButtonElement>('[data-bento-close]')
			?.focus({ preventScroll: true });
	};
	onMount(initializeMotion);

	// $props()
	let {
		onNavigate,
		orderedTopics = topics.slice(0, 6),
		topicId
	}: {
		onNavigate?: (topic: Topic | null) => void;
		orderedTopics?: Topic[];
		topicId?: string | null;
	} = $props();

	// $state
	let dialogElement = $state<HTMLDialogElement | null>(null);
	let isCardVisible = $state(false);
	let isDialogVisible = $state(false);
	let isReady = $state(false);
	let isReducedMotion = $state(true);
	let selectedTopic = $state<Topic | null>(null);
	let viewportHeight = $state(800);

	// $effects
	$effect(() => {
		const routedTopicId = topicId;
		if (routedTopicId === undefined) return;
		untrack(() => {
			const topic = topics.find((item) => item.id === routedTopicId);
			if (topic) void revealDialog(topic);
			else isDialogVisible = false;
		});
	});
	$effect(() => {
		// Sveltewind also changes visibility on native Escape/cancel events.
		// Synchronize every dismissal with the shallow route in one place.
		if (topicId && selectedTopic && !isDialogVisible) untrack(() => onNavigate?.(null));
	});
	$effect(() => {
		// Keep the page locked through the exit transition, until Dialog removes its element.
		if (!dialogElement) return;
		const root = document.documentElement;
		const isAlreadyLocked = root.classList.contains('overflow-hidden');
		root.classList.add('overflow-hidden');
		return () => {
			if (!isAlreadyLocked) root.classList.remove('overflow-hidden');
		};
	});
</script>

<Section
	id="possibilities"
	variants={['surface']}
	aria-label="Tag and label options"
	data-bento-section
	data-bento-ready={isReady}
>
	<Container variants={['section']}>
		<P variants={['eyebrow']}>Our capabilities</P>
		<H2 variants={['section']}><PosterType ink="blue" text="From paper to finished print." /></H2>
		<Div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
			{#each orderedTopics.slice(0, 6) as topic, index (topic.id)}
				<BentoItem
					class={slotClasses[index % slotClasses.length]}
					description={topic.description}
					isResponsivePreview={['attachments', 'data', 'process', 'weather'].includes(
						topic.preview
					)}
					title={topic.title}
					aria-label={`Explore ${topic.title}`}
					aria-haspopup="dialog"
					data-bento-topic={topic.id}
					href={topicHref(topic)}
					onclick={(event) => openDialog(event, topic)}
				>
					<BentoPreview kind={topic.preview} />
				</BentoItem>
			{/each}
		</Div>
	</Container>
</Section>

<Dialog
	{@attach dismissOutside({ contentSelector: '[data-bento-card]', onDismiss: closeDialog })}
	bind:element={dialogElement}
	bind:isVisible={isDialogVisible}
	variants={['bento']}
	inTransition={[fade, { duration: isReducedMotion ? 0 : 200 }]}
	outTransition={[fade, { duration: isReducedMotion ? 0 : 250 }]}
	aria-labelledby="bento-dialog-heading"
	aria-describedby="bento-dialog-description"
	data-bento-dialog
>
	{#if selectedTopic}
		<Container class="py-8 sm:py-16">
			<Card
				isVisible={isCardVisible}
				class="px-6 py-0 sm:px-8 lg:px-16"
				data-bento-card
				inTransition={[
					fly,
					{ y: viewportHeight, duration: isReducedMotion ? 0 : 500, easing: cubicOut }
				]}
				outTransition={[
					fly,
					{ y: viewportHeight, duration: isReducedMotion ? 0 : 250, easing: cubicIn }
				]}
			>
				<Div variants={['dialogClose']}>
					<Button
						type="button"
						variants={['neutral-outline', 'icon']}
						aria-label="Close topic"
						onclick={closeDialog}
						data-scroll-reveal="off"
						data-bento-close
					>
						<X class="size-5" aria-hidden="true" />
					</Button>
				</Div>
				<BentoTopicContent topic={selectedTopic} />
			</Card>
		</Container>
	{/if}
</Dialog>
