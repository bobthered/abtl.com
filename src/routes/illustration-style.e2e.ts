import { expect, test } from '@playwright/test';
for (const colorScheme of ['light', 'dark'] as const) {
	test(
		'Product photos have stock overlays and no vector illustrations in ' + colorScheme,
		async ({ page }) => {
			test.setTimeout(120000);
			await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
			for (const route of [
				'markets/beverage',
				'markets/hospitality',
				'markets/tree-tags',
				'markets/fire-suppression',
				'markets/shellfish',
				'markets/merchandise-tags',
				'capabilities/full-color-printing',
				'capabilities/variable-data',
				'capabilities/attachments',
				'capabilities/synthetic-materials',
				'capabilities/warehousing',
				'resources/stock-colors'
			]) {
				await page.goto('/' + route);
				await expect(page.locator('html')).toHaveAttribute('data-site-theme', /./);
				const studies = page.locator('[data-product-study],[data-print-study]');
				await expect(studies.first()).toBeVisible();
				for (const study of await studies.all()) {
					const image = study.locator('img').first();
					await expect(image).not.toHaveCSS('filter', /grayscale|invert/);
					await expect(study.locator('[data-stock-overlay]')).toHaveCount(1);
					await expect(study.locator('svg:not(.lucide)')).toHaveCount(0);
					await image.scrollIntoViewIfNeeded();
					await image.evaluate((image: HTMLImageElement) => image.decode());
				}
			}
		}
	);
}
