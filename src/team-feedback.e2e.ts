import { expect, test } from '@playwright/test';

for (const [path, selector] of [
	['/', '#products a:has(img)'],
	['/about', 'main button:has(img)'],
	['/news', 'main a:has(img)'],
	['/work', '#collection a:has(img)'],
	['/markets/beverage', '[data-product-study] button[aria-label="Inspect print"]']
]) {
	test('interactive photography reveals original colors on ' + path, async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' });
		await page.goto(path);
		await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
		const control = page.locator(selector).first();
		const area = path === '/markets/beverage' ? control.locator('..') : control;
		const photo = area.locator('img').first();
		const overlay = area.locator('[data-stock-overlay]').first();
		await control.scrollIntoViewIfNeeded();
		await page.mouse.move(1, 1);
		await expect(overlay).toHaveCSS('opacity', '0.7');
		await expect(photo).toHaveCSS('filter', /grayscale\(1\)/);
		await control.hover();
		await expect(overlay).toHaveCSS('opacity', '0');
		await expect(photo).toHaveCSS('filter', /grayscale\(0\)/);
		await page.mouse.move(1, 1);
		await expect(overlay).toHaveCSS('opacity', '0.7');
		await expect(photo).toHaveCSS('filter', /grayscale\(1\)/);
	});
}

for (const colorScheme of ['light', 'dark'] as const) {
	test('neutral homepage surfaces in both palettes in ' + colorScheme, async ({ page }) => {
		await page.setViewportSize({ width: 1280, height: 900 });
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
		const neutrals =
			colorScheme === 'light'
				? ['rgb(247, 247, 247)', 'rgb(255, 255, 255)']
				: ['rgb(25, 25, 25)', 'rgb(36, 36, 36)'];
		for (const palette of ['current', 'monochrome']) {
			await page.goto('/?siteTheme=' + palette);
			await expect(page.locator('html')).toHaveAttribute('data-site-theme', palette);
			const surfaces = await page
				.locator('html,main > section:not(:last-of-type),footer')
				.evaluateAll((nodes) =>
					Array.from(new Set(nodes.map((node) => getComputedStyle(node).backgroundColor))).sort()
				);
			expect(surfaces).toEqual(neutrals);
			const action = page.getByRole('banner').getByRole('link', { name: 'Get a quote' });
			await expect(action).toHaveCSS('white-space', 'nowrap');
		}
	});
}

test('site themes switch through a footer dialog and persist across routes', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/?siteTheme=monochrome');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'monochrome');
	await expect(page.getByText('Compare homepage presentations')).toHaveCount(0);
	const trigger = page.getByRole('button', { name: 'Appearance', exact: true });
	await trigger.click();
	const dialog = page.getByRole('dialog', { name: 'Appearance' });
	await expect(dialog.getByRole('radio', { name: 'Monochrome' })).toBeChecked();
	await page.keyboard.press('Escape');
	await expect(dialog).not.toBeVisible();
	await expect(trigger).toBeFocused();
	await page.goto('/about');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'monochrome');
	const photo = page.locator('main img').first();
	await expect(photo).toHaveCSS('filter', 'grayscale(1)');
	await page.getByRole('button', { name: 'Appearance', exact: true }).click();
	await page.getByRole('radio', { name: 'Standard' }).check();
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await page.getByRole('button', { name: 'Done', exact: true }).click();
	await page.goto('/?siteTheme=monochrome');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'monochrome');
	await page.setViewportSize({ width: 1440, height: 1000 });
	await page.screenshot({ path: 'test-results/theme-b-desktop.png' });
	await page.setViewportSize({ width: 390, height: 844 });
	await page.getByRole('button', { name: 'Appearance', exact: true }).click();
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
	await page.getByRole('button', { name: 'Appearance', exact: true }).click();
	await page.getByRole('radio', { name: 'Standard' }).check();
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await page.screenshot({ path: 'test-results/theme-a-dark-dialog.png' });
});

test('Dark, Light, and OS persist and OS reacts to device changes', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
	await page.goto('/');
	await page.getByRole('button', { name: 'Appearance', exact: true }).click();
	const appearance = page.getByRole('radiogroup', { name: 'Appearance', exact: true });
	await expect(appearance.getByRole('radio', { name: 'OS', exact: true })).toBeChecked();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await appearance.getByRole('radio', { name: 'Light', exact: true }).check();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
	await page.getByRole('button', { name: 'Appearance', exact: true }).click();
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
	test(`Switching accents preserves product colors at ${path}`, async ({ page }) => {
		await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
		await page.goto(path);
		const trigger = page.getByRole('button', { name: 'Appearance', exact: true });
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
						document.querySelectorAll('footer svg[aria-label="Allen-Bailey Tag & Label"] path'),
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
		const checkPhotos = async () => {
			await expect(page.locator('[data-content-title] img')).toHaveCSS('filter', 'grayscale(1)');
			const samples = page.locator('[data-content-body] img, main canvas');
			await expect(samples.first()).toBeAttached();
			expect(
				await samples.evaluateAll((nodes) =>
					nodes.every((node) => getComputedStyle(node).filter === 'none')
				)
			).toBe(true);
		};
		await checkPhotos();
		await trigger.click();
		await page.getByRole('radio', { name: 'Monochrome' }).check();
		await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'monochrome');
		expect(await capture()).toEqual(before);
		await checkPhotos();
	});
}

for (const appearance of ['light', 'dark'] as const) {
	test(`B separates illustration panels and keeps the contact footer accessible in ${appearance}`, async ({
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
		const footer = page.getByRole('contentinfo');
		await expect(footer.getByRole('link', { name: 'sales@abtl.com' })).toHaveAttribute(
			'href',
			'mailto:sales@abtl.com'
		);
		await expect(footer.getByRole('link', { name: '800.541.8868' })).toHaveAttribute(
			'href',
			'tel:+18005418868'
		);
		await example.scrollIntoViewIfNeeded();
		await page.screenshot({ path: `test-results/tree-panel-b-${appearance}.png` });
		await page.getByRole('button', { name: 'Appearance', exact: true }).click();
		await page.getByRole('radio', { name: 'Standard' }).check();
		await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	});
}

test('stock resources retain legacy links and expose current navigation', async ({ page }) => {
	await page.goto('/capabilities/stock-colors?source=review');
	await expect(page).toHaveURL(/resources\/stock-colors\?source=review$/);
	await expect(page.locator('main')).toBeVisible();
});

for (const path of [
	'/products/tags',
	'/products/labels',
	'/products/attachments',
	'/resources/artwork',
	'/resources/material-guide',
	'/resources/ordering',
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
		await expect(page.locator('main a[href="/contact#contact-inquiry"]')).toBeVisible();
		await expect(page.locator('#details h3').nth(2)).toBeVisible();
		await expect(page.locator('main input[type=checkbox],main a[download]')).toHaveCount(0);
		await expect(
			page.locator('#details img:visible, main section:first-child img:visible').first()
		).toBeVisible();
	});
}
