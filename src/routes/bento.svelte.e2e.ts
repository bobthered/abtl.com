import { expect, test } from '@playwright/test';

test('warehousing releases demo stock, compares workflows, and refreshes as a standalone page', async ({
	page
}) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/capabilities/warehousing');
	const content = page.locator('main');
	await expect(page.locator('[data-topic-ready=true]')).toBeVisible();
	await expect(content.locator('[data-warehouse-count]')).toHaveText('24cartons');
	await content.getByRole('radio', { name: '6 cartons', exact: true }).click();
	await content.getByRole('button', { name: 'Release from stock', exact: true }).click();
	await expect(content.locator('[data-warehouse-count]')).toHaveText('18cartons');
	await expect(content.locator('[data-warehouse-status]')).toHaveText(
		'6 cartons released. 18 remain for your next request.'
	);
	for (let index = 0; index < 3; index++)
		await content.getByRole('button', { name: 'Release from stock', exact: true }).click();
	await expect(content.locator('[data-warehouse-count]')).toHaveText('0cartons');
	await expect(
		content.getByRole('button', { name: 'Release from stock', exact: true })
	).toBeDisabled();
	await content.getByRole('button', { name: 'Reset demo', exact: true }).click();
	await expect(content.locator('[data-warehouse-count]')).toHaveText('24cartons');
	await content.getByRole('radio', { name: 'New production', exact: true }).click();
	await expect(content.locator('[data-warehouse-workflow]')).toContainText(
		'A new run starts with production'
	);
	await content.getByRole('radio', { name: 'Warehoused stock', exact: true }).click();
	await expect(content.locator('[data-warehouse-workflow]')).toContainText(
		'Release from available stock'
	);
	await page.reload();
	await expect(
		page.getByRole('heading', { level: 1, name: 'Warehousing & scheduled releases' })
	).toBeVisible();
	await expect(page.getByRole('dialog')).toHaveCount(0);
	for (const width of [390, 1440]) {
		await page.setViewportSize({ width, height: 900 });
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
		const contact = await page.locator('[data-warehouse-section="contact"]').boundingBox();
		expect(contact!.x).toBeCloseTo(0, 0);
		expect(contact!.width).toBeCloseTo(width, 0);
	}
});

const topics = [
	'attachments',
	'stock-colors',
	'variable-data',
	'shipping',
	'warehousing',
	'full-color-printing',
	'synthetic-materials'
];

