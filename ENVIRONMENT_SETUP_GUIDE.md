# Environment & Multi-Browser Setup Guide

This guide explains how to configure and run tests across different environments and browsers.

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Environment Configuration](#environment-configuration)
3. [Browser Configuration](#browser-configuration)
4. [Running Tests](#running-tests)
5. [Examples](#examples)

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install Playwright and the new `dotenv` package for environment management.

### 2. Create Environment Files

Create environment-specific configuration files in the root directory:

**`.env.dev`** (Development)
```env
ENV=dev
BASE_URL=https://www.99acres.com/
BROWSER=chromium
BROWSERS=chromium
HEADLESS=false
DEFAULT_PHONE_NUMBER=1111111113
DEFAULT_OTP=7982
```

**`.env.staging`** (Staging)
```env
ENV=staging
BASE_URL=https://staging.99acres.com/
BROWSER=chromium
BROWSERS=chromium,firefox,webkit
HEADLESS=false
RETRIES=1
```

**`.env.prod`** (Production)
```env
ENV=prod
BASE_URL=https://www.99acres.com/
BROWSER=chromium
BROWSERS=chromium,firefox,webkit
HEADLESS=true
RETRIES=2
WORKERS=2
```

> **Note**: Copy `.env.example` as a template and customize for your needs.

### 3. Run Tests

```bash
# Run with default environment (dev)
npm test

# Run for specific environment
npm run test:dev
npm run test:staging
npm run test:prod

# Run on specific browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Run on all browsers
npm run test:all-browsers
```

---

## 🔧 Environment Configuration

### Environment Variables

The framework supports the following environment variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `ENV` | Environment name (dev, staging, prod) | `dev` |
| `BASE_URL` | Application base URL | `https://www.99acres.com/` |
| `BROWSER` | Default browser (chromium, firefox, webkit) | `chromium` |
| `BROWSERS` | Comma-separated list of browsers to run | `chromium` |
| `HEADLESS` | Run in headless mode (true/false) | `false` |
| `SLOW_MO` | Slow motion delay in ms (0 = disabled) | `0` |
| `VIEWPORT_WIDTH` | Browser viewport width | `1920` |
| `VIEWPORT_HEIGHT` | Browser viewport height | `1080` |
| `NAVIGATION_TIMEOUT` | Page navigation timeout (ms) | `90000` |
| `ACTION_TIMEOUT` | Action timeout (ms) | `10000` |
| `TEST_TIMEOUT` | Test timeout (ms) | `120000` |
| `WORKERS` | Number of parallel workers | `auto` |
| `RETRIES` | Number of retries on failure | `0` |
| `FULLY_PARALLEL` | Run tests in parallel (true/false) | `true` |
| `DEFAULT_PHONE_NUMBER` | Default phone number for login | `1111111113` |
| `DEFAULT_OTP` | Default OTP for login | `7982` |
| `SCREENSHOT_ON_FAILURE` | Take screenshots on failure | `true` |
| `VIDEO_ON_FAILURE` | Record video on failure | `true` |
| `TRACE` | Trace mode (on, off, on-first-retry) | `on-first-retry` |
| `DEBUG` | Debug mode (true/false) | `false` |

### Environment File Priority

The framework loads environment variables in this order:

1. `.env.{ENV}` (e.g., `.env.dev`, `.env.staging`)
2. `.env` (default fallback)
3. Default values (if no .env file exists)

---

## 🌐 Browser Configuration

### Supported Browsers

- **Chromium** - Chrome/Edge browser engine
- **Firefox** - Mozilla Firefox
- **WebKit** - Safari browser engine

### Single Browser

To run tests on a single browser, set the `BROWSER` and `BROWSERS` variables:

```bash
# Via environment file
BROWSER=firefox
BROWSERS=firefox

# Via command line
BROWSER=firefox BROWSERS=firefox npm test
```

### Multiple Browsers

To run tests on multiple browsers, use comma-separated values:

```bash
# Via environment file
BROWSERS=chromium,firefox,webkit

# Via command line
BROWSERS=chromium,firefox,webkit npm test
```

### Browser-Specific Projects

You can also run tests for a specific browser project:

```bash
npm run test:project:chromium
npm run test:project:firefox
npm run test:project:webkit
```

---

## 🏃 Running Tests

### Basic Commands

```bash
# Run all tests (uses .env.dev by default)
npm test

# Run with Allure reporting
npm run test:allure
```

### Environment-Specific

```bash
# Development environment
npm run test:dev

# Staging environment
npm run test:staging

# Production environment
npm run test:prod
```

### Browser-Specific

```bash
# Run on Chromium only
npm run test:chromium

# Run on Firefox only
npm run test:firefox

# Run on WebKit only
npm run test:webkit

# Run on all browsers
npm run test:all-browsers
```

### Combined (Environment + Browser)

```bash
# Development with all browsers
npm run test:dev:all-browsers

# Staging with all browsers
npm run test:staging:all-browsers
```

### Headless Mode

```bash
# Run in headed mode (see browser)
npm run test:headed

# Run in headless mode
npm run test:headless
```

### Debug Mode

```bash
# Run with debug mode
npm run test:debug

# Run with Playwright UI
npm run test:ui
```

### Specific Test Files

```bash
# Run specific test file
npx playwright test tests/My99DashboardTest.spec.js

# Run with specific environment
ENV=staging npx playwright test tests/My99DashboardTest.spec.js

# Run with specific browser
BROWSERS=firefox npx playwright test tests/My99DashboardTest.spec.js
```

---

## 📝 Examples

### Example 1: Run Tests on Staging with All Browsers

```bash
# Option 1: Using npm script
npm run test:staging:all-browsers

# Option 2: Using environment variable
ENV=staging BROWSERS=chromium,firefox,webkit npm test
```

### Example 2: Run Tests on Production (Headless)

```bash
# Option 1: Set in .env.prod
HEADLESS=true

# Option 2: Override via command line
ENV=prod HEADLESS=true npm test
```

### Example 3: Run Specific Test on Firefox (Staging)

```bash
ENV=staging BROWSERS=firefox npx playwright test tests/My99DashboardTest.spec.js
```

### Example 4: Run Tests with Custom Timeout

```bash
TEST_TIMEOUT=180000 npm test
```

### Example 5: Run Tests with Slow Motion (for debugging)

```bash
SLOW_MO=500 HEADLESS=false npm test
```

### Example 6: Run Tests with Multiple Workers

```bash
WORKERS=4 npm test
```

---

## 🔍 Verification

### Check Current Configuration

The framework prints the current configuration when tests start:

```
✅ Loaded environment config from .env.dev
📋 Current Configuration:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Environment: dev
Base URL: https://www.99acres.com/
Browser: chromium
Headless: false
Workers: auto
Retries: 0
Test Timeout: 120000ms
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Verify Browser Installation

```bash
# Install all browsers
npx playwright install

# Install specific browser
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

---

## 🐛 Troubleshooting

### Issue: Environment file not loading

**Solution**: Ensure the `.env.{ENV}` file exists in the root directory and matches the `ENV` variable.

### Issue: Browser not found

**Solution**: Install the browser using `npx playwright install <browser>`

### Issue: Tests running on wrong environment

**Solution**: Check that the `ENV` variable is set correctly:
```bash
echo $ENV  # Should show: dev, staging, or prod
```

### Issue: Headless mode not working

**Solution**: Ensure `HEADLESS=true` (lowercase) in your `.env` file, or use:
```bash
HEADLESS=true npm test
```

---

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Environment Variables in Playwright](https://playwright.dev/docs/test-use-options)
- [Multi-Browser Testing](https://playwright.dev/docs/test-projects)

---

## 🎯 Best Practices

1. **Always use environment files** for different environments
2. **Keep credentials secure** - don't commit `.env` files to git
3. **Use `.env.example`** as a template for team members
4. **Test on multiple browsers** before production deployment
5. **Use headless mode** in CI/CD pipelines
6. **Set appropriate timeouts** based on environment (prod may need longer)

---

**Last Updated**: 2025-01-27


