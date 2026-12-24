<script lang="ts">
	// Imports
	import {
		A,
		ActionLabel,
		Button,
		Container,
		Div,
		EditorialPhoto,
		Form,
		H1,
		H2,
		Input,
		Label,
		Main,
		P,
		PosterType,
		Section,
		Select
	} from '#lib/components';
	import { betaMarkets } from './_lib/invitations';
	import { contactDetails } from '#lib/data/contact.js';
	import { onMount } from 'svelte';
	import type { PageProps } from './$types';
	import { requestInvitation } from './invitation.remote';
	import { signIn } from './sign-in.remote';

	// $props()
	let { data }: PageProps = $props();

	// $state
	let isReady = $state(false);

	// $effects
	onMount(() => {
		isReady = true;
	});
</script>

<svelte:head>
	<title>Beta Shop Sign In | Allen-Bailey</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>
<Main id="main-content" tabindex={-1} data-sign-in-ready={isReady}>
	<Section variants={['surface']}>
		<Container class="grid items-center gap-4 py-12 md:grid-cols-2 lg:py-20">
			<Div class="mx-auto w-full max-w-md">
				<H1 class="text-5xl"><PosterType ink="red" text="Shop sign in" /></H1>
				<P class="my-6 text-gray-600 dark:text-gray-300">
					Shop access is by invitation. Use the work email associated with your invitation. <A
						variants={['accent']}
						href="#request-beta"
					>
						Request a beta invitation
					</A>
				</P>{#if data.isDemoEnabled}{#each signIn.fields.allIssues() ?? [] as issue, index (index)}<P
							role="alert"
							class="mt-4 text-red-600 dark:text-red-300"
						>
							{issue.message}
						</P>{/each}
					<Form {...signIn} aria-label="Shop sign in" class="mt-6 grid gap-4">
						<Div>
							<Label for="shop-email">Work email</Label><Input
								id="shop-email"
								{...signIn.fields.email.as('email')}
								autocomplete="username"
								required
								maxlength={254}
								class="mt-2 w-full"
							/>
						</Div>
						<Div>
							<Label for="shop-password">Password</Label><Input
								id="shop-password"
								{...signIn.fields._password.as('password')}
								autocomplete="current-password"
								required
								maxlength={128}
								class="mt-2 w-full"
							/>
						</Div>
						<Button type="submit" disabled={!data.isDemoEnabled || signIn.pending > 0}>
							Sign in
						</Button>
					</Form>
					{#if data.demoCredentials}
						<Div
							class="mt-6 rounded-sm bg-gray-50 p-4 inset-ring-1 inset-ring-gray-200 dark:bg-gray-950 dark:inset-ring-gray-800"
						>
							<P class="text-sm font-medium">Temporary demo access</P>
							<P class="mt-2 text-sm break-all">Email: {data.demoCredentials.email}</P>
							<P class="mt-1 text-sm">Password: {data.demoCredentials.password}</P>
							<P class="mt-2 text-sm text-gray-600 dark:text-gray-300">
								Development preview only. No real orders or customer information.
							</P>
						</Div>
					{/if}{:else}<P class="mb-6 text-lg">
						Online sign-in is currently closed. For a repeat order, include your previous order
						number and any changes in your request.
					</P><A href="/contact#contact-inquiry" variants={['button.base']}>
						Ask about a reorder
					</A>{/if}
				<A href="/contact" class="mt-6 block">Need help accessing your account?</A>
				<P class="mt-4 text-sm text-gray-500 dark:text-gray-400">
					Already working with Allen-Bailey? Your existing ordering process is still available.
				</P>
			</Div>
			<EditorialPhoto src="/images/studies/storage.webp" class="aspect-5/4 w-full" alt="" />
		</Container>
	</Section>
	<Section
		id="request-beta"
		class="scroll-mt-24"
		variants={['surfaceAlternate']}
		aria-labelledby="request-beta-heading"
	>
		<Container class="py-16 lg:py-24">
			<Div class="mx-auto max-w-md">
				<H2 id="request-beta-heading" class="text-4xl">
					<PosterType ink="blue" text="Request access to the beta." />
				</H2>
				<P class="my-6 text-gray-600 dark:text-gray-300">
					We're starting with <A href="/markets/fire-suppression" variants={['accent']}>
						fire suppression
					</A>. If you order for another market, tell us which products you reorder and how you
					identify them. We'll review your request before granting access.
				</P>{#if requestInvitation.result?.isSent}<P role="status">
						Your request has been sent to our team. We'll review it and contact you about the beta.
					</P>{/if}
				{#each requestInvitation.fields.allIssues() ?? [] as issue, index (index)}<P
						role="alert"
						class="mb-4 text-red-600 dark:text-red-300"
					>
						{issue.message}
					</P>{/each}
				<Form {...requestInvitation} aria-label="Request beta invitation" class="grid gap-4">
					<Div>
						<Label for="beta-name">Your name</Label><Input
							id="beta-name"
							{...requestInvitation.fields.name.as('text')}
							autocomplete="name"
							required
							maxlength={120}
							class="mt-2 w-full"
						/>
					</Div>
					<Div>
						<Label for="beta-company">Company</Label><Input
							id="beta-company"
							{...requestInvitation.fields.company.as('text')}
							autocomplete="organization"
							required
							maxlength={160}
							class="mt-2 w-full"
						/>
					</Div>
					<Div>
						<Label for="beta-email">Business email</Label><Input
							id="beta-email"
							{...requestInvitation.fields.email.as('email')}
							autocomplete="email"
							required
							maxlength={254}
							class="mt-2 w-full"
						/>
					</Div>
					<Div>
						<Label for="beta-market">Market of interest</Label><Select
							id="beta-market"
							{...requestInvitation.fields.market.as('select')}
							options={[{ label: 'Choose a market', value: '' }, ...betaMarkets]}
							required
							class="mt-2 w-full"
						/>
					</Div>
					<Div class="hidden" aria-hidden="true">
						<Label for="beta-website">Leave this field empty</Label><Input
							id="beta-website"
							{...requestInvitation.fields.website.as('text')}
							tabindex={-1}
							autocomplete="off"
						/>
					</Div>
					<Button
						type="submit"
						disabled={!data.isInvitationDeliveryConfigured || requestInvitation.pending > 0}
					>
						Request invitation
					</Button>
				</Form>
				{#if !data.isInvitationDeliveryConfigured}<P
						class="mt-4 text-sm text-gray-600 dark:text-gray-300"
					>
						Online requests are currently unavailable. Email our team to request an invitation.
					</P>{/if}
				<A
					href={`mailto:${contactDetails.email}?subject=Shop%20beta%20invitation%20request`}
					variants={['button.base', 'button.variant.neutral-outline']}
					class="mt-4"
				>
					<ActionLabel>Email our team</ActionLabel>
				</A>
			</Div>
		</Container>
	</Section>
</Main>
