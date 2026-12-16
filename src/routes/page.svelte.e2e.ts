import { expect, type Locator, test } from '@playwright/test';

// Resolve the computed colors through the browser, including OKLCH and translucent layers.
const contrast = (control: Locator) =>
	control.evaluate((node) => {
		const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
		const layers: string[] = [];
		for (let item: Element | null = node; item; item = item.parentElement)
			layers.unshift(getComputedStyle(item).backgroundColor);
		const luminance = () => {
			const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data, (v) => v / 255).map((v) =>
				v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
			);
			return 0.2126 * r + 0.7152 * g + 0.0722 * b;
		};
		const paint = (value: string) => {
			ctx.fillStyle = value;
			ctx.fillRect(0, 0, 1, 1);
		};
		layers.forEach(paint);
		const bg = luminance();
		paint(getComputedStyle(node).color);
		const fg = luminance();
		return (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05);
	});

for (const colorScheme of ['light', 'dark'] as const) {
	for (const width of [390, 1280]) {
		test(`Landing sections and controls at ${width}px in ${colorScheme}`, async ({ page }) => {
			await page.setViewportSize({ width, height: 845 });
			await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
			await page.goto('/');
			await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
			await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
			const banner = page.getByRole('banner');
			const heading = page.getByRole('heading', { level: 1 });
			await expect(heading).toHaveText('The detail that makes it yours.');
			await expect(banner).toHaveCSS('position', 'fixed');
			if (width >= 1280) {
				const work = await banner.getByRole('link', { name: 'Work', exact: true }).boundingBox();
				const signIn = await banner.getByRole('link', { name: 'Sign in' }).boundingBox();
				expect(work!.x + work!.width).toBeLessThan(signIn!.x);
			}
			await expect(page.getByRole('button', { name: 'Pause highlights' })).toHaveCount(0);
			await page.getByRole('button', { name: 'Previous highlight' }).click();
			await expect(heading).toHaveText('A signature you can feel.');
			await page.getByRole('button', { name: 'Next highlight' }).click();
			await page.locator('#showcase a').click();
			await expect(page.locator('#products h3')).toHaveCount(4);
			const marketLinks = page.locator('#markets a:visible');
			if (width < 640) {
				await expect(marketLinks).toHaveCount(3);
				await page.getByRole('button', { name: 'Load more' }).click();
			}
			await expect(marketLinks).toHaveCount(9);
			await marketLinks.first().scrollIntoViewIfNeeded();
			// Enter the first tile by keyboard after using the pointer on the hero.
			await marketLinks.nth(1).focus();
			await page.keyboard.press('Shift+Tab');
			await expect(marketLinks.first()).toBeFocused();
			const description = marketLinks.first().locator('span').last();
			await expect(description).toHaveCSS('opacity', '1');
			await expect(description).toBeInViewport();
			const counter = page.locator('section[aria-label="Related articles"] [aria-live]');
			await page.getByRole('button', { name: 'Next article' }).click();
			await expect(counter).toHaveText(/02.*03/);
			await page.getByRole('button', { name: 'Previous article' }).click();
			await expect(counter).toHaveText(/01.*03/);
			await page.getByRole('button', { name: 'Previous article' }).click();
			await expect(counter).toHaveText(/03.*03/);
			expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
				width
			);
			await page.mouse.move(width - 5, 100);
			await page.getByRole('button', { name: 'Search site' }).click();
			const dialog = page.getByRole('dialog', { name: 'Search Allen-Bailey' });
			const input = dialog.getByRole('searchbox');
			await expect(input).toBeFocused();
			await input.fill('no matches expected');
			await expect(dialog.getByText('Try another term', { exact: false })).toBeVisible();
			await input.fill('artwork');
			await input.press('Enter');
			await expect(page).toHaveURL(/\/resources\/artwork$/);
		});
	}
	for (const palette of ['current', 'monochrome']) {
		test(`Landing action contrast in ${palette} ${colorScheme}`, async ({ page }) => {
			await page.setViewportSize({ width: 1340, height: 880 });
			await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
			await page.goto('/?siteTheme=' + palette);
			await expect(page.locator('html')).toHaveAttribute('data-site-theme', palette);
			for (const name of [
				'Get a quote',
				'Learn more about Labels',
				'About us',
				'Contact us',
				'Leave us a message'
			]) {
				const link = page.locator('header,main').getByRole('link', { name, exact: true });
				await link.scrollIntoViewIfNeeded();
				await link.hover();
				await expect
					.poll(() => contrast(link), { message: name + ' hover' })
					.toBeGreaterThanOrEqual(4.5);
				await page.mouse.move(1, 2);
				await link.focus();
				await expect
					.poll(() => contrast(link), { message: name + ' focus' })
					.toBeGreaterThanOrEqual(4.5);
			}
		});
	}
}

