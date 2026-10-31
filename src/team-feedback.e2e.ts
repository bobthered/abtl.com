import { expect, test } from '@playwright/test';

test('site themes switch through a floating dialog and persist across routes', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/?siteTheme=monochrome');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'monochrome');
	await expect(page.getByText('Compare homepage presentations')).toHaveCount(0);
	const trigger = page.getByRole('button', { name: 'Compare themes', exact: true });
	await trigger.click();
	const dialog = page.getByRole('dialog', { name: 'Compare site themes' });
	await expect(dialog.getByRole('radio', { name: 'B - White and blue' })).toBeChecked();
	await page.keyboard.press('Escape');
	await expect(dialog).not.toBeVisible();
	await expect(trigger).toBeFocused();
	await page.goto('/about');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'monochrome');
	const photo = page.locator('main img').first();
	await expect(photo).toHaveCSS('filter', 'none');
	await page.getByRole('button', { name: 'Compare themes', exact: true }).click();
	await page.getByRole('radio', { name: 'A - Current ABTL theme' }).check();
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await page.getByRole('button', { name: 'Done', exact: true }).click();
	await page.goto('/?siteTheme=monochrome');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'monochrome');
	await page.setViewportSize({ width: 1440, height: 1000 });
	await page.screenshot({ path: 'test-results/theme-b-desktop.png' });
	await page.setViewportSize({ width: 390, height: 844 });
	await page.getByRole('button', { name: 'Compare themes', exact: true }).click();
	await expect(page.getByRole('dialog')).toBeInViewport();
	await page.screenshot({ path: 'test-results/theme-b-mobile-dialog.png' });
});

test('monochrome works in dark mode when preference storage is blocked', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
	await page.addInitScript(() => {
		Storage.prototype.getItem = () => {
			throw new Error('Storage unavailable');
		};
		Storage.prototype.setItem = () => {
			throw new Error('Storage unavailable');
		};
	});
	await page.goto('/contact?siteTheme=monochrome');
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'monochrome');
	await expect(page.locator('html')).toHaveCSS('--color-secondary-500', '#2563eb');
	await page.getByRole('button', { name: 'Compare themes', exact: true }).click();
	await page.getByRole('radio', { name: 'A - Current ABTL theme' }).check();
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await page.screenshot({ path: 'test-results/theme-a-dark-dialog.png' });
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
