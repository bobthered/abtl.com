export type LandingPageContent = {
	examples?: [string, string, string];
	eyebrow: string;
	fieldTest?: string;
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
			'Interested in making things in Caledonia, New York? Follow a job from the first customer sample to the packing bench, then get in touch to ask about openings.',
		heading: 'Follow a job through the shop.',
		cards: [
			[
				'Planning the job',
				'A sample often tells you more than a drawing. Where does the tie pull? Does someone write on the tag after printing? The answers guide the choice of stock, the size of the hole and the space left for handwriting.',
				'/resources/material-guide',
				'Compare materials'
			],
			[
				'At the press',
				'On a two-sided tag, the logo on the front and the instructions on the back have to line up with the same cut. Try switching the ink plates on and off in our printing example to see how a picture takes shape.',
				'/capabilities/full-color-printing',
				'Try the printing example'
			],
			[
				'Finishing and packing',
				'A claim ticket has to tear cleanly, and both halves need the same number. Follow a set from the perforation to the packing bench. Which copy stays with the item? Which goes to the customer?',
				'/products/manifold-tags',
				'See a multi-part set'
			]
		],
		detailTitle: 'How to inquire about openings',
		detail:
			'Ask about current openings and how to apply. Mention the kind of work you enjoy and a specific example, such as setting up equipment, checking printed pieces or helping a customer describe a job. Wait for submission instructions before sending a resume or personal documents.',
		detailHref: 'mailto:sales@abtl.com?subject=Careers%20inquiry',
		detailLabel: 'Ask about careers',
		cta: 'Reach us in Caledonia',
		ctaText:
			'Prefer to call? Ask for the person who handles employment inquiries and mention the area of work that interests you.'
	}
};
