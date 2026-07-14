# Configuration Usage Guide

## Overview

All dynamic values like timeouts, delays, and configuration settings are now centralized in `utils/config.js` and can be configured via environment variables in `.env` files.

---

## Configuration File

**Location**: `utils/config.js`

This file loads configuration from:
1. Environment variables (command line or `.env` files)
2. Default values (if not specified)

---

## Available Configuration Options

### Timeouts

| Variable | Description | Default | Usage |
|----------|-------------|---------|-------|
| `NAVIGATION_TIMEOUT` | Page navigation timeout | 90000ms | Page loads, navigation |
| `ACTION_TIMEOUT` | Action timeout | 10000ms | Click, fill, select actions |
| `TEST_TIMEOUT` | Test execution timeout | 120000ms | Overall test timeout |
| `ELEMENT_VISIBILITY_TIMEOUT` | Element visibility wait | 10000ms | Waiting for elements |
| `ELEMENT_CLICK_TIMEOUT` | Click action timeout | 10000ms | Click operations |
| `ELEMENT_FILL_TIMEOUT` | Fill input timeout | 5000ms | Input field filling |
| `ELEMENT_SELECT_TIMEOUT` | Select dropdown timeout | 10000ms | Dropdown selection |
| `NETWORK_IDLE_TIMEOUT` | Network idle wait | 30000ms | Network activity |
| `DOM_READY_TIMEOUT` | DOM ready wait | 10000ms | DOM loading |
| `PAGE_STABLE_TIMEOUT` | Page stabilization | 5000ms | Page stability checks |

### Delays

| Variable | Description | Default | Usage |
|----------|-------------|---------|-------|
| `RETRY_DELAY` | Delay between retries | 1000ms | Retry operations |
| `ELEMENT_STABILITY_DELAY` | Element stability check | 50ms | Stability verification |
| `ACTION_DELAY` | Delay between actions | 1000ms | Action spacing |
| `LOGIN_DELAY` | Login step delay | 1000ms | Login flow delays |
| `LOGIN_COMPLETE_DELAY` | Login completion wait | 2000ms | Post-login wait |
| `OVERLAY_DISMISS_TIMEOUT` | Overlay dismiss check | 500ms | Overlay detection |
| `OVERLAY_CLICK_TIMEOUT` | Overlay click timeout | 1000ms | Overlay interactions |

---

## How to Use

### 1. Via Environment File (`.env.dev`, `.env.staging`, etc.)

```env
# .env.dev
NAVIGATION_TIMEOUT=60000
ACTION_TIMEOUT=5000
TEST_TIMEOUT=90000
ELEMENT_VISIBILITY_TIMEOUT=8000
ACTION_DELAY=500
```

### 2. Via Command Line

```bash
# Override specific timeout
ACTION_TIMEOUT=15000 npx playwright test

# Override multiple values
ACTION_TIMEOUT=15000 ELEMENT_VISIBILITY_TIMEOUT=12000 npx playwright test

# With BASE_URL
BASE_URL=https://staging.99acres.com/ ACTION_TIMEOUT=15000 npx playwright test
```

### 3. In Code

```javascript
const { config } = require('./utils/config.js');

// Use config values
const timeout = config.actionTimeout;
const delay = config.actionDelay;
```

---

## Files Using Config

All these files now read from `utils/config.js`:

1. ✅ **CommonActions.js** - Element interaction timeouts
2. ✅ **setupHelper.js** - Login delays and navigation timeout
3. ✅ **waitUtils.js** - All wait-related timeouts
4. ✅ **testHelpers.js** - Test execution timeouts
5. ✅ **playwright.config.js** - Global timeouts
6. ✅ **Test files** - Test-level timeouts

---

## Example Configurations

### Fast Execution (Shorter Timeouts)

```env
ACTION_TIMEOUT=5000
ELEMENT_VISIBILITY_TIMEOUT=5000
TEST_TIMEOUT=60000
ACTION_DELAY=500
```

### Stable Execution (Longer Timeouts)

```env
ACTION_TIMEOUT=15000
ELEMENT_VISIBILITY_TIMEOUT=15000
TEST_TIMEOUT=180000
ACTION_DELAY=2000
```

### Debug Mode (Slower, More Delays)

```env
ACTION_TIMEOUT=20000
ELEMENT_VISIBILITY_TIMEOUT=20000
TEST_TIMEOUT=300000
ACTION_DELAY=2000
SLOW_MO=500
```

---

## Priority Order

Configuration values are loaded in this order (highest to lowest priority):

1. **Command Line** - `ACTION_TIMEOUT=15000 npm test`
2. **Environment File** - `.env.{ENV}` (e.g., `.env.dev`)
3. **Default File** - `.env`
4. **Config Defaults** - Hardcoded defaults in `utils/config.js`

---

## Benefits

✅ **Centralized Configuration** - All timeouts in one place  
✅ **Environment-Specific** - Different values per environment  
✅ **Easy Override** - Command-line overrides for quick testing  
✅ **No Hardcoded Values** - All dynamic values come from config  
✅ **Maintainable** - Change once, applies everywhere  

---

## Quick Reference

```bash
# Run with custom timeouts
ACTION_TIMEOUT=15000 ELEMENT_VISIBILITY_TIMEOUT=12000 npm test

# Run with custom delays
ACTION_DELAY=2000 LOGIN_COMPLETE_DELAY=3000 npm test

# Run with all custom values
BASE_URL=https://staging.99acres.com/ \
ACTION_TIMEOUT=15000 \
ELEMENT_VISIBILITY_TIMEOUT=12000 \
ACTION_DELAY=2000 \
npm test
```

---

**All dynamic values are now configurable!** 🎉


