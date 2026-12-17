import { shellfishGuides } from '../../data/navigation';

// Local fragments open the relevant section. Other paths lead to related tools or examples.
export const quickLinks: Record<string, [label: string, href: string][]> = {
	'/products/labels': [
		['Full-color printing', '/capabilities/full-color-printing'],
		['Variable data', '/capabilities/variable-data'],
		['Beverage labels', '/markets/beverage']
	],
	'/products/ribbons': [
		['Labels and ribbon options', '#details'],
		['Variable data studio', '/capabilities/variable-data#variable-studio-heading']
	],
	'/products/manifold-tags': [
		['Manifold tag options', '#details'],
		['Numbering and variable data', '/capabilities/variable-data']
	],
	'/products/attachments': [
		['Wire', '/capabilities/attachments#wire'],
		['String', '/capabilities/attachments#string'],
		['Elastic', '/capabilities/attachments#elastic'],
		['Reinforcement patches', '/capabilities/attachments#patch']
	],
	'/products/tags': [
		['Merchandise tags', '/markets/merchandise-tags'],
		['Tree tags', '/markets/tree-tags'],
		['Synthetic materials', '/capabilities/synthetic-materials'],
		['Tag studio', '/work#studio']
	],
	'/capabilities/attachments': [
		['Patch', '#patch'],
		['Eyelets', '#eyelets'],
		['Wire', '#wire'],
		['String', '#string'],
		['Elastic', '#elastic']
	],
	'/capabilities/finishing': [
		['Finishing options', '#details'],
		['Patches and eyelets', '/capabilities/attachments#patch']
	],
	'/capabilities/full-color-printing': [
		['Four-color process', '#process-heading'],
		['Two-sided printing', '#process-sides-heading']
	],
	'/capabilities/shipping': [
		['Domestic shipping', '#shipping-domestic-heading'],
		['International shipping', '#shipping-international-heading']
	],
	'/capabilities/synthetic-materials': [
		['Weather resistance', '#synthetic-weather-heading'],
		['Compare materials', '#synthetic-material-heading']
	],
	'/capabilities/variable-data': [['Variable data studio', '#variable-studio-heading']],
	'/capabilities/warehousing': [
		['Production runs', '#warehouse-volume-heading'],
		['Stock releases', '#warehouse-shelf-heading'],
		['Delivery timing', '#warehouse-timing-heading']
	],
	'/markets/agriculture': [
		['At harvest', '#example-0'],
		['Seed bags & nursery stock', '#example-1']
	],
	'/markets/automotive': [
		['On the assembly line', '#example-0'],
		['At the service counter', '#example-1']
	],
	'/markets/brick-and-concrete': [
		['Wrap, strap or stick', '#example-0'],
		['Instructions on the cube', '#example-1']
	],
	'/markets/chemical': [
		['Drums & returnable jugs', '#example-0'],
		['Valves & tank wash records', '#example-1']
	],
	'/markets/rebar-steel-fabrication': [
		['Bundle identification', '#example-0'],
		['Shop & delivery copies', '#example-1']
	],
	'/markets/retail': [
		['From rack to register', '#example-0'],
		['Pricing & promotions', '#example-1']
	],
	'/markets/service': [
		['Repair & rental counters', '#example-0'],
		['Passenger & parcel claims', '#example-1']
	],
	'/markets/wire-cable': [
		['Reels & inventory', '#example-0'],
		['Printing on the line', '#example-1']
	],
	'/markets/beverage': [
		['Can labels', '#beverage-beer'],
		['Growler tags', '#beverage-growlers'],
		['Wine labels', '#beverage-wine']
	],
	'/markets/fire-suppression': [
		['Inspection tags', '#tags'],
		['Service labels', '#labels'],
		['Neck collars', '#collars']
	],
	'/markets/healthcare': [
		['Healthcare applications', '#example-0'],
		['Variable data', '/capabilities/variable-data']
	],
	'/markets/hospitality': [
		['Luggage claim tags', '#luggage-claim'],
		['Guest services', '#hospitality-applications'],
		['Door hangers', '#guest-room']
	],
	'/markets/industrial-manufacturing': [
		['Industrial applications', '#example-0'],
		['Synthetic materials', '/capabilities/synthetic-materials']
	],
	'/markets/merchandise-tags': [
		['Tag colors', '#merchandise-colors'],
		['Tag sizes', '#merchandise-sizes']
	],
	'/markets/shellfish': [
		['Standard tags', '#shellfish-standard'],
		['Pinfed tags', '#shellfish-pinfed'],
		['Sheeted tags', '#shellfish-sheets'],
		...shellfishGuides.map(({ label, href }): [string, string] => [label, href])
	],
	'/markets/tree-tags': [
		['Standard tree tags', '#tree-standard'],
		['Custom die cuts', '#tree-die-cut']
	],
	'/resources/artwork': [
		['Finished size', '#step-0'],
		['Graphics', '#step-1'],
		['Color and stock', '#step-2'],
		['Changing fields', '#step-3']
	],
	'/resources/material-guide': [
		['Paper', '#step-0'],
		['Synthetic stock', '#step-1'],
		['Adhesive labels', '#step-2']
	],
	'/resources/ordering': [
		['Project details', '#step-0'],
		['Versions', '#step-1'],
		['Delivery', '#step-2']
	],
	'/resources/stock-colors': [
		['Printed examples', '#stock-examples-heading'],
		['Color studio', '#stock-count-heading'],
		['Paper samples', '#stock-samples-heading']
	]
};
