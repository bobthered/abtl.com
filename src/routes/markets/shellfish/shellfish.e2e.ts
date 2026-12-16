import { expect, test } from '@playwright/test';
import { tagExamples } from './_components/examples';

for (const colorScheme of ['light', 'dark'] as const) {
	for (const width of [390, 1440]) {
		test(`shellfish formats and records work at ${width}px in ${colorScheme}`, async ({ page }) => {
			await page.setViewportSize({ width, height: 1000 });
			await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
			await page.goto('/markets/shellfish');
			await expect(page.locator('[data-shellfish-ready]')).toHaveAttribute(
				'data-shellfish-ready',
				'true'
			);
			await expect(page).toHaveTitle('Shellfish | Allen-Bailey Tag & Label');
			await expect(page.locator('[data-content-body] > section')).toHaveCount(3);
			await expect(page.locator('[data-content-cta] a')).toHaveAttribute(
				'href',
				'/contact#contact-inquiry'
			);
			await page
				.getByRole('textbox', { name: 'Company or harvester name' })
				.fill('Example Shellfish Co.');
			await page
				.getByRole('textbox', { name: 'Harvest area', exact: true })
				.fill('Example growing area');
			const standard = page.locator('[data-flip-preview]');
			const front = standard;
			await expect(front).toContainText('Example Shellfish Co.');
			for (const example of tagExamples) {
				await page.getByRole('radio', { name: example.name, exact: true }).check();
				await expect(front).toContainText(example.heading);
				await expect(page.locator('[data-shellfish-pinfed]')).toContainText(example.heading);
			}
			const clams = page.getByRole('radio', { name: 'Clams', exact: true });
			await clams.check();
			await standard.getByRole('button', { name: 'View back' }).click();
			await expect(standard).toContainText('Example growing area');
			await expect(standard).toContainText('Clams');
			await clams.press('ArrowRight');
			await expect(standard).toContainText('Mussels');
			const pinfed = page.locator('[data-shellfish-pinfed]');
			await pinfed.getByRole('button', { name: 'Advance the strip' }).click();
			await expect(pinfed).toContainText('Record 002');
			await pinfed.getByRole('button', { name: 'Reset the feed' }).click();
			await expect(pinfed).toContainText('Record 001');
			const sheet = page.locator('[data-shellfish-laser]');
			await expect(sheet).toContainText('6 copies');
			await page.getByRole('radio', { name: 'Four-up gang' }).check();
			await expect(sheet).toContainText('4 copies');
			for (const pane of [pinfed, sheet]) {
				await expect(pane).toContainText('Mussels');
				await expect(pane).toContainText('Example Shellfish Co.');
				await expect(pane).toContainText('Example growing area');
			}
			expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
				true
			);
		});
	}
}

test('shellfish examples retain visible content without JavaScript', async ({ browser }) => {
	const context = await browser.newContext({
		javaScriptEnabled: false,
		viewport: { width: 390, height: 1000 }
	});
	const page = await context.newPage();
	await page.goto('/markets/shellfish');
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	await expect(page.getByRole('radio', { name: 'Harvester tags', exact: true })).toBeChecked();
	await expect(page.locator('[data-flip-preview]')).toContainText('Your Shellfish Company');
	await expect(page.locator('[data-content-cta] a')).toHaveAttribute(
		'href',
		'/contact#contact-inquiry'
	);
	await expect(page.locator('[data-shellfish-laser]')).toContainText('6 copies');
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
	await context.close();
});
