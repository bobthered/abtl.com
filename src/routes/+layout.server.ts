import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ locals, url }) => ({
	isShopSignedIn: Boolean(locals.shopMember),
	pathname: url.pathname
});
