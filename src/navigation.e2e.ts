import { expect, test } from '@playwright/test';
import { createPageTitle } from './lib/pageTitle.js';
import { quickLinks } from './lib/components/SiteNavigation/quickLinks.js';
import { mainNavigation as sections, navigation as routeSections } from './lib/data/navigation.js';

for (const colorScheme of ['light', 'dark'] as const) {
	test('Logo follows the header and footer backgrounds in ' + colorScheme, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
		await page.setViewportSize({ width: 1440, height: 900 });
		await page.goto('/?siteTheme=monochrome');
		await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'monochrome');
		const fills = (container: string) =>
			page
				.locator(container + ' a[href="/"] svg path')
				.evaluateAll((paths) => [...new Set(paths.map((path) => getComputedStyle(path).fill))]);
		const white = ['rgb(255, 255, 255)'];
		const surface = colorScheme === 'light' ? ['rgb(40, 45, 91)', 'rgb(138, 24, 29)'] : white;
		await expect.poll(() => fills('header')).toEqual(surface);
		await expect.poll(() => fills('footer')).toEqual(surface);
		await page.getByRole('banner').getByRole('button', { name: 'Products', exact: true }).hover();
		await expect.poll(() => fills('header')).toEqual(surface);
		await page.setViewportSize({ width: 390, height: 844 });
		await page.getByRole('button', { name: 'Open navigation menu' }).click();
		await expect.poll(() => fills('#mobile-navigation')).toEqual(surface);
	});
}

test('fixed header follows direction, mouse position and keyboard focus without shifting controls', async ({
	page
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const banner = page.getByRole('banner');
	const top = () => banner.evaluate((node) => node.getBoundingClientRect().top);
	const bottom = () => banner.evaluate((node) => node.getBoundingClientRect().bottom);
	const quote = banner.getByRole('link', { name: 'Get a quote' });
	const initial = await quote.boundingBox();
	await quote.hover();
	await quote.evaluate(async (node) => {
		await Promise.all(node.getAnimations().map((animation) => animation.finished));
	});
	expect((await quote.boundingBox())?.y).toBe(initial?.y);
	await page.mouse.move(1400, 600);
	await page.mouse.wheel(0, 500);
	await expect.poll(bottom).toBeLessThanOrEqual(0);
	await page.mouse.move(1400, 225);
	await expect.poll(top).toBe(0);
	await page.mouse.wheel(0, 100);
	await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(500);
	await expect.poll(top).toBe(0);
	await page.mouse.move(1400, 226);
	await expect.poll(bottom).toBeLessThanOrEqual(0);
	await page.mouse.wheel(0, -30);
	await expect.poll(top).toBe(0);
	await page.mouse.wheel(0, 100);
	await expect.poll(bottom).toBeLessThanOrEqual(0);
	await page.keyboard.press('Tab');
	await page.keyboard.press('Tab');
	await expect(banner.getByRole('link', { name: /Allen-Bailey.*home/ })).toBeFocused();
	await expect.poll(top).toBe(0);
});

test('search shares the menu reveal below the fixed header and keeps focus on explicit activation', async ({
	page
}) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const banner = page.getByRole('banner');
	const products = banner.getByRole('button', { name: 'Products', exact: true });
	const search = banner.getByRole('button', { name: 'Search site' });
	const panel = page.getByRole('dialog', { name: 'Search Allen-Bailey' });
	const input = panel.getByRole('searchbox');
	await expect(banner).toHaveCSS('height', '96px');
	await expect(banner.locator('a[href="/"] svg').first()).toHaveCSS('width', '112px');
	await page.mouse.move(1260, 650);
	await page.mouse.wheel(0, 500);
	await expect
		.poll(() => banner.evaluate((node) => node.getBoundingClientRect().bottom))
		.toBeLessThanOrEqual(0);
	await page.mouse.wheel(0, -50);
	await expect.poll(() => banner.evaluate((node) => node.getBoundingClientRect().top)).toBe(0);
	await products.hover();
	await expect(products).toHaveAttribute('aria-expanded', 'true');
	await search.hover();
	await expect(products).toHaveAttribute('aria-expanded', 'false');
	await expect(panel).toBeVisible();
	await expect
		.poll(() =>
			panel.evaluate((node) =>
				node.getAnimations().some((animation) => animation.effect?.getTiming().duration === 240)
			)
		)
		.toBe(true);
	await expect.poll(() => panel.evaluate((node) => node.getBoundingClientRect().top)).toBe(96);
	await expect(input).not.toBeFocused();
	await page.mouse.move(1250, 800);
	await expect(panel).not.toBeVisible();
	await search.click();
	await expect(input).toBeFocused();
	await input.fill('tree');
	await page.mouse.move(1100, 710);
	await expect(panel.getByRole('link', { name: 'Tree Tags', exact: true })).toBeVisible();
	await input.press('Escape');
	await expect(search).toBeFocused();
	await expect(panel).not.toBeVisible();
	await search.press('Enter');
	await expect(input).toBeFocused();
	await expect(input).toHaveValue('');
	await products.hover();
	await expect(panel).not.toBeVisible();
	await expect(products).toHaveAttribute('aria-expanded', 'true');
});

