import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ locals, url }) => ({
	isShopSignedIn: Boolean(locals.shopMember),
	// Share the random seed with hydration so photos never flash a different tint.
	overlaySeed: Math.floor(Math.random() * 4294967296),
	pathname: url.pathname
});
