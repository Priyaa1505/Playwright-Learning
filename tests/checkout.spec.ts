// End-to-end checkout flow on Swag Labs: log in, add two items to the cart,
// complete the order, verify the downloaded order PDF, then log out.
import { test, expect } from '@playwright/test';
import { readFile } from 'fs/promises';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// This test logs in itself, so it starts logged out.
test.use({ storageState: { cookies: [], origins: [] } });

test('a user can buy two items, download the order PDF and log out', async ({ page }) => {
  // Many steps plus the local slowMo: give this end-to-end flow extra time.
  test.slow();

  const loginPage = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await test.step('log in', async () => {
    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USER!, process.env.SAUCE_PASSWORD!);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  await test.step('add the backpack and the bike light to the cart', async () => {
    await inventory.addProduct('Sauce Labs Backpack');
    await inventory.addProduct('Sauce Labs Bike Light');
    await expect(inventory.cartBadge).toHaveText('2');
  });

  await test.step('open the cart', async () => {
    await inventory.openCart();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(cart.item('Sauce Labs Backpack')).toBeVisible();
    await expect(cart.item('Sauce Labs Bike Light')).toBeVisible();
  });

  await test.step('check out and fill in the customer details', async () => {
    await cart.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await checkout.fillDetails('Customer', '1', '22');
    await expect(page).toHaveURL(/checkout-step-two\.html/);
  });

  await test.step('finish the order', async () => {
    await checkout.finish();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkout.thankYou).toBeVisible();
  });

  await test.step('generate the order PDF', async () => {
    const download = await checkout.downloadOrderPdf();
    expect(download.suggestedFilename()).toMatch(/^swag-labs-order-.*\.pdf$/);
    // A real PDF file starts with the bytes "%PDF".
    const bytes = await readFile(await download.path());
    expect(bytes.subarray(0, 4).toString()).toBe('%PDF');
  });

  await test.step('log out from the menu', async () => {
    await inventory.logout();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(page).not.toHaveURL(/checkout-complete\.html/);
  });
});