test('related shortcuts enter in order and skip movement with reduced motion', async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await page.getByRole('banner').getByRole('button', { name: 'Products', exact: true }).hover();
	const panel = page.locator('[data-nav-panel]:not([inert])');
	const labels = panel.getByRole('link', { name: 'Labels', exact: true });
	await labels.hover();
	const shortcuts = panel.getByRole('group', { name: 'Labels' }).getByRole('link');
	await expect(shortcuts).toHaveCount(3);
	const delays = () =>
		shortcuts.evaluateAll((nodes) =>
			nodes.flatMap((node) =>
				node
					.getAnimations()
					.filter((animation) => animation.effect?.getTiming().duration === 240)
					.map((animation) => animation.effect!.getTiming().delay)
			)
		);
	expect(await delays()).toEqual([0, 38, 76]);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await expect.poll(delays).toEqual([]);
	await panel.getByRole('link', { name: 'Tags', exact: true }).hover();
	await expect(
		panel.getByRole('group', { name: 'Tags' }).getByRole('link', { name: 'Tag studio' })
	).toBeVisible();
	expect(
		await panel
			.locator('[role="group"] a')
			.evaluateAll((nodes) => nodes.flatMap((node) => node.getAnimations()).length)
	).toBe(0);
});

test('market shortcuts switch immediately down a column and stay available across the next', async ({
	page
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await page.getByRole('banner').getByRole('button', { name: 'Markets' }).hover();
	const panel = page.locator('[data-nav-panel]:not([inert])');
	const agriculture = panel.getByRole('link', { name: 'Agriculture', exact: true });
	const beverage = panel.getByRole('link', { name: 'Beverage', exact: true });
	await agriculture.hover();
	await expect(panel.getByRole('group', { name: 'Agriculture' })).toBeVisible();
	await beverage.hover();
	const links = panel.getByRole('group', { name: 'Beverage' });
	expect(await links.isVisible()).toBe(true);
	const delays = await links.locator('a').evaluateAll((nodes) =>
		nodes.flatMap((node) =>
			node
				.getAnimations()
				.filter((animation) => animation.effect?.getTiming().duration === 240)
				.map((animation) => animation.effect!.getTiming().delay)
		)
	);
	expect(delays).toEqual([0, 38, 76]);
	const target = await links.getByRole('link', { name: 'Can labels' }).boundingBox();
	await page.mouse.move(target!.x + target!.width / 2, target!.y + target!.height / 2, {
		steps: 24
	});
	await expect(links.locator('a:hover')).toHaveText('Can labels');
});

test('mega menu pairs primary links with keyboard-accessible shortcuts and a resource column', async ({
	page
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const markets = page.getByRole('banner').getByRole('button', { name: 'Markets' });
	await markets.hover();
	const panel = page.locator('[data-nav-panel]:not([inert])');
	const beverage = panel.getByRole('link', { name: 'Beverage', exact: true });
	await beverage.hover();
	const cans = panel.getByRole('link', { name: 'Can labels' });
	const artwork = panel.getByRole('link', { name: 'Artwork planning' });
	await expect(beverage).toHaveCSS('font-size', '20px');
	await expect(cans).toHaveCSS('font-size', '16px');
	await expect(artwork).toHaveCSS('font-size', '16px');
	expect((await beverage.boundingBox())!.x).toBeLessThan((await cans.boundingBox())!.x);
	expect((await cans.boundingBox())!.x).toBeLessThan((await artwork.boundingBox())!.x);
	await page.mouse.move(1410, 760);
	await expect(panel).toHaveCount(0);
	await markets.focus();
	await markets.press('ArrowDown');
	await expect(panel.getByRole('link', { name: 'Agriculture', exact: true })).toBeFocused();
	await beverage.focus();
	await page.keyboard.press('Tab');
	await expect(cans).toBeFocused();
	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/\/markets\/beverage#beverage-beer$/);
	await expect(page.locator('#beverage-beer')).toBeInViewport();
});

test('megamenu clips horizontal travel and animates height in both directions', async ({
	page
}) => {
	await page.setViewportSize({ width: 1440, height: 1000 });
	await page.goto('/products');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	// Stress the height transition with larger targets in both menus.
	await page.addStyleTag({ content: '[data-nav-panel] nav > a { min-height: 100px; }' });
	const navigation = page.getByRole('navigation', { name: 'Main navigation', exact: true });
	await navigation.getByRole('button', { name: 'Products', exact: true }).hover();
	const viewport = page.locator('[data-nav-viewport]');
	await expect(viewport).toBeVisible();
	await viewport.evaluate(async (node) => {
		await Promise.all(node.getAnimations({ subtree: true }).map((animation) => animation.finished));
	});
	const smallHeight = (await viewport.boundingBox())!.height;
	const heightFrames = () =>
		viewport.evaluate((node) =>
			node
				.getAnimations()
				.filter((animation) => animation.playState === 'running')
				.map((animation) => (animation.effect as KeyframeEffect).getKeyframes())
				.find((frames) => frames.some((frame) => frame.height !== undefined))
				?.map((frame) => parseFloat(String(frame.height)))
		);
	await navigation.getByRole('button', { name: 'Capabilities', exact: true }).hover();
	await expect.poll(heightFrames).toEqual([smallHeight, expect.any(Number)]);
	const growing = (await heightFrames())!;
	expect(growing[1]).toBeGreaterThan(growing[0]);
	const timingGap = await viewport.evaluate((node) => {
		const heightAnimation = node
			.getAnimations()
			.find((animation) =>
				(animation.effect as KeyframeEffect)
					.getKeyframes()
					.some((frame) => frame.height !== undefined)
			)!;
		// The outgoing panel keeps its old attributes during the outro but is inert.
		const panel = node.querySelector('[data-nav-panel]:not([inert])')!;
		const slide = panel
			.getAnimations()
			.find((animation) => animation.effect?.getTiming().duration === 320)!;
		return Math.abs(Number(heightAnimation.currentTime) - Number(slide.currentTime));
	});
	expect(timingGap).toBeLessThan(34);
	await expect(viewport).toHaveCSS('overflow-x', 'hidden');
	await expect(viewport).toHaveCSS('overflow-y', 'hidden');
	await viewport.evaluate(async (node) => {
		await Promise.all(node.getAnimations({ subtree: true }).map((animation) => animation.finished));
	});
	const largeHeight = (await viewport.boundingBox())!.height;
	await expect(viewport).toHaveCSS('overflow-y', 'hidden');
	await navigation.getByRole('button', { name: 'Products', exact: true }).hover();
	await expect.poll(heightFrames).toEqual([largeHeight, smallHeight]);
	await expect(viewport).toHaveCSS('overflow-x', 'hidden');
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await navigation.getByRole('button', { name: 'Capabilities', exact: true }).hover();
	await expect(viewport).toHaveCSS('height', `${largeHeight}px`);
	expect(await heightFrames()).toBeUndefined();
});

test('capability megamenu fits all links and scrolls within short viewports', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.setViewportSize({ width: 1440, height: 1000 });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current', {
		timeout: 60000
	});
	const trigger = page
		.getByRole('navigation', { name: 'Main navigation', exact: true })
		.getByRole('button', { name: 'Capabilities', exact: true });
	await trigger.hover();
	const panel = page.locator('[data-nav-panel]:not([inert])');
	const links = panel.locator('nav > a');
	await expect(links).toHaveCount(7);
	for (const link of await links.all()) {
		expect((await link.boundingBox())!.y + (await link.boundingBox())!.height).toBeLessThanOrEqual(
			(await panel.boundingBox())!.y + (await panel.boundingBox())!.height
		);
	}
	await page.setViewportSize({ width: 1440, height: 340 });
	const last = links.last();
	await last.focus();
	await last.scrollIntoViewIfNeeded();
	await expect(page.locator('[data-nav-viewport]')).toHaveCSS('overflow-y', 'auto');
	const bounds = (await last.boundingBox())!;
	expect(bounds.y).toBeGreaterThanOrEqual(0);
	expect(bounds.y + bounds.height).toBeLessThanOrEqual(340);
	await expect(last).toBeFocused();
});

