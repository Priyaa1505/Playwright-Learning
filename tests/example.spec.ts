import { test, expect } from '@playwright/test';

// TodoMVC demo uses data-testid; the project default is saucedemo's data-test.
test.use({ testIdAttribute: 'data-testid' });

test('todomvc page loads', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
  await expect(page).toHaveTitle(/TodoMVC/);
});

test('add, complete and clear a todo', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  // input box: type an item and press Enter to add it
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Learn Playwright');
  await input.press('Enter');

  // the item appears in the list
  await expect(page.getByTestId('todo-item')).toHaveCount(1);
  await expect(page.getByTestId('todo-title')).toHaveText('Learn Playwright');

  // tick the checkbox
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).check();

  // clear completed items, and the list is empty
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await expect(page.getByTestId('todo-item')).toHaveCount(0);
});