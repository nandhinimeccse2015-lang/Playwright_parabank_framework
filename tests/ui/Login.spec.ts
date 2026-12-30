// Import test from our fixtures file (it includes loginPage + accountsOverviewPage)
import { test } from '../../fixtures/test-fixtures';
// Import the test user whose credentials come from .env via user.ts
import { parabankUser } from '../../test-data/user';

// Group all login-related tests under one suite named "Login"
test.describe('Login', () => {
  // Test 1: happy path — tagged @smoke so it can run in the smoke suite
  test('valid user can log in and see accounts overview @smoke', async ({ loginPage, accountsOverviewPage }) => {
    // Open the ParaBank home page (baseURL + index.htm)
    await loginPage.goto();
    // Fill username + password from .env and click Log In
    await loginPage.login(parabankUser.username, parabankUser.password);
    // Assert: accounts overview page has loaded
    await accountsOverviewPage.expectLoaded();
  });

  // Test 2: negative — submitting empty fields shows a validation error
  test('empty credentials show an error', async ({ loginPage }) => {
    // Open the ParaBank home page
    await loginPage.goto();
    // Click Log In with both fields empty
    await loginPage.login('', '');
    // Assert: "Please enter a username and password." error is visible
    await loginPage.expectEmptyCredentialsError();
  });

  // Test 3: negative — correct username but wrong password is rejected
  test('invalid password shows an error', async ({ loginPage }) => {
    // Open the ParaBank home page
    await loginPage.goto();
    // Log in with the real username but a deliberately wrong password
    await loginPage.login(parabankUser.username, 'wrong-password');
    // Assert: "could not be verified" error is visible
    await loginPage.expectInvalidLoginError();
  });
});