# Playwright Test Framework

This is a test automation framework built with Playwright and TypeScript.

## Project Structure

```
├── tests/
│   ├── pages/          # Page Object Models
│   ├── utils/          # Utility functions and helpers
│   └── example.spec.ts # Example test file
├── playwright.config.ts
└── package.json
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

3. Run tests:
   ```bash
   npx playwright test        # Run all tests
   npx playwright test --ui   # Run tests with UI mode
   npx playwright test --debug # Run tests in debug mode
   ```

## Available Scripts

- `npx playwright test`: Run all tests
- `npx playwright test --project=chromium`: Run tests only in Chrome
- `npx playwright test example`: Run tests in a specific file
- `npx playwright codegen`: Generate tests with Codegen

## Test Reports

Test reports are generated automatically after test execution. You can find them in the `playwright-report` directory.

### Environment-specific runs & Allure

You can run tests against different environment base URLs by setting the `ENV` environment variable. The default is `QA`.

Examples (run from project root):

```bash
# install deps and playwright browsers (first time)
npm install
npx playwright install

# Run against QA (default):
npm run test:qa

# Run against Preprod:
npm run test:preprod

# Run against Prod:
npm run test:prod
```

Allure reporting:

After tests run, generate the Allure report:

```bash
npm run allure:generate
npm run allure:open
```

Note: `allure-commandline` is required to generate the report. If you prefer a global install, you can also install the `allure` CLI globally.

The test run will also write environment information for Allure automatically (file: `allure-results/environment.properties`).
This is managed by `utils/global-setup.js` which writes the selected `ENV` and `BaseURL`. If you change environment URLs, update the mapping in `playwright.config.ts` and `utils/global-setup.js`.

## Contributing

1. Create a new branch for your feature
2. Make your changes
3. Run tests to ensure nothing is broken
4. Submit a pull request