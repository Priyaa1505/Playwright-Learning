import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('user can log in @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USER!, process.env.SAUCE_PASSWORD!);

    await expect(page).toHaveURL(/inventory/);
    await expect(inventory.title).toBeVisible();
  });
});

test('add to cart and checkout journey @smoke', async ({ page }) => {
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await test.step('1. open the products page (already logged in)', async () => {
    await page.goto('/inventory.html');
    await expect(page.getByText('Products')).toBeVisible();
  });

  await test.step('2. add the backpack', async () => {
    await inventory.addProduct('Sauce Labs Backpack');
    await expect(inventory.cartBadge).toHaveText('1');
  });

  await test.step('3. open the cart', async () => {
    await inventory.openCart();
    await expect(page).toHaveURL(/cart/);
    await expect(cart.item('Sauce Labs Backpack')).toBeVisible();
  });

  await test.step('4. fill the checkout details', async () => {
    await cart.checkout();
    await expect(page).toHaveURL(/checkout-step-one/);
    await checkout.fillDetails('customer', '1', '411001');
    await expect(page).toHaveURL(/checkout-step-two/);
  });

  await test.step('5. finish the order', async () => {
    await checkout.finish();
    await expect(checkout.thankYou).toBeVisible();
  });
});
