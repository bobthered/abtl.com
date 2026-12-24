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
	await expectColors('rgb(36, 101, 150)');
	await action.hover();
	await expectColors('rgb(26, 80, 124)');
	await page.mouse.move(1, 1);
	await action.focus();
	await expectColors('rgb(26, 80, 124)');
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
			await expect(heading).toContainText('The detail that makes it yours.');
			await expect(banner).toHaveCSS('position', 'fixed');
			await expect(banner.getByRole('link', { name: 'Get a quote' })).toHaveCSS('height', '40px');
			await expect(banner.getByRole('button', { name: 'Search site' })).toHaveCSS('height', '40px');
			if (width < 1280)
				await expect(banner.getByRole('button', { name: 'Open navigation menu' })).toHaveCSS(
					'height',
					'40px'
				);
			const inactive = page.locator('#showcase label:has(input:not(:checked))');
			await expect(inactive).toHaveCount(5);
			for (const label of await inactive.all())
				await expect(label).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
			if (width >= 1280) {
				const work = await banner.getByRole('link', { name: 'Work', exact: true }).boundingBox();
				const signIn = await banner.getByRole('link', { name: 'Sign in' }).boundingBox();
				expect(work!.x + work!.width).toBeLessThan(signIn!.x);
			}
			const hero = page.locator('#showcase');
			await expect(hero.getByRole('radio', { name: 'Labels' })).toBeChecked();
			await expect(hero.locator('a[aria-haspopup="dialog"]')).toHaveCount(width < 768 ? 3 : 4);
			const disc = hero.locator('[data-stock-overlay]');
			await expect(disc).toHaveCSS('mix-blend-mode', 'normal');
			await expect(disc).toHaveCSS('background-image', /radial-gradient/);
			const bounds = await disc.boundingBox();
			expect(bounds!.height).toBeCloseTo(bounds!.width, 0);
			const name = heading.locator('[aria-live]');
			await expect(name).toHaveCSS('color', 'rgb(167, 203, 226)');
			await expect(hero).toHaveCSS(
				'background-color',
				colorScheme === 'dark' ? 'rgb(28, 32, 37)' : 'rgb(250, 243, 223)'
			);
			await expect(heading).toContainText('Est. 1911');
			const letters = name.locator('[data-print]');
			await expect(letters).toHaveCSS('font-family', /Bebas Neue/);
			await expect(letters).toHaveCSS('-webkit-text-stroke-width', /^[1-9]/);
			expect(
				await letters.evaluate((node) => getComputedStyle(node, '::before').backgroundImage)
			).toContain('repeating-linear-gradient');
			await expect(heading.locator('[aria-live] [aria-hidden]')).toHaveCount(0);
			await hero.getByRole('link', { name: 'Explore products' }).click();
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
			await expect(photo).not.toHaveCSS('filter', /grayscale|invert/);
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

