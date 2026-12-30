// Import the Page type and Playwright's assertion library
import { Page, expect } from '@playwright/test';

// Page object for the Bill Pay page
export class BillPayPage {
  // Store the browser tab so every method can use it
  constructor(private readonly page: Page) {}

  // Verify we actually landed on the Bill Pay page
  async expectLoaded() {
    // Assert the "Bill Payment Service" heading is visible
    await expect(
      this.page.getByRole('heading', { name: 'Bill Payment Service' })
    ).toBeVisible();
  }

  // Pay a bill: fill payee details, amount, and submit
  async payBill(payeeName: string, accountNumber: string, amount: string) {
    // Type the payee name
    await this.page.locator('input[name="payee.name"]').fill(payeeName);
    // Type the payee street address
    await this.page.locator('input[name="payee.address.street"]').fill('1 Test Street');
    // Type the payee city
    await this.page.locator('input[name="payee.address.city"]').fill('Chennai');
    // Type the payee state
    await this.page.locator('input[name="payee.address.state"]').fill('TN');
    // Type the payee zip code
    await this.page.locator('input[name="payee.address.zipCode"]').fill('600001');
    // Type the payee phone number
    await this.page.locator('input[name="payee.phoneNumber"]').fill('9000000000');
    // Type the payee account number
    await this.page.locator('input[name="payee.accountNumber"]').fill(accountNumber);
    // Type the account number again in the verify field
    await this.page.locator('input[name="verifyAccount"]').fill(accountNumber);
    // Type the amount to pay
    await this.page.locator('input[name="amount"]').fill(amount);
    // Wait until the From Account dropdown has at least 1 option
    await expect(this.page.locator('select[name="fromAccountId"] option')).not.toHaveCount(0);
    // Click the Send Payment button to submit
    await this.page.getByRole('button', { name: 'Send Payment' }).click();
  }

  // Verify the bill payment succeeded
  async expectPaymentComplete() {
    // Assert the "Bill Payment Complete" heading is visible
    await expect(
      this.page.getByRole('heading', { name: 'Bill Payment Complete' })
    ).toBeVisible();
  }
}