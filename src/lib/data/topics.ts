export type Topic = {
	description: string;
	id: string;
	preview:
		| 'attachments'
		| 'globe'
		| 'columns'
		| 'fan'
		| 'print'
		| 'layers'
		| 'shape'
		| 'feed'
		| 'sequence'
		| 'data'
		| 'warehouse'
		| 'process'
		| 'weather';
	slug?: string;
	title: string;
};

export const topics: Topic[] = [
	{
		id: 'colors',
		slug: 'stock-colors',
		title: 'Stock tag colors',
		description: 'Explore stock tag colors.',
		preview: 'columns'
	},
	{
		id: 'shipping',
		title: 'Shipping & distribution',
		description: 'Tags and labels shipped to all 50 states and internationally.',
		preview: 'globe'
	},
	{
		id: 'variable-data',
		title: 'Variable data printing',
		description:
			'Variable data tags and labels with barcodes, QR codes, sequential numbering, and personalization for mailings.',
		preview: 'data'
	},
	{
		id: 'full-color-printing',
		title: 'Full-color printing',
		description:
			'Four-color process printing for full-color tags and labels, with up to eight total colors supporting CMYK on both the face and back.',
		preview: 'process'
	},
	{
		id: 'synthetic-materials',
		title: 'Synthetic tags & labels',
		description:
			'Synthetic tags and labels, with flood-coating, material, and attachment details to discuss for your application.',
		preview: 'weather'
	},
	{
		id: 'warehousing',
		title: 'Warehousing & scheduled releases',
		description:
			'Lower your unit price with a larger production run. Warehouse finished tags and labels for later shipments, available for immediate release from stock.',
		preview: 'warehouse'
	},
	{
		id: 'attachments',
		title: 'Tag attachments & reinforcement',
		description:
			'Patches, eyelets, wire, string, and elastic. Finish your tag around the way it will be used.',
		preview: 'attachments'
	}
];

export const findTopic = (slug: string) => {
	const canonicalSlug = slug === 'printing' ? 'variable-data' : slug;
	return topics.find(
		(topic) => (topic.slug ?? topic.id) === canonicalSlug || topic.id === canonicalSlug
	);
};

export const topicHref = (topic: Topic) =>
	topic.id === 'colors' ? '/resources/stock-colors' : `/capabilities/${topic.slug ?? topic.id}`;
