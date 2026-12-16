# SauceDemo Playwright Automation

End-to-end UI tests for [SauceDemo](https://www.saucedemo.com/), a practice e-commerce site, built with Playwright and JavaScript.

## Tech stack

- Playwright Test
- JavaScript (Node.js)
- Page Object Model
- GitHub Actions

## Test coverage

The suite has 9 tests, and each one runs in Chromium, Firefox and WebKit.

### Login

| Test | Expected result |
|---|---|
| Standard user logs in | Products page opens |
| Username is missing | "Username is required" error |
| Password is missing | "Password is required" error |
| Wrong password | "Username and password do not match" error |
| Locked out user | "This user has been locked out" error |

### Cart

| Test | Expected result |
|---|---|
| Add a product | Cart badge shows 1 |
| Remove the product | Cart badge disappears |

### Checkout

| Test | Expected result |
|---|---|
| Complete an order | "Thank you for your order!" page opens |
| First name is missing | "First Name is required" error |

## Project structure

```text
├── .github/workflows/
│   └── playwright.yml     GitHub Actions workflow
├── pages/
│   ├── LoginPage.js       Login page locators and actions
│   ├── InventoryPage.js   Products page and cart badge
│   └── CheckoutPage.js    Checkout form and confirmation
├── tests/
│   ├── login.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
├── playwright.config.js   Playwright settings
└── package.json
```

## Getting started

You need [Node.js](https://nodejs.org/) (LTS version) and Git.

```bash
git clone https://github.com/UmerJadoon04/SauceDemo-Playwright-Automation.git
cd SauceDemo-Playwright-Automation
npm ci
npx playwright install
```

## Running the tests

| Command | What it does |
|---|---|
| `npx playwright test` | Runs all tests in all three browsers |
| `npx playwright test --project=chromium` | Runs in Chromium only |
| `npx playwright test --headed` | Shows the browser while running |
| `npx playwright test --ui` | Opens Playwright UI mode |
| `npx playwright show-report` | Opens the HTML report |

## Continuous integration

GitHub Actions runs the full suite on every push and pull request to `main`. The HTML report is saved with each run for 30 days.

## Author

**Umer Ayaz Jadoon**, Quality Assurance Engineer

GitHub: [UmerJadoon04](https://github.com/UmerJadoon04)
