import { expect, test } from '@playwright/test';

for (const colorScheme of ['light', 'dark'] as const) {
	test(`about page tells the company story in ${colorScheme} mode`, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
		for (const width of [1440, 390]) {
			await page.setViewportSize({ width, height: 1000 });
			const response = width === 1440 ? await page.goto('/about') : await page.reload();
			expect(response?.status()).toBe(200);
			await expect(page).toHaveTitle('About | Allen-Bailey Tag & Label');
			await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
			await expect(page.getByRole('heading', { level: 1 })).toHaveText('Our first tag was wood.');
			await expect(page.locator('main')).toContainText('1911');
			await expect(page.locator('main')).toContainText('2018');
			await expect(page.locator('main')).toContainText('Samuel Allen and James Bailey');
			await expect(page.locator('main')).toContainText('Dansville');
			await expect(page.locator('main')).toContainText('four major railroad lines');
			await expect(page.locator('main')).toContainText('1991');
			await expect(page.locator('main')).toContainText('Caledonia, New York');
			await expect(page.locator('main a[href="/careers"]')).toBeVisible();
			expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
				true
			);
			for (const photo of await page.locator('main img').all()) {
				await photo.scrollIntoViewIfNeeded();
				await expect
					.poll(() =>
						photo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)
					)
					.toBe(true);
			}
			await page.evaluate(() => scrollTo(0, 0));
			await page.screenshot({
				path: `test-results/about-${colorScheme}-${width}.png`,
				fullPage: true
			});
		}
	});
}

test('about story remains readable without JavaScript', async ({ browser, baseURL }) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	const page = await context.newPage();
	await page.goto(`${baseURL}/about`);
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'From the archives.' })).toBeVisible();
	await expect(page.locator('main')).toContainText('1911');
	await context.close();
});

test('the archive opens full-size photographs and restores focus', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/about');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await expect(page.locator('#our-story li')).toHaveCount(7);
	await expect(page.locator('#our-story img')).toHaveCount(7);
	const image = page.locator('#our-story button[aria-haspopup="dialog"]').first();
	await image.click();
	const dialog = page.getByRole('dialog');
	await expect(dialog).toBeVisible();
	await expect(dialog.getByRole('img')).toHaveAttribute('src', /archive-horse-drawn-tag-wagon/);
	await expect(dialog.getByRole('img')).toHaveCSS('filter', 'none');
	await expect(dialog.locator('[data-stock-overlay]')).toHaveCount(0);
	await page.keyboard.press('Escape');
	await expect(image).toBeFocused();
});

test('About SSR stays small across repeated requests', async ({ request }) => {
	for (let index = 0; index < 20; index++) {
		const response = await request.get('/about');
		expect(response.ok()).toBe(true);
		const html = await response.text();
		// Terrain geometry must remain external, rather than allocating megabyte SSR strings.
		expect(Buffer.byteLength(html)).toBeLessThan(500000);
		expect(html).toContain('/images/about/archive-wooden-nursery-tag-wide.webp');
		expect(html).not.toContain('new-york-terrain.json');
		await response.dispose();
	}
});
