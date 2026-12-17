import { error } from '@sveltejs/kit';
import { markets } from './_components/markets';
import { navigation } from '#lib/data/navigation.js';
import type { PageServerLoad } from './$types';

const links = navigation.find(({ href }) => href === '/markets')!.children;

export const load: PageServerLoad = ({ params }) => {
	const slug = params.market;
	if (!Object.hasOwn(markets, slug)) error(404, 'Market not found');
	const [market, guide] = slug.split('/');
	const label = links.find(({ href }) => href === '/markets/' + market)!.label;
	return { content: markets[slug], guide, label };
};