test('market photos retain their original colors without moving the product or caption', async ({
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
	await expect(photo).not.toHaveCSS('filter', /grayscale|invert/);
	expect(await tintOpacity(photo)).toBe('1');
	const box = (await card.boundingBox())!;
	await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
	await expect(photo).toHaveAttribute('src', '/images/landing/can.webp');
	await expect
		.poll(() =>
			card
				.locator('[data-stock-overlay]')
				.evaluate((node) =>
					node
						.getAnimations()
						.some(
							(animation) =>
								animation instanceof CSSTransition && animation.transitionProperty === 'opacity'
						)
				)
		)
		.toBe(true);
	await expect(photo).not.toHaveCSS('filter', /grayscale|invert/);
	await expect.poll(() => tintOpacity(photo)).toBe('0');
	expect(await layout()).toEqual(initial);
	await page.mouse.move(1, 700);
	await expect(photo).not.toHaveCSS('filter', /grayscale|invert/);
	await expect.poll(() => tintOpacity(photo)).toBe('1');
	expect(await layout()).toEqual(initial);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	for (const tile of await cards.all()) {
		await tile.hover();
		const scene = tile.locator('img');
		await expect(scene).not.toHaveCSS('filter', /grayscale|invert/);
		await expect.poll(() => tintOpacity(scene)).toBe('0');
		await expect(scene).toHaveCSS('transition-duration', '0s');
		expect(await scene.evaluate((node) => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(
			0
		);
	}
});

test('homepage cutouts sit in front of ink discs and full photographs have a fine screen', async ({
	page
}) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/');
	const discs = page.locator('#products [data-stock-overlay], #markets [data-stock-overlay]');
	await expect(discs).toHaveCount(13);
	for (const disc of await discs.all()) {
		await expect(disc).toHaveAttribute(
			'data-stock-overlay',
			/^(blue-light|salmon|buff|green-light)$/
		);
		await expect(disc).toHaveCSS('mix-blend-mode', 'normal');
		await expect(disc).toHaveCSS('z-index', '-10');
		await expect(disc).toHaveCSS('background-image', /radial-gradient/);
	}
	const screens = page.locator(
		'main section:has(img[src="/images/landing/proof.webp"]) [data-stock-overlay], [aria-label="Related articles"] [data-stock-overlay]'
	);
	await expect(screens).toHaveCount(5);
	for (const screen of await screens.all()) {
		await expect(screen).toHaveCSS('background-image', /radial-gradient/);
		await expect(screen).toHaveCSS('mix-blend-mode', 'multiply');
		expect(
			await screen.evaluate((node) => node.clientWidth === node.parentElement!.clientWidth)
		).toBe(true);
	}
});

test('market neighbors stay distinct across responsive grids and article copies match', async ({
	page
}) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	const overlays = page.locator('#markets [data-stock-overlay]:visible');
	for (const [width, columns] of [
		[1280, 3],
		[800, 2],
		[390, 1]
	]) {
		await page.setViewportSize({ width, height: 850 });
		await expect(overlays).toHaveCount(columns === 1 ? 3 : 9);
		await expect
			.poll(async () => {
				const families = await overlays.evaluateAll((nodes) =>
					nodes.map((node) =>
						node
							.getAttribute('data-stock-overlay')!
							.replace('fluorescent-', '')
							.replace(/-(light|dark)$/, '')
					)
				);
				return families.every(
					(family, i) =>
						(i % columns === 0 || families[i - 1] !== family) && families[i - columns] !== family
				);
			})
			.toBe(true);
	}
	const copies = page.locator('[aria-label="Related articles"] [data-stock-overlay]');
	const first = await copies.first().getAttribute('data-stock-overlay');
	await expect(copies.last()).toHaveAttribute('data-stock-overlay', first!);
});

test('standalone images and full-width photos lose their screen on hover', async ({ page }) => {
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
		await expect(photo).not.toHaveCSS('filter', /grayscale|invert/);
		await expect(overlay).toHaveCSS('opacity', '0');
		await page.mouse.move(1, 1);
		await expect(photo).not.toHaveCSS('filter', /grayscale|invert/);
		await expect(overlay).toHaveCSS('opacity', '1');
		await expect(overlay).toHaveAttribute('data-stock-overlay', color!);
	}
});

