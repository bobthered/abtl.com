import { expect, test } from '@playwright/test';
for (const route of ['/markets/fire-suppression', '/capabilities/full-color-printing']) {
	for (const reducedMotion of ['reduce', 'no-preference'] as const) {
		test(
			'front and back details keep the photo fixed on ' + route + ' with ' + reducedMotion,
			async ({ page }) => {
				await page.emulateMedia({ reducedMotion });
				await page.goto(route);
				await expect(page.locator('html')).toHaveAttribute('data-site-theme', /./);
				const panel = page.locator('[data-flip-preview]');
				const photo = panel.locator('xpath=ancestor::*[@data-product-study]').locator('img');
				const source = await photo.getAttribute('src');
				const front = await panel.innerText();
				await panel.getByRole('button', { name: 'View back' }).press('Enter');
				await expect(panel).toHaveAttribute('data-flip-side', 'back');
				await expect(photo).toHaveAttribute('src', source!);
				await panel.getByRole('button', { name: 'View front' }).press('Space');
				await expect(panel).toHaveText(front, { useInnerText: true });
			}
		);
	}
}
