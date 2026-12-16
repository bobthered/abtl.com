import { expect, test } from '@playwright/test';
for (const colorScheme of ['light', 'dark'] as const) {
	for (const width of [390, 1440]) {
		test(`tree tags show dedicated standard and die-cut previews at ${width}px in ${colorScheme}`, async ({
			page
		}) => {
			await page.setViewportSize({ width, height: 1000 });
			await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
			await page.goto('/markets/tree-tags');
			await expect(page.locator('[data-tree-tags-ready]')).toHaveAttribute(
				'data-tree-tags-ready',
				'true'
			);
			await expect(page).toHaveTitle('Tree Tags | Allen-Bailey Tag & Label');
			await expect(page.locator('[data-content-body] > section')).toHaveCount(2);
			const standardSection = page.locator('#tree-standard');
			const standard = standardSection.locator('[data-flip-preview]');
			const dieCut = page.locator('#tree-die-cut [data-flip-preview]');
			await expect(standardSection.getByRole('textbox')).toHaveCount(3);
			await expect(page.locator('#tree-die-cut').getByRole('textbox')).toHaveCount(0);
			await standardSection
				.getByRole('textbox', { name: 'Farm or company name' })
				.fill('Forest Ridge Nursery');
			await standardSection
				.getByRole('textbox', { name: 'Tree type', exact: true })
				.fill('Balsam Fir');
			await standardSection.getByRole('textbox', { name: 'Record number' }).fill('F-2094');
			for (const pane of [standard, dieCut]) {
				await expect(pane).toContainText('Balsam Fir');
				await expect(pane).toContainText('F-2094');
			}
			await expect(standard).toContainText('Forest Ridge Nursery');
			await standard.getByRole('button', { name: 'View back' }).click();
			await expect(standard).toContainText('Planting date');
			await expect(dieCut).toHaveAttribute('data-flip-side', 'front');
			await dieCut.getByRole('button', { name: 'View back' }).press('Space');
			await expect(dieCut).toContainText('Forest Ridge Nursery');
			await expect(dieCut).toContainText('Care instructions');
			expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
				true
			);
		});
	}
}

test('tree tags render both formats and default details without JavaScript', async ({
	browser
}) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	const page = await context.newPage();
	await page.goto('/markets/tree-tags');
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	await expect(page.locator('#tree-standard').getByRole('textbox')).toHaveCount(3);
	await expect(page.locator('[data-product-study] img')).toHaveCount(2);
	await expect(page.locator('[data-flip-preview]').first()).toContainText('Your Tree Farm');
	await context.close();
});
