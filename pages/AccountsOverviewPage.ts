
// Import the Page type and Playwright's assertion library
import { expect, type Page } from '@playwright/test';

// Page object for the Accounts Overview page shown after login
export class AccountsOverviewPage {

  // Store the browser tab so every method can use it
  constructor(private readonly page: Page) {}

  // Verify we actually landed on the Accounts Overview page
  async expectLoaded() {

    // Assert the "Accounts Overview" heading is visible (auto-retries)
    // Find the heading by its role and exact visible name

    await expect(
      this.page.getByRole('heading', { name: 'Accounts Overview' })
    ).toBeVisible();
  }



  // Navigate to the Transfer Funds page via the left menu link
 // Click the user-visible "Transfer Funds" link

  async openTransferFunds() {
    await this.page.getByRole('link', { name: 'Transfer Funds' }).click();
  }

  


 // Read the first account id from the page at runtime (never hard-code it)
// Account numbers are links like activity.htm?id=12345 — take the first

async getFirstAccountId(): Promise<string> {
  const accountLink = this.page
    .locator('a[href*="activity.htm?id="]')
    .first();

// The link text itself is the account id
// Remove any extra spaces and return the id

  const accountId = await accountLink.innerText();
  return accountId.trim();
}

// Navigate to the Bill Pay page via the left menu link
      // Click the user-visible "Bill Pay" link

  async openBillPay() {
    await this.page.getByRole('link', { name: 'Bill Pay' }).click();
  }

}