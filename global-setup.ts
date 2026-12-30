// Import Playwright's request tool to call ParaBank without a browser
import { request } from '@playwright/test';
// Import the test user whose credentials come from .env via user.ts
import { parabankUser } from './test-data/user';

// This runs once before all tests: make sure our test user exists
export default async function globalSetup() {
  // Create an API client pointing at the ParaBank site
  const api = await request.newContext({
    baseURL: 'https://parabank.parasoft.com/parabank/',
  });

  // Try logging in with our user through the API
  const loginResponse = await api.get(
    'services/bank/login/' + parabankUser.username + '/' + parabankUser.password,
    { headers: { Accept: 'application/json' } }
  );

  // If login worked, the user exists — nothing more to do
  if (loginResponse.ok()) {
    console.log('Test user exists, login OK');
    return;
  }

  // Login failed: the demo database was probably reset. Register again.
  console.log('Test user not found, registering automatically...');

  // Open the register page first so ParaBank gives us a session
  await api.get('register.htm');

  // Submit the registration form with made-up details + our .env user
  const registerResponse = await api.post('register.htm', {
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

  // Read the result page text to confirm registration worked
  const resultText = await registerResponse.text();
  // ParaBank shows a welcome message when the account is created
  if (resultText.includes('Your account was created successfully')) {
    console.log('Test user registered successfully');
  } else {
    console.log('Registration may have failed, please check manually');
  }

  // Close the API client
  await api.dispose();
}