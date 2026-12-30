# ParaBank Playwright Framework

End-to-end test automation framework built with **Playwright + TypeScript**
against [ParaBank](https://parabank.parasoft.com/parabank/), a demo banking
application. It covers UI and API testing with the Page Object Model,
custom fixtures, data-driven tests, and a self-healing test-data setup.

**13 tests passing** — login, accounts overview, transfer funds,
data-driven bill pay, storage-state demo, failure-artifacts demo,
and an accounts API test.

## Why this project

I have 10 years of experience in functional testing in the payments
domain. This framework demonstrates my recent upskilling in Playwright
with TypeScript and API testing, applied to a banking application:
account services, fund transfers, and bill payments.

## Tech stack

- Playwright Test (TypeScript)
- Page Object Model + custom fixtures
- dotenv for environment-based credentials
- JSON test data for data-driven tests

## Project structure

```text
├── global-setup.ts          # Self-healing user + account setup (API)
├── playwright.config.ts     # baseURL, reporters, failure artifacts
├── fixtures/
│   └── test-fixtures.ts     # Page-object fixtures
├── pages/
│   ├── LoginPage.ts
│   ├── AccountsOverviewPage.ts
│   ├── TransferFundsPage.ts
│   └── BillPayPage.ts
├── test-data/
│   ├── user.ts              # Credentials from .env, fail-fast
│   └── payees.json          # Bill-pay data rows
└── tests/
    ├── ui/                  # Login, overview, transfer, bill pay, demos
    └── api/                 # Accounts API
```

## Setup

```bash
npm install
npx playwright install chromium
```

Create a `.env` file in the project root (see `.env.example`):

```text
PARABANK_USERNAME=your-username
PARABANK_PASSWORD=your-password
```

No manual registration needed: global setup registers this user
automatically if it does not exist.

## Run tests

```bash
npm test              # Full suite (Chromium)
npm run test:smoke    # Smoke tests only (@smoke)
npm run test:ui       # UI tests only
npm run test:api      # API tests only
npm run test:headed   # Full suite with visible browser
npm run report        # Open the HTML report
```

## Design decisions

- **Own test user, never the shared demo account.** Credentials live
  only in `.env` (git-ignored); `.env.example` documents the variables.
- **Self-healing global setup.** The public ParaBank database resets
  periodically and deletes registered users. Global setup logs in via
  API, re-registers the user if missing, and guarantees at least two
  accounts exist for transfer tests.
- **Runtime data, never hard-coded.** Customer and account IDs are
  fetched at runtime; assertions check invariants (an account exists,
  login is rejected, transfer completes) rather than exact balances or
  demo-specific messages.
- **Custom fixtures over manual construction.** Specs receive typed
  page objects on demand; fixtures are lazy and composable.
- **Data-driven bill pay.** Payees live in `test-data/payees.json`;
  adding a row adds a test.
- **Web-first assertions for async UI.** Transfer/bill-pay dropdowns
  load options asynchronously; tests wait for options with
  `expect(...).not.toHaveCount(0)` instead of fixed sleeps.
- **Failure evidence.** Screenshot, trace, video, and error-context
  snapshot are retained only on failure. An expected-failure demo test
  (`test.fail()`) shows the artifacts without reddening the suite.
- **Storage state scoped deliberately.** UI login in `beforeEach` is
  simpler at this suite size; a dedicated demo test shows session
  save/reuse, the pattern to roll out as the suite grows.

## Known demo limitations

ParaBank is a public demo: the database resets, error pages are
occasionally inconsistent (an internal-error page instead of a
validation message), and its API places the password in the URL path —
something a real banking API would never do. The framework is designed
around these behaviours, and each workaround is documented in code
comments.

## Author

Nandini Nanda Kumar — payments-domain QA engineer upskilling in
Playwright, TypeScript, and AI-assisted testing.