# Complete Guide: Running Single Tests & Step-by-Step Debugging

## ✅ Fixed Issue: `pageWithLogin is not a function`

The `setupHelper.js` file was incomplete. It has been completed with the full `pageWithLogin` function implementation.

---

## 🚀 How to Run a Single Test

### Method 1: Run Specific Test File
```bash
# Run a single test file
npx playwright test tests/AllProductsTest.spec.js

# With environment variables
ENV=dev HEADLESS=false npx playwright test tests/AllProductsTest.spec.js
```

### Method 2: Run Specific Test by Name
```bash
# Run test matching a pattern
npx playwright test tests/AllProductsTest.spec.js -g "All Products Flow"

# Run by line number
npx playwright test tests/AllProductsTest.spec.js:17
```

### Method 3: Run with Specific Browser
```bash
BROWSERS=chromium npx playwright test tests/AllProductsTest.spec.js
```

---

## 🐛 Step-by-Step Debugging Methods

### Method 1: Playwright Inspector (BEST for Step-by-Step)

```bash
# Opens Playwright Inspector - execution pauses at first line
npx playwright test tests/AllProductsTest.spec.js --debug

# With headed mode (see browser)
HEADLESS=false npx playwright test tests/AllProductsTest.spec.js --debug
```

**How to Use Inspector:**
1. Inspector opens automatically
2. Execution pauses at the first line
3. Use these controls:
   - **Step Over (F10)**: Execute current line, don't go into functions
   - **Step Into (F11)**: Go into function calls
   - **Step Out (Shift+F11)**: Exit current function
   - **Resume (F8)**: Continue execution until next breakpoint
   - **Pause**: Pause execution
4. Watch the browser window to see actions
5. Check Console tab for logs
6. Check Network tab for requests
7. Use Element picker to inspect elements

### Method 2: Slow Motion (Watch Actions Slowly)

```bash
# Run with 500ms delay between actions
HEADLESS=false SLOW_MO=500 npx playwright test tests/AllProductsTest.spec.js

# Even slower (1 second delay)
HEADLESS=false SLOW_MO=1000 npx playwright test tests/AllProductsTest.spec.js
```

**What This Does:**
- Browser opens visibly
- Each action has a delay so you can see what's happening
- Good for understanding the flow visually

### Method 3: Add Breakpoints in Code

Add `await page.pause()` in your test code:

```javascript
test('All Products Flow', async ({}, testInfo) => {
  testInfo.setTimeout(config.testTimeout);
  
  const page = await pageWithLogin();
  await page.pause(); // 🔴 BREAKPOINT: Execution pauses here
  
  const logic = new AllProductsLogic(page);
  
  try {
    console.log('🚀 Starting All Products Flow...');
    await page.pause(); // 🔴 BREAKPOINT: Pause before business logic
    
    await logic.activationStatus(testInfo);
    
    await page.pause(); // 🔴 BREAKPOINT: Pause after business logic
    console.log('✅ All Products Flow completed successfully.');
  } catch (error) {
    await errorHandler.handleError(error);
    throw error;
  } finally {
    if (page && !page.isClosed()) {
      await page.close();
    }
  }
});
```

Then run:
```bash
HEADLESS=false npx playwright test tests/AllProductsTest.spec.js
```

### Method 4: UI Mode (Interactive)

```bash
# Opens Playwright UI
npx playwright test --ui

# Or use npm script
npm run test:ui
```

**What This Does:**
- Visual test runner interface
- Click to run individual tests
- See results in real-time
- Watch browser as tests run

### Method 5: Console Logging

Add detailed console.log statements:

```javascript
test('All Products Flow', async ({}, testInfo) => {
  console.log('📍 Step 1: Setting timeout');
  testInfo.setTimeout(config.testTimeout);

  console.log('📍 Step 2: Getting authenticated page');
  const page = await pageWithLogin();
  
  console.log('📍 Step 3: Creating business logic instance');
  const logic = new AllProductsLogic(page);

  try {
    console.log('📍 Step 4: Starting business logic');
    await logic.activationStatus(testInfo);
    console.log('📍 Step 5: Business logic completed');
  } catch (error) {
    console.error('📍 Step ERROR:', error.message);
    await errorHandler.handleError(error);
    throw error;
  } finally {
    console.log('📍 Step 6: Closing page');
    if (page && !page.isClosed()) {
      await page.close();
    }
  }
});
```

---

## 📊 Understanding the Code Flow

### Test Execution Flow

