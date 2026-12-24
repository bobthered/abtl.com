import { markets } from './[...market]/_components/markets';
import { navigation } from '#lib/data/navigation.js';
import type { PageServerLoad } from './$types';

// The six interactive markets have separate pages. Send only directory details to the browser.
const covers: Record<string, string> = {
	beverage: '/images/products/terra.webp',
	'fire-suppression': '/images/studies/fire.webp',
	hospitality: '/images/studies/guest.webp',
	'merchandise-tags': '/images/products/alder.webp',
	shellfish: '/images/studies/shellfish.webp',
	'tree-tags': '/images/orbit/evergreen.webp'
};

const directory = navigation
	.find(({ href }) => href === '/markets')!
	.children.map((link) => {
		const slug = link.href.slice('/markets/'.length);
		return { ...link, image: covers[slug] ?? markets[slug].image };
	});

export const load = (() => ({ directory })) satisfies PageServerLoad;
