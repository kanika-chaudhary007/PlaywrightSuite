const { allure } = require('allure-playwright');

class CommonUtils {
  constructor(page) {
    this.page = page;
  }

  async navigateTo(url) {
    try {
      await this.page.goto(url, { 
        waitUntil: 'load', 
        timeout: 60000 
      });
    } catch (e) {
      await this.page.goto(url, { 
        waitUntil: 'domcontentloaded', 
        timeout: 60000 
      });
    }
  }

  async maximizeWindow() {
    const screenSize = await this.page.evaluate(() => {
      return {
        width: window.screen.width,
        height: window.screen.height
      };
    });
    await this.page.setViewportSize(screenSize);
  }

  async waitForElement(selector, timeout = 30000) {
    try {
      if (selector && typeof selector === 'object' && typeof selector.waitFor === 'function') {
        const isVisible = await selector.isVisible({ timeout }).catch(() => false);
        return isVisible;
      }
      
      if (typeof selector === 'string') {
        if (selector.startsWith('//') || selector.startsWith('xpath=') || selector.startsWith('(//')) {
          const locator = this.page.locator(selector).first();
          const isVisible = await locator.isVisible({ timeout }).catch(() => false);
          return isVisible;
        } else {
          const locator = this.page.locator(selector).first();
          const isVisible = await locator.isVisible({ timeout }).catch(() => false);
          return isVisible;
        }
      }
      
      console.warn(`Invalid selector type: ${typeof selector}. Expected string or locator object.`);
      return false;
    } catch (e) {
      if (e.message && !e.message.includes('Timeout')) {
        console.warn(`waitForElement failed for selector: ${typeof selector === 'string' ? selector : 'locator object'}, Error: ${e.message}`);
      }
      return false;
    }
  }

  async waitForLoadState(state = 'networkidle', timeout = 30000) {
    try {
      if (state === 'load') {
        await this.page.waitForFunction(() => document.readyState === 'complete', { timeout }).catch(() => {});
      } else if (state === 'domcontentloaded') {
        await this.page.waitForFunction(() => document.readyState === 'interactive' || document.readyState === 'complete', { timeout }).catch(() => {});
      } else if (state === 'networkidle') {
        await this.page.waitForFunction(() => document.readyState === 'complete', { timeout }).catch(() => {});
        await this.page.waitForTimeout(500);
      }
    } catch (e) {
      // Suppress errors
    }
  }

  async isDisplayed(selector) {
    try {
      const element = this.page.locator(selector).first();
      return await element.isVisible({ timeout: 5000 }).catch(() => false);
    } catch (e) {
      return false;
    }
  }

  async getText(selector) {
    try {
      const element = this.page.locator(selector).first();
      return await element.textContent({ timeout: 10000 }) || '';
    } catch (e) {
      return '';
    }
  }

  async getAttribute(selector, attribute) {
    try {
      const element = this.page.locator(selector).first();
      return await element.getAttribute(attribute) || '';
    } catch (e) {
      return '';
    }
  }

  async click(selector) {
    if (typeof selector === 'string') {
      if (selector.includes('locator(')) {
        console.warn('Received stringified locator, skipping click');
        return;
      }
      await this.page.locator(selector).first().click({ timeout: 30000 });
    } else if (selector && typeof selector.click === 'function') {
      await selector.click({ timeout: 30000 });
    } else {
      throw new Error(`Invalid selector type: ${typeof selector}. Expected string or locator object.`);
    }
  }

  async javaScriptClick(selector) {
    await this.page.locator(selector).first().evaluate(element => element.click());
  }

  async typeText(selector, text) {
    await this.page.locator(selector).first().fill(text);
  }

  async clear(selector) {
    await this.page.locator(selector).first().clear();
  }

  async scrollToElementLocation(selector, browser = 'chrome') {
    await this.page.locator(selector).first().scrollIntoViewIfNeeded();
  }

  async moveToElement(selector) {
    await this.page.locator(selector).first().hover();
  }

  async mouseOver(selector) {
    await this.moveToElement(selector);
  }

  async verifyText(actual, expected, key, test) {
    // Wrap in Allure step for better reporting
    if (allure && allure.step) {
      return await allure.step(`Verify: ${key}`, async () => {
        return await this._verifyTextInternal(actual, expected, key, test);
      });
    } else {
      return await this._verifyTextInternal(actual, expected, key, test);
    }
  }