```
Test File (AllProductsTest.spec.js)
  ↓
  beforeEach:
    - Set timeout
    - Call pageWithLogin() → setupHelper.js
      ↓
      setupHelper.js:
        1. Get user from CSV
        2. Launch browser
        3. Create context & page
        4. Navigate to base URL
        5. Perform login (ModifyProfilePage)
        6. Return authenticated page
      ↓
  Test:
    - Create business logic (AllProductsLogic)
    - Execute business logic methods
    - Handle errors
    - Cleanup (close page)
```

### File Structure

```
tests/AllProductsTest.spec.js
  ↓ imports
  utils/setupHelper.js (pageWithLogin)
    ↓ uses
  pagesObject/ModifyProfilePage.js (login)
    ↓ uses
  utils/CommonActions.js (actions)
    ↓ uses
  utils/config.js (timeouts)
  ↓
  businessLogic/AllProductsLogic.js
    ↓ uses
  pagesObject/AllProductPage.js
    ↓ uses
  utils/CommonActions.js
```

---

## 🎯 Recommended Debugging Workflow

### For First-Time Understanding:

1. **Start with Slow Motion:**
   ```bash
   HEADLESS=false SLOW_MO=1000 npx playwright test tests/AllProductsTest.spec.js
   ```
   - Watch the browser actions slowly
   - Understand what each step does visually

2. **Add Console Logs:**
   - Add `console.log()` at key points
   - See execution flow in terminal

3. **Use Inspector for Deep Dive:**
   ```bash
   HEADLESS=false npx playwright test tests/AllProductsTest.spec.js --debug
   ```
   - Step through line by line
   - Inspect variables
   - Check element states

### For Debugging Issues:

1. **Run in Headed Mode:**
   ```bash
   HEADLESS=false npx playwright test tests/AllProductsTest.spec.js
   ```
   - See what's happening in browser

2. **Add Breakpoints:**
   - Add `await page.pause()` at problem areas
   - Inspect page state

3. **Use Inspector:**
   ```bash
   npx playwright test tests/AllProductsTest.spec.js --debug
   ```
   - Step through problematic code
   - Check element visibility
   - Verify network requests

---

## 🔧 Quick Reference Commands

### Run Single Test
```bash
# Basic
npx playwright test tests/AllProductsTest.spec.js

# Specific test
npx playwright test tests/AllProductsTest.spec.js -g "All Products Flow"

# With browser visible
HEADLESS=false npx playwright test tests/AllProductsTest.spec.js
```

### Debug Step-by-Step
```bash
# Inspector (best)
npx playwright test tests/AllProductsTest.spec.js --debug

# Slow motion
HEADLESS=false SLOW_MO=500 npx playwright test tests/AllProductsTest.spec.js

# UI mode
npx playwright test --ui
```

### Combined Options
```bash
# Debug + Headed + Slow
HEADLESS=false SLOW_MO=1000 npx playwright test tests/AllProductsTest.spec.js --debug

# With environment
ENV=dev HEADLESS=false npx playwright test tests/AllProductsTest.spec.js --debug
```

---

## 📝 Tips

1. **Use `--debug` for step-by-step execution** - Best for understanding flow
2. **Use `SLOW_MO` to watch actions** - Good for visual understanding
3. **Add `console.log()` for tracing** - See execution path
4. **Use `await page.pause()` for breakpoints** - Pause at specific points
5. **Run in headed mode** - Always see what's happening
6. **Check console output** - Look for error messages and logs

---

## ⚠️ Current Known Issues

1. **Hamburger Menu Locator**: Fixed - now uses `.first()` to handle multiple elements
2. **Environment File**: Create `.env` or `.env.dev` file for configuration

---

## 🎓 Example: Complete Debugging Session

```bash
# 1. Run with slow motion to see flow
HEADLESS=false SLOW_MO=1000 npx playwright test tests/AllProductsTest.spec.js

# 2. If you need to debug deeper, use inspector
HEADLESS=false npx playwright test tests/AllProductsTest.spec.js --debug

# 3. In Inspector:
#    - Click "Step Over" (F10) to go line by line
#    - Watch browser window
#    - Check console output
#    - Inspect elements as needed
```

---

## 📚 Additional Resources

- **Playwright Debugging**: https://playwright.dev/docs/debug
- **Playwright Inspector**: https://playwright.dev/docs/inspector
- **Trace Viewer**: Use `TRACE=on` to record and replay tests

---

**Happy Debugging! 🐛🔍**

