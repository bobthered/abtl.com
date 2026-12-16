import { expect, test } from '@playwright/test';
import { stockColors } from './lib/data/stockColors';

const variants = {
	eyelets: ['3/16" brass', '3/8" brass', '3/16" zinc', '1/4" zinc'],
	wire: ['21 gauge steel', '23 gauge steel', '26 gauge steel'],
	string: ['#5 white', '#9 white', '#9 twine'],
	elastic: ['White', 'Black']
};

for (const colorScheme of ['light', 'dark'] as const) {
	test(`attachment sections show the supplied options in ${colorScheme} mode`, async ({ page }) => {
		await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
		await page.goto('/capabilities/attachments');
		await expect(page).toHaveTitle('Attachments | Allen-Bailey Tag & Label');
		await expect(page.locator('[data-attachment-section]')).toHaveCount(5);
		await expect(page.getByRole('link', { name: /^Discuss/i })).toHaveCount(0);
		await expect(page.locator('[data-attachment-section]').first()).toHaveAttribute(
			'data-attachment-ready',
			'true',
			{ timeout: 60000 }
		);
		const introduction = page.getByRole('heading', { level: 1 }).locator('..');
		await expect(introduction.locator('nav a')).toHaveCount(5);
		const colors = page.getByRole('radiogroup', { name: 'Patch stock color' });
		await expect(colors.getByRole('radio')).toHaveCount(stockColors.length);
		const patch = page.locator('#patch [data-product-study]');
		await expect(patch.locator('img')).toHaveAttribute('src', '/images/studies/patch.webp');
		await patch.scrollIntoViewIfNeeded();
		await patch.locator('img').evaluate((img: HTMLImageElement) => img.decode());
		const initial = await patch.screenshot();
		for (const color of stockColors) {
			await colors.getByRole('radio', { name: color.name, exact: true }).check();
			await expect(page.getByText(`Patch color: ${color.name}`, { exact: true })).toBeVisible();
		}
		await expect(patch.locator('[data-patch-overlay],svg:not(.lucide)')).toHaveCount(0);
		expect((await patch.screenshot()).equals(initial)).toBe(true);
		await expect(page.locator('[data-attachment-section] [data-stock-overlay]')).toHaveCount(5);
		for (const [id, name] of [
			['patch', 'Patch'],
			['eyelets', 'Eyelets'],
			['wire', 'Wire'],
			['string', 'String'],
			['elastic', 'Elastic']
		]) {
			const section = page.locator(`[data-attachment-section="${id}"]`);
			await expect(section.getByRole('heading', { name, exact: true })).toBeVisible();
		}
		for (const [id, labels] of Object.entries(variants)) {
			const items = page.locator(`[data-attachment-section="${id}"] [data-attachment-choice]`);
			await expect(items).toHaveText(labels);
			const section = page.locator(`[data-attachment-section="${id}"]`);
			for (const label of labels) {
				const button = section.getByRole('radio', { name: label, exact: true });
				await button.focus();
				await page.keyboard.press('Space');
				await expect(button).toBeChecked();
				await expect(section).toContainText('Selected option: ' + label);
			}
		}
		for (const width of [1440, 390]) {
			await page.setViewportSize({ width, height: 1000 });
			const attachmentsHeading = await page
				.getByRole('heading', { level: 1 })
				.evaluate((node) => getComputedStyle(node).fontSize);
			const attachmentWidth = await page
				.locator('main')
				.getByRole('heading', { level: 1 })
				.evaluate((node) => node.parentElement!.getBoundingClientRect().width);
			expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
				true
			);
			await page.goto('/capabilities/synthetic-materials');
			expect(
				await page
					.getByRole('heading', { level: 1 })
					.evaluate((node) => getComputedStyle(node).fontSize)
			).toBe(attachmentsHeading);
			expect(
				await page
					.getByRole('heading', { level: 1 })
					.evaluate((node) => node.parentElement!.getBoundingClientRect().width)
			).toBe(attachmentWidth);
			await page.goto('/capabilities/attachments');
		}
		await page.screenshot({
			path: `.svelte-kit/attachments-${colorScheme}-mobile.png`,
			fullPage: true
		});
	});
}

test('attachment sections and specifications are discoverable without JavaScript', async ({
	browser,
	page
}) => {
	await page.goto('/capabilities/attachments');
	const context = await browser.newContext({ javaScriptEnabled: false });
	const standalone = await context.newPage();
	await standalone.goto(new URL('/capabilities/attachments', page.url()).href);
	await expect(standalone.locator('[data-attachment-section]')).toHaveCount(5);
	for (const [id, labels] of Object.entries(variants))
		await expect(
			standalone.locator(`[data-attachment-section="${id}"] [data-attachment-choice]`)
		).toHaveText(labels);
	await context.close();
});

test('string finishes update the instructions and keep the reference photo', async ({ page }) => {
	await page.goto('/capabilities/attachments#string');
	const section = page.locator('#string');
	await expect(section).toHaveAttribute('data-attachment-ready', 'true');
	await section.getByRole('radio', { name: 'Knotted' }).check();
	await expect(section).toContainText('knot near the free ends');
	await section.getByRole('radio', { name: 'Looped' }).check();
	await expect(section).toContainText('two loose ends');
	await expect(section.locator('img')).toHaveAttribute('src', '/images/studies/string.webp');
});
