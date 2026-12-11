import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test('add the backpack to the cart, then remove it', async ({ page }) => {
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);

  await test.step('add the backpack and open the cart', async () => {
    await inventory.goto();
    await inventory.addProduct('Sauce Labs Backpack');
    await inventory.openCart();

    await expect(page).toHaveURL(/cart/);
    await expect(inventory.cartBadge).toHaveText('1');
    await expect(cart.item('Sauce Labs Backpack')).toBeVisible();
  });

  await test.step('remove the backpack', async () => {
    await cart.removeItem('Sauce Labs Backpack');

    await expect(cart.item('Sauce Labs Backpack')).toHaveCount(0);
    await expect(inventory.cartBadge).toBeHidden();
  });
});