const routes = [
	'products',
	'markets',
	'capabilities',
	'about',
	'news',
	'contact',
	'careers',
	'resources'
];

test('navigation pages render with real links and customer sign-in', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.setViewportSize({ width: 1440, height: 1000 });
	for (const route of routes) {
		const response = await page.goto(`/${route}`);
		expect(response?.status()).toBe(200);
		await expect(page.locator('main h1')).toBeVisible();
		const expectedRoute =
			route === 'markets'
				? '/markets'
				: (routeSections.find((section) => section.href === `/${route}`)?.children[0]?.href ??
					`/${route}`);
		await expect(page).toHaveURL(expectedRoute);
		await expect(page).toHaveTitle(
			expectedRoute === '/capabilities/attachments'
				? 'Attachments | Allen-Bailey Tag & Label'
				: createPageTitle(expectedRoute)
		);
		const mainNavigation = page.getByRole('navigation', { name: 'Main navigation', exact: true });
		await expect(
			mainNavigation.getByRole('button', { name: 'Products', exact: true })
		).toBeVisible();
		for (const section of sections) {
			await expect(
				mainNavigation.getByRole(section.children.length ? 'button' : 'link', {
					name: section.label,
					exact: true
				})
			).toBeVisible();
		}
		await expect(
			page.locator('header').getByRole('link', { name: 'Contact', exact: true })
		).toBeVisible();
		await expect(
			page.locator('header').getByRole('link', { name: 'Sign in', exact: true })
		).toHaveAttribute('href', '/sign-in');
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
			true
		);
	}
	await expect(page.locator('header a[href="/contact"]')).toBeVisible();
});

