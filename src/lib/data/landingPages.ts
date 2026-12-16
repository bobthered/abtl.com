export type LandingPageContent = {
	examples?: [string, string, string];
	eyebrow: string;
	image: string;
	title: string;
	description: string;
	heading: string;
	cards: [string, string, string, string][];
	detailTitle: string;
	detail: string;
	detailHref: string;
	detailLabel: string;
	cta: string;
	ctaText: string;
};

export const landingPages: Record<string, LandingPageContent> = {
	careers: {
		eyebrow: 'Careers',
		image: '/images/products/press.webp',
		title: 'Careers at Allen-Bailey',
		description:
			'See what goes into a finished tag, from choosing stock to running a press in Caledonia, New York.',
		heading: 'Get to know the work.',
		cards: [
			[
				'Manufacturing',
				'Our products bring together materials, printing, and finishing. Explore the capabilities behind the finished piece.',
				'/capabilities',
				'Explore our work'
			],
			[
				'Customer applications',
				'See where a finished piece ends up, from a hotel luggage counter to a tree farm.',
				'/markets',
				'Explore applications'
			],
			[
				'The company',
				'Learn what we make and how production, warehousing, and shipping fit together.',
				'/about',
				'Get to know Allen-Bailey'
			]
		],
		detailTitle: 'Before you apply',
		detail:
			'Tell us about your experience and the kind of role you want. Ask which positions are open and where to send your resume. Please leave personal documents out of the initial inquiry.',
		detailHref: 'mailto:sales@abtl.com?subject=Careers%20inquiry',
		detailLabel: 'Ask about careers',
		cta: 'Visit or call',
		ctaText: 'Find our address and phone number, or send a question to the team.'
	}
};
