// Import Playwright's base test so we can extend it with our own fixtures
import { test as base } from '@playwright/test';
// Import the LoginPage page object our fixture will create
import { LoginPage } from '../pages/LoginPage';
// Import the AccountsOverviewPage page object our fixture will create
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';

// Declare what extra fixtures our tests can ask for (TypeScript type)
type Fixtures = {
  // A ready-made LoginPage, built by Playwright when a test asks
  loginPage: LoginPage;
  // A ready-made AccountsOverviewPage, built when a test asks
  accountsOverviewPage: AccountsOverviewPage;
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
});

// Re-export expect so tests import test + expect from one place
export { expect } from '@playwright/test';