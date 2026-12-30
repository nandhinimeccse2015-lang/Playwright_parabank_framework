// Import test and expect from our fixtures file
import { test, expect } from '../../fixtures/test-fixtures';
// Import the test user whose credentials come from .env via user.ts
import { parabankUser } from '../../test-data/user';

// Demo: save a login session once, reuse it in a fresh browser context
test.describe('Storage State Demo', () => {
  test('saved session opens accounts overview without logging in again', async ({ page, browser, loginPage, accountsOverviewPage }) => {
    // Step 1: log in normally through the UI
    await loginPage.goto();
    await loginPage.login(parabankUser.username, parabankUser.password);
    await accountsOverviewPage.expectLoaded();

    // Step 2: save the current session (cookies) to a file
    await page.context().storageState({ path: 'playwright/.auth/demo-user.json' });

    // Step 3: open a brand-new browser context using the saved session
    const newContext = await browser.newContext({
      baseURL: 'https://parabank.parasoft.com/parabank/',
      storageState: 'playwright/.auth/demo-user.json',
    });
    // Open a tab in the new context
    const newPage = await newContext.newPage();
    // Go straight to Accounts Overview - no login step
    await newPage.goto('overview.htm');
    // Assert we are already logged in: heading is visible
    await expect(
      newPage.getByRole('heading', { name: 'Accounts Overview' })
    ).toBeVisible();

    // Close the extra context
    await newContext.close();
  });
});