test('variable data preserves the supplied tag and compares matching code formats', async ({
	page
}) => {
	await page.goto('/capabilities/variable-data');
	const content = page.locator('main');
	await expect(page.locator('[data-topic-ready=true]')).toBeVisible();
	const studio = content.locator('[data-variable-section="studio"]');
	const output = studio.locator('[data-variable-output]');
	await expect(output.locator('[data-variable-ticket]')).toHaveAttribute(
		'data-variable-ticket',
		'612000'
	);
	await expect(output.locator('svg')).toHaveCount(0);
	await expect(output.locator('[data-variable-matrix]')).toHaveCount(7);
	const firstCode = await output.locator('[data-variable-matrix]').first().getAttribute('src');
	await content.getByRole('radio', { name: 'Sample 003, reference 612002', exact: true }).click();
	await expect(output.locator('[data-variable-ticket]')).toHaveAttribute(
		'data-variable-ticket',
		'612002'
	);
	await expect(output).toContainText('Alex Rivera');
	await expect(output.locator('[data-variable-reference]')).toHaveText([
		'612002-1',
		'612002-2',
		'612002-3',
		'612002-4',
		'612002-5',
		'612002-6',
		'612002'
	]);
	await expect(output.locator('[data-variable-matrix]').first()).toHaveAttribute(
		'data-encoded-value',
		'003/612002-1'
	);
	await expect
		.poll(() => output.locator('[data-variable-matrix]').first().getAttribute('src'))
		.not.toBe(firstCode);
	await expect(studio.getByRole('group', { name: 'Printed format' })).toHaveCount(0);
	await expect(
		content.locator('[data-variable-section="sequence"], [data-variable-section="mailing"]')
	).toHaveCount(0);
	await expect(content.locator('[data-variable-section="applications"]')).toContainText(
		'Give each piece a purpose.'
	);
	await expect(content.locator('[data-variable-section="planning"]')).toContainText(
		'Good print starts with clear data.'
	);
	const applicationImages = content.locator('[data-variable-application-image]');
	await expect(applicationImages).toHaveCount(3);
	for (const trigger of await applicationImages.all()) {
		await trigger.scrollIntoViewIfNeeded();
		await expect
			.poll(() =>
				trigger
					.locator('img')
					.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)
			)
			.toBe(true);
	}
	await applicationImages.first().click();
	const imageDialog = page.getByRole('dialog', {
		name: 'Identification - illustrative inventory labels on kraft packaging.',
		exact: true
	});
	await expect(imageDialog).toBeVisible();
	await imageDialog.getByRole('button', { name: 'Close image', exact: true }).click();
	await expect(imageDialog).not.toBeVisible();
	await expect(content).toBeVisible();
	const format = content.locator('[data-variable-section="formats"]');
	await expect(format.locator('[data-variable-designed-label]')).toContainText('Prepared for');
	await expect(format.locator('[data-variable-format]')).toHaveAttribute(
		'data-variable-format',
		'barcode'
	);
	await expect(format.locator('[data-variable-format-code]')).toHaveAttribute(
		'alt',
		'Code 128 encoding 003/612002'
	);
	await format.getByRole('radio', { name: 'QR code', exact: true }).click();
	await expect(format.locator('[data-variable-format-code]')).toHaveAttribute(
		'alt',
		'QR code encoding 003/612002'
	);
	const matrixButton = format.getByRole('radio', { name: 'Data Matrix', exact: true });
	await matrixButton.focus();
	await matrixButton.press('Space');
	await expect(matrixButton).toBeChecked();
	await expect(format.locator('[data-variable-format-code]')).toHaveAttribute(
		'alt',
		'Data Matrix encoding 003/612002'
	);
	await format.getByRole('radio', { name: 'Printed text', exact: true }).click();
	await expect(format.locator('[data-variable-format-code]')).toHaveCount(0);
	await expect(format.locator('[data-variable-format]')).toContainText('003/612002');
	await expect(output.locator('[data-variable-ticket]')).toHaveAttribute(
		'data-variable-ticket',
		'612002'
	);
	await expect(content.locator('[data-variable-section="contact"] a')).toHaveAttribute(
		'href',
		/^mailto:sales@abtl.com\?subject=Variable/
	);
	await page.goto('/capabilities/variable-data');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Variable data printing');
	await expect(page.locator('[data-topic-ready]')).toHaveAttribute('data-topic-ready', 'true');
	for (const width of [390, 1440]) {
		await page.setViewportSize({ width, height: 900 });
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
		const contact = await page.locator('[data-variable-section="contact"]').boundingBox();
		expect(contact!.x).toBeCloseTo(0, 0);
		expect(contact!.width).toBeCloseTo(width, 0);
		const formats = page.locator('[data-variable-section="formats"]');
		const preview = formats.locator('[data-variable-designed-label]');
		const previewHeight = (await preview.boundingBox())!.height;
		for (const label of ['Printed text', 'Code 128', 'QR code', 'Data Matrix']) {
			await formats.getByRole('radio', { name: label, exact: true }).click();
			expect((await preview.boundingBox())!.height).toBeCloseTo(previewHeight, 0);
		}
	}
	await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' });
	await expect(page.locator('[data-topic-ready]')).toHaveAttribute('data-topic-ready', 'true');
	await page.getByRole('radio', { name: 'Sample 002, reference 612001', exact: true }).click();
	await expect(page.locator('[data-variable-output]')).toContainText('612001-6');
	await page.goto('/about/printing');
	await expect(page).toHaveURL(/\/capabilities\/variable-data$/);
});

