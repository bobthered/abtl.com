import { expect, test } from '@playwright/test';

for (const [route, selector] of [
	['/about', 'main button[aria-haspopup="dialog"]'],
	['/resources/stock-colors', '[data-stock-photo-color]']
]) {
	test(`shared cards reveal fixed-size media without zoom on ${route}`, async ({ page }) => {
		await page.setViewportSize({ width: 1440, height: 1000 });
		await page.goto(route);
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'light', { timeout: 60000 });
		const card = page.locator(selector).first();
		await card.scrollIntoViewIfNeeded();
		await expect(card).toHaveCSS('opacity', '1');
		await page.mouse.move(0, 0);
		const media = card.locator('[data-bento-media]').first();
		const surface = card.locator('[data-bento-surface]');
		const initial = (await media.boundingBox())!;
		const layout = (await card.boundingBox())!;
		const restingClip = await media.evaluate((node) => getComputedStyle(node).clipPath);
		expect(restingClip).toContain('4px');
		await card.hover();
		if (route === '/resources/stock-colors') {
			// A moving marquee can carry the hovered item away; keyboard focus holds its interaction.
			await page.keyboard.press('Tab');
			await card.focus();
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
