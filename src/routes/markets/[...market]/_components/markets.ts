import workshop from '#lib/assets/tags/photos/yellow-workshop.webp';

type MarketPage = {
	title: string;
	intro: string;
	image: string;
	examples: {
		heading: string;
		body: string;
		image: string;
		alt: string;
		question: string;
		choices: [label: string, description: string][];
		label: string;
		href: string;
	}[];
	heading: string;
	detail: string;
	note?: [title: string, body: string, label: string, href: string];
};

export const markets: Record<string, MarketPage> = {
	agriculture: {
		title: 'Farm & harvest tags',
		intro:
			'A sack of seed, a field bin and a wrapped pallet each need a different place for the lot number. Plan where the number first appears and how it follows the crop.',
		examples: [
			{
				heading: 'At harvest',
				body: 'Print the farm name and field headings in advance. A thermal transfer printer can add the harvest date, batch and pallet number as the crop comes in. Use a pressure-sensitive label on a smooth pallet wrap or a tie-on tag for a reusable bin.',
				image: '/images/markets/agriculture-1.webp',
				alt: 'Apples in a wooden crate with a numbered harvest tag',
				question: 'Choose a container',
				choices: [
					[
						'Reusable bin',
						'Leave space for the harvest date and a replaceable lot tag. Keep the permanent bin ID separate.'
					],
					[
						'Wrapped pallet',
						'Place the pallet label on the outward face where a loader can scan it before stacking.'
					]
				],
				label: 'Explore variable data',
				href: '/capabilities/variable-data'
			},
			{
				heading: 'Seed bags & nursery stock',
				body: 'Sew a seed tag into the bag seam so the lot stays with the seed. On a nursery bench, a hanging price tag leaves the pot free for handling. Ask about ganged tags for hand use or pinfed Tyvek® for a continuous run.',
				image: '/images/markets/agriculture-2.webp',
				alt: 'Rosemary pot marked with a yellow nursery tag',
				question: 'Choose an application',
				choices: [
					[
						'Seed bag',
						'Leave a clear strip at the edge for stitching so the seam misses the lot number.'
					],
					[
						'Nursery pot',
						'Allow room for a plant name, care notes and a price that staff can read from the aisle.'
					]
				],
				label: 'See tree tags',
				href: '/markets/tree-tags'
			}
		],
		heading: 'How long will the tag stay outside?',
		detail:
			'Allen-Bailey started with wooden tags for trees and shrubs. Today we print on paper, fiber and synthetic stocks. Tell us about irrigation, sunlight and handling, or send a tank wash record so we can plan space for each entry.',
		image: '/images/markets/agriculture.webp'
	},
	automotive: {
		title: 'Automotive tags & labels',
		intro:
			'Identify a component before assembly, mark a part that needs another inspection or match a set of keys to the vehicle in the service bay.',
		examples: [
			{
				heading: 'On the assembly line',
				body: 'Print a barcode for the part number and leave room for the station and inspection result. A hold, rework or scrap tag makes the next step visible when a component leaves the line. Continuous Kanban tags can travel with replenishment bins.',
				image: '/images/markets/automotive-1.webp',
				alt: 'Yellow inspection tag wired to a machined gear',
				question: 'Choose a station',
				choices: [
					[
						'Inspection',
						'Reserve fields for the part revision, inspection result and operator initials.'
					],
					['Rework', 'Include the original job number and a space for the second inspection.']
				],
				label: 'Plan barcodes',
				href: '/capabilities/variable-data'
			},
			{
				heading: 'At the service counter',
				body: 'Pair a numbered key tag with a metal ring and put the same job reference on the repair record. A multipart warranty tag gives the shop a copy when the part goes back to the supplier.',
				image: '/images/markets/automotive-2.webp',
				alt: 'Numbered service tag on a car key ring',
				question: 'Choose a handoff',
				choices: [
					[
						'Key return',
						'Match the key number to the service ticket. Keep customer contact information on the work order.'
					],
					[
						'Parts return',
						'Repeat the claim number on the part and the copy that stays at the counter.'
					]
				],
				label: 'Compare multipart tags',
				href: '/products/manifold-tags'
			}
		],
		heading: 'Original or remanufactured?',
		detail:
			'Give the part history its own line so the technician can distinguish an original equipment part from a remanufactured assembly. Send us the longest part number, a sample work order and the attachment point.',
		image: '/images/markets/automotive.webp'
	},
	'brick-and-concrete': {
		title: 'Brick & concrete tags',
		intro:
			'A cube of pavers can spend months in the yard before it reaches a contractor. Place the product ID where the crew can find it through the wrap or on the band.',
		examples: [
			{
				heading: 'Wrap, strap or stick',
				body: 'Slip a printed tag between layers of plastic, apply a label to the outside or fasten a strap tag to a steel or plastic band. Show us the wrapping sequence for your brick, block or slab so we can match the attachment to the load.',
				image: '/images/markets/brick-and-concrete-1.webp',
				alt: 'Strap tag on a pallet of red brick pavers',
				question: 'Choose the wrapping method',
				choices: [
					['Banding', 'Send the width of the band and a photo of the strap joint.'],
					[
						'Plastic wrap',
						'Show where the wrap overlaps so the tag stays visible behind a single clear layer.'
					]
				],
				label: 'Compare synthetic stocks',
				href: '/capabilities/synthetic-materials'
			},
			{
				heading: 'Instructions on the cube',
				body: 'Use the face for the product, color and batch. The reverse can show the installer how to pull pavers from different layers to blend shade variations across the finished surface.',
				image: '/images/markets/brick-and-concrete-2.webp',
				alt: 'Printed layout diagram on a wrapped pallet of gray pavers',
				question: 'Choose a printed detail',
				choices: [
					[
						'Laying pattern',
						'Supply a diagram at the actual print size. Distinguish each block size with a different outline.'
					],
					[
						'Batch code',
						'Keep the lot code near the product name so the crew can check adjacent cubes before opening them.'
					]
				],
				label: 'Plan two-sided printing',
				href: '/capabilities/full-color-printing'
			}
		],
		heading: 'From the yard to the job site',
		detail:
			'Pair a printed lot number with a barcode or QR code. If you track individual cubes, supply the unique identifiers from your inventory system. Include outdoor storage time, sunlight exposure and your laser or thermal transfer printer model.',
		image: '/images/markets/brick-and-concrete.webp'
	},
	chemical: {
		title: 'Chemical tags & labels',
		intro:
			'The same product may leave the plant in a painted drum or a plastic jug. Start with the container surface, its cleaning cycle and the text your team has approved.',
		examples: [
			{
				heading: 'Drums & returnable jugs',
				body: 'Choose an adhesive for the actual surface. For a returnable container, ask about a wash-away label and share the wash conditions. Test the printed sample on a filled container through your normal handling cycle.',
				image: '/images/markets/chemical-1.webp',
				alt: 'Batch label applied to a blue industrial drum',
				question: 'Choose a container',
				choices: [
					[
						'Painted drum',
						'Test adhesion across the curve and leave space between the ribs of the drum.'
					],
					[
						'Plastic jug',
						'Measure the flat face and send a sample of the plastic with the finish you use.'
					]
				],
				label: 'Explore adhesive labels',
				href: '/products/labels'
			},
			{
				heading: 'Valves & tank wash records',
				body: 'A wired tag or diamond deadlock gives a valve an attachment point. For wash records, a multipart tag can leave one copy with the tank and another with the operator. Compare clay-coated stock, Tyvek® and Permafibre® for the expected exposure.',
				image: '/images/markets/chemical-2.webp',
				alt: 'Valve identification tag wired to a red handwheel',
				question: 'Choose a record',
				choices: [
					[
						'Valve ID',
						'Set the equipment reference in large type so operators can read it from the aisle.'
					],
					[
						'Wash record',
						'Repeat the tank number across all copies and leave room for a date and initials.'
					]
				],
				label: 'Compare tag attachments',
				href: '/capabilities/attachments'
			}
		],
		heading: 'Bring your approved hazard artwork',
		detail:
			'Send the GHS artwork or DOT format your team uses, including exact wording, symbols, colors and size. Identify which fields change between batches so they can be printed separately. Have your reviewer approve the proof before production.',
		image: '/images/markets/chemical.webp'
	},
	'rebar-steel-fabrication': {
		title: 'Rebar & steel tags',
		intro:
			'Keep the bundle number, fabrication order and delivery destination together as steel moves from the shop floor to the loading area and job site.',
		examples: [
			{
				heading: 'Bundle identification',
				body: 'Pair a readable job number with a barcode and a color for the delivery zone. Choose a wire, cable or deadlock to suit the bundle. Tell us where the crew will read the tag once the steel is stacked.',
				image: '/images/markets/rebar-steel-fabrication-1.webp',
				alt: 'Wired bundle tag on the ends of steel reinforcing bars',
				question: 'Choose a destination',
				choices: [
					['Shop floor', 'Group bar size, cut length and quantity near the bundle code.'],
					[
						'Job site',
						'Give the delivery zone and placement reference priority so crews can sort unloaded bundles.'
					]
				],
				label: 'Compare fasteners',
				href: '/capabilities/attachments'
			},
			{
				heading: 'Shop & delivery copies',
				body: 'Use a single tag for the bundle or add a bond, carbon or carbonless flap for a second record. Continuous dot matrix tags, laser sheets and thermal transfer stock suit different printing stations.',
				image: '/images/markets/rebar-steel-fabrication-2.webp',
				alt: 'Yellow multipart job ticket on square steel tubing',
				question: 'Choose a print method',
				choices: [
					['Dot matrix', 'Check pin spacing and form length against a sample from your printer.'],
					[
						'Thermal transfer',
						'Send the print width, feed direction and a sample of your longest bundle number.'
					]
				],
				label: 'See multipart formats',
				href: '/products/manifold-tags'
			}
		],
		heading: 'What happens after printing?',
		detail:
			'If a crew writes on the tag outside or the bundle waits in an open yard, ask about Valeron® or Tyvek®, special inks and protective overlaminates. Send a sample printer file and mark where any handwritten changes go.',
		image: '/images/markets/rebar-steel-fabrication.webp'
	},
	retail: {
		title: 'Retail tags & labels',
		intro:
			'Show a price on a garment, a promotion on a display or a sold notice on furniture. Choose the tag, label and tool together so staff can update the floor quickly.',
		examples: [
			{
				heading: 'From rack to register',
				body: 'Use a die-cut hang tag for a name, SKU and price, or wrap a size label around folded clothing. For rugs and furniture, a hold or layaway tag gives staff a place to record the sale without marking the item.',
				image: '/images/markets/retail-1.webp',
				alt: 'String-tied price tag on a denim jacket',
				question: 'Choose an item',
				choices: [
					[
						'Apparel',
						'Put size and price where a shopper can see both without turning the garment.'
					],
					['Furniture', 'Allow space for a showroom location and a detachable customer reference.']
				],
				label: 'Explore merchandise tags',
				href: '/markets/merchandise-tags'
			},
			{
				heading: 'Pricing & promotions',
				body: 'Avery Dennison® hand labelers print one, two or three lines. Match the label to the tool, then choose a color, preprinted message or distinctive banner or serrated edge for the promotion.',
				image: '/images/markets/retail-2.webp',
				alt: 'Handheld pricing tool and a roll of orange labels',
				question: 'Choose a price format',
				choices: [
					[
						'Single price',
						'Use one line for the selling price and preprint a short promotional message above it.'
					],
					[
						'Markdown',
						'Use separate lines for the original price and the sale price. Confirm the largest amount fits both lines.'
					]
				],
				label: 'Explore label formats',
				href: '/products/labels'
			}
		],
		heading: 'How will staff attach it?',
		detail:
			'Ask about Swiftach® fasteners, tagging tools, cable ties, string or metal eyelets. A fine knit and a heavy rug call for different fastener strengths and lengths. Send a material sample and the model of any tool you already use.',
		image: '/images/markets/retail.webp'
	},
	service: {
		title: 'Service & repair tags',
		intro:
			'When a customer hands over a bicycle, a tool or a bag, the item and the claim check go separate ways. A matching number brings them back together.',
		examples: [
			{
				heading: 'Repair & rental counters',
				body: 'A repair ticket can carry the reported problem, work order and pickup number. For a rental fleet, use distinct colors and printed status words to separate ready-to-rent equipment from items awaiting service.',
				image: '/images/markets/service-1.webp',
				alt: 'Repair ticket tied to a bicycle handlebar',
				question: 'Choose a counter',
				choices: [
					[
						'Repair shop',
						'Leave room for the reported problem and a customer stub carrying the job number.'
					],
					[
						'Equipment rental',
						'Print the status in words and use a distinct color for each stage of the return check.'
					]
				],
				label: 'Explore stock colors',
				href: '/resources/stock-colors'
			},
			{
				heading: 'Passenger & parcel claims',
				body: 'Repeat the destination and number on each baggage stub. The station keeps one record and the passenger takes the claim check. Use an elastic loop for luggage or specify a perforated ticket for parcel check or admission.',
				image: '/images/markets/service-2.webp',
				alt: 'Numbered baggage claim tag attached to a leather suitcase',
				question: 'Choose a claim format',
				choices: [
					[
						'One stub',
						'One section stays with the bag and the passenger takes the matching number.'
					],
					['Two stubs', 'Keep the extra numbered stub at the station for reconciliation.']
				],
				label: 'See luggage tags',
				href: '/markets/hospitality'
			}
		],
		heading: 'Field service & specialty formats',
		detail:
			'Utility crews can leave a die-cut door hanger after a visit or use a key tag to identify access points. We also print triage tags from supplied formats. Include your approved layout, attachment length and any limits on customization.',
		image: '/images/markets/service.webp'
	},
	'wire-cable': {
		title: 'Wire & cable identification',
		intro:
			'From fishing leader to elevator cable, a reel may outlast several inventory counts. Keep the wire specification with the spool as the remaining length changes.',
		examples: [
			{
				heading: 'Reels & inventory',
				body: 'A die-cut spool label keeps the product code on the reel. A separate yardage tag lets the operator update the remaining length after each cut. Place the part number where it can be read with the reel on the rack.',
				image: '/images/markets/wire-cable-1.webp',
				alt: 'Cable identification label on a wooden reel of copper wire',
				question: 'Choose a location',
				choices: [
					[
						'Reel end',
						'Use the open face between the hub and rim. Measure that area before sizing the label.'
					],
					[
						'Loose coil',
						'Loop a tag through the coil where the installer can read it without unwrapping the cable.'
					]
				],
				label: 'Compare labels',
				href: '/products/labels'
			},
			{
				heading: 'Printing on the line',
				body: 'Use continuous stock for thermal transfer printing or pinfed tags and labels for a tractor-feed printer. Individual tags can ship with an attachment for crews who mark coils by hand.',
				image: '/images/markets/wire-cable-2.webp',
				alt: 'Yellow length tag on a coil of black cable',
				question: 'Choose a printing point',
				choices: [
					[
						'Production line',
						'Print the part number and original reel length from the production record.'
					],
					[
						'Cut counter',
						'Allow a write-in field for the remaining length and print the unit beside it.'
					]
				],
				label: 'Explore labels and ribbons',
				href: '/products/ribbons'
			}
		],
		heading: 'Where will the cable go?',
		detail:
			'Describe outdoor storage, underground placement or repeated handling when requesting samples. Ask about Tyvek® and other synthetic materials, and share the fastening point and the information that needs to stay legible.',
		image: '/images/markets/wire-cable.webp'
	},
	'shellfish/traceability': {
		title: 'Shellfish traceability',
		intro:
			'A printed code connects a bag to a harvest record. The crew enters the details once, then a buyer can scan the tag to retrieve the information you share.',
		examples: [
			{
				heading: 'Define the record',
				body: 'Start with your recordkeeping provider. Agree on the fields for species, growing area, date, time and any temperature readings. Decide whether each code identifies a single bag or a lot, and ask for a sample file.',
				image: '/images/markets/traceability-1.webp',
				alt: 'Shellfish lot tag with a QR code on a mesh oyster bag',
				question: 'Choose a tracking unit',
				choices: [
					['Harvest lot', 'Repeat the same lot reference across the bags from one record.'],
					[
						'Individual bag',
						'Give each bag its own identifier and link each one to the parent harvest record.'
					]
				],
				label: 'Plan variable fields',
				href: '/capabilities/variable-data'
			},
			{
				heading: 'Print & scan a sample',
				body: 'Print the identifier as a barcode or QR code alongside a readable reference. A globally unique identifier (GUID) can serve as the record key. Scan a proof with the devices your crew uses and check that it opens the intended record.',
				image: '/images/markets/traceability-2.webp',
				alt: 'Desktop printer feeding a continuous strip of harvest tags',
				question: 'Choose a test',
				choices: [
					[
						'Packing station',
						'Test a sample with the scanner used near the packing table, under the usual lighting.'
					],
					[
						'Receiving dock',
						'Ask the buyer to look up the sample with their own device and check the printed reference against the record.'
					]
				],
				label: 'Compare harvest tags',
				href: '/markets/shellfish'
			}
		],
		heading: 'Test the handoff',
		detail:
			'Record a sample harvest, scan the bag and sync the entry with your provider. Ask someone receiving the shipment to look it up. Verify what the buyer can see and keep the printed harvest information legible even when a phone is offline.',
		image: '/images/markets/shellfish.webp'
	},
	'shellfish/marketing': {
		title: 'Shellfish marketing',
		intro:
			'An oyster bag reaches more than a receiving dock. Use space on the tag to introduce the growing area and help the buyer recognize your next shipment.',
		examples: [
			{
				heading: 'Give the farm a face',
				body: 'Make the farm name and product variety easy to spot on a stack of bags. A small illustration of the shoreline or a short grower story on the reverse can explain where a particular oyster comes from.',
				image: '/images/markets/marketing-1.webp',
				alt: 'Oyster illustration printed on a tag tied to a harvest basket',
				question: 'Choose a brand detail',
				choices: [
					[
						'Farm story',
						'Pair the growing area with a sentence about the farm and leave a clear space for your mark.'
					],
					[
						'Product variety',
						'Give the variety a consistent position so buyers can sort several bags from the same farm.'
					]
				],
				label: 'Plan the artwork',
				href: '/resources/artwork'
			},
			{
				heading: 'Connect the buyer to the farm',
				body: 'A QR code can point to a farm profile, serving ideas or a reorder page. Print a short web address alongside it. If a second code is used for harvest records, label each destination clearly.',
				image: '/images/markets/marketing-2.webp',
				alt: 'Farm QR code on a tag tied to a wooden oyster crate',
				question: 'Choose a destination',
				choices: [
					[
						'Farm profile',
						'Link to a mobile page about the grower and print a short address under the code.'
					],
					[
						'Reorder page',
						'Link directly to the variety and include the product name a buyer should quote by phone.'
					]
				],
				label: 'Explore traceability',
				href: '/markets/shellfish/traceability'
			}
		],
		heading: 'Reserve the harvest fields first',
		detail:
			'Mark the areas your crew needs for the date, species and growing area on your current tag. Send both sides with your logo and the destination for each code. We can plan a second-side layout around the space that remains.',
		image: '/images/markets/shellfish.webp'
	},
	'industrial-manufacturing': {
		title: 'Industrial identification',
		intro:
			'Follow a part from the receiving bench to the finished assembly. Decide which details should travel with it and which belong on the bin.',
		heading: 'Describe the workstation',
		detail:
			'Measure the space on the part or bin. Tell us when the identifier goes on, which oils or liquids it encounters and whether it must come off before the next operation.',
		image: workshop,
		examples: [
			{
				heading: 'Identify incoming lots',
				body: 'Separate supplier information from the internal part number. Keep space for the lot, receiving date and a handwritten check. If the container is reused, plan how the previous tag comes off.',
				image: '/images/studies/wire.webp',
				alt: 'Wired part identification tag',
				question: 'Choose a reference',
				choices: [
					['Supplier lot', 'Keep the incoming lot number visible next to the supplier name.'],
					['Internal part', 'Print the internal code in the same location on each incoming lot.']
				],
				label: 'Choose a tag',
				href: '/products/tags'
			},
			{
				heading: 'Track work in progress',
				body: 'Keep the job and part number together before and after assembly. A wire or string holds a repair tag on the equipment while a multipart copy stays with the shop. Scan the barcode at each workstation.',
				image: '/images/studies/storage.webp',
				alt: 'Inventory stored for the next operation',
				question: 'Choose a handoff',
				choices: [
					['Assembly', 'Make the next operation and part revision the easiest fields to find.'],
					['Repair', 'Leave room for a fault description and retain a numbered copy for the shop.']
				],
				label: 'Test changing fields',
				href: '/capabilities/variable-data'
			},
			{
				heading: 'Make status visible',
				body: 'Print accept, hold or reject alongside the inspection date. For danger and caution tags, ask about reverse printing on Tyvek® and send the artwork your team uses for lockout and tagout.',
				image: '/images/products/colors.webp',
				alt: 'Printed tags on different stock colors',
				question: 'Choose a status',
				choices: [
					['Hold', 'Print a clear hold instruction with a field for the reviewer.'],
					['Accepted', 'Record the signoff date and the next destination alongside the status.']
				],
				label: 'Try attachments',
				href: '/capabilities/attachments'
			}
		],
		note: [
			'Check the handoff',
			'Match the finished product ID to the origin and destination on the shipping tag. For equipment that comes back for service, carry that ID onto a warranty or repair ticket so the shop can find the original order.',
			'See repair and rental tags',
			'/markets/service'
		]
	},
	healthcare: {
		title: 'Healthcare tags & labels',
		intro:
			'Plan non-clinical supply identification for storage bins, equipment rooms and internal stock movements. Use fictional records when sharing examples.',
		heading: 'Plan a supply label',
		detail:
			'Describe where the item is stored and who reads the label. Send a blank layout with field names and fictional examples only. Leave out patient and personal information.',
		image: '/images/products/labels.webp',
		examples: [
			{
				heading: 'Shelf and bin labels',
				body: 'Read the product name from the aisle and the stock code from the picking position. Keep the reorder level visible when a bin is full.',
				image: '/images/studies/health.webp',
				alt: 'Healthcare supply labels',
				question: 'Choose a location',
				choices: [
					['Shelf', 'Check the type size from the picking aisle.'],
					['Bin', 'Put the stock code above the fill line so the contents cannot hide it.']
				],
				label: 'Explore printed labels',
				href: '/products/labels'
			},
			{
				heading: 'Equipment tags',
				body: 'Check where a tag can hang without covering the manufacturer information. Mark room, asset ID and space for a date. Review the layout with the team that handles the equipment.',
				image: '/images/studies/string.webp',
				alt: 'Equipment tag with a string attachment',
				question: 'Choose an identifier',
				choices: [
					['Asset ID', 'Keep a permanent asset reference separate from the room assignment.'],
					['Room number', 'Use a replaceable location tag if the equipment moves regularly.']
				],
				label: 'Explore hanging tags',
				href: '/products/tags'
			},
			{
				heading: 'Inventory codes',
				body: 'Use a fictitious asset list to test long identifiers, leading zeros and different room codes. Scan from the angle and distance used during inventory.',
				image: '/images/studies/storage.webp',
				alt: 'Organized storage bins',
				question: 'Choose a test',
				choices: [
					['Scan distance', 'Read a sample from the highest shelf with the scanner staff use.'],
					['Code length', 'Test the longest code with leading zeros and verify the stored result.']
				],
				label: 'Review barcode options',
				href: '/capabilities/variable-data'
			}
		],
		note: [
			'Test a shelf change',
			'Move a sample bin between locations. Decide which information stays with the supply and which changes with the shelf. Put the location on a separate label if staff frequently reorganize the room.',
			'Compare surfaces',
			'/resources/material-guide'
		]
	}
};
