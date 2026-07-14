# Quick Reference Guide

## 🚀 Quick Start Commands

### Run Tests
```bash
npm test                          # Default (dev, chromium)
npm run test:dev                  # Development environment
npm run test:staging             # Staging environment
npm run test:prod                # Production environment
```

### Run on Different Browsers
```bash
npm run test:chromium            # Chromium only
npm run test:firefox             # Firefox only
npm run test:webkit             # WebKit only
npm run test:all-browsers        # All browsers
```

### Combined Commands
```bash
npm run test:dev:all-browsers    # Dev + All browsers
npm run test:staging:all-browsers # Staging + All browsers
```

### Headless Mode
```bash
npm run test:headed              # See browser (headed)
npm run test:headless            # No browser UI (headless)
```

### Debug & UI
```bash
npm run test:debug               # Debug mode
npm run test:ui                  # Playwright UI mode
```

### Specific Browser Project
```bash
npm run test:project:chromium
npm run test:project:firefox
npm run test:project:webkit
```

### Reports
```bash
npm run allure:report            # Generate & open Allure report
npm run allure:serve             # Serve Allure report
```

---

## 📝 Environment Variables

### Quick Override Examples
```bash
# Change environment
ENV=staging npm test

# Change browser
BROWSERS=firefox npm test

# Change headless mode
HEADLESS=true npm test

# Change timeout
TEST_TIMEOUT=180000 npm test

# Multiple overrides
ENV=staging BROWSERS=firefox,webkit HEADLESS=true npm test
```

---

## 📁 Environment Files

Create these files in the root directory:

- `.env.dev` - Development configuration
- `.env.staging` - Staging configuration  
- `.env.prod` - Production configuration

Copy from `env.template` and customize.

---

## 🔧 Common Configurations

### Development (Local Testing)
```env
ENV=dev
HEADLESS=false
BROWSERS=chromium
RETRIES=0
DEBUG=true
```

### Staging (Pre-Production)
```env
ENV=staging
HEADLESS=false
BROWSERS=chromium,firefox,webkit
RETRIES=1
```

### Production (CI/CD)
```env
ENV=prod
HEADLESS=true
BROWSERS=chromium,firefox,webkit
RETRIES=2
WORKERS=2
```

---

## 🎯 Use Cases

### Run All Tests on All Browsers (Staging)
```bash
npm run test:staging:all-browsers
```

### Run Single Test File (Firefox, Dev)
```bash
ENV=dev BROWSERS=firefox npx playwright test tests/My99DashboardTest.spec.js
```

### Debug a Failing Test
```bash
npm run test:debug tests/My99DashboardTest.spec.js
```

### Run with Slow Motion (See Actions)
```bash
SLOW_MO=500 HEADLESS=false npm test
```

---

## 📊 Browser Support Matrix

| Browser | Command | Status |
|---------|---------|--------|
| Chromium | `npm run test:chromium` | ✅ Default |
| Firefox | `npm run test:firefox` | ✅ Supported |
| WebKit | `npm run test:webkit` | ✅ Supported |

---

## 🔍 Troubleshooting

### Browser Not Found
```bash
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

### Check Current Config
Look for configuration output when tests start:
```
✅ Loaded environment config from .env.dev
📋 Current Configuration: ...
```

---

**For detailed documentation, see `ENVIRONMENT_SETUP_GUIDE.md`**


