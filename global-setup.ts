// Import Playwright's request tool and chromium browser
import { request } from '@playwright/test';
// Import the test user whose credentials come from .env via user.ts
import { parabankUser } from './test-data/user';

// Runs once before all tests:
// 1. Ensure our user exists (register if demo database reset)
// 2. Ensure at least 2 accounts exist
// 3. Log in once and save the session for all tests to reuse
export default async function globalSetup() {
  // Create an API client pointing at the ParaBank site
  const api = await request.newContext({
    baseURL: 'https://parabank.parasoft.com/parabank/',
  });

  // Build the login URL piece by piece
  let loginUrl = 'services/bank/login/';
  loginUrl = loginUrl + parabankUser.username;
  loginUrl = loginUrl + '/';
  loginUrl = loginUrl + parabankUser.password;

  // Try logging in with our user through the API
  let loginResponse = await api.get(loginUrl, {
    headers: { Accept: 'application/json' },
  });

  // If login failed, the demo database was reset. Register again.
  if (!loginResponse.ok()) {
    console.log('Test user not found, registering automatically...');
    // Open the register page first so ParaBank gives us a session
    await api.get('register.htm');
    // Submit the registration form with made-up details + our .env user
    await api.post('register.htm', {
      form: {
        'customer.firstName': 'Nandini',
        'customer.lastName': 'QA',
        'customer.address.street': '1 Test Street',
        'customer.address.city': 'Chennai',
        'customer.address.state': 'TN',
        'customer.address.zipCode': '600001',
        'customer.phoneNumber': '9000000000',
        'customer.ssn': '123-45-6789',
        'customer.username': parabankUser.username,
        'customer.password': parabankUser.password,
        repeatedPassword: parabankUser.password,
      },
    });
    console.log('Test user registered successfully');
    // Log in again to get the new customer details
    loginResponse = await api.get(loginUrl, {
      headers: { Accept: 'application/json' },
    });
  } else {
    console.log('Test user exists, login OK');
  }

  // Read our customer details from the login response
  const customer = await loginResponse.json();

  // Build the accounts URL for our customer
  let accountsUrl = 'services/bank/customers/';
  accountsUrl = accountsUrl + customer.id;
  accountsUrl = accountsUrl + '/accounts';

  // Fetch the accounts our user already has
  const accountsResponse = await api.get(accountsUrl, {
    headers: { Accept: 'application/json' },
  });
  const accounts = await accountsResponse.json();
  console.log('Accounts found: ' + accounts.length);

  // If there is only 1 account, open a second one for transfers
  if (accounts.length < 2) {
    console.log('Opening a second account automatically...');
    // Build the create-account URL piece by piece
    let createUrl = 'services/bank/createAccount?customerId=';
    createUrl = createUrl + customer.id;
    // Account type 0 means CHECKING
    createUrl = createUrl + '&newAccountType=0';
    // Fund the new account from the existing account
    createUrl = createUrl + '&fromAccountId=' + accounts[0].id;
    // Call the create-account API
    const createResponse = await api.post(createUrl, {
      headers: { Accept: 'application/json' },
    });
    console.log('Create account status: ' + createResponse.status());
  }

  // Close the API client
  await api.dispose();

}