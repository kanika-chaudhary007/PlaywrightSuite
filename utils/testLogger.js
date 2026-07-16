// Test Logger
// Simple logger to replace ExtentTest functionality
// Provides similar API to ExtentTest for easy migration
// Integrated with Allure reporting

const { allure } = require('allure-playwright');

class TestLogger {
  constructor(testInfo = null) {
    this.testInfo = testInfo;
    this.logs = [];
  }

  log(status, message) {
    const logEntry = {
      status: status || 'INFO',
      message: message,
      timestamp: new Date().toISOString()
    };
    this.logs.push(logEntry);
    
    // Console output based on status
    const statusColors = {
      'PASS': '\x1b[32m', // Green
      'FAIL': '\x1b[31m', // Red
      'INFO': '\x1b[36m', // Cyan
      'SKIP': '\x1b[33m', // Yellow
      'WARNING': '\x1b[33m' // Yellow
    };
    const reset = '\x1b[0m';
    const color = statusColors[status] || '';
    console.log(`${color}[${status}]${reset} ${message}`);
    
    // Track failures but don't throw - continue execution
    if (status === 'FAIL') {
      if (this.testInfo) {
        if (!this.testInfo._verificationFailures) {
          this.testInfo._verificationFailures = [];
        }
        this.testInfo._verificationFailures.push(message);
      }
    }
    
    // Use testInfo for Playwright's built-in reporting
    // testInfo methods create annotations that Allure can pick up
    if (this.testInfo) {
      try {
        if (status === 'PASS' && typeof this.testInfo.pass === 'function') {
          this.testInfo.pass(message);
        } else if (status === 'FAIL' && typeof this.testInfo.fail === 'function') {
          this.testInfo.fail(message);
        } else if (typeof this.testInfo.info === 'function') {
          this.testInfo.info(message);
        }
      } catch (e) {
        // Silently handle - don't break tests
      }
    }
    
    // Queue Allure step for async execution (fire and forget)
    // Store step promises to be awaited later if needed
    if (allure && allure.step && typeof allure.step === 'function') {
      if (!this.stepPromises) this.stepPromises = [];
      const stepPromise = (async () => {
        try {
          if (status === 'PASS') {
            await allure.step(`✓ ${message}`, async () => {});
          } else if (status === 'FAIL') {
            await allure.step(`✗ ${message}`, async () => {});
          } else {
            await allure.step(message, async () => {});
          }
        } catch (e) {
          // Silently handle - don't break tests
        }
      })();
      this.stepPromises.push(stepPromise);
    }
  }

  info(message) {
    this.log('INFO', message);
  }

  pass(message) {
    this.log('PASS', message);
  }

  fail(message) {
    this.log('FAIL', message);
  }

  skip(message) {
    this.log('SKIP', message);
  }

  warning(message) {
    this.log('WARNING', message);
  }
  
  // Method to await all Allure steps (call at end of test if needed)
  async awaitAllSteps() {
    if (this.stepPromises && this.stepPromises.length > 0) {
      await Promise.all(this.stepPromises).catch(() => {});
    }
  }

  addScreenCaptureFromPath(screenshotPath) {
    this.log('INFO', `Screenshot captured: ${screenshotPath}`);
    return this;
  }

  // Add attach method for Playwright testInfo compatibility
  async attach(screenshot, options = {}) {
    try {
      if (this.testInfo && this.testInfo.attach) {
        // If screenshot is null or undefined (page was closed), skip attachment
        if (!screenshot) {
          this.log('WARNING', 'Screenshot not available (page may be closed)');
          return null;
        }
        return await this.testInfo.attach(options.name || 'screenshot', {
          body: screenshot,
          contentType: options.contentType || 'image/png'
        });
      } else {
        this.log('WARNING', 'testInfo not available for attachment');
        return null;
      }
    } catch (e) {
      // Silently handle attachment errors
      if (e.message && e.message.includes('closed')) {
        this.log('WARNING', 'Page closed, screenshot attachment skipped');
      }
      return null;
    }
  }

  // For compatibility with ExtentTest API
  static Status = {
    PASS: 'PASS',
    FAIL: 'FAIL',
    INFO: 'INFO',
    SKIP: 'SKIP',
    WARNING: 'WARNING'
  };

  // Helper method to check and fail test if there were any verification failures
  static checkAndFailTest(testInfo) {
    if (testInfo && testInfo._verificationFailures && testInfo._verificationFailures.length > 0) {
      const failureCount = testInfo._verificationFailures.length;
      const failureSummary = testInfo._verificationFailures.join('\n');
      const errorMessage = `Test failed with ${failureCount} verification failure(s):\n${failureSummary}`;
      throw new Error(errorMessage);
    }
  }
}

module.exports = TestLogger;
