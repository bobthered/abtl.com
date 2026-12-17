import { expect, type Locator, test } from '@playwright/test';
import { stockColors } from '../lib/data/stockColors';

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

const expectHighlight = async (action: Locator) => {
	await expect(action).toHaveCSS('box-shadow', /0\.25\) 0px 0px 0px 1px inset/);
};

const expectPrimaryAction = async (action: Locator) => {
	const page = action.page();
	const expectColors = async (background: string) => {
		await expectHighlight(action);
		await expect(action).toHaveCSS('background-color', background);
		await expect(action).toHaveCSS('color', 'rgb(255, 255, 255)');
	};
	await page.mouse.move(1, 1);
	await expectColors('rgb(0, 117, 117)');
	await action.hover();
	await expectColors('rgb(0, 96, 96)');
	await page.mouse.move(1, 1);
	await action.focus();
	await expectColors('rgb(0, 96, 96)');
};

const tintOpacity = (photo: Locator) =>
	photo
		.locator('..')
		.locator('[data-stock-overlay]')
		.evaluate((node) => getComputedStyle(node).opacity);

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
			const marketLinks = page.locator('#markets a:visible').filter({ has: page.locator('img') });
			if (width < 640) {
				await expect(marketLinks).toHaveCount(3);
				await page.getByRole('button', { name: 'Load more' }).click();
			}
			await expect(marketLinks).toHaveCount(9);
			await expect(page.getByRole('link', { name: 'Explore all markets' })).toHaveAttribute(
				'href',
				'/markets'
			);
			await marketLinks.first().scrollIntoViewIfNeeded();
			// Enter the first tile by keyboard after using the pointer on the hero.
			await marketLinks.nth(1).focus();
			await page.keyboard.press('Shift+Tab');
			await expect(marketLinks.first()).toBeFocused();
			const photo = marketLinks.first().locator('img');
			await expect(photo).toHaveCSS('filter', /grayscale\(0\)/);
			await expect.poll(() => tintOpacity(photo)).toBe('0');
			await expect(photo).toHaveCSS('transition-duration', '0s');
			await expect(photo).toBeInViewport();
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
	test(
		'Primary links and buttons share rest, hover and focus colors in ' + colorScheme,
		async ({ page }) => {
			await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
			for (const width of [390, 1440]) {
				await page.setViewportSize({ width, height: 900 });
				await page.goto('/?siteTheme=' + (width === 390 ? 'monochrome' : 'current'));
				await expect(page.locator('html')).toHaveAttribute(
					'data-site-theme',
					width === 390 ? 'monochrome' : 'current'
				);
				await expectPrimaryAction(
					page.getByRole('banner').getByRole('link', { name: 'Get a quote' })
				);
				await expectHighlight(page.getByRole('button', { name: 'Search site' }));
				if (width === 390) {
					await expect(page.getByRole('button', { name: 'Open navigation menu' })).not.toHaveCSS(
						'box-shadow',
						/0px 0px 0px 1px inset/
					);
				}
				const message = page.getByRole('link', { name: 'Leave us a message' });
				await expectPrimaryAction(message);
				await message.click();
				await expectPrimaryAction(page.getByRole('button', { name: 'Continue to contact' }));
			}
			await page.goto('/work');
			await expectPrimaryAction(page.getByRole('link', { name: 'Start a project', exact: true }));
		}
	);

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