test('compact navigation reaches pages and closes after selection', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/products');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await page.getByRole('button', { name: 'Open navigation menu' }).click();
	const navigation = page.getByRole('navigation', { name: 'Mobile navigation', exact: true });
	await expect(navigation.getByRole('button', { name: 'Products', exact: true })).toBeVisible();
	for (const section of sections.filter((section) => section.children.length)) {
		await navigation.getByRole('button', { name: section.label, exact: true }).click();
		await expect(
			navigation.getByRole('link', { name: `All ${section.label.toLowerCase()}`, exact: true })
		).toHaveCount(0);
		await expect(
			navigation.getByRole('link', { name: section.children[0].label, exact: true })
		).toBeVisible();
	}
	await navigation.getByRole('link', { name: 'Fire Suppression', exact: true }).click();
	await expect(page).toHaveURL(/\/markets\/fire-suppression$/);
	await expect(navigation).not.toBeVisible();
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('landing pages fit compact screens in dark mode', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
	await page.setViewportSize({ width: 375, height: 812 });
	for (const route of routes.filter((route) => route !== 'news')) {
		await page.goto(`/${route}`);
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
		await expect(page.locator('main h1')).toBeVisible();
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
			true
		);
	}
	await page.screenshot({ path: 'test-results/navigation-dark-mobile.png' });
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto('/products');
	await expect(
		page.getByRole('navigation', { name: 'Main navigation', exact: true })
	).toBeVisible();
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
	await page.screenshot({ path: 'test-results/navigation-desktop.png' });
});

