import workshop from '#lib/assets/tags/photos/yellow-workshop.webp';
import type { LandingPageContent } from './landingPages.js';

export const navigationPages: Record<string, LandingPageContent> = {
	'products/tags': {
		examples: [
			'/images/products/colors.webp',
			'/images/studies/synthetic.webp',
			'/images/products/alder.webp'
		],
		eyebrow: 'Tags',
		image: '/images/products/tags.webp',
		title: 'Stock & custom tags',
		description:
			'Write a price by hand, track a batch by number or tell the story behind a garment. Start with where the tag will hang.',
		heading: 'Where will it hang?',
		cards: [
			[
				'Inside the shop',
				'Start with paper for a handwritten job record. Hold a color sample under the lights where the team reads it. Pair each color with a word or symbol for people who cannot distinguish the colors.',
				'/resources/stock-colors',
				'Compare paper colors'
			],
			[
				'Out in the field',
				'Describe the rain, sunlight and handling the tag will encounter. Try writing on a sample with the same pen used on site and check the result after it gets wet.',
				'/capabilities/synthetic-materials',
				'Explore synthetic stock'
			],
			[
				'On a finished product',
				'Measure the opening the tie passes through. Check that a tag hangs with the brand facing forward and that the tie clears the display hook.',
				'/products/attachments',
				'Compare fasteners'
			]
		],
		detailTitle: 'A simple fit test',
		detail:
			'Cut a piece of paper to the proposed size and punch the hole. Tie it in place and read it from the usual working distance. Mark any area that folds, twists or disappears behind the product.',
		fieldTest:
			'If the tag spins to face the wall, move the hole on your mockup before changing the artwork. On a small piece, a shift in the tie can give you back a whole line of type.',
		detailHref: '/resources/artwork',
		detailLabel: 'Prepare your design',
		cta: 'Request a tag sample',
		ctaText: 'Tell us what the tag hangs from and how long it stays in place.'
	},
	'products/labels': {
		examples: [
			'/images/products/terra.webp',
			'/images/studies/health.webp',
			'/images/studies/ribbons.webp'
		],
		eyebrow: 'Labels',
		image: '/images/products/labels.webp',
		title: 'Custom printed labels',
		description:
			'Label a bottle before it goes into the cooler or a carton before it leaves the line. Surface, temperature and application all shape the choice of stock.',
		heading: 'From container to copy',
		cards: [
			[
				'Check the surface',
				'Record the container material, texture and curvature. Measure the flat area between seams and shoulders. Tell us if the container is cold or damp when the label goes on.',
				'/resources/material-guide',
				'Compare materials'
			],
			[
				'Separate print from data',
				'Mark the artwork that stays the same. Identify which fields change by product, batch or individual piece and who will print each one.',
				'/capabilities/variable-data',
				'See changing data'
			],
			[
				'Plan the feed direction',
				'Look at how the roll enters your printer or applicator. Photograph a loaded roll and note which edge of the design comes out first.',
				'/products/ribbons',
				'Match your printer'
			]
		],
		detailTitle: 'Test on a filled container',
		detail:
			'A label that lies flat on an empty bottle may meet different conditions once the bottle is filled and chilled. Apply a sample and check the edges, type and scan area after normal handling.',
		fieldTest:
			'For a wraparound design, mark the seam on a spare bottle. Turn the bottle on the shelf and check that the product name reads in one glance and the barcode sits clear of the overlap.',
		detailHref: '/markets/beverage',
		detailLabel: 'View beverage applications',
		cta: 'Discuss your label',
		ctaText: 'Include the container type, application method and storage conditions.'
	},
	'products/attachments': {
		examples: [
			'/images/studies/wire.webp',
			'/images/studies/string.webp',
			'/images/studies/elastic.webp'
		],
		eyebrow: 'Tag attachments',
		image: '/images/studies/eyelets.webp',
		title: 'Wire, string & elastic',
		description:
			'A loop slips over a bottle. A knot holds a price tag to a sleeve. Compare three ways to keep a tag where it belongs.',
		heading: 'How will it close?',
		cards: [
			[
				'Twist the wire',
				'Trace the route around the item and allow room to bring the ends together and twist them. Check the opening for sharp edges and note any surfaces prone to scratching.',
				'/capabilities/attachments#wire',
				'Try wire options'
			],
			[
				'Tie the string',
				'A loose pair of ends lets the person attaching the tag tie a knot on site. A pre-tied loop can pass through a handle and back over the tag.',
				'/capabilities/attachments#string',
				'Try string finishes'
			],
			[
				'Stretch a loop',
				'For a neck tag, measure both the widest point the loop passes over and the narrower point where it rests. Check whether the tag slips when the item tilts.',
				'/capabilities/attachments#elastic',
				'Compare elastic'
			]
		],
		detailTitle: 'Protect the hole',
		detail:
			'Try pulling a paper mockup in the direction it will be handled. A patch or eyelet can reinforce the opening. Leave space around it so the reinforcement clears printed text.',
		fieldTest:
			'For example, a loop that fits the neck of a filled bottle may be too short to pass over the cap. Try the actual attachment on a sealed sample and time how long it takes to fit.',
		detailHref: '/capabilities/attachments#patch',
		detailLabel: 'Preview a patch color',
		cta: 'Find a fit',
		ctaText: 'Send the measurements of the opening and a description of the item.'
	},
	'resources/artwork': {
		eyebrow: 'Artwork guide',
		image: '/images/studies/artwork.webp',
		title: 'Preparing artwork for print',
		description:
			'Where will the hole go? Which way will the back read? Set up your file so the design still works after the tag is cut, punched and tied.',
		heading: 'Prepare the print file',
		cards: [
			[
				'Start at finished size',
				'Set the page to the trimmed width and height. Mark holes, corner cuts, perforations and folds on a separate, clearly named layer. Ask for the dieline and confirm the bleed and safe margins for your job before extending background art past the cut.',
				'/capabilities/finishing',
				'Plan cuts and holes'
			],
			[
				'Package the graphics',
				'Keep an editable master. Supply original vector logos where available, include linked images at their intended print size and check for missing fonts. Prepare a copy with outlined type if fonts cannot be shared. Include a PDF showing the intended appearance.',
				'/capabilities/full-color-printing',
				'See how color prints'
			],
			[
				'Explain color and stock',
				'List brand color names and references. Point out which areas should show the paper through the design. Colored stock changes how ink looks, so identify any colors that need a physical comparison.',
				'/resources/stock-colors',
				'Review stock colors'
			],
			[
				'Mark changing fields',
				'Put sample values on a reference copy. Include a small table with a column for each field, preserving leading zeros. Test the longest name, the shortest code and a blank optional field. Keep barcodes away from holes and trim lines.',
				'/capabilities/variable-data',
				'Explore variable printing'
			]
		],
		detailTitle: 'Proof both sides',
		detail:
			'Print the proof at actual size and cut it out. Punch the hole and turn the sample over as someone would use it. Compare front and back orientation, check spelling and phone numbers, and scan a printed code. Mark changes on one copy with the revision date.',
		fieldTest:
			'If the two sides read in opposite directions, draw an arrow at the top of each side and photograph the sample as it hangs. Send that reference with the file so the printer can see how the piece turns.',
		detailHref: '/resources/ordering',
		detailLabel: 'Prepare your order',
		cta: 'Have a file question?',
		ctaText:
			'Share the product type, design software and final dimensions. Ask us to confirm file formats, bleed and the best way to send artwork.'
	},
	'resources/material-guide': {
		eyebrow: 'Material guide',
		image: '/images/products/colors.webp',
		title: 'Tag & label materials',
		description:
			'Choose a starting point by looking at what holds the piece in place, what touches it and how the information is added.',
		heading: 'Match the conditions',
		cards: [
			[
				'Paper for indoor handling',
				'For inventory and retail tags, compare the contrast of dark text on white, manila and colored paper. Try handwriting on each side and check that the ink dries before pieces are stacked.',
				'/resources/stock-colors',
				'Compare paper stock'
			],
			[
				'Synthetic stock for exposure',
				'For a tag that sees rain or repeated handling, compare samples under actual conditions. Check the print after rubbing, flexing and wetting the surface, then inspect the hole where the tie pulls.',
				'/capabilities/synthetic-materials',
				'Compare synthetic options'
			],
			[
				'Adhesive labels for flat or curved surfaces',
				'Identify bare metal, paint, plastic, glass or corrugated board. Record texture, curvature and any condensation. Ask which combinations of face material and adhesive to test.',
				'/products/labels',
				'Plan an adhesive label'
			]
		],
		detailTitle: 'Run a side-by-side trial',
		detail:
			'Mark each sample with its material name. Apply or attach them at the same time and keep one unused control. Compare legibility, adhesion and tearing at the end of a normal handling cycle.',
		fieldTest:
			'For a cooler label, compare a sample applied before chilling with one applied after condensation forms. Mark when each went on. A photo of the first lifted edge can help narrow down the next trial.',
		detailHref: '/capabilities/attachments',
		detailLabel: 'Check attachment options',
		cta: 'Compare physical samples',
		ctaText: 'Describe the job and the conditions that caused any earlier pieces to fail.'
	},
	'resources/ordering': {
		eyebrow: 'Order planning',
		image: '/images/studies/storage.webp',
		title: 'Planning your order',
		description:
			'Turn a sample, a drawing or a reorder number into a brief your team can review before requesting a quote.',
		heading: 'What belongs in a quote?',
		cards: [
			[
				'Describe the piece',
				'For a repeat job, find the last order number and mark every change. For a new job, note the finished size, material, holes or adhesive and the way the piece will be applied.',
				'/resources/material-guide',
				'Select a material'
			],
			[
				'Break out versions',
				'List quantities by design, language, size and color. Specify any starting number, sequence breaks and duplicate copies. Identify the person who will approve the proof.',
				'/resources/artwork',
				'Check the files'
			],
			[
				'Plan delivery',
				'Name each destination, requested arrival date and any packing constraints. If space is limited, ask about holding part of the run for release later.',
				'/capabilities/warehousing',
				'Explore staged releases'
			]
		],
		detailTitle: 'Example order note',
		detail:
			'\u201cPlease repeat our blue service tag with the same stock and wire. The back now has a new phone number. Send a revised proof to purchasing and quote separate deliveries to both branches.\u201d Include the order reference, quantities and delivery dates alongside the note.',
		fieldTest:
			'For a new design, a useful first note might read, \u201cWe need a hang tag for two sweater sizes. The front is identical. The size and barcode change on the back. Our staff tie the tags on by hand.\u201d Add quantities for each size and the date you need them.',
		detailHref: '/capabilities/shipping',
		detailLabel: 'Review shipping',
		cta: 'Request a quote',
		ctaText: 'Send the details you have, even if the material or finish is still open.'
	},
	'products/manifold-tags': {
		examples: [
			'/images/studies/guest.webp',
			'/images/products/claim.webp',
			'/images/studies/pinfed.webp'
		],
		eyebrow: 'Manifold tags',
		image: workshop,
		title: 'Multi-part manifold tags',
		description:
			'One item can pass through several hands. Plan a set of matching records so each person keeps the details they need.',
		heading: 'Map the copies',
		cards: [
			[
				'Assign each part',
				'List the people who keep a record, in order. Mark the part that stays on the item and the part that travels to a counter or file. Decide what information each person needs.',
				'/markets/hospitality',
				'See claim tickets'
			],
			[
				'Match the numbers',
				'Put the same identifier on every related part. Specify the starting value, leading zeros and where the numbering sequence should restart.',
				'/capabilities/variable-data',
				'Plan numbering'
			],
			[
				'Separate the records',
				'Fold a paper mockup and mark the tear line. Check whether a hole, wire or staple blocks the tear. Keep each number readable after separation.',
				'/capabilities/finishing',
				'Explore finishing'
			]
		],
		detailTitle: 'Walk through a repair',
		detail:
			'Imagine a customer leaves an item for service. The customer keeps a receipt, the shop keeps a work record and the item carries its own tag. Try matching all three by number when the customer returns.',
		fieldTest:
			'Now try a second repair for the same customer. Cover the customer name and match each receipt to the correct item using just the printed number. Check that the number survives the tear on every copy.',
		detailHref: '/resources/artwork',
		detailLabel: 'Prepare the layout',
		cta: 'Plan a multi-part set',
		ctaText: 'Describe who writes on each part and how copies are separated.'
	},
	'products/ribbons': {
		examples: [
			'/images/products/labels.webp',
			'/images/studies/ribbons.webp',
			'/images/studies/health.webp'
		],
		eyebrow: 'Printer supplies',
		image: '/images/studies/ribbons.webp',
		title: 'Labels & printer ribbons',
		description:
			'Match the printer, label surface and ribbon before ordering supplies. A photo of the current roll and printer model plate is a useful starting point.',
		heading: 'Check your setup',
		cards: [
			[
				'Identify the print method',
				'Check the printer settings or manual. Direct thermal printing uses heat-sensitive stock. Thermal transfer uses a separate ink ribbon. Record the exact model and the mode you use.',
				'/products/labels',
				'Plan the label'
			],
			[
				'Measure the rolls',
				'Keep a used core. Measure its inside diameter and the width of the ribbon. Note which way the ribbon unwinds and which side carries the ink. Copy any part number from the original packaging.',
				'/resources/ordering',
				'Prepare a reorder'
			],
			[
				'Test the combination',
				'Print the smallest type and a representative barcode on the intended stock. Let the sample go through normal handling, then look for rubbing or gaps and scan again.',
				'/capabilities/variable-data',
				'Explore printed codes'
			]
		],
		detailTitle: 'Keep a reference print',
		detail:
			'Save a good print alongside the original packaging labels. Record the printer model, media, ribbon, speed and darkness settings so a future run has a clear point of comparison.',
		fieldTest:
			'When a replacement roll prints differently, compare the same file on both rolls. Label each test with its supply reference and change one setting at a time so the source of a difference is clear.',
		detailHref: '/resources/material-guide',
		detailLabel: 'Review label materials',
		cta: 'Check compatibility',
		ctaText: 'Share your model, current supplies and what happens to the label after printing.'
	},
	'capabilities/finishing': {
		examples: [
			'/images/studies/diecut.webp',
			'/images/studies/patch.webp',
			'/images/studies/guest.webp'
		],
		eyebrow: 'Finishing',
		image: '/images/studies/eyelets.webp',
		title: 'Tag & label finishing',
		description:
			'The last operations determine how a piece hangs, tears or feeds. Test those movements while the design is still on paper.',
		heading: 'Shape the finished piece',
		cards: [
			[
				'Outline and cut',
				'Trace the space around the product. Mark clipped corners, curved edges or cutouts and check how much room remains for the largest piece of type.',
				'/markets/tree-tags',
				'See shaped tags'
			],
			[
				'Punch and reinforce',
				'Locate the center of the hole from two trimmed edges. Mark the outer edge of the patch or eyelet as well, then check that it clears the logo.',
				'/capabilities/attachments#eyelets',
				'Compare eyelets'
			],
			[
				'Perforate and separate',
				'Draw the tear line and label both portions. Tear a full-size copy and check that the number or claim instructions stay with the correct person.',
				'/products/manifold-tags',
				'Plan multi-part tags'
			]
		],
		detailTitle: 'Check the direction',
		detail:
			'Draw an arrow on your mockup showing the top edge during use. For a two-sided tag, turn it on its tie to verify which way the reverse should read.',
		fieldTest:
			'For a tear-off claim, make two copies of the mockup. Keep one intact and tear the other. Lay the three pieces side by side to check which instructions, contact details and numbers remain visible.',
		detailHref: '/resources/artwork',
		detailLabel: 'Check artwork placement',
		cta: 'Discuss finishing',
		ctaText: 'Explain how the piece is attached, handled and removed.'
	}
};
