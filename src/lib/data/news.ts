import equipment from '#lib/assets/tags/photos/white-equipment.webp';
import parts from '#lib/assets/tags/photos/manila-parts.webp';
import warehouse from '#lib/assets/tags/photos/blue-warehouse.webp';

export type NewsPost = {
	id: string;
	image: string;
	alt: string;
	category: string;
	title: string;
	description: string;
	body: string[];
	subheads?: string[];
	trial?: { copy: string; label: string; href: string };
	isPreview: boolean;
	isPublished: boolean;
	publishedAt: string | null;
};

// Design previews only: no publication dates or company announcements are fabricated.
// Publishing a dated entry here updates the newsroom automatically.
export const newsPosts: NewsPost[] = [
	{
		isPreview: true,
		isPublished: false,
		publishedAt: null,
		subheads: ['Read the tag in place', 'Leave room for the next entry', 'Try a filled-in proof'],
		trial: {
			copy: 'Put a blank sample beside one filled with fictional entries. Ask a colleague to point to the most recent line and the next empty one. If the two are hard to distinguish, try wider rows or a stronger rule between entries. Have the person responsible for the form review the wording.',
			label: 'Compare inspection tag layouts',
			href: '/markets/fire-suppression'
		},
		body: [
			'Take a tag to the equipment and hold it in the position where it will hang. Read the asset number from a step away. If the wire covers the first line, move the heading below the reinforcement.',
			'Write a full date and initials with the pen the team carries. Fill three consecutive lines. Tight spacing often becomes apparent only when one entry sits directly above the next.',
			'Reserve the easiest face to reach for repeat entries. Put reference information on the reverse and turn the sample over while it is attached to check orientation.'
		],
		id: 'equipment',
		image: equipment,
		alt: 'White tag on a workbench beside hand tools',
		category: 'Equipment & service',
		title: 'What belongs on an inspection tag?',
		description: 'Use the space around the next entry to decide what belongs on the front.'
	},
	{
		isPreview: true,
		isPublished: false,
		publishedAt: null,
		subheads: ['Read from the aisle', 'Compare light and shade', 'Check the tie'],
		trial: {
			copy: 'Take two trees of the same variety with different stock numbers. Have someone find the one on a sample sales slip, then carry the slip back to the counter. Use the same number format in both places so a missing zero is easy to spot.',
			label: 'Preview a tree number',
			href: '/markets/tree-tags'
		},
		body: [
			'Dense foliage changes what a tag looks like from the aisle. Hang two sample sizes at the usual height, then step away and look for the variety and stock number.',
			'Compare a printed sample in sun and shade. A bright background can help staff locate a piece, while a large dark number helps distinguish neighboring trees.',
			'Check the tie after the branch moves. Discuss the length of time the tag will stay in place with the grower and plan when to inspect or remove it.'
		],
		id: 'nursery',
		image: '/images/orbit/evergreen.webp',
		alt: 'Green tag hanging from an evergreen branch',
		category: 'Nursery & garden',
		title: 'Choosing a tag for a growing tree',
		description: 'Try a sample on the branch before deciding on a size or tie.'
	},
	{
		isPreview: true,
		isPublished: false,
		publishedAt: null,
		subheads: ['Separate the versions', 'Name each release', 'Retire the earlier design'],
		trial: {
			copy: 'Imagine two stores using a common label. One moves next month. If the store address appears only on the carton, update the packing instructions. If it appears on the label itself, set aside a new artwork revision and decide which release should use it first.',
			label: 'Try a warehouse release',
			href: '/capabilities/warehousing'
		},
		body: [
			'Start with a list of the locations that use the same design. Ask each for its usual usage, available shelf space and next requested delivery date. Keep different revisions on separate lines.',
			'Give each release a reference that identifies the destination and version. Include the receiving contact, packing unit and any time restrictions. Decide who can authorize a change.',
			'Before approving a new revision, check what remains of the earlier print run. Agree on how the transition will be handled so the next release contains the intended design.'
		],
		id: 'warehouse',
		image: warehouse,
		alt: 'Blue tag on brown packing paper',
		category: 'Warehousing & logistics',
		title: 'Planning releases from a single print run',
		description:
			'A short release plan can keep changing addresses and quantities separate from approved art.'
	},
	{
		isPreview: true,
		isPublished: false,
		publishedAt: null,
		subheads: ['Start with a real garment', 'Look from both sides', 'Walk it to the counter'],
		trial: {
			copy: 'Try a folded sweater with the tag tucked under the collar. A customer looking for a size should be able to read it without disturbing the stack. A second sample on a hanger will show whether the same position works for both displays.',
			label: 'Compare merchandise tag sizes',
			href: '/markets/merchandise-tags'
		},
		body: [
			'A tag that reads beautifully on a desk can turn sideways on a sleeve. Tie a paper sample to a real garment and hang it beside other items at normal spacing.',
			'Check what the shopper sees first. If a cord crosses the brand name, shift the hole or rotate the layout. Keep the size and price where staff can find them without unfolding the garment.',
			'Take the piece to the counter. Try scanning the code while the tag hangs from its tie, then fold the item for packing to check where the tag lands.'
		],
		id: 'textile',
		image: '/images/products/alder.webp',
		alt: 'Alder hang tags with gold lettering',
		category: 'Retail & textiles',
		title: 'How a hangtag reads on the rack',
		description: 'Test the design on folded and hanging merchandise.'
	},
	{
		isPreview: true,
		isPublished: false,
		publishedAt: null,
		subheads: ['Choose a difficult pair', 'Keep the layout steady', 'Run a picking test'],
		trial: {
			copy: 'Try AX-00418 and AX-00481. Put both on the shelf and give a colleague just one number. If the last two digits keep getting transposed, compare a version with a little extra space before the final group. Check that scanning still returns the original identifier.',
			label: 'Plan variable data',
			href: '/capabilities/variable-data'
		},
		body: [
			'Find two fictional identifiers that differ by one character. Print them at actual size and place them on adjacent bins. Compare the letter O with zero and the letter I with one.',
			'Put the field used for picking in the same position on both labels. Give revisions a separate line and leave room around the barcode for a clear scan.',
			'Ask a colleague to pick one item using only the printed reference. If they need to compare the whole line twice, try grouping the characters and repeat the test.'
		],
		id: 'parts',
		image: parts,
		alt: 'Manila tag beside machine parts',
		category: 'Parts & manufacturing',
		title: 'Make similar part numbers easier to tell apart',
		description: 'Use a pair of easily confused records to test the next bin label.'
	},
	{
		isPreview: true,
		isPublished: false,
		publishedAt: null,
		subheads: ['Mark the sealed carton', 'Test a scan', 'Record the placement'],
		trial: {
			copy: 'Stack two packed cartons as they would arrive at the dock. A code on the top face of the lower carton disappears. Try a side panel and check it from the end of the row. Photograph the winning position with the carton orientation visible.',
			label: 'Compare label materials',
			href: '/resources/material-guide'
		},
		body: [
			'Pack a representative carton and mark where tape, straps and shipping labels will go. Choose a panel that stays visible when the carton sits in its usual storage position.',
			'Apply a full-size sample. Inspect each edge where the board bends and check that tape does not cross the code. Scan from the position used at receiving.',
			'Photograph the approved placement and record the distance from two carton edges. Keep that reference with the current artwork so the next packing team can repeat it.'
		],
		id: 'packing',
		image: '/images/studies/storage.webp',
		alt: 'Cartons in a warehouse',
		category: 'Packaging & fulfillment',
		title: 'Proof a label on a packed carton',
		description: 'Seams, tape and corners can hide information that looked clear on a flat proof.'
	}
];

/** Only dated, published posts go live; keep labeled design previews until the first publication. */
export const getNewsPosts = (posts: NewsPost[] = newsPosts) => {
	const published = posts.filter(
		(post) => post.isPublished && post.publishedAt && Number.isFinite(Date.parse(post.publishedAt))
	);
	return published.length
		? published.sort((a, b) => Date.parse(b.publishedAt!) - Date.parse(a.publishedAt!))
		: posts.filter((post) => post.isPreview && !post.isPublished);
};
export const visibleNewsPosts = getNewsPosts();
