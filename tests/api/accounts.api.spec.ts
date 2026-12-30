// Import test + expect from Playwright (request fixture comes built in)
import { test, expect } from '@playwright/test';
// Import the test user whose credentials come from .env via user.ts
import { parabankUser } from '../../test-data/user';

// Group API tests for customer accounts
test.describe('Accounts API', () => {
  // Test: GET accounts for our own customer returns a list
  test('GET customer accounts returns a list of accounts', async ({ request }) => {
    // Step 1: build the login URL piece by piece
    // Start with the fixed endpoint path
    let loginUrl = 'services/bank/login/';
    // Add our username from .env
    loginUrl = loginUrl + parabankUser.username;
    // Add a slash separator
    loginUrl = loginUrl + '/';
    // Add our password from .env
    loginUrl = loginUrl + parabankUser.password;

    // Step 2: call the login API and ask for a JSON reply
    const loginResponse = await request.get(loginUrl, {
      headers: { Accept: 'application/json' },
    });
    // Assert the login API call succeeded (status 200)
    expect(loginResponse.ok()).toBeTruthy();
    // Read the JSON body: it contains our customer details
    const customer = await loginResponse.json();
    // Assert the response has an id field
    expect(customer).toHaveProperty('id');

    // Step 3: build the accounts URL using our customer id
    // Start with the fixed endpoint path
    let accountsUrl = 'services/bank/customers/';
    // Add the customer id we got from the login response
    accountsUrl = accountsUrl + customer.id;
    // Add the accounts part at the end
    accountsUrl = accountsUrl + '/accounts';

    // Step 4: call the accounts API and ask for a JSON reply
    const response = await request.get(accountsUrl, {
      headers: { Accept: 'application/json' },
    });
    // Assert the accounts API call succeeded (status 200)
    expect(response.ok()).toBeTruthy();
    // Read the JSON body: a list of account objects
    const accounts = await response.json();
    // Assert we really got a list, not a single object
    expect(Array.isArray(accounts)).toBeTruthy();
    // Assert at least one account exists for our user
    expect(accounts.length).toBeGreaterThan(0);
    // Assert the first account has an id and a balance
    expect(accounts[0]).toHaveProperty('id');
    expect(accounts[0]).toHaveProperty('balance');
    // Assert the account belongs to our customer, nobody else
    expect(accounts[0].customerId).toBe(customer.id);
  });
});