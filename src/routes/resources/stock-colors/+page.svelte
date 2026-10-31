<script lang="ts">
	// Imports
	import { Main } from '#lib/components';
	import { findTopic } from '#lib/data/topics.js';
	import BentoTopicContent from '../../capabilities/[topic]/_components/BentoTopicContent.svelte';
	// consts
	const topic = findTopic('stock-colors')!;
</script>

<svelte:head><meta name="description" content={topic.description} /></svelte:head>
<Main id="main-content" tabindex={-1}><BentoTopicContent {topic} isStandalone /></Main>
