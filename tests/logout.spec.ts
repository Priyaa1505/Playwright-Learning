import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test('logging out ends the session', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventory = new InventoryPage(page);

  await test.step('log out from the products page (already logged in)', async () => {
    await inventory.goto();
    await expect(inventory.title).toBeVisible();

    await inventory.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });

});