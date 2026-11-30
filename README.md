# bacs-hrm

Practice project for the BACS 5-day Playwright JS/TS training.
Every test runs against the training **HRM** app (OrangeHRM 5.9) using Playwright Test and Cucumber with TypeScript.

## 1. Install

You need Node.js 20 or newer and Git.

```bash
git clone https://github.com/QtpSudhakarTrainings/bacs-hrm
cd bacs-hrm
npm ci
npx playwright install chromium
```

## 2. Add your login

Copy `.env.example` to `.env` and fill in the login your trainer gives you:

```bash
cp .env.example .env
```

```
HRM_USERNAME=
HRM_PASSWORD=
```

If the password contains `#`, wrap it in double quotes (`HRM_PASSWORD="abc#123"`), otherwise dotenv cuts it at `#`.
`.env` is in `.gitignore`, so never commit it.

## 3. Run Playwright tests

```bash
npx playwright test --project=chromium        # all tests (login setup runs first)
npx playwright test tests/day3                # one day
npx playwright test --headed                  # watch the browser
npx playwright test --ui                      # UI mode
npx playwright show-report                    # HTML report
```

Allure report (Day 5):

```bash
npx allure generate allure-results -o allure-report
npx allure open allure-report
```

## 4. Run Cucumber (BDD) scenarios

```bash
npm run bdd           # all scenarios
npm run bdd:smoke     # only @smoke
```

The report is written to `reports/cucumber-report.html`.

## Folder structure

| Folder | What it has | Day |
|--------|-------------|-----|
| `day1-practice/` | Plain JavaScript helpers (run with `node day1-practice/hrm-helpers.js`) | 1 |
| `tests/day2/` | First login tests | 2 |
| `tests/day3/` | Locators on the PIM module | 3 |
| `tests/auth.setup.ts` | Log in once and save the session to `.auth/` | 4 |
| `tests/day4/` | API + UI, delete, screenshots and evidence | 4 |
| `pages/` | Page objects (`*.page.ts`) and `index.ts` | 5 |
| `fixtures/basetest.ts` | `App` and `AppData` fixtures | 5 |
| `tests/day5/` | Tests that use the page objects | 5 |
| `features/`, `src/steps/`, `src/support/` | Cucumber features, step definitions, hooks and World | 5 |
| `test-data/`, `utils/` | Test data, data generator, HRM API helper | 4-5 |

Tests create employees with unique names, so they can run again and again on the shared HRM app.
