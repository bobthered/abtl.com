import { expect, test } from '@playwright/test';
import { allNavigation, shellfishGuides } from './lib/data/navigation';

const paths = [
	'/',
	'/careers',
	'/sign-in',
	'/markets',
	...allNavigation.flatMap(({ children, href }) =>
		children.length ? children.map((link) => link.href) : [href]
	),
	...shellfishGuides.map(({ href }) => href)
];

// Verify the server-rendered pages before any client animation, including every listed article.
test('print style covers all public pages and the missing page', async ({ browser, baseURL }) => {
	test.setTimeout(300_000);
	const page = await browser.newPage({
		baseURL,
		javaScriptEnabled: false,
		reducedMotion: 'reduce'
	});
	try {
		await page.goto('/news');
		const articles = await page
			.locator('main a[href^="/news/"]')
			.evaluateAll((links) => links.map((link) => link.getAttribute('href')!));
		expect(articles.length).toBeGreaterThan(0);
		const missing = '/products/missing-product';
		for (const path of [...paths, ...articles, missing]) {
			await test.step(path, async () => {
				const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
				expect.soft(response?.status(), path).toBe(path === missing ? 404 : 200);
				expect.soft(new URL(page.url()).pathname, path).toBe(path);
				await page.evaluate(async () => {
					await document.fonts.ready;
				});
				const heading = page.locator('main h1 [data-print]').first();
				await expect.soft(heading, path).toHaveCSS('font-family', /Bebas Neue/, { timeout: 1500 });
				const filtered = await page
					.locator('main img, main video')
					.evaluateAll((nodes) =>
						nodes
							.filter((node) => /grayscale|invert/.test(getComputedStyle(node).filter))
							.map((node) => node.getAttribute('src'))
					);
				expect.soft(filtered, path).toEqual([]);
				for (const [theme, width] of [
					['light', 1440],
					['dark', 360]
				] as const) {
					await page.setViewportSize({ width, height: 850 });
					const checks = await page.evaluate((mode) => {
						const root = document.documentElement;
						root.dataset.theme = mode;
						const title = document.querySelector('main h1 [data-print]');
						return {
							shadow: title && getComputedStyle(title, '::before').backgroundImage,
							background: getComputedStyle(root).backgroundColor,
							overflow: root.scrollWidth - root.clientWidth
						};
					}, theme);
					expect.soft(checks.shadow, path).toMatch(/repeating-linear-gradient/);
					expect
						.soft(checks.background, path)
						.toBe(theme === 'light' ? 'rgb(250, 243, 223)' : 'rgb(28, 32, 37)');
					expect.soft(checks.overflow, path + ' ' + theme).toBe(0);
				}
			});
		}
	} finally {
		await page.close();
	}
});