for (const topic of topics) {
	test(`serves ${topic} directly without JavaScript`, async ({ baseURL, browser }) => {
		const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
		const page = await context.newPage();
		try {
			const response = await page.goto(`/capabilities/${topic}`);
			expect(response?.status()).toBe(200);
			await expect(page.locator('h1')).toBeVisible();
			await expect(page.getByRole('dialog')).toHaveCount(0);
		} finally {
			await context.close();
		}
	});
}

test('returns a real 404 for unknown topics', async ({ request }) => {
	const response = await request.get('/capabilities/unknown');
	expect(response.status()).toBe(404);
});

test('standalone color marquees fill the viewport without horizontal overflow', async ({
	page
}) => {
	await page.goto('/resources/stock-colors');
	await expect(page.getByRole('heading', { level: 1, name: 'Stock tag colors' })).toBeVisible();
	for (const width of [390, 1440]) {
		await page.setViewportSize({ width, height: 900 });
		const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth);
		const marquees = page.locator('main [data-marquee]');
		await expect(marquees).toHaveCount(1);
		for (const marquee of await marquees.all()) {
			const bounds = await marquee.boundingBox();
			expect(bounds?.x).toBeCloseTo(0, 0);
			expect(bounds?.width).toBeCloseTo(viewportWidth, 0);
		}
		const samples = await page.locator('[data-color-section="samples"]').boundingBox();
		expect(samples?.x).toBeCloseTo(0, 0);
		expect(samples?.width).toBeCloseTo(viewportWidth, 0);
		const divider = await page.locator('[data-color-divider]').boundingBox();
		const heading = await page.locator('#bento-dialog-heading').boundingBox();
		expect(divider!.x + divider!.width / 2).toBeCloseTo(viewportWidth / 2, 0);
		// The introduction shares its row with the new product image on desktop.
		if (width < 1024) expect(heading!.x + heading!.width / 2).toBeCloseTo(viewportWidth / 2, 0);
		else {
			const photo = await page.locator('[data-content-title] img').boundingBox();
			expect(heading!.x + heading!.width).toBeLessThanOrEqual(photo!.x);
			expect(photo!.x + photo!.width).toBeCloseTo(viewportWidth - heading!.x, 0);
		}
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewportWidth);
	}
});

test('redirects the former color route to stock colors and preserves query parameters', async ({
	request
}) => {
	const response = await request.get('/capabilities/colors?source=sample', { maxRedirects: 0 });
	expect(response.status()).toBe(308);
	expect(response.headers().location).toBe('/resources/stock-colors?source=sample');
});

test('mobile sample picker keeps selections compact and its request action visible', async ({
	page
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/resources/stock-colors');
	await expect(page.locator('[data-topic-ready]')).toHaveAttribute('data-topic-ready', 'true');
	const trigger = page.getByRole('button', { name: 'Request Samples', exact: true }).first();
	await trigger.click();
	const picker = page.getByRole('dialog', { name: 'Request Samples', exact: true });
	await expect(picker).toBeVisible();
	await expect(picker.locator('[data-stock-swatch]')).toHaveCount(21);
	await picker.getByRole('button', { name: 'Select all', exact: true }).click();
	await expect(picker.locator('[data-stock-swatch][aria-pressed="true"]')).toHaveCount(21);
	const request = picker.getByRole('link', { name: 'Email sample request' });
	await expect(request).toBeInViewport();
	const bounds = await picker.locator('[data-sample-picker-card]').boundingBox();
	expect(bounds!.width).toBeLessThanOrEqual(390 - 32);
	expect(bounds!.height).toBeLessThanOrEqual(844 - 32);
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
	await page.keyboard.press('Escape');
	await expect(picker).toHaveCount(0);
	await expect(trigger).toBeFocused();
});

test('shipping selects actual destinations, and refreshes standalone', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/capabilities/shipping');
	const content = page.locator('main');
	await expect(page.locator('[data-topic-ready=true]')).toBeVisible();
	await expect(
		content.locator('[data-shipping-section="domestic"] [data-stock-overlay]')
	).toBeVisible();
	await expect(content.locator('[data-shipping-state-count]')).toHaveText('50');
	await content.getByRole('radio', { name: 'Switzerland', exact: true }).click();
	await expect(content.getByRole('radio', { name: 'Switzerland', exact: true })).toBeChecked();
	await expect(content.locator('[data-shipping-globe]')).toBeVisible();
	await expect(content.locator('[data-shipping-content]')).not.toContainText(
		/\borders\b|supplied report|42,932/i
	);
	await page.reload();
	await expect(
		page.getByRole('heading', { level: 1, name: 'Shipping & distribution' })
	).toBeVisible();
	await expect(page.getByRole('dialog')).toHaveCount(0);
	for (const width of [390, 1440]) {
		await page.setViewportSize({ width, height: 900 });
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
		const contact = await page.locator('[data-shipping-section="contact"]').boundingBox();
		expect(contact!.x).toBeCloseTo(0, 0);
		expect(contact!.width).toBeCloseTo(width, 0);
	}
});

