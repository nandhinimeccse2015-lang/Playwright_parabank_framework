// Import the Page type and Playwright's assertion library
import { Page, expect } from '@playwright/test';

// Page object for the Transfer Funds page
export class TransferFundsPage {
  // Store the browser tab so every method can use it
  constructor(private readonly page: Page) {}

  // Verify we actually landed on the Transfer Funds page
  async expectLoaded() {
    // Assert the "Transfer Funds" heading is visible
    await expect(
      this.page.getByRole('heading', { name: 'Transfer Funds' })
    ).toBeVisible();
  }

// Transfer money: type the amount and click the Transfer button
async transfer(amount: string) {
  await expect(this.page.locator('#fromAccountId option')).not.toHaveCount(0);
  await expect(this.page.locator('#toAccountId option')).not.toHaveCount(0);
  // Type the amount into the Amount field
  await this.page.locator('#amount').fill(amount);
  // DEBUG: print the values about to be submitted
  //console.log('From account value: ' + await this.page.locator('#fromAccountId').inputValue());
  //console.log('To account value: ' + await this.page.locator('#toAccountId').inputValue());
 // console.log('Amount value: ' + await this.page.locator('#amount').inputValue());
  // Click the Transfer button to submit
  await this.page.getByRole('button', { name: 'Transfer' }).click();
}

  // Verify the transfer succeeded
  async expectTransferComplete() {
    // Assert the "Transfer Complete!" heading is visible
    await expect(
      this.page.getByRole('heading', { name: 'Transfer Complete!' })
    ).toBeVisible();
  }
}