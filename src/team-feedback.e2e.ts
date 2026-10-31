import { expect, test } from '@playwright/test';

test('review choices persist independently and URL overrides select a shared variant', async ({
	page
}) => {
	await page.goto('/?heroColor=purple&heroVisual=quiet');
	await expect(page.locator('[data-production-counter]')).not.toHaveText('Calculating...', {
		timeout: 60000
	});
	await expect(page.getByRole('radio', { name: 'B - ABTL purple' })).toBeChecked();
	await expect(page.getByRole('radio', { name: 'B - Quiet presentation' })).toBeChecked();
	await page.goto('/');
	await expect(page.getByRole('radio', { name: 'B - ABTL purple' })).toBeChecked();
	await page.getByRole('radio', { name: 'A - Classic' }).check();
	await expect(page.getByRole('radio', { name: 'B - Quiet presentation' })).toBeChecked();
});

test('stock resources retain legacy links and expose current navigation', async ({ page }) => {
	await page.goto('/capabilities/stock-colors?source=review');
	await expect(page).toHaveURL(/resources\/stock-colors\?source=review$/);
	await expect(page.locator('main')).toBeVisible();
});

for (const path of [
	'/markets/industrial-manufacturing',
	'/markets/healthcare',
	'/products/manifold-tags',
	'/products/ribbons',
	'/capabilities/finishing'
]) {
	test(`expanded content renders at ${path}`, async ({ page }) => {
		const response = await page.goto(path);
		expect(response?.status()).toBe(200);
		await expect(page.locator('main h1')).toBeVisible();
		await expect(page.locator('main a[href="/contact"]').first()).toBeVisible();
	});
}
