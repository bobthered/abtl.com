import { expect, test } from '@playwright/test';

for (const width of [390, 1280, 1440]) {
	test(`work gallery navigation, stories and quote path at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 900 });
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.goto('/work');
		await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Your brand, in print.');
		await expect(page.locator('main > section')).toHaveCount(11);
		const samples = page.getByRole('group', { name: 'Explore print samples' });
		await expect(samples.getByRole('button')).toHaveCount(24);
		const edges = await samples.evaluate((node) => {
			const rects = Array.from(node.querySelectorAll('button'), (button) =>
				button.getBoundingClientRect()
			);
			return [
				Math.min(...rects.map((rect) => rect.left)),
				Math.max(...rects.map((rect) => rect.right))
			];
		});
		expect(edges[0]).toBeLessThan(width * 0.05);
		expect(edges[1]).toBeGreaterThan(width * 0.95);
		const sora = samples.getByRole('button', { name: /Inspect Sora/ });
		const product = sora.locator('img');
		await expect(product).toBeInViewport();
		await product.evaluate((image) => (image as HTMLImageElement).decode());
		await sora.click();
		const preview = page.getByRole('dialog');
		await expect(preview.locator('img')).toHaveAttribute('src', '/images/orbit/sora.webp');
		await expect(preview.locator('img')).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(preview).toBeHidden();
		await expect(sora).toBeFocused();
		await samples.getByRole('button', { name: /Inspect Olea/ }).press('Enter');
		await expect(preview.locator('img')).toHaveAttribute('src', '/images/orbit/olea.webp');
		await preview.getByRole('button', { name: 'Close image' }).click();
		await expect(preview).toBeHidden();
		await expect(page.getByRole('heading', { level: 1 })).toHaveCSS(
			'font-size',
			width < 1024 ? '48px' : '72px'
		);
		await expect(page.getByRole('region', { name: 'Sample brands', exact: true })).toBeVisible();
		await expect(page.getByRole('banner')).toHaveCSS('position', 'fixed');
		const quote = page.getByRole('link', { name: 'Request a quote' });
		await expect(quote).toBeInViewport();
		await page.getByRole('link', { name: 'Explore products', exact: true }).click();
		const gallery = page.locator('#collection');
		await expect(gallery).toBeInViewport();
		const links = gallery.locator('a:has([data-bento-surface])');
		await expect(links).toHaveCount(4);
		await page.mouse.move(width - 10, 600);
		await page.evaluate(() => window.scrollBy(0, 50));
		await expect
			.poll(() => page.getByRole('banner').evaluate((node) => node.getBoundingClientRect().bottom))
			.toBeLessThanOrEqual(0);
		await page.evaluate(() => window.scrollBy(0, -50));
		await expect(page.getByRole('banner')).toBeInViewport({ ratio: 1 });
		const stories = page.getByRole('region', { name: 'Customer stories' });
		const next = stories.getByRole('button', { name: 'Next story' });
		const previous = stories.getByRole('button', { name: 'Previous story' });
		const progress = stories.locator('[aria-live]');
		await next.click();
		await expect(progress).toContainText('High Tide');
		await previous.press('Enter');
		await expect(progress).toContainText('Port & Co.');
		await previous.click();
		await expect(progress).toContainText('Morrow');
		await next.click();
		await expect(progress).toContainText('Port & Co.');
		await links.first().click();
		await expect(page).toHaveURL(/\/products\/tags$/);
		await page.goBack();
		await quote.click();
		await expect(page).toHaveURL(/\/contact#contact-inquiry$/);
		await expect(page.getByRole('form', { name: 'Contact inquiry' })).toBeVisible();
	});
}
test('the motion control pauses the orbit and sample brands and respects reduced motion', async ({
	page
}) => {
	await page.setViewportSize({ width: 1440, height: 960 });
	await page.goto('/work');
	const marquee = page.locator('[data-marquee]');
	const sample = page.getByRole('button', { name: /Inspect Aurel/ });
	const animationState = (target = marquee) =>
		target.evaluate(
			(node) =>
				node
					.getAnimations({ subtree: true })
					.find((animation) => animation.effect?.getTiming().iterations === Infinity)?.playState
		);
	await expect.poll(animationState).toBe('running');
	await expect.poll(() => animationState(sample)).toBe('running');
	await page.getByRole('button', { name: 'Pause animations' }).click();
	await expect.poll(animationState).toBe('paused');
	await expect.poll(() => animationState(sample)).toBe('paused');
	await page.getByRole('button', { name: 'Resume animations' }).click();
	await expect.poll(animationState).toBe('running');
	await expect.poll(() => animationState(sample)).toBe('running');
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await expect.poll(animationState).not.toBe('running');
	await expect.poll(() => animationState(sample)).not.toBe('running');
	await expect(page.locator('main [data-count-up]').first()).toHaveText('100');
});

test('product and quote links work without scripts', async ({ browser, baseURL }) => {
	const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
	try {
		await page.goto('/work');
		const labels = page.locator('#collection a[href="/products/labels"]');
		await labels.click();
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Custom printed labels');
		await page.goBack();
		// Wait for history to restore the gallery before returning to the hero.
		await expect(labels).toBeInViewport();
		await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
		const quote = page.getByRole('link', { name: 'Request a quote' });
		await expect(quote).toBeInViewport();
		await quote.click();
		await expect(page.locator('#contact-inquiry')).toBeVisible();
	} finally {
		await page.close();
	}
});

test('the loupe follows keyboard and pointer input', async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 860 });
	await page.goto('/work');
	const region = page.locator('#projects');
	const inspect = region.getByRole('button', { name: 'Inspect print' }).first();
	await inspect.scrollIntoViewIfNeeded();
	await inspect.press('Enter');
	const canvas = region.locator('[data-print-lens]');
	const center = () =>
		canvas.evaluate((node) => {
			const element = node as HTMLCanvasElement;
			const context = element.getContext('2d')!;
			const pixels = context.getImageData(0, Math.floor(element.height / 2), element.width, 1).data;
			return pixels.findIndex((channel, i) => i % 4 === 3 && channel > 0);
		});
	await expect.poll(center).toBeGreaterThan(0);
	const first = await center();
	await inspect.press('ArrowLeft');
	await expect.poll(center).toBeLessThan(first);
	await inspect.hover({ position: { x: 600, y: 320 } });
	await expect.poll(center).toBeGreaterThan(first);
	await inspect.press('Escape');
	await expect(canvas).toHaveCount(0);
	await expect(inspect).toHaveAttribute('aria-pressed', 'false');
});

test('the print demonstration aligns four layers and changes the artwork', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/work');
	await expect(page.locator('html')).toHaveAttribute('data-site-theme', 'current');
	await page.getByText('Inside the press').scrollIntoViewIfNeeded();
	const slider = page.getByRole('slider', { name: 'Ink alignment' });
	await expect(slider).toHaveValue('100');
	const canvas = page.locator('section:has(input[type=range]) canvas[width="1200"]');
	const spread = () =>
		canvas.evaluate(
			(node) => (node as HTMLCanvasElement).getContext('2d')!.getImageData(260, 400, 1, 1).data[3]
		);
	await expect.poll(spread).toBe(0);
	await slider.press('Home');
	await expect.poll(spread).toBeGreaterThan(0);
	await slider.press('End');
	await expect.poll(spread).toBe(0);
	await page.getByRole('radio', { name: 'Flora' }).check();
	await expect(page.getByAltText(/Printed hang tag with four/)).toHaveAttribute(
		'src',
		'/images/products/flora.webp'
	);
	await expect(slider).toHaveValue('100');
});

for (const width of [390, 1440]) {
	test(
		'personalization carries into an editable quote and downloadable sample at ' + width,
		async ({ page }) => {
			await page.setViewportSize({ width, height: 920 });
			await page.emulateMedia({ reducedMotion: 'reduce' });
			await page.goto('/work');
			await page.getByRole('button', { name: 'Personalize this tag' }).click();
			const brand = page.getByLabel('Name on the tag');
			await brand.fill('Summit Works');
			await page.getByLabel('Second line').fill('Field notes');
			await page.getByRole('radio', { name: 'Zinc' }).check();
			await page.getByRole('radio', { name: 'White', exact: true }).check();
			const canvas = page.locator('[data-live-tag]');
			await expect(canvas).toHaveAttribute(
				'aria-label',
				/Front of Summit Works tag, Field notes, Zinc eyelet and White elastic/
			);
			await page.getByRole('button', { name: 'Flip tag' }).press('Enter');
			await expect(canvas).toHaveAttribute('aria-label', /^Back of Summit Works/);
			await page.getByRole('button', { name: 'Get a quote for this tag' }).click();
			await expect(page).toHaveURL(/\/contact#contact-inquiry$/);
			const message = page.getByLabel('Your message');
			await expect(message).toHaveValue(
				/Printed name: Summit Works\nSecond line: Field notes\nEyelet: Zinc\nElastic: White/
			);
			await expect(page.getByRole('link', { name: 'Email a quote request' })).toHaveAttribute(
				'href',
				/Summit%20Works/
			);
			const saved = page.waitForEvent('download');
			await page.getByRole('link', { name: 'Save both sides' }).click();
			const file = await saved;
			expect(file.suggestedFilename()).toBe('allen-bailey-tag-concept.png');
			expect(await file.failure()).toBeNull();
			await message.fill('Revised quote request');
			await expect(message).toHaveValue('Revised quote request');
			await expect(page.getByRole('link', { name: 'Email a quote request' })).toHaveAttribute(
				'href',
				/Revised%20quote/
			);
			await page.goBack();
			await expect(brand).toHaveValue('Summit Works');
			await page.getByRole('button', { name: 'Reset', exact: true }).click();
			await expect(brand).toHaveValue('');
			await page.getByRole('button', { name: 'Back to samples' }).click();
			await expect(page.getByRole('button', { name: 'Personalize this tag' })).toBeFocused();
		}
	);
}