test('related articles lose the screen on hover and immediately on reduced-motion keyboard focus', async ({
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
	await expect(photo).not.toHaveCSS('filter', /grayscale|invert/);
	await link.hover();
	await expect(overlay).toHaveCSS('opacity', '0');
	await expect(photo).not.toHaveCSS('filter', /grayscale|invert/);
	await expect(overlay).toHaveCSS('transition-duration', '0.5s');
	await page.mouse.move(0, 500);
	await expect(overlay).toHaveCSS('opacity', '1');
	await expect(photo).not.toHaveCSS('filter', /grayscale|invert/);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await links.nth(1).focus();
	await page.keyboard.press('Shift+Tab');
	await expect(link).toBeFocused();
	await expect(overlay).toHaveCSS('opacity', '0');
	await expect(photo).not.toHaveCSS('filter', /grayscale|invert/);
	await expect(overlay).toHaveCSS('transition-duration', '0s');
	await expect(links.last().locator('[data-stock-overlay]')).toHaveAttribute(
		'data-stock-overlay',
		(await overlay.getAttribute('data-stock-overlay'))!
	);
});

for (const width of [320, 1440]) {
	test(
		'hero names fit the mask and match all six stock colors at ' + width + 'px',
		async ({ page }) => {
			await page.setViewportSize({ width, height: 850 });
			await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
			await page.goto('/');
			const hero = page.locator('#showcase');
			const choices = hero.getByRole('radio');
			await expect(choices).toHaveCount(6);
			await page.evaluate(() => document.fonts.load('400 72px "Bebas Neue"'));
			for (const choice of await choices.all()) {
				await choice.check();
				const stock = await hero
					.locator('[data-stock-overlay]')
					.evaluate((node) => getComputedStyle(node).backgroundColor);
				const letters = hero.locator('h1 [aria-live] [data-print]');
				await expect(letters).toHaveCSS('color', stock);
				await expect
					.poll(() =>
						letters.evaluate((node) => node.scrollWidth - node.parentElement!.clientWidth)
					)
					.toBeLessThanOrEqual(0);
				await expect(hero.locator('label:has(input:checked)')).toHaveCSS('background-color', stock);
			}
		}
	);
}

test('the mobile picker clears the message button on short phones', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/');
	const picker = page.getByRole('radiogroup', { name: 'Featured product' });
	await expect(picker).toBeVisible();
	await page.evaluate(() => document.fonts.ready);
	for (const [width, height] of [
		[320, 700],
		[375, 667],
		[390, 844]
	]) {
		await page.setViewportSize({ width, height });
		const box = await picker.boundingBox();
		const message = await page.getByRole('link', { name: 'Leave us a message' }).boundingBox();
		expect(box!.y + box!.height).toBeLessThan(message!.y);
	}
});

test('hero names slide down through a permanent soft mask without moving the headline', async ({
	page
}) => {
	await page.goto('/');
	const hero = page.locator('#showcase');
	const name = hero.locator('h1 [aria-live]');
	const picker = hero.getByRole('radiogroup');
	await picker.hover();
	const restingMask = await name.evaluate((node) => {
		const style = getComputedStyle(node);
		return {
			image: style.maskImage,
			height: node.getBoundingClientRect().height,
			line: parseFloat(style.lineHeight)
		};
	});
	expect(restingMask.image).toContain('linear-gradient');
	expect(restingMask.height).toBeGreaterThan(restingMask.line * 1.4);
	const height = await hero.locator('h1').evaluate((node) => node.getBoundingClientRect().height);
	await picker.getByRole('radio', { name: 'Hang tags' }).check();
	const motion = await name.evaluate((node) => {
		const animations = node.getAnimations({ subtree: true });
		for (const animation of animations) {
			animation.pause();
			animation.currentTime = 200;
		}
		const center = node.getBoundingClientRect().top + node.getBoundingClientRect().height / 2;
		return {
			mask: getComputedStyle(node).maskImage,
			positions: Array.from(node.children, (child) => {
				const rect = child.getBoundingClientRect();
				return {
					delta: rect.top + rect.height / 2 - center,
					filter: getComputedStyle(child).filter
				};
			})
		};
	});
	expect(motion.mask).toBe(restingMask.image);
	expect(motion.positions[0].delta).toBeGreaterThan(0);
	expect(motion.positions[1].delta).toBeLessThan(0);
	for (const position of motion.positions) expect(position.filter).toContain('blur');
	await expect(name.locator('[aria-hidden="true"]')).toHaveText('Labels');
	await name.evaluate((node) =>
		node.getAnimations({ subtree: true }).forEach((animation) => animation.play())
	);
	await picker.getByRole('radio', { name: 'Variable printing' }).check();
	await picker.getByRole('radio', { name: 'Tree tags' }).check();
	await expect(name).toHaveText('Tree tags');
	await expect(name).toHaveCSS('mask-image', restingMask.image);
	expect(
		await hero.locator('h1').evaluate((node) => node.getBoundingClientRect().height)
	).toBeCloseTo(height, 2);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await picker.getByRole('radio', { name: 'Labels' }).check();
	await expect(name).toHaveText('Labels');
	expect(await name.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);
});

