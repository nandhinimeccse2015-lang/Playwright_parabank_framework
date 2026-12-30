// Import test + expect from our fixtures file
import { test, expect } from '../../fixtures/test-fixtures';
// Import the test user whose credentials come from .env via user.ts
import { parabankUser } from '../../test-data/user';

// Group all accounts-overview tests under one suite
test.describe('Accounts Overview', () => {
  // Runs before every test in this suite: log in with the valid user
  test.beforeEach(async ({ loginPage }) => {
    // Open the ParaBank home page
    await loginPage.goto();
    // Log in with the username and password from .env
    await loginPage.login(parabankUser.username, parabankUser.password);
   });
   

   // Runs before every test: open Accounts Overview (already logged in)


  // Test 1: the overview page loads after login
  test('accounts overview page is loaded after login', async ({ accountsOverviewPage }) => {
    // Assert the "Accounts Overview" heading is visible
    await accountsOverviewPage.expectLoaded();
  });

  // Test 2: at least one account is listed with a real account id
  test('at least one account is listed', async ({ accountsOverviewPage }) => {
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