test('mega menu transitions directionally and supports keyboard dismissal', async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 1000 });
	await page.goto('/products');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const mainNavigation = page.getByRole('navigation', { name: 'Main navigation', exact: true });
	await mainNavigation.getByRole('button', { name: 'Capabilities', exact: true }).hover();
	await expect(page.locator('[data-nav-panel]:not([inert])')).toHaveAttribute(
		'data-direction',
		'1'
	);
	await mainNavigation.getByRole('button', { name: 'Resources', exact: true }).hover();
	await expect(page.locator('[data-nav-panel]:not([inert])')).toHaveAttribute(
		'data-direction',
		'1'
	);
	await expect(
		page
			.locator('[data-nav-panel]:not([inert])')
			.getByRole('link', { name: 'Artwork planning', exact: true })
	).toBeVisible();
	await mainNavigation.getByRole('button', { name: 'Markets', exact: true }).hover();
	await expect(page.locator('[data-nav-panel]:not([inert])')).toHaveAttribute(
		'data-direction',
		'-1'
	);
	await page.screenshot({ path: 'test-results/mega-menu-desktop.png' });
	await page.mouse.move(20, 700);
	await expect(page.locator('#desktop-subnavigation')).not.toBeVisible();
	const resources = mainNavigation.getByRole('button', { name: 'Resources', exact: true });
	await resources.focus();
	await resources.press('ArrowDown');
	await expect(page.locator('[data-nav-panel] a').first()).toBeFocused();
	await page.keyboard.press('Escape');
	await expect(resources).toBeFocused();
	await expect(resources).toHaveAttribute('aria-expanded', 'false');
});

test('submenus show sorted route titles and all destinations exist', async ({ page, request }) => {
	await page.setViewportSize({ width: 1440, height: 1000 });
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/products');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const mainNavigation = page.getByRole('navigation', { name: 'Main navigation', exact: true });
	const destinations = new Map<string, string>();
	for (const section of sections) {
		if (section.children.length) {
			const response = await request.get(`${section.href}?source=menu`, { maxRedirects: 0 });
			if (section.href === '/markets') expect(response.status()).toBe(200);
			else {
				expect(response.status()).toBe(308);
				expect(section.children.map((child) => `${child.href}?source=menu`)).toContain(
					response.headers().location
				);
			}
			await mainNavigation.getByRole('button', { name: section.label, exact: true }).hover();
			await expect(
				page
					.locator('[data-nav-panel]:not([inert])')
					.getByRole('link', { name: `All ${section.label.toLowerCase()}`, exact: true })
			).toHaveCount(0);
			const links = page.locator('[data-nav-panel]:not([inert]) nav > a');
			await expect(links).toHaveText(
				section.children
					.map((child) => child.label)
					.sort((first, second) => first.localeCompare(second, 'en'))
			);
		}
		for (const child of section.children) {
			const response = await request.get(child.href);
			expect(response.status(), child.href).toBe(200);
			const html = await response.text();
			expect(html).toContain('main-content');
			destinations.set(child.href, html);
		}
	}
	for (const [parent, links] of Object.entries(quickLinks)) {
		expect(destinations.has(parent), parent).toBe(true);
		for (const [, href] of links) {
			const [path, fragment] = href.split('#');
			const target = path || parent;
			if (!destinations.has(target)) {
				const response = await request.get(target);
				expect(response.status(), target).toBe(200);
				destinations.set(target, await response.text());
			}
			if (fragment) expect(destinations.get(target), href).toContain(`id="${fragment}"`);
		}
	}
	for (const route of ['products', 'markets', 'capabilities', 'resources'])
		expect((await request.get(`/${route}/not-a-page`)).status()).toBe(404);
});

