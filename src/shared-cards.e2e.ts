import { expect, test } from '@playwright/test';

for (const [route, selector] of [
	['/about', 'main button[aria-haspopup="dialog"]'],
	['/resources/stock-colors', '[data-stock-photo-color]']
]) {
	test(`shared cards reveal fixed-size media without zoom on ${route}`, async ({ page }) => {
		await page.setViewportSize({ width: 1440, height: 1000 });
		await page.goto(route);
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'light', { timeout: 60000 });
		await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
		const isStockGallery = route === '/resources/stock-colors';
		const cards = page.locator(selector);
		await page.mouse.move(0, 0);
		if (isStockGallery) {
			// The gallery starts on a random stock. Pause it over the top padding, then pick a visible sample.
			const gallery = page.getByRole('region', { name: 'Stock tag colors in use' });
			await gallery.hover({ position: { x: 20, y: 5 } });
		} else {
			await cards.first().scrollIntoViewIfNeeded();
		}
		const index = isStockGallery
			? await cards.evaluateAll((nodes) =>
					nodes.findIndex((node) => {
						const { left, right } = node.getBoundingClientRect();
						return left > 0 && right < innerWidth;
					})
				)
			: 0;
		expect(index).toBeGreaterThanOrEqual(0);
		const card = cards.nth(index);
		await expect(card).toHaveCSS('opacity', '1');
		const media = card.locator('[data-bento-media]').first();
		const surface = card.locator('[data-bento-surface]');
		const initial = (await media.boundingBox())!;
		const layout = (await card.boundingBox())!;
		const restingClip = await media.evaluate((node) => getComputedStyle(node).clipPath);
		expect(restingClip).toContain('4px');
		await card.hover();
		if (isStockGallery) {
			await expect(media.locator('img')).toHaveCSS('filter', 'none');
			await expect(media.locator('[data-stock-overlay]')).toHaveCount(0);
		} else {
			await expect(media.locator('img')).toHaveCSS('filter', 'grayscale(0)');
			await expect(media.locator('[data-stock-overlay]')).toHaveCSS('opacity', '0');
		}
		await expect
			.poll(() => media.evaluate((node) => getComputedStyle(node).clipPath))
			.toContain('inset(0px');
		expect((await media.boundingBox())!.width).toBeCloseTo(initial.width);
		expect((await media.boundingBox())!.height).toBeCloseTo(initial.height);
		await expect
			.poll(async () => (await surface.boundingBox())!.width)
			.toBeCloseTo(layout.width + 8, 0);
		expect((await card.boundingBox())!.width).toBeCloseTo(layout.width);
		await expect(card.locator('[data-bento-outline]')).toHaveCSS('opacity', '0.6');
		for (const image of await media.locator('img').all()) {
			await expect(image).toHaveCSS('scale', 'none');
			await expect(image).toHaveCSS('transform', 'none');
		}
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await expect(media).toHaveCSS('clip-path', 'none');
		await expect
			.poll(async () => (await media.boundingBox())!.width)
			.toBeCloseTo(initial.width - 8, 0);
		await expect
			.poll(async () => (await surface.boundingBox())!.width)
			.toBeCloseTo(layout.width, 0);
		await page.setViewportSize({ width: 390, height: 900 });
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
			true
		);
	});
}
