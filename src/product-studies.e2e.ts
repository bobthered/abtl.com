import { expect, test } from '@playwright/test';

for (const width of [390, 1440]) {
	test('photo studies, stock overlays and fixed branding at ' + width, async ({ page }) => {
		await page.setViewportSize({ width, height: 900 });
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.goto('/markets/beverage');
		const study = page.locator('[data-product-study]').first();
		await expect(study.getByRole('img').first()).toHaveAttribute('src', '/images/studies/can.webp');
		await study.getByRole('button', { name: 'Inspect print' }).click();
		await expect(study.locator('canvas:visible')).toBeVisible();
		await page.keyboard.press('Escape');
		await page.getByRole('radio', { name: 'Citrus' }).check();
		await expect(study).toContainText('GOLDEN HOUR');
		await expect(study.locator('img')).toHaveAttribute('src', '/images/studies/can.webp');
		const header = page.locator('header').first();
		await expect(header).toHaveCSS('position', 'fixed');
		await page.mouse.move(width - 5, 100);
		await expect(header.locator('a[href="/"] svg').first()).toBeInViewport();
		expect((await header.boundingBox())?.y).toBe(0);
		await page.goto('/capabilities/attachments#patch');
		const patch = page.locator('#patch');
		await expect(patch).toHaveAttribute('data-attachment-ready', 'true');
		await patch.getByRole('radio', { name: 'Red', exact: true }).check();
		await expect(patch).toContainText('Patch color: Red');
		await expect(patch.locator('img')).toHaveAttribute('src', '/images/studies/patch.webp');
		await expect(patch.locator('[data-stock-overlay]')).toHaveCount(1);
		await expect(patch.locator('[data-patch-overlay]')).toHaveCount(0);
	});
}

test('artwork has direct chapter links and keeps proof instructions visible', async ({ page }) => {
	await page.goto('/resources/artwork');
	await page.getByRole('link', { name: /Mark changing fields/ }).click();
	await expect(page.locator('#step-3')).toBeInViewport();
	await expect(page.getByText(/Print the proof at actual size/)).toBeVisible();
	await expect(page.locator('main input[type=checkbox],main a[download]')).toHaveCount(0);
});
for (const width of [390, 1440])
	test('product examples reveal the matching photograph at ' + width, async ({ page }) => {
		await page.setViewportSize({ width, height: 900 });
		await page.goto('/products/attachments');
		await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
		const details = page.locator('#details details');
		await details.nth(1).locator('summary').press('Enter');
		await expect(details.nth(1).getByRole('link', { name: 'Try string finishes' })).toBeVisible();
		await expect(details.first()).not.toHaveAttribute('open', '');
		const photo = page.locator('#details img[src$="/string.webp"]:visible');
		await expect(photo).toHaveCSS('opacity', '1');
		await expect(photo).toBeInViewport();
	});
