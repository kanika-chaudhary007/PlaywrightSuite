// utils/errorHandler.js
// Centralized error handling and reporting

const path = require('path');
const fs = require('fs');

/**
 * Centralized error handling utility
 * Provides consistent error reporting across all tests
 */
class ErrorHandler {
  constructor(page, testInfo) {
    this.page = page;
    this.testInfo = testInfo;
    this.errorDir = path.join(process.cwd(), 'errors');
    this.ensureErrorDirectory();
  }

  /**
   * Ensure error directory exists
   */
  ensureErrorDirectory() {
    if (!fs.existsSync(this.errorDir)) {
      fs.mkdirSync(this.errorDir, { recursive: true });
    }
  }

  /**
   * Generate error filename
   * @param {string} prefix - Filename prefix
   * @returns {string} Error filename
   */
  generateErrorFilename(prefix = 'error') {
    const testName = this.testInfo?.title?.replace(/\s+/g, '_') || 'unknown';
    const timestamp = Date.now();
    return path.join(this.errorDir, `${prefix}_${testName}_${timestamp}.png`);
  }

  /**
   * Capture error screenshot
   * @param {string} prefix - Filename prefix (default: 'error')
   * @returns {Promise<string|null>} Path to screenshot or null if failed
   */
  async captureScreenshot(prefix = 'error') {
    if (!this.page || this.page.isClosed()) {
      return null;
    }

    try {
      const screenshotPath = this.generateErrorFilename(prefix);
      await this.page.screenshot({ 
        path: screenshotPath,
        fullPage: true 
      });
      
      // Attach to test report if available
      if (this.testInfo && typeof this.testInfo.attach === 'function') {
        await this.testInfo.attach('error-screenshot', {
          path: screenshotPath,
          contentType: 'image/png'
        });
      }
      
      return screenshotPath;
    } catch (error) {
      console.error('Failed to capture error screenshot:', error.message);
      return null;
    }
  }

  /**
   * Capture error video (if available)
   * @returns {Promise<void>}
   */
  async captureVideo() {
    // Video is automatically captured by Playwright on failure
    // This method can be used for additional video handling if needed
    if (this.testInfo && this.testInfo.video) {
      console.log('Video available at:', this.testInfo.video.path());
    }
  }

  /**
   * Log error with context
   * @param {Error} error - Error object
   * @param {Object} context - Additional context
   */
  logError(error, context = {}) {
    const errorInfo = {
      message: error.message,
      stack: error.stack,
      test: this.testInfo?.title || 'unknown',
      url: this.page?.url() || 'unknown',
      timestamp: new Date().toISOString(),
      ...context
    };

    console.error('❌ Test Error:', JSON.stringify(errorInfo, null, 2));
    
    // Attach error details to test report
    if (this.testInfo && typeof this.testInfo.attach === 'function') {
      this.testInfo.attach('error-details', {
        body: JSON.stringify(errorInfo, null, 2),
        contentType: 'application/json'
      });
    }
  }

  /**
   * Handle test error with full context
   * @param {Error} error - Error object
   * @param {Object} options - Handling options
   * @returns {Promise<void>}
   */
  async handleError(error, options = {}) {
    const {
      captureScreenshot = true,
      captureVideo = true,
      logContext = {},
      rethrow = true
    } = options;

    // Log error
    this.logError(error, logContext);

    // Capture screenshots
    if (captureScreenshot) {
      await this.captureScreenshot();
    }

    // Capture video
    if (captureVideo) {
      await this.captureVideo();
    }

    // Rethrow if requested
    if (rethrow) {
      throw error;
    }
  }

  /**
   * Handle async operation with error handling
   * @param {Function} operation - Async operation to execute
   * @param {Object} options - Error handling options
   * @returns {Promise<any>}
   */
  async executeWithErrorHandling(operation, options = {}) {
    try {
      return await operation();
    } catch (error) {
      await this.handleError(error, options);
      throw error;
    }
  }

  /**
   * Cleanup old error files
   * @param {number} maxAge - Maximum age in days (default: 7)
   * @returns {Promise<number>} Number of files deleted
   */
  async cleanupOldErrors(maxAge = 7) {
    if (!fs.existsSync(this.errorDir)) {
      return 0;
    }

    const files = fs.readdirSync(this.errorDir);
    const now = Date.now();
    const maxAgeMs = maxAge * 24 * 60 * 60 * 1000;
    let deletedCount = 0;

    for (const file of files) {
      const filePath = path.join(this.errorDir, file);
      try {
        const stats = fs.statSync(filePath);
        // Use getTime() for better Node.js version compatibility
        const fileTime = stats.mtime ? stats.mtime.getTime() : stats.mtimeMs || now;
        const age = now - fileTime;

        if (age > maxAgeMs) {
          try {
            fs.unlinkSync(filePath);
            deletedCount++;
          } catch (error) {
            console.warn(`Failed to delete old error file: ${file}`, error.message);
          }
        }
      } catch (statError) {
        // Skip files that can't be stat'd
        console.warn(`Failed to stat file: ${file}`, statError.message);
      }
    }

    return deletedCount;
  }
}

/**
 * Create error handler instance
 * @param {Page} page - Playwright page object
 * @param {TestInfo} testInfo - Playwright test info
 * @returns {ErrorHandler}
 */
function createErrorHandler(page, testInfo) {
  return new ErrorHandler(page, testInfo);
}

module.exports = {
  ErrorHandler,
  createErrorHandler
};

