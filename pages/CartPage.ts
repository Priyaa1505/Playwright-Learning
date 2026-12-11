import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  item(name: string): Locator {
    return this.page.getByText(name);
  }

  removeButton(name: string): Locator {
    return this.page
      .locator('.cart_item')
      .filter({ hasText: name })
      .getByRole('button', { name: 'Remove' });
  }

  async removeItem(name: string) {
    await this.removeButton(name).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}