  async _verifyTextInternal(actual, expected, key, test) {
    try {
      // Normalize both strings before comparison to handle whitespace differences
      const normalizedActual = this._normalizeString(actual ? actual.toString() : '');
      const normalizedExpected = this._normalizeString(expected ? expected.toString() : '');
      
      // Use exact match after normalization
      if (normalizedActual === normalizedExpected) {
        const passMessage = `✓ ${key}: PASS - Actual: ${actual}, Expected: ${expected}`;
        if (test && typeof test.info === 'function') {
          await test.info(passMessage);
        }
        return true;
      } else {
        const failMessage = `✗ ${key}: FAIL - Actual: ${actual}, Expected: ${expected}`;
        // Log failure and throw error to fail the test
        if (test && typeof test.fail === 'function') {
          await test.fail(failMessage);
        }
        if (test && typeof test.info === 'function') {
          await test.info(failMessage);
        }
        // Track failure in testInfo for later check
        if (test && test.testInfo) {
          if (!test.testInfo._verificationFailures) {
            test.testInfo._verificationFailures = [];
          }
          test.testInfo._verificationFailures.push(failMessage);
        } else if (test && !test._verificationFailures) {
          test._verificationFailures = [];
          test._verificationFailures.push(failMessage);
        } else if (test) {
          test._verificationFailures.push(failMessage);
        }
        // Throw error to fail the test case
        throw new Error(failMessage);
      }
    } catch (e) {
      // If it's already our verification error, re-throw it
      if (e.message && (e.message.includes('FAIL -') || e.message.includes('Verification FAILED'))) {
        throw e;
      }
      // Handle unexpected errors
      const errorMessage = `✗ ${key}: ERROR - ${e.message}`;
      if (test && typeof test.fail === 'function') {
        await test.fail(errorMessage);
      }
      if (test && typeof test.info === 'function') {
        await test.info(errorMessage);
      }
      // Track error as failure
      if (test && test.testInfo) {
        if (!test.testInfo._verificationFailures) {
          test.testInfo._verificationFailures = [];
        }
        test.testInfo._verificationFailures.push(errorMessage);
      } else if (test && !test._verificationFailures) {
        test._verificationFailures = [];
        test._verificationFailures.push(errorMessage);
      } else if (test) {
        test._verificationFailures.push(errorMessage);
      }
      // Throw error to fail the test case
      throw new Error(errorMessage);
    }
  }

  async verifyTextwithScreenshot(actual, expected, key, test) {
    const actualStr = actual ? actual.toString() : '';
    const expectedStr = expected ? expected.toString() : '';
    
    // Wrap in Allure step for better reporting
    if (allure && allure.step) {
      return await allure.step(`Verify: ${key}`, async () => {
        return await this._verifyTextwithScreenshotInternal(actualStr, expectedStr, key, test);
      });
    } else {
      return await this._verifyTextwithScreenshotInternal(actualStr, expectedStr, key, test);
    }
  }

  _normalizeString(str) {
    if (!str) return '';
    return str
      .replace(/\r\n/g, ' ') // Replace Windows line breaks
      .replace(/\n/g, ' ') // Replace Unix line breaks
      .replace(/\r/g, ' ') // Replace Mac line breaks
      .replace(/\u00A0/g, ' ') // Replace non-breaking spaces
      .replace(/\s+/g, ' ') // Normalize multiple spaces to single space
      .trim(); // Remove leading/trailing whitespace
  }

  async _verifyTextwithScreenshotInternal(actualStr, expectedStr, key, test) {
    try {
      // Normalize both strings before comparison to handle whitespace differences
      const normalizedActual = this._normalizeString(actualStr);
      const normalizedExpected = this._normalizeString(expectedStr);
      
      // Use exact match after normalization
      if (normalizedActual === normalizedExpected) {
        const passMessage = `✓ ${key}: PASS - Actual: ${actualStr}, Expected: ${expectedStr}`;
        if (test && typeof test.pass === 'function') {
          await test.pass(passMessage);
        }
        return true;
      } else {
        await this.captureScreen(test);
        const failMessage = `✗ ${key}: FAIL - Actual: ${actualStr}, Expected: ${expectedStr}`;
        if (test && typeof test.info === 'function') {
          await test.info(failMessage);
        }
        if (test && typeof test.fail === 'function') {
          await test.fail(failMessage);
        }
        // Track failure for reporting
        // test can be testLogger (which has testInfo) or testInfo directly
        let testInfoToTrack = null;
        if (test && test.testInfo) {
          // test is testLogger, get testInfo from it
          testInfoToTrack = test.testInfo;
        } else if (test && test._verificationFailures !== undefined) {
          // test is testInfo itself (direct)
          testInfoToTrack = test;
        } else if (test) {
          // Try to find testInfo in test object
          testInfoToTrack = test;
        }
        
        if (testInfoToTrack) {
          if (!testInfoToTrack._verificationFailures) {
            testInfoToTrack._verificationFailures = [];
          }
          testInfoToTrack._verificationFailures.push(failMessage);
          // Ensure the array is properly set (defensive programming)
          if (!Array.isArray(testInfoToTrack._verificationFailures)) {
            testInfoToTrack._verificationFailures = [failMessage];
          }
        }
        // Throw error to fail the test case
        throw new Error(failMessage);
      }
    } catch (e) {
      await this.captureScreen(test);
      // If it's already our verification error, re-throw it
      if (e.message && (e.message.includes('FAIL -') || e.message.includes('Verification FAILED'))) {
        throw e;
      }
      // Handle unexpected errors
      const errorMessage = `✗ ${key}: ERROR - ${e.message}`;
      if (test && typeof test.info === 'function') {
        await test.info(errorMessage);
      }
      if (test && typeof test.fail === 'function') {
        await test.fail(errorMessage);
      }
      // Track error as failure
      if (test && test.testInfo) {
        if (!test.testInfo._verificationFailures) {
          test.testInfo._verificationFailures = [];
        }
        test.testInfo._verificationFailures.push(errorMessage);
      } else if (test && !test._verificationFailures) {
        test._verificationFailures = [];
        test._verificationFailures.push(errorMessage);
      } else if (test) {
        test._verificationFailures.push(errorMessage);
      }
      // Throw error to fail the test case
      throw new Error(errorMessage);
    }
  }

