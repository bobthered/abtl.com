import type { LandingPageContent } from './landingPages.js';

export const navigationPages: Record<string, LandingPageContent> = {
	'products/tags': {
		eyebrow: 'Tags',
		title: 'Tags that stay with the story.',
		description:
			'Choose a stock color, build a printed design, or explore waterproof synthetics. Add the information and attachment your application needs.',
		heading: 'Choose the foundation.',
		cards: [
			[
				'Stock colors',
				'White, manila, colored, and fluorescent stocks offer different ways to make identification visible.',
				'/resources/stock-colors',
				'Explore stock colors'
			],
			[
				'Waterproof synthetics',
				'Discuss Tyvek, Valeron, Polyart, Tundra, or V-Max for outdoor use and demanding handling.',
				'/capabilities/synthetic-materials',
				'Explore synthetic stocks'
			],
			[
				'Attachments',
				'Consider wire, string, or elastic for the item you need to identify.',
				'/products/attachments',
				'Explore attachments'
			]
		],
		detailTitle: 'Plan the whole tag.',
		detail:
			'Share dimensions, face and back artwork, changing data, and how the tag will attach. Those decisions work together.',
		detailHref: '/capabilities/full-color-printing',
		detailLabel: 'Explore printing',
		cta: "Let's work through the details.",
		ctaText:
			'Share your application and the details you know. Our team can help you consider the next steps.'
	},
	'products/labels': {
		eyebrow: 'Labels',
		title: 'Your message. Right on the product.',
		description:
			'Explore general labels and compatible ribbons for your printer. Build a label around the information it needs to carry, from full-color artwork to a different barcode on every piece.',
		heading: 'Make every piece useful.',
		cards: [
			[
				'Full-color artwork',
				'Explore four-color process for brand imagery and printed information.',
				'/capabilities/full-color-printing',
				'Explore printing'
			],
			[
				'Changing information',
				'Add barcodes, QR codes, sequential numbering, or personalized information.',
				'/capabilities/variable-data',
				'Explore variable data'
			],
			[
				'Planned supply',
				'Discuss producing in volume and warehousing finished labels for later releases.',
				'/capabilities/warehousing',
				'Explore warehousing'
			]
		],
		detailTitle: 'Start with the surface.',
		detail:
			'Tell us what the label will be applied to, the conditions it will encounter, the dimensions, and the information it needs to carry. Ask our team to confirm the material and adhesive for your application.',
		detailHref: '/contact',
		detailLabel: 'Discuss a label project',
		cta: "Let's work through the details.",
		ctaText:
			'Share your application and the details you know. Our team can help you consider the next steps.'
	},
	'products/attachments': {
		eyebrow: 'Tag attachments',
		title: 'A tag is only useful if it stays with the item.',
		description:
			'Wire, string, and elastic connect the printed tag to the object it identifies. Start with the way the product will be handled.',
		heading: 'Three ways to make the connection.',
		cards: [
			[
				'Wire',
				'Discuss wire when the attachment point and handling call for this option. Include the environment where the tag will be used.',
				'/contact',
				'Discuss wire'
			],
			[
				'String',
				'Consider string for a tied attachment. Share how the tag will be fastened, handled, and removed.',
				'/contact',
				'Discuss string'
			],
			[
				'Elastic',
				'Consider elastic for a looped attachment. Tell us about the item and the fit you need.',
				'/contact',
				'Discuss elastic'
			]
		],
		detailTitle: 'Material and attachment work together.',
		detail:
			'Outdoor exposure and repeated handling affect the whole tag, including the attachment. Discuss the complete application with our team.',
		detailHref: '/capabilities/attachments',
		detailLabel: 'Explore reinforcement and attachments',
		cta: "Let's work through the details.",
		ctaText:
			'Share your application and the details you know. Our team can help you consider the next steps.'
	},
	'resources/artwork': {
		eyebrow: 'Artwork planning',
		title: 'Give your artwork a useful brief.',
		description:
			'You do not need every detail resolved before getting in touch. A clear starting point helps us discuss what your tag or label needs.',
		heading: 'Bring the essentials.',
		cards: [
			[
				'Dimensions & stock',
				'Share the intended size, stock preference, and attachment needs. Include a sample or photo if you are matching an existing product.',
				'/resources/material-guide',
				'Consider the material'
			],
			[
				'Face & back',
				'Identify what belongs on each side and share the artwork files you have available. Ask our team to confirm production-file requirements.',
				'/capabilities/full-color-printing',
				'Explore both sides'
			],
			[
				'Changing fields',
				'Identify which text, numbers, or codes change and which remain part of the shared design.',
				'/capabilities/variable-data',
				'Explore variable fields'
			]
		],
		detailTitle: 'Review before production.',
		detail:
			'Discuss the proofing process, color expectations, and data review with our team. Screen artwork and physical stock can look different, so request samples when material appearance matters.',
		detailHref: '/resources/stock-colors',
		detailLabel: 'Explore stock samples',
		cta: "Let's work through the details.",
		ctaText:
			'Share your application and the details you know. Our team can help you consider the next steps.'
	},
	'resources/material-guide': {
		eyebrow: 'Material guide',
		title: 'Choose for the conditions.',
		description:
			'A material decision starts with the application. Consider where the printed piece will live, what it will encounter, and how it will attach.',
		heading: 'Ask three useful questions.',
		cards: [
			[
				'Where will it be used?',
				'Describe indoor or outdoor use, wet conditions, and the expected duration. Waterproof synthetic options are available for outdoor applications.',
				'/capabilities/synthetic-materials',
				'Explore synthetic stocks'
			],
			[
				'How will it be handled?',
				'Describe bending, repeated handling, and abrasion. Different materials offer different durability characteristics.',
				'/contact',
				'Discuss durability'
			],
			[
				'How will it attach?',
				'For tags, consider wire, string, or elastic. For labels, discuss the application surface and adhesive requirements.',
				'/products/attachments',
				'Explore tag attachments'
			]
		],
		detailTitle: 'Get a feel for the real material.',
		detail:
			'Compare paper stock weights and ask about FlexDura and Durable alongside other materials. Request current specifications and samples for your intended use. Physical samples let you assess the stock color and feel. Explore stock colors and ask our team about material samples for your application.',
		detailHref: '/resources/stock-colors',
		detailLabel: 'Explore colors & samples',
		cta: "Let's work through the details.",
		ctaText:
			'Share your application and the details you know. Our team can help you consider the next steps.'
	},
	'resources/ordering': {
		eyebrow: 'Ordering guide',
		title: 'Plan the run. Plan what comes next.',
		description:
			'Bring your quantity, product details, artwork, data, and delivery needs together in one project brief.',
		heading: 'Build a useful order brief.',
		cards: [
			[
				'Product & quantity',
				'Share the product type, dimensions, material, attachment, and approximate volume. Include an existing reference when available.',
				'/products',
				'Explore products'
			],
			[
				'Artwork & records',
				'Include face and back artwork and explain any changing fields, codes, or numbering sequences.',
				'/resources/artwork',
				'Plan your artwork'
			],
			[
				'Timing & delivery',
				'Tell us when and where the product is needed. Discuss warehousing if you want to release finished stock over time.',
				'/capabilities/warehousing',
				'Plan fulfillment'
			]
		],
		detailTitle: 'An existing order?',
		detail:
			'Include your order reference and the question you need help with. For a warehouse release, share the product and quantity you want to discuss.',
		detailHref: '/contact',
		detailLabel: 'Contact our team',
		cta: "Let's work through the details.",
		ctaText:
			'Share your application and the details you know. Our team can help you consider the next steps.'
	},
	'markets/industrial-manufacturing': {
		eyebrow: 'Industrial & manufacturing',
		title: 'Identification through every handoff.',
		description:
			'Plan tags and labels around supply chains, shipping, inventory, and process identification.',
		heading: 'Plan the details.',
		cards: [
			[
				'Materials in motion',
				'Discuss concrete, brick, rebar, wire, and cable identification. Include handling, exposure, and attachment needs.',
				'/contact',
				'Discuss your application'
			],
			[
				'Production & automotive',
				'Bring your part identifiers, work-in-process records, and color-coded labeling requirements.',
				'/contact',
				'Discuss your application'
			],
			[
				'Inventory & shipping',
				'Connect consecutive numbering, barcodes, and readable product information across your workflow.',
				'/contact',
				'Discuss your application'
			]
		],
		detailTitle: 'Confirm the complete application.',
		detail:
			'Share a sample or your requirements so our team can confirm materials, formats, and availability.',
		detailHref: '/contact',
		detailLabel: 'Contact our team',
		cta: 'Tell us what you need.',
		ctaText: 'Start with a short inquiry. We can work through the details together.'
	},
	'markets/healthcare': {
		eyebrow: 'Healthcare',
		title: 'Clear information for the care workflow.',
		description: 'Discuss medical and hospital identification tags and labels for your process.',
		heading: 'Plan the details.',
		cards: [
			[
				'Equipment identification',
				'Plan equipment and service records around the information your staff needs.',
				'/contact',
				'Discuss your application'
			],
			[
				'Hospital workflows',
				'Discuss supply, inventory, and process identification with matching references where needed.',
				'/contact',
				'Discuss your application'
			],
			[
				'Sterilization-related applications',
				'Share the actual process, temperatures, exposure, and required performance. Suitability must be confirmed; no sterilization performance is implied.',
				'/contact',
				'Discuss your application'
			]
		],
		detailTitle: 'Confirm the complete application.',
		detail:
			'Share a sample or your requirements so our team can confirm materials, formats, and availability.',
		detailHref: '/contact',
		detailLabel: 'Contact our team',
		cta: 'Tell us what you need.',
		ctaText: 'Start with a short inquiry. We can work through the details together.'
	},
	'products/manifold-tags': {
		eyebrow: 'Manifold tags',
		title: 'Matching references. One connected set.',
		description:
			'Keep related information together with manifold tags for luggage, claim checks, and operational handoffs.',
		heading: 'Plan the details.',
		cards: [
			[
				'Luggage & guest services',
				'Explore luggage tags and matching guest claim references.',
				'/contact',
				'Discuss your application'
			],
			[
				'Claim checks',
				'Discuss small umbrella tags, claim checks, and the number of parts your workflow needs.',
				'/contact',
				'Discuss your application'
			],
			[
				'Numbered sets',
				'Specify matching consecutive numbers, printed fields, and which part stays with each person or item.',
				'/contact',
				'Discuss your application'
			]
		],
		detailTitle: 'Confirm the complete application.',
		detail:
			'Share a sample or your requirements so our team can confirm materials, formats, and availability.',
		detailHref: '/contact',
		detailLabel: 'Contact our team',
		cta: 'Tell us what you need.',
		ctaText: 'Start with a short inquiry. We can work through the details together.'
	},
	'products/ribbons': {
		eyebrow: 'Labels & ribbons',
		title: 'Plan the label and the printing together.',
		description: 'Discuss general labels and ribbons around your printer and application.',
		heading: 'Plan the details.',
		cards: [
			[
				'General labels',
				'Share the surface, adhesive needs, dimensions, exposure, and printed information.',
				'/contact',
				'Discuss your application'
			],
			[
				'Ribbons',
				'Provide your printer model and label stock so our team can confirm compatible ribbon options.',
				'/contact',
				'Discuss your application'
			],
			[
				'Rug & garment identification',
				'Discuss rug tags, garment tags and labels, attachment, and the handling conditions they need to withstand.',
				'/contact',
				'Discuss your application'
			]
		],
		detailTitle: 'Confirm the complete application.',
		detail:
			'Share a sample or your requirements so our team can confirm materials, formats, and availability.',
		detailHref: '/contact',
		detailLabel: 'Contact our team',
		cta: 'Tell us what you need.',
		ctaText: 'Start with a short inquiry. We can work through the details together.'
	},
	'capabilities/finishing': {
		eyebrow: 'Finishing',
		title: 'Ready for the way you work.',
		description:
			'Plan reinforcement, attachment, shape, delivery format, and packaging as part of the finished piece.',
		heading: 'Plan the details.',
		cards: [
			[
				'Patching & attachments',
				'Discuss barrel and round reinforcement, eyelets, wire, string, and elastic. ABTL selects the patch used; confirm compatibility with your stock.',
				'/contact',
				'Discuss your application'
			],
			[
				'Die cutting & formats',
				'Bring your shape and handling needs. Discuss die cutting, rolls, sheets, and fan-fold formats.',
				'/contact',
				'Discuss your application'
			],
			[
				'Packaging',
				'Discuss shrink-wrap and how finished pieces should be grouped for storage and use.',
				'/contact',
				'Discuss your application'
			]
		],
		detailTitle: 'Confirm the complete application.',
		detail:
			'Share a sample or your requirements so our team can confirm materials, formats, and availability.',
		detailHref: '/contact',
		detailLabel: 'Contact our team',
		cta: 'Tell us what you need.',
		ctaText: 'Start with a short inquiry. We can work through the details together.'
	}
};
