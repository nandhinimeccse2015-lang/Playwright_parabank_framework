// Import Playwright's test runner and assertion library
import { test, expect } from '@playwright/test';
// Import our LoginPage page object (locators + login actions live there)
import { LoginPage } from '../../pages/LoginPage';
// Import the test user whose credentials come from .env via users.ts
import { parabankUser } from '../../test-data/user';
// Import our AccountsOverviewPage page object
import { AccountsOverviewPage } from '../../pages/AccountsOverviewPage';


// Group all login-related tests under one suite named "Login"
test.describe('Login', () => {
  // Test 1: happy path — tagged @smoke so it can run in the smoke suite
 test('valid user can log in and see accounts overview @smoke', async ({ page }) => {
    // Create the page object, giving it Playwright's browser tab (page)
    const loginPage = new LoginPage(page);

    // Open the ParaBank home page (baseURL + /index.htm)
    await loginPage.goto();
    // Fill username + password from .env and click Log In
    await loginPage.login(parabankUser.username, parabankUser.password);

    // Assert: after login, the Accounts Overview heading is visible
    await expect(
      // Find the heading by its role and accessible name (user-facing locator)
      page.getByRole('heading', { name: 'Accounts Overview' })
    // Web-first assertion: retries until visible or timeout — no manual wait
    ).toBeVisible();
  });

  // Test 2: negative — submitting empty fields shows a validation error
  test('empty credentials show an error', async ({ page }) => {
    // Create the page object for this test's fresh browser tab
    const loginPage = new LoginPage(page);

    // Open the ParaBank home page
    await loginPage.goto();
    // Click Log In with both fields empty
    await loginPage.login('', '');

    // Assert: "Please enter a username and password." error is visible
    await loginPage.expectEmptyCredentialsError();
  });

  // Test 3: negative — correct username but wrong password is rejected
  test('invalid password shows an error', async ({ page }) => {
    // Create the page object for this test's fresh browser tab
    const loginPage = new LoginPage(page);

    // Open the ParaBank home page
    await loginPage.goto();
    // Log in with the real username but a deliberately wrong password
    await loginPage.login(parabankUser.username, 'wrong-password');

    // Assert: "could not be verified" error is visible
    await loginPage.expectInvalidLoginError();
  });
// End of the Login test suite
});