  async captureScreen(test) {
    try {
      if (!this.page || this.page.isClosed()) {
        console.log('Page is closed, skipping screenshot');
        return;
      }
      const screenshot = await this.page.screenshot({ fullPage: true });
      if (test && test.attach) {
        await test.attach(screenshot, { name: 'screenshot', contentType: 'image/png' });
      } else if (test && test.testInfo && test.testInfo.attach) {
        await test.testInfo.attach('screenshot', { body: screenshot, contentType: 'image/png' });
      } else {
        console.error('Error capturing screenshot: testInfo not available');
      }
    } catch (e) {
      if (e.message && e.message.includes('closed')) {
        console.log('Page closed, screenshot skipped');
      } else {
        console.error('Error capturing screenshot:', e.message);
      }
    }
  }

  async safeScreenshot(test) {
    try {
      if (!this.page || this.page.isClosed()) {
        return null;
      }
      return await this.page.screenshot();
    } catch (e) {
      if (e.message && e.message.includes('closed')) {
        return null;
      }
      throw e;
    }
  }

  async safeAttachScreenshot(test, options = {}) {
    try {
      if (!this.page || this.page.isClosed()) {
        return;
      }
      const screenshot = await this.page.screenshot();
      if (test && test.attach) {
        await test.attach(screenshot, { 
          name: options.name || 'screenshot', 
          contentType: options.contentType || 'image/png' 
        });
      }
    } catch (e) {
      if (!e.message || !e.message.includes('closed')) {
        console.error('Error attaching screenshot:', e.message);
      }
    }
  }

  async Capturescreen(test) {
    return this.captureScreen(test);
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  async waitForVisibilityOfAllElements(selector, timeout = 30000) {
    try {
      const elements = this.page.locator(selector);
      const count = await elements.count();
      if (count > 0) {
        await elements.first().waitFor({ state: 'visible', timeout });
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  randomName(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  randomEmail(prefixLength = 8, domainLength = 5) {
    const prefix = this.randomName(prefixLength).toLowerCase();
    const domain = this.randomName(domainLength).toLowerCase();
    return `${prefix}@${domain}.com`;
  }

  randomMobile() {
    const firstDigit = '9';
    const remainingDigits = Math.floor(100000000 + Math.random() * 900000000);
    return `+91-${firstDigit}${remainingDigits}`;
  }

  async scrollBy(x, y) {
    await this.page.evaluate((x, y) => {
      window.scrollBy(x, y);
    }, x, y);
  }

  assertEquals(actual, expected) {
    return actual === expected || (actual && actual.toString() === expected);
  }

  // Helper method to check and fail test if there were any verification failures
  // Call this at the end of your test to fail the test if any verifications failed
  // Usage: utils.checkVerificationFailures({ testInfo }) at the end of test
  checkVerificationFailures({ testInfo }) {
    let failures = [];
    
    // Check testInfo for failures (primary location)
    if (testInfo && testInfo._verificationFailures) {
      failures = testInfo._verificationFailures;
    }
    
    // If there are failures, throw an error to fail the test
    if (failures.length > 0) {
      const failureCount = failures.length;
      const failureSummary = failures.join('\n');
      const errorMessage = `Test failed with ${failureCount} verification failure(s):\n${failureSummary}`;
      throw new Error(errorMessage);
    }
  }
}

module.exports = CommonUtils;