test('market captions slide open within the tile and leave the product in view', async ({
	page
}) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const card = page.locator('#markets a').first();
	const description = card.locator('span').last();
	await card.evaluate((node) => node.scrollIntoView({ behavior: 'instant', block: 'center' }));
	await expect(description).toHaveCSS('opacity', '0');
	await card.hover();
	await expect
		.poll(() =>
			card.evaluate((node) =>
				node
					.getAnimations({ subtree: true })
					.some(
						(animation) =>
							animation instanceof CSSTransition &&
							animation.transitionProperty === 'grid-template-rows'
					)
			)
		)
		.toBe(true);
	await expect(description).toHaveCSS('opacity', '1');
	await card.evaluate((node) =>
		Promise.allSettled(node.getAnimations({ subtree: true }).map((animation) => animation.finished))
	);
	const initial = await card.boundingBox();
	const gap = () =>
		card.evaluate(
			(node) =>
				node.querySelector('h3')!.getBoundingClientRect().top -
				node.querySelector('img')!.getBoundingClientRect().bottom
		);
	expect(await gap()).toBeGreaterThan(0);
	await page.mouse.move(1, 700);
	await expect(description).toHaveCSS('opacity', '0');
	expect((await card.boundingBox())!.height).toBe(initial!.height);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.setViewportSize({ width: 320, height: 800 });
	await page.keyboard.press('Tab');
	await card.focus();
	await expect(description).toHaveCSS('opacity', '1');
	expect(await gap()).toBeGreaterThan(0);
});

test('the press video and progress pause and resume together', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await page.getByRole('button', { name: 'Next highlight' }).click();
	const film = page.locator('#showcase video');
	await expect
		.poll(() => film.evaluate((node) => (node as HTMLVideoElement).currentTime))
		.toBeGreaterThan(0);
	await page.getByRole('button', { name: 'Pause highlights' }).click();
	await expect(film).toHaveJSProperty('paused', true);
	await page.getByRole('button', { name: 'Play highlights' }).click();
	await expect(film).toHaveJSProperty('paused', false);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await expect(film).toHaveJSProperty('paused', true);
});

test('a message draft follows the visitor to contact without exposing the text in the URL', async ({
	page
}) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const trigger = page.getByRole('link', { name: 'Leave us a message' });
	await trigger.click();
	const dialog = page.getByRole('dialog', { name: 'Leave us a message' });
	await dialog.getByLabel('Your message').fill('Quote for kraft tags');
	await expect(dialog.getByRole('link', { name: 'Open email' })).toHaveAttribute(
		'href',
		/Quote%20for%20kraft%20tags/
	);
	await page.keyboard.press('Escape');
	await expect(trigger).toBeFocused();
	await trigger.click();
	await dialog.getByRole('button', { name: 'Continue to contact' }).click();
	await expect(page).toHaveURL(/\/contact#contact-inquiry$/);
	await expect(page.getByLabel('Your message')).toHaveValue('Quote for kraft tags');
});
