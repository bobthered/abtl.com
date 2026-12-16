import { expect, test } from '@playwright/test';

for (const width of [390, 1440]) {
	test(`the newsroom links to complete stories at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 920 });
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.goto('/');
		const company = page
			.getByRole('contentinfo')
			.getByRole('button', { name: 'Company', exact: true });
		if (await company.isVisible()) await company.click();
		await page.locator('footer a[href="/news"]').click();
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Newsroom');
		const links = page.locator('main a[href^="/news/"]');
		const posts = await links.evaluateAll((elements) =>
			elements.map((link) => ({
				title: link.querySelector('h2')!.textContent!.trim(),
				href: link.getAttribute('href'),
				isPreview: link.textContent!.includes('Preview')
			}))
		);
		expect(posts.length).toBeGreaterThan(0);
		for (const post of posts) {
			const link = page.locator(`main a[href="${post.href}"]`);
			await expect(link).toContainText(post.title);

			await link.click();
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(post.title);
			if (post.isPreview) await expect(page.locator('main')).toContainText('Preview');
			await expect(page.getByRole('link', { name: 'All stories' })).toHaveAttribute(
				'href',
				'/news'
			);
			await page.goBack();
		}
	});
}
test('unknown news articles return a real 404', async ({ page }) => {
	const response = await page.goto('/news/not-a-post');
	expect(response?.status()).toBe(404);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
});
