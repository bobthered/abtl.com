import { expect, test } from '@playwright/test';

test('site themes switch through a floating dialog and persist across routes', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/?siteTheme=monochrome');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'monochrome');
	await expect(page.getByText('Compare homepage presentations')).toHaveCount(0);
	const trigger = page.getByRole('button', { name: 'Compare themes', exact: true });
	await trigger.click();
	const dialog = page.getByRole('dialog', { name: 'Compare site themes' });
	await expect(dialog.getByRole('radio', { name: 'B - Monochrome' })).toBeChecked();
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
	expect(
		await page.locator('html').evaluate((element) => {
			const css = getComputedStyle(element);
			return (
				css.getPropertyValue('--color-secondary-500').trim() ===
				css.getPropertyValue('--color-primary-500').trim()
			);
		})
	).toBe(true);
	await page.getByRole('button', { name: 'Compare themes', exact: true }).click();
	await page.getByRole('radio', { name: 'A - Current ABTL theme' }).check();
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await page.screenshot({ path: 'test-results/theme-a-dark-dialog.png' });
});

test('Dark, Light, and OS persist and OS reacts to device changes', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
	await page.goto('/');
	await page.getByRole('button', { name: 'Compare themes', exact: true }).click();
	const appearance = page.getByRole('radiogroup', { name: 'Appearance', exact: true });
	await expect(appearance.getByRole('radio', { name: 'OS', exact: true })).toBeChecked();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await appearance.getByRole('radio', { name: 'Light', exact: true }).check();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
	await page.getByRole('button', { name: 'Compare themes', exact: true }).click();
	await appearance.getByRole('radio', { name: 'Dark', exact: true }).check();
	await page.emulateMedia({ colorScheme: 'light' });
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await appearance.getByRole('radio', { name: 'OS', exact: true }).check();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
	await page.emulateMedia({ colorScheme: 'dark' });
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-appearance', 'os');
	await page.emulateMedia({ colorScheme: 'light' });
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

for (const path of [
	'/resources/stock-colors',
	'/capabilities/attachments',
	'/capabilities/full-color-printing'
]) {
	test(`B preserves brand and product colors at ${path}`, async ({ page }) => {
		await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
		await page.goto(path);
		const trigger = page.getByRole('button', { name: 'Compare themes', exact: true });
		await expect(trigger).toBeVisible();
		const capture = () =>
			page.evaluate(() => {
				const css = getComputedStyle(document.documentElement);
				const tokens = Array.from(css).filter((name) =>
					/^--color-(attachment-|tag-|abtl-|process-|primary-)/.test(name)
				);
				return {
					tokens: Object.fromEntries(tokens.map((name) => [name, css.getPropertyValue(name)])),
					materials: Array.from(
						document.querySelectorAll('main [class*="attachment-"]'),
						(node) => {
							const style = getComputedStyle(node);
							return [style.fill, style.stroke];
						}
					),
					logo: Array.from(
						document.querySelectorAll('header svg[aria-label="Allen-Bailey Tag & Label"] path'),
						(node) => getComputedStyle(node).fill
					),
					swatches: Array.from(
						document.querySelectorAll('main .bg-current'),
						(node) => getComputedStyle(node).backgroundColor
					),
					patches: Array.from(
						document.querySelectorAll('main [data-attachment-patch]'),
						(node) => getComputedStyle(node).fill
					)
				};
			});
		const before = await capture();
		expect(Object.keys(before.tokens).length).toBeGreaterThan(20);
		expect(before.logo.length).toBeGreaterThan(0);
		if (path === '/resources/stock-colors')
			expect(before.swatches.length).toBeGreaterThanOrEqual(21);
		if (path === '/capabilities/attachments') {
			expect(before.patches.length).toBeGreaterThan(0);
			expect(before.materials.length).toBeGreaterThan(5);
		}
		await trigger.click();
		await page.getByRole('radio', { name: 'B - Monochrome' }).check();
		await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'monochrome');
		expect(await capture()).toEqual(before);
		expect(
			await page
				.locator('main canvas, main img')
				.evaluateAll((nodes) => nodes.every((node) => getComputedStyle(node).filter === 'none'))
		).toBe(true);
	});
}

for (const appearance of ['light', 'dark'] as const) {
	test(`B separates illustration panels and only filters footer artwork in ${appearance}`, async ({
		page
	}) => {
		await page.emulateMedia({ colorScheme: appearance, reducedMotion: 'reduce' });
		await page.goto('/markets/tree-tags?siteTheme=monochrome');
		await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'monochrome');
		const example = page.locator('[data-tree-shape-preview="standard"]');
		expect(
			await example.evaluate(
				(node) =>
					getComputedStyle(node).backgroundColor !==
					getComputedStyle(node.closest('section')!).backgroundColor
			)
		).toBe(true);
		await expect(example).not.toHaveCSS('box-shadow', 'none');
		await expect(page.locator('[data-footer-artwork]')).toHaveCSS('filter', 'grayscale(1)');
		const tint = page.locator('[data-footer-tint]');
		await expect(tint).toHaveCSS('display', 'block');
		await expect(tint).toHaveCSS('mix-blend-mode', 'color');
		expect(
			await tint.evaluate(
				(node) =>
					getComputedStyle(node).backgroundColor ===
					getComputedStyle(document.querySelector('button[aria-haspopup="dialog"]')!)
						.backgroundColor
			)
		).toBe(true);
		await page.locator('[data-footer-artwork]').scrollIntoViewIfNeeded();
		await page
			.locator('[data-footer-artwork]')
			.evaluate((node) => (node as HTMLImageElement).decode());
		await page.screenshot({ path: `test-results/footer-primary-${appearance}.png` });
		await example.scrollIntoViewIfNeeded();
		await page.screenshot({ path: `test-results/tree-panel-b-${appearance}.png` });
		await page.getByRole('button', { name: 'Compare themes', exact: true }).click();
		await page.getByRole('radio', { name: 'A - Current ABTL theme' }).check();
		await expect(page.locator('[data-footer-artwork]')).toHaveCSS('filter', 'none');
		await expect(page.locator('[data-footer-tint]')).toHaveCSS('display', 'none');
	});
}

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
