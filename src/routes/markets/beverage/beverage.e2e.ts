import { expect, test } from '@playwright/test';
import { beerConcepts, wineConcepts } from './_components/options';

for (const colorScheme of ['light', 'dark'] as const) {
	for (const width of [390, 1440]) {
		test(`beverage examples work at ${width}px in ${colorScheme}`, async ({ page, request }) => {
			await page.setViewportSize({ width, height: 1000 });
			await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
			await page.goto('/markets/beverage');
			await expect(page.locator('[data-beverage-ready]')).toHaveAttribute(
				'data-beverage-ready',
				'true'
			);
			await expect(page).toHaveTitle('Beverage | Allen-Bailey Tag & Label');
			await expect(page.locator('[data-content-body] > section')).toHaveCount(3);
			const beer = page.locator('[data-beer-preview]');
			for (const concept of beerConcepts) {
				await page.getByRole('radio', { name: concept.name, exact: true }).check();
				await expect(beer).toContainText(concept.title);
				await expect(page.getByText(concept.description)).toBeVisible();
			}
			const wine = page.locator('[data-flip-preview]');
			for (const concept of wineConcepts) {
				await page.getByRole('radio', { name: concept.name, exact: true }).check();
				await expect(wine).toContainText(concept.name);
				await wine.getByRole('button', { name: 'View back' }).click();
				await expect(wine).toContainText('Tasting notes');
				await wine.getByRole('button', { name: 'View front' }).click();
			}
			const elasticGroup = page.getByRole('radiogroup', { name: 'Growler elastic color' });
			await elasticGroup.getByRole('radio', { name: 'White', exact: true }).check();
			await expect(page.locator('[data-growler-preview]')).toContainText('White elastic');
			await expect(page.locator('[data-product-study] img')).toHaveCount(3);
			await elasticGroup.getByRole('radio', { name: 'Black', exact: true }).focus();
			await elasticGroup.getByRole('radio', { name: 'Black', exact: true }).press('ArrowRight');
			await expect(elasticGroup.getByRole('radio', { name: 'White', exact: true })).toBeChecked();
			await expect(page.locator('[data-content-cta] a')).toHaveAttribute(
				'href',
				'/contact#contact-inquiry'
			);
			expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
				true
			);
			expect(
				(await request.get('/markets?source=beverage', { maxRedirects: 0 })).headers().location
			).toBe('/markets/fire-suppression?source=beverage');
			await page.screenshot({
				path: `.svelte-kit/beverage-${width}-${colorScheme}.png`,
				fullPage: true
			});
		});
	}
}

test('beverage defaults render without JavaScript', async ({ browser }) => {
	const context = await browser.newContext({
		javaScriptEnabled: false,
		viewport: { width: 390, height: 1000 }
	});
	const page = await context.newPage();
	await page.goto('/markets/beverage');
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	await expect(page.getByRole('radio', { name: 'Coastal', exact: true })).toBeChecked();
	await expect(page.locator('[data-beer-preview]')).toContainText('TIDE LINE');
	await expect(page.locator('[data-growler-preview]')).toHaveCount(1);
	await expect(page.locator('[data-content-cta] a')).toHaveAttribute(
		'href',
		'/contact#contact-inquiry'
	);
	await context.close();
});
