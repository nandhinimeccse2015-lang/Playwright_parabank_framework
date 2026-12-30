// Import Playwright's base test so we can extend it with our own fixtures
import { test as base } from '@playwright/test';
// Import the page objects our fixtures will create for tests
import { LoginPage } from '../pages/LoginPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { TransferFundsPage } from '../pages/TransferFundsPage';

// Declare what extra fixtures our tests can ask for (TypeScript type)
type Fixtures = {
  // A ready-made LoginPage, built by Playwright when a test asks
  loginPage: LoginPage;
  // A ready-made AccountsOverviewPage, built when a test asks
  accountsOverviewPage: AccountsOverviewPage;
  // A ready-made TransferFundsPage, built when a test asks
  transferFundsPage: TransferFundsPage;
};

// Create our own test object with the custom fixtures added
export const test = base.extend<Fixtures>({
  // How to build the loginPage fixture
  loginPage: async ({ page }, use) => {
    // Hand the test a LoginPage connected to its browser tab
    await use(new LoginPage(page));
  },
  // How to build the accountsOverviewPage fixture
  accountsOverviewPage: async ({ page }, use) => {
    // Hand the test an AccountsOverviewPage on the same tab
    await use(new AccountsOverviewPage(page));
  },
  // How to build the transferFundsPage fixture
  transferFundsPage: async ({ page }, use) => {
    // Hand the test a TransferFundsPage on the same tab
    await use(new TransferFundsPage(page));
  },
});

// Re-export expect so tests import test + expect from one place
export { expect } from '@playwright/test';