test('mega menu runs reveal and real horizontal panel transitions', async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 1000 });
	await page.goto('/products');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const navigation = page.getByRole('navigation', { name: 'Main navigation', exact: true });
	await navigation.getByRole('button', { name: 'Products', exact: true }).hover();
	const menu = page.locator('#desktop-subnavigation');
	// A new height measurement can cancel an earlier animation as the panel settles.
	const waitForMenu = () =>
		expect
			.poll(() =>
				menu.evaluate((node) =>
					node
						.getAnimations({ subtree: true })
						.some((animation) => animation.playState === 'running')
				)
			)
			.toBe(false);
	await expect(menu).toBeVisible();
	expect(
		await menu.evaluate((node) =>
			node
				.getAnimations()
				.some(
					(animation) =>
						animation.effect?.getTiming().duration === 240 &&
						(animation.effect as KeyframeEffect)
							.getKeyframes()
							.some((frame) => String(frame.transform).includes('scale'))
				)
		)
	).toBe(true);
	await waitForMenu();
	await navigation.getByRole('button', { name: 'Resources', exact: true }).hover();
	const incoming = page.locator('[data-nav-panel]:not([inert])');
	const getTravel = async () =>
		incoming.evaluate((node) => {
			const animation = node
				.getAnimations()
				.find((animation) => animation.effect?.getTiming().duration === 320);
			if (!animation) return null;
			const frames = (animation.effect as KeyframeEffect).getKeyframes();
			return {
				start: new DOMMatrix(String(frames[0].transform)).m41,
				end: new DOMMatrix(String(frames.at(-1)?.transform)).m41
			};
		});
	await expect.poll(getTravel).toEqual({ start: 96, end: 0 });
	await expect(page.locator('[data-nav-panel][inert]')).toContainText('Manifold tags');
	await waitForMenu();
	await navigation.getByRole('button', { name: 'Products', exact: true }).hover();
	await expect.poll(getTravel).toEqual({ start: -96, end: 0 });
	await waitForMenu();
	await page.mouse.move(20, 700);
	// The default polling delay can skip the entire 240 ms exit.
	await expect
		.poll(
			() =>
				menu.evaluate((node) =>
					node.getAnimations().some((animation) => animation.effect?.getTiming().duration === 240)
				),
			{ intervals: [40] }
		)
		.toBe(true);
	await expect(menu).not.toBeVisible();
});

test('mobile utilities live in the menu and submenus slide with matching link sizing', async ({
	page
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/products');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const header = page.locator('header');
	await expect(header.getByRole('link', { name: 'Contact', exact: true })).not.toBeVisible();
	await expect(header.getByRole('link', { name: 'Sign in', exact: true })).not.toBeVisible();
	await page.getByRole('button', { name: 'Open navigation menu' }).click();
	const menu = page.getByRole('navigation', { name: 'Mobile navigation', exact: true });
	await expect(menu.getByRole('link', { name: 'Contact', exact: true })).toBeVisible();
	await expect(menu.getByRole('link', { name: 'Sign in', exact: true })).toHaveAttribute(
		'href',
		'/sign-in'
	);
	const resources = menu.getByRole('button', { name: 'Resources', exact: true });
	const sizing = (node: HTMLElement | SVGElement) => {
		const style = getComputedStyle(node);
		return [
			style.fontSize,
			style.fontWeight,
			style.paddingTop,
			style.paddingBottom,
			style.paddingLeft,
			style.paddingRight
		];
	};
	expect(await resources.evaluate(sizing)).toEqual(
		await menu.getByRole('link', { name: 'News', exact: true }).evaluate(sizing)
	);
	await resources.click();
	const submenu = page.locator('#mobile-submenu-resources');
	await expect(resources).toHaveAttribute('aria-expanded', 'true');
	await expect(submenu).toBeVisible();
	const hasSlide = () =>
		submenu.evaluate((node) =>
			node
				.getAnimations()
				.some((animation) =>
					(animation.effect as KeyframeEffect).getKeyframes().some((frame) => 'height' in frame)
				)
		);
	await expect.poll(hasSlide).toBe(true);
	await submenu.evaluate(async (node) => {
		await Promise.all(node.getAnimations().map((animation) => animation.finished));
	});
	await resources.click();
	await expect(resources).toHaveAttribute('aria-expanded', 'false');
	await expect.poll(hasSlide).toBe(true);
	await expect(submenu).not.toBeVisible();
});

test('section roots resolve on the server without JavaScript', async ({ browser, baseURL }) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	const page = await context.newPage();
	for (const section of sections.filter((section) => section.children.length)) {
		const response = await page.goto(`${baseURL}${section.href}?source=direct`);
		expect(response?.status()).toBe(200);
		if (section.href === '/markets')
			await expect(page).toHaveURL(`${baseURL}/markets?source=direct`);
		else
			expect(section.children.map((child) => `${baseURL}${child.href}?source=direct`)).toContain(
				page.url()
			);
		await expect(page.locator('main h1')).toBeVisible();
	}
	await context.close();
});