test('hero preserves the seven-second countdown across photo and picker hovers', async ({
	page
}) => {
	await page.setViewportSize({ width: 1440, height: 850 });
	await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
	await page.goto('/');
	const hero = page.locator('#showcase');
	const picker = hero.getByRole('radiogroup');
	await picker.hover();
	await page.clock.pauseAt(new Date('2026-01-01T00:05:00Z'));
	const tags = picker.getByRole('radio', { name: 'Hang tags' });
	await tags.check();
	const progress = () =>
		picker.evaluate((node) =>
			node
				.getAnimations({ subtree: true })
				.filter((animation) => animation.effect?.getTiming().duration === 7000)
				.map((animation) => [animation.playState, animation.currentTime])
		);
	await page.mouse.move(10, 300);
	await page.clock.fastForward(3000);
	await hero.getByRole('link', { name: 'View Hang tags details' }).hover();
	await page.clock.fastForward(10000);
	expect(await progress()).toEqual([['paused', 3000]]);
	await expect(tags).toBeChecked();
	await page.mouse.move(10, 300);
	await page.clock.fastForward(2000);
	await picker.hover();
	await page.clock.fastForward(10000);
	expect(await progress()).toEqual([['paused', 5000]]);
	await expect(tags).toBeChecked();
	await page.mouse.move(10, 300);
	await page.clock.fastForward(1999);
	await expect(tags).toBeChecked();
	await page.clock.fastForward(1);
	await expect(picker.getByRole('radio', { name: 'Variable printing' })).toBeChecked();
	await page.clock.fastForward(7000);
	await expect(picker.getByRole('radio', { name: 'Attachments' })).toBeChecked();
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await expect(hero.locator('h1 [aria-live]')).toHaveAttribute('aria-live', 'polite');
	await page.clock.fastForward(14000);
	await expect(picker.getByRole('radio', { name: 'Attachments' })).toBeChecked();
});

for (const width of [390, 1440]) {
	test('hero product picker and drawer at ' + width + 'px', async ({ page }) => {
		await page.setViewportSize({ width, height: 850 });
		await page.goto('/');
		const hero = page.locator('#showcase');
		const picker = hero.getByRole('radiogroup');
		await expect(picker.getByRole('radio')).toHaveCount(6);
		await expect(hero.getByRole('button')).toHaveCount(0);
		await expect(hero.locator('a[aria-haspopup]')).toHaveCount(width < 768 ? 3 : 4);
		if (width < 768) {
			const box = await picker.boundingBox();
			expect(box!.width).toBe(width - 2 * box!.x);
		}
		const hangTags = picker.getByRole('radio', { name: 'Hang tags' });
		await hangTags.check();
		await expect(hangTags).toBeChecked();
		await expect(hero.getByRole('heading')).toContainText('Hang tags');
		const overlay = hero.locator('[data-stock-overlay]');
		await expect(overlay).toHaveAttribute('data-stock-overlay', 'yellow');
		const yellow = 'rgb(255, 222, 59)';
		await expect(overlay).toHaveCSS('background-color', yellow);
		await expect(hero.locator('h1 [aria-live]')).toHaveCSS('color', yellow);
		await expect(picker.locator('label:has(input:checked)')).toHaveCSS('background-color', yellow);
		const luggage = picker.getByRole('radio', { name: 'Luggage tags' });
		await luggage.check();
		await expect(hero.getByRole('heading')).toContainText('Luggage tags');
		await luggage.press('ArrowRight');
		await expect(hero.getByRole('heading')).toContainText('Tree tags');
		await page.keyboard.press('ArrowRight');
		await expect(hero.getByRole('heading')).toContainText('Labels');
		await page.keyboard.press('ArrowLeft');
		await expect(hero.getByRole('heading')).toContainText('Tree tags');
		const product = hero.getByRole('link', { name: 'View Hang tags details' });
		// Let the photo finish sliding into its hit area after the rapid keyboard changes.
		await product.evaluate((node) =>
			Promise.all(node.getAnimations().map((animation) => animation.finished))
		);
		await product.click();
		const panel = page.getByRole('dialog', { name: 'Hang tags' });
		await expect(panel.getByRole('link', { name: 'Explore Hang tags' })).toHaveAttribute(
			'href',
			'/products/tags'
		);
		await expect
			.poll(() => panel.evaluate((node) => Math.round(node.getBoundingClientRect().right)))
			.toBe(width);
		await panel.getByRole('heading').click();
		await expect(panel).toBeVisible();
		await page.mouse.click(8, 400);
		await expect(panel).toBeHidden();
		await expect(product).toBeFocused();
		await product.press('Enter');
		await expect(panel).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(panel).toBeHidden();
		await expect(product).toBeFocused();
		await product.press('Enter');
		await panel.getByRole('button', { name: 'Close panel' }).click();
		await expect(panel).toBeHidden();
	});
}
for (const width of [390, 1440]) {
	test(
		'hero photos grow and travel ' + (width < 768 ? 'right' : 'down') + ' at ' + width + 'px',
		async ({ page }) => {
			await page.setViewportSize({ width, height: 850 });
			await page.goto('/');
			const hero = page.locator('#showcase');
			const photos = hero.locator('a[aria-label]');
			const next = hero.getByRole('radio', { name: 'Hang tags' });
			await expect(next).toBeVisible();
			const count = width < 768 ? 3 : 4;
			const geometry = () =>
				photos.evaluateAll(
					(nodes, isMobile) =>
						nodes.map((node) => {
							const { left, top, right, bottom, width } = node
								.querySelector('img')!
								.getBoundingClientRect();
							return { start: isMobile ? left : top, end: isMobile ? right : bottom, width };
						}),
					width < 768
				);
			const bounds = await hero.boundingBox();
			const edge = width < 768 ? width : bounds!.y + bounds!.height;
			const settled = () =>
				expect
					.poll(() =>
						photos.evaluateAll((nodes) => nodes.flatMap((node) => node.getAnimations()).length)
					)
					.toBe(0);
			await settled();
			const before = await geometry();
			expect(before).toHaveLength(count);
			for (let i = 1; i < count; i++) {
				expect(before[i].width).toBeLessThan(before[i - 1].width);
				expect(before[i].start).toBeLessThan(before[i - 1].start);
				expect(before[i].end).toBeGreaterThan(before[i - 1].start);
			}
			await next.check();
			await expect(photos).toHaveCount(count + 1);
			await settled();
			const after = await geometry();
			expect(after[0].start).toBeGreaterThan(edge);
			for (let i = 1; i < count; i++) {
				expect(after[i].start).toBeGreaterThan(before[i].start);
				expect(after[i].width).toBeGreaterThan(before[i].width);
			}
			expect(after[count].end).toBeGreaterThan(0);
			expect(after[count].start).toBeLessThan(after[count - 1].start);
		}
	);
}

