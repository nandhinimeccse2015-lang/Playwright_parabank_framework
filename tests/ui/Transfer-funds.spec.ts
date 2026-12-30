// Import test from our fixtures file
import { test } from '../../fixtures/test-fixtures';
// Import the test user whose credentials come from .env via user.ts
import { parabankUser } from '../../test-data/user';

// Group all transfer-funds tests under one suite
test.describe('Transfer Funds', () => {
  // Runs before every test in this suite: log in with the valid user
  test.beforeEach(async ({ loginPage }) => {
    // Open the ParaBank home page
    await loginPage.goto();
    // Log in with the username and password from .env
    await loginPage.login(parabankUser.username, parabankUser.password);
  });

  // Test: transfer a small amount and see the success page
  test('user can transfer funds @smoke', async ({ accountsOverviewPage, transferFundsPage }) => {
    // Click the Transfer Funds link in the left menu
    await accountsOverviewPage.openTransferFunds();
    // Assert the Transfer Funds page has loaded
    await transferFundsPage.expectLoaded();
    // Transfer 10 dollars from first account to second account
    await transferFundsPage.transfer('10');
    // Assert the Transfer Complete page is shown
    await transferFundsPage.expectTransferComplete();
  });
});