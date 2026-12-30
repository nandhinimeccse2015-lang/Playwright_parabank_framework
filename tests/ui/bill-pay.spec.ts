// Import test from our fixtures file
import { test } from '../../fixtures/test-fixtures';
// Import the test user whose credentials come from .env via user.ts
import { parabankUser } from '../../test-data/user';
// Import bill-pay test data from the JSON file
import payees from '../../test-data/payees.json';

// Group all bill-pay tests under one suite
test.describe('Bill Pay', () => {
  // Runs before every test in this suite: log in with the valid user
  test.beforeEach(async ({ loginPage }) => {
    // Open the ParaBank home page
    await loginPage.goto();
    // Log in with the username and password from .env
    await loginPage.login(parabankUser.username, parabankUser.password);
  });

  // Create one test for each payee row in the JSON file
  for (const payee of payees) {
    // Test: pay this payee and see the success page
    test('user can pay bill to ' + payee.name, async ({ accountsOverviewPage, billPayPage }) => {
      // Click the Bill Pay link in the left menu
      await accountsOverviewPage.openBillPay();
      // Assert the Bill Pay page has loaded
      await billPayPage.expectLoaded();
      // Pay the bill using this row of JSON test data
      await billPayPage.payBill(payee.name, payee.accountNumber, payee.amount);
      // Assert the Bill Payment Complete page is shown
      await billPayPage.expectPaymentComplete();
    });
  }
});