test.describe('static hero', () => {
	test.use({ javaScriptEnabled: false });
	test('hero links work without JavaScript', async ({ page }) => {
		await page.goto('/');
		const hero = page.locator('#showcase');
		await expect(hero.locator('button,input')).toHaveCount(0);
		await expect(hero.getByRole('link', { name: 'View Hang tags details' })).toHaveAttribute(
			'href',
			'/products/tags'
		);
		await hero.getByRole('link', { name: 'Explore products' }).click();
		await expect(page).toHaveURL(/#products$/);
	});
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

test('message and appearance dialogs animate both ways and dismiss on the backdrop', async ({
	page
}) => {
	await page.emulateMedia({ reducedMotion: 'no-preference' });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', /./);
	for (const trigger of [
		page.getByRole('link', { name: 'Leave us a message' }),
		page.getByRole('button', { name: 'Appearance', exact: true })
	]) {
		await trigger.click();
		const dialog = page.locator('dialog[open]');
		await expect(dialog).toBeVisible();
		await expect
			.poll(() =>
				dialog.evaluate((node) =>
					node
						.getAnimations()
						.some((animation) => Number(animation.effect?.getTiming().duration) > 0)
				)
			)
			.toBe(true);
		await dialog.locator('h2').first().click();
		await expect(dialog).toBeVisible();
		// Sample the outro while the native dialog is still in the top layer.
		const exit = await dialog.evaluateHandle((node) => {
			const result = { isFading: false };
			const sample = () => {
				if (!node.isConnected) return;
				const opacity = Number(getComputedStyle(node).opacity);
				if (opacity > 0 && opacity < 1) result.isFading = true;
				else requestAnimationFrame(sample);
			};
			node.addEventListener('click', () => requestAnimationFrame(sample), { once: true });
			return result;
		});
		await page.mouse.click(4, 4);
		await expect(dialog).toBeHidden();
		expect((await exit.jsonValue()).isFading).toBe(true);
		await exit.dispose();
		await expect(trigger).toBeFocused();
	}
});
