// Import Playwright's base test and rename it to base
import { test as base, expect } from '@playwright/test';
// Import our page object classes
import { LoginPage } from '../pages/LoginPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { TransferFundsPage } from '../pages/TransferFundsPage';
import { BillPayPage } from '../pages/BillPayPage';

// Describe which fixtures tests can ask for, and their types
type Fixtures = {
  loginPage: LoginPage;
  accountsOverviewPage: AccountsOverviewPage;
  transferFundsPage: TransferFundsPage;
  billPayPage: BillPayPage;
};

// Extend the base test with our fixtures
export const test = base.extend<Fixtures>({
  // Build a LoginPage for any test that asks for loginPage
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  // Build an AccountsOverviewPage for any test that asks for it
  accountsOverviewPage: async ({ page }, use) => {
    await use(new AccountsOverviewPage(page));
  },
  // Build a TransferFundsPage for any test that asks for it
  transferFundsPage: async ({ page }, use) => {
    await use(new TransferFundsPage(page));
  },
  // Build a BillPayPage for any test that asks for it
  billPayPage: async ({ page }, use) => {
    await use(new BillPayPage(page));
  },
});

// Re-export expect so specs import everything from one place
export { expect };