test('synthetic materials explores stock, and refreshes standalone', async ({ page }) => {
	await page.goto('/capabilities/synthetic-materials');
	const content = page.locator('main');
	await expect(page.locator('[data-topic-ready=true]')).toBeVisible();
	await expect(content.locator('[data-synthetic-material]')).toHaveCount(5);
	await content.getByRole('slider', { name: 'Wind strength' }).fill('100');
	await expect(
		content.locator('[data-synthetic-section="weather"] [data-product-study]')
	).toContainText('exposed sites');
	for (const name of ['Tyvek', 'Valeron', 'Polyart', 'Tundra', 'V-Max']) {
		await content.getByRole('radio', { name, exact: true }).click();
		await expect(content.getByRole('radio', { name, exact: true })).toBeChecked();
	}
	await expect(content.locator('[data-material-detail]')).toContainText(
		'balance of toughness and value'
	);
	await expect(content.locator('[data-synthetic-section="attachments"]')).toHaveCount(0);
	await expect(
		content.getByRole('link', { name: 'Explore reinforcement & attachments' })
	).toHaveAttribute('href', '/capabilities/attachments');
	const sampleLink = await content.locator('[data-synthetic-samples]').getAttribute('href');
	const body = new URL(sampleLink!).searchParams.get('body');
	expect(body).toContain('V-Max');
	expect(body).not.toContain('Elastic');
	await page.reload();
	await expect(
		page.getByRole('heading', { level: 1, name: 'Synthetic tags & labels' })
	).toBeVisible();
	await expect(page.getByRole('dialog')).toHaveCount(0);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await expect(
		page.locator('[data-synthetic-section="weather"] [data-product-study]')
	).toContainText('sheltered sites');
	for (const width of [390, 1440]) {
		await page.setViewportSize({ width, height: 900 });
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
		const samples = await page.locator('[data-synthetic-section="samples"]').boundingBox();
		expect(samples!.x).toBeCloseTo(0, 0);
		expect(samples!.width).toBeCloseTo(width, 0);
	}
	await page.evaluate(() => {
		document.documentElement.classList.add('dark');
		document.documentElement.dataset.theme = 'dark';
	});
	await expect(
		page.getByRole('heading', { level: 1, name: 'Synthetic tags & labels' })
	).toBeVisible();
});

for (const [legacy, canonical] of [
	['stock-colors', 'stock-colors'],
	['colors', 'stock-colors'],
	['printing', 'variable-data'],
	['shipping', 'shipping'],
	['variable-data', 'variable-data'],
	['warehousing', 'warehousing'],
	['full-color-printing', 'full-color-printing'],
	['synthetic-materials', 'synthetic-materials']
]) {
	test(`redirects legacy tags/${legacy} directly to capabilities/${canonical}`, async ({
		request
	}) => {
		const response = await request.get(`/tags/${legacy}?source=legacy`, { maxRedirects: 0 });
		expect(response.status()).toBe(308);
		expect(response.headers().location).toBe(
			`${canonical === 'stock-colors' ? '/resources' : '/capabilities'}/${canonical}?source=legacy`
		);
	});
}

test('returns a real 404 for unknown legacy topics', async ({ request }) => {
	const response = await request.get('/tags/unknown', { maxRedirects: 0 });
	expect(response.status()).toBe(404);
});
