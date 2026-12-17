import { expect, test } from '@playwright/test';

const destinations = {
	agriculture: 'agriculture',
	automotive: 'automotive',
	'brick-and-concrete': 'brick-and-concrete',
	chemical: 'chemical',
	'fire-extinguisher': 'fire-suppression',
	'general-industrial': 'industrial-manufacturing',
	hospitality: 'hospitality',
	'rebar-steel-fabrication': 'rebar-steel-fabrication',
	retail: 'retail',
	service: 'service',
	shellfish: 'shellfish',
	'shellfish-marketing-opportunities': 'shellfish/marketing',
	'shellfish-traceability': 'shellfish/traceability',
	'wire-cable': 'wire-cable'
};

test('published market links preserve queries and reach the directory destinations', async ({
	request
}) => {
	for (const [slug, target] of Object.entries(destinations)) {
		const response = await request.get('/' + slug + '/?ref=print', { maxRedirects: 0 });
		expect(response.status(), slug).toBe(308);
		expect(response.headers().location).toBe('/markets/' + target + '?ref=print');
	}
});

test('market directory, product examples and quote links work without scripts', async ({
	browser
}) => {
	const page = await browser.newPage({
		javaScriptEnabled: false,
		viewport: { width: 390, height: 844 }
	});
	await page.goto('/markets');
	const main = page.locator('main');
	const links = await main
		.locator('a')
		.evaluateAll((links) => links.map((link) => link.getAttribute('href')));
	expect(links).toHaveLength(18);
	for (const target of Object.values(destinations)) expect(links).toContain('/markets/' + target);
	for (const target of [
		'agriculture',
		'automotive',
		'brick-and-concrete',
		'chemical',
		'rebar-steel-fabrication',
		'retail',
		'service',
		'wire-cable',
		'shellfish/traceability',
		'shellfish/marketing',
		'healthcare',
		'industrial-manufacturing'
	]) {
		const response = await page.goto('/markets/' + target);
		expect(response?.status(), target).toBe(200);
		await expect(main.locator('h1')).toBeVisible();
		const chapters = ['healthcare', 'industrial-manufacturing'].includes(target) ? 3 : 2;
		await expect(main.locator('[data-content-title] img')).toHaveCount(1);
		await expect(main.locator('[data-content-title] nav a')).toHaveCount(chapters);
		await expect(main.locator('[data-content-body] > section')).toHaveCount(chapters);
		await expect(main.locator('[data-product-study]')).toHaveCount(chapters);
		await expect(main.locator('[data-stock-overlay]')).toHaveCount(chapters + 1);
		await expect(main.locator('a[href="/contact#contact-inquiry"]')).toBeVisible();
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
			target
		).toBe(true);
	}
	await page.close();
});

test('site search opens the shellfish traceability guide', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/markets');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await page.getByRole('button', { name: 'Search site' }).click();
	const dialog = page.getByRole('dialog', { name: 'Search Allen-Bailey' });
	const query = dialog.getByRole('searchbox');
	await query.fill('traceability');
	await query.press('Enter');
	await expect(page).toHaveURL(/\/markets\/shellfish\/traceability$/);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Shellfish traceability');
});

test('market shortcuts stay to the right of both market columns and product choices work', async ({
	page
}) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/markets');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await page.getByRole('banner').getByRole('button', { name: 'Markets', exact: true }).hover();
	const menu = page.locator('[data-nav-panel]:not([inert])');
	const first = menu.getByRole('link', { name: 'Agriculture', exact: true });
	const last = menu.getByRole('link', { name: 'Wire & Cable', exact: true });
	await first.hover();
	const shortcut = menu.getByRole('link', { name: 'At harvest' });
	await expect(shortcut).toBeVisible();
	expect((await first.boundingBox())!.x).toBeLessThan((await last.boundingBox())!.x);
	expect((await last.boundingBox())!.x).toBeLessThan((await shortcut.boundingBox())!.x);
	await shortcut.click();
	await expect(page).toHaveURL(/agriculture#example-0$/);
	const options = page.getByRole('radiogroup', { name: 'Choose a container' });
	await expect(options.getByRole('radio').first()).toBeChecked();
	await options.getByRole('radio').first().focus();
	await page.keyboard.press('ArrowRight');
	await expect(page.getByText(/Place the pallet label/)).toBeVisible();
	await expect(page.locator('[data-product-study] button[aria-label="Inspect print"]')).toHaveCount(
		2
	);
});
