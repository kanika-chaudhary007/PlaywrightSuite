# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Playwright test automation suite for 99acres.com, covering multiple product areas: `BOS`, `My99`, `PD`, and `PPF` (with `PPF/DEALER` and `PPF/OWNER` sub-areas). No lint or build step — this is a pure test repo.

## Common commands

```bash
# Install browsers (first-time setup)
npm run test:install                # all browsers
npm run test:install:chromium       # single browser

# Run tests
npm test                            # all tests, default env/browser
npm run test:headed                 # headed mode
npm run test:ui                     # Playwright UI mode
npm run test:debug                  # Playwright Inspector

# Run a single file / single test
npx playwright test tests/PD/pdComponentsVerification.spec.js
npx playwright test tests/PD/pdComponentsVerification.spec.js -g "test name pattern"
npx playwright test tests/AllProductsTest.spec.js:17     # by line number

# Target environment (loads .env.{ENV})
npm run test:dev
npm run test:staging
npm run test:prod

# Target browser
npm run test:chromium / test:firefox / test:webkit
npm run test:all-browsers

# Product-specific suites (these bypass playwright.config.js project testMatch and run exact files)
npm run test:bos                    # tests/BOS/BOSDesktopNewRevampTest.spec.js + BOSOwnerMsite.spec.js
npm run test:pd                     # tests/PD/pdComponentsVerification.spec.js
npm run test:pd:report              # test:pd then generate allure report

# Allure reporting
npm run allure:report                # generate report from allure-results
npm run allure:open                  # open generated report
npm run allure:serve                 # serve allure-results directly
```

Environment setup: copy `env.template` to `.env.dev` / `.env.staging` / `.env.prod` and fill in values (these files are git-ignored). `setup-env.sh` automates this on Unix/Git Bash.

## Architecture: layered Page Object Model

```
tests/*.spec.js  →  businessLogic/<Area>/*Logic.js  →  pagesObject/<Area>/*Page.js  →  utils/CommonActions.js, utils/waitUtils.js
```

- **`pagesObject/<Area>/`** — one class per page/feature, constructor `(page)`. Holds locators and low-level action methods. Should use `utils/CommonActions.js` (resilient click/fill/select) and `utils/waitUtils.js` (`WaitUtils`) rather than raw Playwright calls or `page.waitForTimeout()`.
- **`businessLogic/<Area>/`** — one class per workflow, constructor `(page)` or `(page, dataMap)`. Composes one or more Page Objects (and sometimes other businessLogic classes) into full user flows, e.g. `activationStatus()`, `verifyComponents()`.
- **`tests/<Area>/*.spec.js`** — entry point. Sets `testInfo.setTimeout(config.testTimeout)`, obtains an authenticated page, instantiates a businessLogic class, calls its methods in try/catch/finally, uses `createErrorHandler(page, testInfo)` on failure, closes the page in `finally`.
- **`fixtures/authenticatedPage.js`** — newer pattern: exports `test` extended with an `authenticatedPage` fixture (auto login, auto cleanup via `resourceManager`, auto error screenshot). This is the recommended pattern per `IMPROVEMENTS_IMPLEMENTED.md`, but most existing tests still use the older manual `pageWithLogin()` (`utils/setupHelper.js`) + try/finally pattern. Match the style of neighboring files in the same product folder rather than mixing patterns within one area.

Two import styles depending on area:
```js
// My99-style (manual login via setupHelper)
const { test, expect } = require('@playwright/test');
const pageWithLogin = require('../../utils/setupHelper.js');

// PD/PPF/BOS-style (Excel-data-driven, via local baseTest.js)
const { test, expect, getTestData, config } = require('./baseTest');
```

Each product folder using the Excel-data-driven pattern (BOS, PD, PPF) has its own local `baseTest.js` re-exporting `test`/`expect` plus a `getTestData()` helper. In these suites, sub-selection of test cases happens by filtering Excel-sourced rows on a `TEST_CASE_NAME` column per `test()` block — there is no `@tag`-based tagging in this repo.

Naming conventions: businessLogic classes suffixed `Logic`, pageObject classes suffixed `Page`; spec files are `PascalCase` + `Test.spec.js` (My99) or feature-descriptive `camelCase.spec.js` (PD).

## Two parallel configuration systems

- **`utils/config.js`** — env-var/`.env.{ENV}`-driven singleton for timeouts, browser, headless, delays, workers, retries. Used by `playwright.config.js`, `CommonActions.js`, `setupHelper.js`, `waitUtils.js`, `testHelpers.js`, and My99-style tests. Priority: CLI env var > `.env.{ENV}` > `.env` > hardcoded defaults in `utils/config.js`. Full var list documented in `CONFIG_USAGE_GUIDE.md` / `env.template`.
- **`utils/configLoader.js`** — reads `config/config.properties` (environment URLs, DB creds) and `config/data.properties` (Excel test-data file paths), used primarily by BOS/PPF/PD legacy-style tests. Resolves active URL via `process.env.environment`/`ENV`/`CONFIG_FILE_NAME` matched against `stage`/`stage2`/`live`/`sanityN`/`setupN` substrings in `config.properties`.

These two systems use different env var names (`ENV` vs `environment` vs `CONFIG_FILE_NAME`) and don't share state — when changing environment/URL behavior, check which system the target test area actually uses.

## playwright.config.js notes

- `testDir: './tests'`, `baseURL` defaults to `https://www.99acres.com/`.
- Projects are generated dynamically per browser in `BROWSERS` (default `chromium`), each split into `{browser}-desktop`, `{browser}-msite`, `{browser}-ppf`, `{browser}-pd` via `testMatch` regex targeting specific filename patterns. Running plain `npx playwright test` without `--project` only picks up files matching one of these patterns — tests outside these patterns (most of `tests/My99/*`) must be run by explicit file path, as the `test:bos`/`test:pd` npm scripts do.
- A `normalizeWorkers()` helper forces the worker count to `1` whenever the resolved value equals `2` — the default `WORKERS=2` therefore still runs single-worker in practice.
- Global `timeout` defaults to 600000ms (10 min) via `TEST_TIMEOUT`, separate from `utils/config.js`'s own timeout defaults.

## Data sources

- `testData/userCredentials.csv` — default login users (phone/OTP/userName), read via `utils/csvReader.js`.
- `testData/<Area>/*.xlsx` — per-product Excel workbooks (e.g. `testData/PD/PDRegression.xlsx`), read via `utils/excelReader.js` (`ExcelFileReader.getDataForDataProvider`), located via `config/data.properties`.

## Error handling & artifacts

- `utils/errorHandler.js` (`createErrorHandler(page, testInfo)`) captures screenshots to `errors/` on failure; `global-teardown.js` deletes screenshots older than 7 days.
- `global-setup.js` preserves `allure-results/history/` across runs (backs up, wipes results dir, restores history) so Allure trend data persists; it also writes `allure-results/environment.properties` (note: hardcodes `Environment=Staging` regardless of actual `ENV`).
- `global-teardown.js` auto-generates the Allure HTML report (`utils/allureReportGenerator.js`) into `allure-report/` when `allure-results/` is non-empty, with dated copies retained under `allure-reports/`.
