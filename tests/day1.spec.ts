import { test, expect } from '@playwright/test';
const links = [
  { name: 'Pages', url: /pages/ },
  { name: 'Apps', url: /apps/ },
  { name: 'Fun and Games', url: /fun-and-games/ },
  { name: 'Tools', url: /tools/ },
  { name: 'Challenges', url: /challenges/ },
  { name: 'Reference information and Tutorials', url: /reference/ },
];

for (const link of links) {
  test(`${link.name} link opens its page`, async ({ page }) => {
    await page.goto('https://testpages.eviltester.com');
    await page.locator('#main_navbar').getByRole('link', { name: link.name }).click();
    await expect(page).toHaveURL(link.url);
  });
}

