import { Page, Locator, Download } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly thankYou: Locator;
  readonly generatePdfButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.thankYou = page.getByText('Thank you for your order!');
    this.generatePdfButton = page.getByRole('button', { name: 'Generate PDF order' });
  }

  async fillDetails(first: string, last: string, zip: string) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(zip);
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  /** Clicks "Generate PDF order" and waits until the PDF download has finished. */
  async downloadOrderPdf(): Promise<Download> {
    const downloadPromise = this.page.waitForEvent('download');
    await this.generatePdfButton.click();
    const download = await downloadPromise;
    await download.path(); // resolves only once the file is fully written
    return download;
  }
}