// utils/testHelpers.js
// Common test helper functions for better maintainability

const { createErrorHandler } = require('./errorHandler');
const { WaitUtils } = require('./waitUtils');
const { config } = require('./config.js');

/**
 * Test helper utilities
 * Provides common patterns for test execution
 */
class TestHelpers {
  constructor(page, testInfo) {
    this.page = page;
    this.testInfo = testInfo;
    this.errorHandler = createErrorHandler(page, testInfo);
    this.waitUtils = new WaitUtils(page);
  }

  /**
   * Execute test with automatic error handling
   * @param {Function} testFunction - Test function to execute
   * @param {Object} options - Options
   * @returns {Promise<any>}
   */
  async executeTest(testFunction, options = {}) {
    const {
      timeout = null,
      captureScreenshot = true,
      waitForStable = true
    } = options;

    const testTimeout = timeout || config.testTimeout;
    if (this.testInfo) {
      this.testInfo.setTimeout(testTimeout);
    }

    try {
      // Wait for page to stabilize if needed
      if (waitForStable && this.page && !this.page.isClosed()) {
        await this.waitUtils.waitForPageStable();
      }

      // Execute test function
      return await testFunction();
    } catch (error) {
      await this.errorHandler.handleError(error, {
        captureScreenshot,
        logContext: {
          testFunction: testFunction.name || 'anonymous',
          timeout: testTimeout
        }
      });
      throw error;
    }
  }

  /**
   * Execute test step with logging
   * @param {string} stepName - Name of the step
   * @param {Function} stepFunction - Step function to execute
   * @returns {Promise<any>}
   */
  async executeStep(stepName, stepFunction) {
    console.log(`📋 Step: ${stepName}`);
    try {
      const result = await stepFunction();
      console.log(`✅ Step completed: ${stepName}`);
      return result;
    } catch (error) {
      console.error(`❌ Step failed: ${stepName}`, error.message);
      throw error;
    }
  }

  /**
   * Wait for element with retry
   * @param {Locator} locator - Element locator
   * @param {Object} options - Wait options
   * @returns {Promise<void>}
   */
  async waitForElement(locator, options = {}) {
    const {
      state = 'visible',
      timeout = null,
      retries = 3
    } = options;

    const waitTimeout = timeout || config.elementVisibilityTimeout;
    return await this.waitUtils.waitWithRetry(
      async () => {
        await locator.waitFor({ state, timeout: waitTimeout });
      },
      retries
    );
  }

  /**
   * Safe click with retry and error handling
   * @param {Locator} locator - Element locator
   * @param {Object} options - Click options
   * @returns {Promise<void>}
   */
  async safeClick(locator, options = {}) {
    const {
      timeout = null,
      retries = 3,
      force = false
    } = options;

    const waitTimeout = timeout || config.elementClickTimeout;
    // Calculate per-attempt timeout (minimum 2000ms to avoid too short timeouts)
    const perAttemptTimeout = Math.max(waitTimeout / retries, 2000);

    return await this.waitUtils.waitWithRetry(
      async () => {
        await this.waitForElement(locator, { timeout: perAttemptTimeout });
        await locator.click({ force, timeout: perAttemptTimeout });
      },
      retries,
      500
    );
  }

  /**
   * Safe fill with retry and error handling
   * @param {Locator} locator - Element locator
   * @param {string} value - Value to fill
   * @param {Object} options - Fill options
   * @returns {Promise<void>}
   */
  async safeFill(locator, value, options = {}) {
    const {
      timeout = null,
      retries = 3,
      clear = true
    } = options;

    const waitTimeout = timeout || config.elementFillTimeout;
    // Calculate per-attempt timeout (minimum 2000ms to avoid too short timeouts)
    const perAttemptTimeout = Math.max(waitTimeout / retries, 2000);

    return await this.waitUtils.waitWithRetry(
      async () => {
        await this.waitForElement(locator, { timeout: perAttemptTimeout });
        if (clear) {
          await locator.clear({ timeout: perAttemptTimeout });
        }
        await locator.fill(value, { timeout: perAttemptTimeout });
      },
      retries,
      500
    );
  }

  /**
   * Verify element is visible
   * @param {Locator} locator - Element locator
   * @param {string} elementName - Name for error message
   * @returns {Promise<boolean>}
   */
  async verifyElementVisible(locator, elementName = 'Element') {
    try {
      await this.waitForElement(locator);
      const isVisible = await locator.isVisible();
      if (!isVisible) {
        throw new Error(`${elementName} is not visible`);
      }
      return true;
    } catch (error) {
      await this.errorHandler.captureScreenshot(`verify_${elementName.replace(/\s+/g, '_')}`);
      throw error;
    }
  }

  /**
   * Get element text safely
   * @param {Locator} locator - Element locator
   * @param {Object} options - Options
   * @returns {Promise<string>}
   */
  async getElementText(locator, options = {}) {
    const { timeout = null } = options;
    const waitTimeout = timeout || config.elementVisibilityTimeout;
    await this.waitForElement(locator, { timeout: waitTimeout });
    return await locator.textContent();
  }

  /**
   * Take step screenshot (for debugging)
   * @param {string} stepName - Name of the step
   * @returns {Promise<string|null>}
   */
  async takeStepScreenshot(stepName) {
    if (!this.page || this.page.isClosed()) {
      return null;
    }

    try {
      const screenshotPath = this.errorHandler.generateErrorFilename(`step_${stepName}`);
      await this.page.screenshot({ path: screenshotPath, fullPage: true });
      
      if (this.testInfo && typeof this.testInfo.attach === 'function') {
        await this.testInfo.attach(`step-${stepName}`, {
          path: screenshotPath,
          contentType: 'image/png'
        });
      }
      
      return screenshotPath;
    } catch (error) {
      console.warn(`Failed to capture step screenshot: ${stepName}`, error.message);
      return null;
    }
  }
}

/**
 * Create test helper instance
 * @param {Page} page - Playwright page object
 * @param {TestInfo} testInfo - Playwright test info
 * @returns {TestHelpers}
 */
function createTestHelpers(page, testInfo) {
  return new TestHelpers(page, testInfo);
}

module.exports = {
  TestHelpers,
  createTestHelpers
};