test('market photos reveal their original colors without moving the product or caption', async ({
	page
}) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const cards = page.locator('#markets a').filter({ has: page.locator('img') });
	const card = cards.first();
	await card.evaluate((node) => node.scrollIntoView({ behavior: 'instant', block: 'center' }));
	await expect(card).toHaveAttribute('data-scroll-reveal-state', 'complete');
	// The shared reveal marks a card complete when its entrance starts.
	await card.evaluate(async (node) => {
		await Promise.allSettled(node.getAnimations().map((animation) => animation.finished));
		node.scrollIntoView({ behavior: 'instant', block: 'center' });
	});
	await expect(cards.locator('img')).toHaveCount(9);
	const layout = () =>
		card.evaluate((node) =>
			[node, ...node.querySelectorAll('img, h3, span')].map((item) =>
				item.getBoundingClientRect().toJSON()
			)
		);
	const initial = await layout();
	const photo = card.locator('img');
	await expect(photo).toHaveCSS('filter', /grayscale\(1\)/);
	expect(await tintOpacity(photo)).toBe('1');
	const box = (await card.boundingBox())!;
	await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
	await expect(photo).toHaveAttribute('src', '/images/landing/can.webp');
	await expect
		.poll(() =>
			photo.evaluate((node) =>
				node
					.getAnimations()
					.some(
						(animation) =>
							animation instanceof CSSTransition && animation.transitionProperty === 'filter'
					)
			)
		)
		.toBe(true);
	await expect(photo).toHaveCSS('filter', /grayscale\(0\)/);
	await expect.poll(() => tintOpacity(photo)).toBe('0');
	expect(await layout()).toEqual(initial);
	await page.mouse.move(1, 700);
	await expect(photo).toHaveCSS('filter', /grayscale\(1\)/);
	await expect.poll(() => tintOpacity(photo)).toBe('1');
	expect(await layout()).toEqual(initial);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	for (const tile of await cards.all()) {
		await tile.hover();
		const scene = tile.locator('img');
		await expect(scene).toHaveCSS('filter', /grayscale\(0\)/);
		await expect.poll(() => tintOpacity(scene)).toBe('0');
		await expect(scene).toHaveCSS('transition-duration', '0s');
		expect(await scene.evaluate((node) => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(
			0
		);
	}
});

test('photos use only the 19 overlay colors and support explicit carousel colors', async ({
	page
}) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const colors = new Set<string>();
	for (const stock of ['yellow', 'blue-dark', 'red']) {
		await page.mouse.move(1, 1);
		const media = page.locator('#showcase :is(img,video)');
		await expect(media).toHaveCSS('filter', 'grayscale(1)');
		const overlay = page.locator('#showcase [data-stock-overlay]');
		await expect(overlay).toHaveAttribute('data-stock-overlay', stock);
		await expect(overlay).toHaveCSS(
			'height',
			await media.evaluate((node) => getComputedStyle(node).height)
		);
		await expect(page.locator('main [data-stock-overlay] svg')).toHaveCount(0);
		for (const { id, className } of await page
			.locator('main [data-stock-overlay]')
			.evaluateAll((nodes) =>
				nodes.map((node) => ({
					id: node.getAttribute('data-stock-overlay')!,
					className: node.getAttribute('class')!
				}))
			)) {
			expect(className.split(' ')).toContain(
				stockColors.find((color) => color.id === id)?.className
			);
			colors.add(id);
		}
		await page.mouse.move(480, 320);
		await expect(media).toHaveCSS('filter', 'grayscale(0)');
		await expect(overlay).toHaveCSS('opacity', '0');
		await page.getByRole('button', { name: 'Next highlight' }).click();
	}
	expect(colors.has('white')).toBe(false);
	expect(colors.has('gray')).toBe(false);
	expect(colors.size).toBeGreaterThanOrEqual(3);
});

test('standalone images and full-width photos reveal color on hover', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	for (const [path, src] of [
		['/markets/beverage', '[data-content-title] img'],
		['/', 'img[src="/images/landing/proof.webp"]'],
		['/work', 'img[src="/images/products/alder.webp"]']
	]) {
		await page.goto(path);
		await expect(page.locator('html')).toHaveAttribute('data-site-theme', /./);
		const photo = page.locator(src).first();
		await photo.evaluate((n) => n.scrollIntoView({ block: 'center' }));
		const overlay = photo.locator('..').locator('[data-stock-overlay]');
		const color = await overlay.getAttribute('data-stock-overlay');
		await page.mouse.move(1, 1);
		const box = (await photo.boundingBox())!;
		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await expect(photo).toHaveCSS('filter', 'grayscale(0)');
		await expect(overlay).toHaveCSS('opacity', '0');
		await page.mouse.move(1, 1);
		await expect(photo).toHaveCSS('filter', 'grayscale(1)');
		await expect(overlay).toHaveCSS('opacity', '1');
		await expect(overlay).toHaveAttribute('data-stock-overlay', color!);
	}
});

test('related articles reveal color on hover and immediately on reduced-motion keyboard focus', async ({
	page
}) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const links = page.locator('section[aria-label="Related articles"] a');
	const link = links.first();
	const overlay = link.locator('[data-stock-overlay]');
	const photo = link.locator('img');
	await expect(overlay).toHaveCSS('opacity', '1');
	await expect(photo).toHaveCSS('filter', 'grayscale(1)');
	await link.hover();
	await expect(overlay).toHaveCSS('opacity', '0');
	await expect(photo).toHaveCSS('filter', 'grayscale(0)');
	await expect(overlay).toHaveCSS('transition-duration', '0.5s');
	await page.mouse.move(0, 500);
	await expect(overlay).toHaveCSS('opacity', '1');
	await expect(photo).toHaveCSS('filter', 'grayscale(1)');
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await links.nth(1).focus();
	await page.keyboard.press('Shift+Tab');
	await expect(link).toBeFocused();
	await expect(overlay).toHaveCSS('opacity', '0');
	await expect(photo).toHaveCSS('filter', 'grayscale(0)');
	await expect(overlay).toHaveCSS('transition-duration', '0s');
	await expect(links.last().locator('[data-stock-overlay]')).toHaveAttribute(
		'data-stock-overlay',
		(await overlay.getAttribute('data-stock-overlay'))!
	);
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
