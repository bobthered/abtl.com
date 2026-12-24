export type NavigationLink = { href: string; label: string; description: string };
export type NavigationSection = NavigationLink & { children: NavigationLink[] };

export const shellfishGuides: NavigationLink[] = [
	{
		href: '/markets/shellfish/traceability',
		label: 'Shellfish traceability',
		description: 'Connect a harvest record to a bag with a barcode, QR code or unique ID.'
	},
	{
		href: '/markets/shellfish/marketing',
		label: 'Shellfish marketing',
		description: 'Oyster branding, serving ideas and grower stories on the back of the tag.'
	}
];

export const navigation: NavigationSection[] = [
	{
		href: '/capabilities',
		label: 'Capabilities',
		description: 'Bring material, artwork, information, and delivery together.',
		children: [
			{
				href: '/capabilities/finishing',
				label: 'Finishing',
				description: 'Die cuts, reinforced holes and perforated tear lines.'
			},
			{
				href: '/capabilities/attachments',
				label: 'Attachments',
				description: 'Patches, eyelets, wire, string, and elastic.'
			},
			{
				href: '/capabilities/shipping',
				label: 'Shipping',
				description: 'All 50 states and international destinations.'
			},
			{
				href: '/capabilities/variable-data',
				label: 'Variable data',
				description: 'Barcodes, numbered sets and personalized print.'
			},
			{
				href: '/capabilities/full-color-printing',
				label: 'Full-color printing',
				description: 'Full-color artwork on the face and back.'
			},
			{
				href: '/capabilities/synthetic-materials',
				label: 'Synthetic materials',
				description: 'Waterproof stocks for outdoor applications.'
			},
			{
				href: '/capabilities/warehousing',
				label: 'Warehousing',
				description: 'Plan one print run with deliveries over time.'
			}
		]
	},
	{
		href: '/markets',
		label: 'Markets',
		description: 'Start with the way you will use it.',
		children: [
			{
				href: '/markets/agriculture',
				label: 'Agriculture',
				description: 'Seed, harvest and pallet tags, plant prices and tank wash records.'
			},
			{
				href: '/markets/automotive',
				label: 'Automotive',
				description: 'OEM and remanufactured parts, assembly lines, key tags and warranty repairs.'
			},
			{
				href: '/markets/brick-and-concrete',
				label: 'Brick & Concrete',
				description: 'Cube labels, strap tags and instructions for pavers, blocks and slabs.'
			},
			{
				href: '/markets/chemical',
				label: 'Chemical',
				description: 'Drum and jug labels, tank wash records, valve tags and hazard artwork.'
			},
			{
				href: '/markets/rebar-steel-fabrication',
				label: 'Rebar, Steel & Fabrication',
				description: 'Bundle identification, job-site delivery and fabrication records.'
			},
			{
				href: '/markets/retail',
				label: 'Retail',
				description: 'Price labels, size wraps, hang tags, Swiftach fasteners and labelers.'
			},
			{
				href: '/markets/service',
				label: 'Service',
				description: 'Repair tickets, utility door hangers, triage tags and rental status.'
			},
			{
				href: '/markets/wire-cable',
				label: 'Wire & Cable',
				description: 'Spool labels, wire identification and yardage tags.'
			},
			{
				href: '/markets/industrial-manufacturing',
				label: 'Industrial & Manufacturing',
				description: 'Parts, quality control, repair, shipping and warning tags.'
			},
			{
				href: '/markets/healthcare',
				label: 'Healthcare',
				description: 'Supply bins, equipment tags and inventory tracking.'
			},
			{
				href: '/markets/beverage',
				label: 'Beverage',
				description: 'Craft beer can labels, elastic growler tags, and wine labels.'
			},
			{
				href: '/markets/fire-suppression',
				label: 'Fire Suppression',
				description: 'Inspection tags, service labels, and collars for fire-service teams.'
			},
			{
				href: '/markets/hospitality',
				label: 'Hospitality',
				description: 'Claim checks, guest-service tags, and thoughtful printed details.'
			},
			{
				href: '/markets/merchandise-tags',
				label: 'Merchandise Tags',
				description: 'Merchandise, marking and jewelry tags in 21 stock colors.'
			},
			{
				href: '/markets/shellfish',
				label: 'Shellfish',
				description: 'Standard, pinfed, and laser-compatible sheeted shellfish tags.'
			},
			{
				href: '/markets/tree-tags',
				label: 'Tree Tags',
				description: 'Standard and custom tree tags on your choice of substrate.'
			}
		]
	},
	{
		href: '/products',
		label: 'Products',
		description: 'Start with the product. Build in the details.',
		children: [
			{
				href: '/products/manifold-tags',
				label: 'Manifold tags',
				description: 'Numbered copies for repairs, claims and receipts.'
			},
			{
				href: '/products/ribbons',
				label: 'Labels & ribbons',
				description: 'Match the roll, printer and thermal transfer ribbon.'
			},
			{
				href: '/products/tags',
				label: 'Tags',
				description: 'Paper and synthetic tags, stock colors, and attachments.'
			},
			{
				href: '/products/labels',
				label: 'Labels',
				description: 'Labels for bottles, cartons, equipment and more.'
			},
			{
				href: '/products/attachments',
				label: 'Tag attachments',
				description: 'Wire, string, and elastic options.'
			}
		]
	},
	{
		href: '/resources',
		label: 'Resources',
		description: 'Make your next project easier to plan.',
		children: [
			{
				href: '/resources/stock-colors',
				label: 'Stock colors',
				description: 'Compare 21 paper colors and request a physical sample.'
			},
			{
				href: '/resources/artwork',
				label: 'Artwork planning',
				description: 'Plan trim, holes, bleed and two-sided proofs.'
			},
			{
				href: '/resources/material-guide',
				label: 'Material guide',
				description: 'Consider stock, exposure, handling, and attachments.'
			},
			{
				href: '/resources/ordering',
				label: 'Ordering guide',
				description: 'Plan quantities, changing data, and deliveries.'
			}
		]
	},
	{
		href: '/about',
		label: 'About',
		description: 'Our Caledonia roots and more than a century of manufacturing.',
		children: []
	},
	{
		href: '/news',
		label: 'News',
		description: '',
		children: []
	}
]
	.map((section) => ({
		...section,
		children: [...section.children].sort((first, second) =>
			first.label.localeCompare(second.label, 'en')
		)
	}))
	.sort(
		(first, second) =>
			Number(second.children.length > 0) - Number(first.children.length > 0) ||
			first.label.localeCompare(second.label)
	);

export const contactNavigation = { href: '/contact', label: 'Contact' };

// Contact joins the main links on desktop, mobile, and in the footer.
export const allNavigation = [
	...navigation,
	{
		href: '/work',
		label: 'Work',
		description: 'Explore print samples, customer stories and the tag studio.',
		children: []
	},
	{ ...contactNavigation, description: '', children: [] }
].sort(
	(first, second) =>
		Number(second.children.length > 0) - Number(first.children.length > 0) ||
		first.label.localeCompare(second.label)
);

// Keep all menu destinations available, with products first on both screen sizes.
export const mainNavigation = [...allNavigation].sort(
	(a, b) => Number(b.href === '/products') - Number(a.href === '/products')
);
export const mobileNavigation = mainNavigation;
