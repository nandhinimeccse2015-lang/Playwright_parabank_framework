// Import Playwright's test runner and assertion library
import { test, expect } from '@playwright/test';
// Import the LoginPage page object to log in first
import { LoginPage } from '../../pages/LoginPage';
// Import the AccountsOverviewPage page object under test
import { AccountsOverviewPage } from '../../pages/AccountsOverviewPage';
// Import the test user whose credentials come from .env via users.ts
import { parabankUser } from '../../test-data/user';

// Group all accounts-overview tests under one suite
test.describe('Accounts Overview', () => {
  // Runs before every test in this suite: log in with the valid user
  test.beforeEach(async ({ page }) => {
    // Create the login page object for this test's browser tab
    const loginPage = new LoginPage(page);
    // Open the ParaBank home page
    await loginPage.goto();
    // Log in with the username and password from .env
    await loginPage.login(parabankUser.username, parabankUser.password);
  });

  // Test 1: the overview page loads after login
  test('accounts overview page is loaded after login', async ({ page }) => {
    // Create the accounts overview page object
    const accountsOverviewPage = new AccountsOverviewPage(page);
    // Assert the "Accounts Overview" heading is visible
    await accountsOverviewPage.expectLoaded();
  });

  // Test 2: at least one account is listed with a real account id
  test('at least one account is listed', async ({ page }) => {
    // Create the accounts overview page object
    const accountsOverviewPage = new AccountsOverviewPage(page);
    // Read the first account id from the page at runtime
    const accountId = await accountsOverviewPage.getFirstAccountId();
    // Assert the id is not empty (an account really exists)
    expect(accountId).not.toBe('');
  });

  // Test 3: the account table shows balance columns
  test('account table shows balance columns', async ({ page }) => {
    // Assert the Balance column header is visible
    await expect(page.getByText('Balance*')).toBeVisible();
    // Assert the Available Amount column header is visible
    await expect(page.getByText('Available Amount')).toBeVisible();
  });
});