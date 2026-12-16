import { expect, test } from '@playwright/test';
test('full-color printing separates the photograph and combines selected inks', async ({
	page
}) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/capabilities/full-color-printing');
	await expect(page.locator('[data-topic-ready=true]')).toBeVisible();
	const studio = page.locator('[data-process-section="process"]');
	const panel = studio.locator('[data-print-study]');
	await expect(panel.locator('[data-stock-overlay]')).toBeVisible();
	await panel.scrollIntoViewIfNeeded();
	await studio.locator('[data-process-register]').click();
	const canvas = panel.locator('canvas');
	const pixels = () => canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL());
	await expect
		.poll(() =>
			canvas.evaluate(
				(c: HTMLCanvasElement) => c.getContext('2d')!.getImageData(12, 12, 1, 1).data[3]
			)
		)
		.toBe(255);
	const initial = await pixels();
	await studio.locator('[data-process-ink="C"]').click();
	await expect(panel).toContainText('3 of 4 inks active');
	await expect.poll(pixels).not.toBe(initial);
	await page.locator('[data-process-flip]').click();
	await expect(page.locator('[data-flip-preview]')).toContainText('Fragrance story');
	await expect(panel).toContainText('3 of 4 inks active');
	await studio.getByRole('button', { name: 'All four inks' }).click();
	await expect.poll(pixels).toBe(initial);
	await studio.locator('[data-process-register]').click();
	await expect(canvas).toHaveCount(0);
	await expect(panel.locator('img')).toBeVisible();
});
