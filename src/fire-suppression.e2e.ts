import { expect, test } from '@playwright/test';
import { collars, labels, tags } from './routes/markets/fire-suppression/_components/products';

for (const colorScheme of ['light', 'dark'] as const) {
	for (const width of [390, 1440]) {
		test(`fire suppression products work at ${width}px in ${colorScheme}`, async ({ page }) => {
			await page.setViewportSize({ width, height: 1000 });
			await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
			await page.goto('/markets/fire-suppression');
			await expect(page.locator('[data-fire-suppression-ready]')).toHaveAttribute(
				'data-fire-suppression-ready',
				'true'
			);
			await expect(page).toHaveTitle('Fire Suppression | Allen-Bailey Tag & Label');
			await expect(page.locator('[data-content-title] h1')).toHaveCount(1);
			await expect(page.locator('[data-content-body] > section')).toHaveCount(3);
			await expect(page.locator('[data-content-cta]').getByRole('link')).toHaveAttribute(
				'href',
				'/contact#contact-inquiry'
			);
			const tagGroup = page.getByRole('radiogroup', { name: 'Fire-service tag type' });
			for (const product of tags) {
				await tagGroup.getByRole('radio', { name: product.name, exact: true }).check();
				await expect(page.locator('[data-flip-preview]')).toContainText(product.fields.join(' / '));
				await expect(
					page.getByRole('heading', { name: product.headline, exact: true })
				).toBeVisible();
			}
			await tagGroup.getByRole('radio', { name: 'Empty / in use tags' }).check();
			const tag = page.locator('[data-flip-preview]');
			await tag.getByRole('button', { name: 'View back' }).click();
			await expect(tag).toContainText('In use');
			await tag.getByRole('button', { name: 'View front' }).click();
			await expect(tag).toContainText('Empty');
			const labelGroup = page.getByRole('radiogroup', { name: 'Fire-service label type' });
			await expect(labelGroup.getByRole('radio')).toHaveCount(labels.length);
			for (const product of labels) {
				await labelGroup.getByRole('radio', { name: product.name, exact: true }).check();
				await expect(page.locator('[data-fire-label-preview]')).toContainText(
					product.fields.join(' / ')
				);
				await expect(
					page.getByRole('heading', { name: product.headline, exact: true })
				).toBeVisible();
			}
			const collarGroup = page.getByRole('radiogroup', { name: 'Collar size' });
			for (const collar of collars) {
				await collarGroup
					.getByRole('radio', { name: collar.name + ' / ' + collar.color, exact: true })
					.check();
				await expect(page.locator('[data-fire-collar-preview]')).toContainText(collar.color);
			}
			await collarGroup.getByRole('radio').first().press('ArrowRight');
			await expect(collarGroup.getByRole('radio').nth(1)).toBeChecked();
			expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
				true
			);
		});
	}
}

test('market navigation starts fresh and the root redirects without JavaScript', async ({
	browser,
	request
}) => {
	const response = await request.get('/markets?source=menu', { maxRedirects: 0 });
	expect(response.status()).toBe(308);
	expect(response.headers().location).toBe('/markets/fire-suppression?source=menu');
	for (const old of ['equipment-service', 'retail', 'outdoor']) {
		expect((await request.get(`/markets/${old}`)).status()).toBe(404);
	}
	const context = await browser.newContext({ javaScriptEnabled: false });
	const page = await context.newPage();
	await page.goto('/markets');
	await expect(page).toHaveURL(/markets\/fire-suppression$/);
	for (const product of [...tags, ...labels]) {
		await expect(page.getByText(product.name, { exact: true }).first()).toBeAttached();
	}
	await expect(page.getByRole('heading', { name: 'Neck collars' })).toBeAttached();
	await context.close();
});
