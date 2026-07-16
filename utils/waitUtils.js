// utils/waitUtils.js
// Utility functions for proper waiting strategies (replaces hardcoded waits)

const { config } = require('./config.js');

/**
 * Wait utilities to replace hardcoded waitForTimeout calls
 * Uses proper waiting strategies based on element state
 */

class WaitUtils {
  constructor(page) {
    this.page = page;
  }

  /**
   * Wait for network to be idle (replaces waitForTimeout after navigation)
   * @param {number} timeout - Maximum wait time in ms (default: from config)
   * @returns {Promise<void>}
   */
  async waitForNetworkIdle(timeout = null) {
    const waitTimeout = timeout || config.networkIdleTimeout;
    if (!this.page || this.page.isClosed()) {
      console.warn('Page is closed, skipping network idle wait');
      return;
    }
    try {
      await this.page.waitForLoadState('networkidle', { timeout: waitTimeout });
    } catch (error) {
      console.warn('Network idle timeout, continuing anyway...');
    }
  }

  /**
   * Wait for DOM to be ready (replaces waitForTimeout after page load)
   * @param {number} timeout - Maximum wait time in ms (default: from config)
   * @returns {Promise<void>}
   */
  async waitForDOMReady(timeout = null) {
    const waitTimeout = timeout || config.domReadyTimeout;
    if (!this.page || this.page.isClosed()) {
      console.warn('Page is closed, skipping DOM ready wait');
      return;
    }
    await this.page.waitForLoadState('domcontentloaded', { timeout: waitTimeout });
  }

  /**
   * Wait for element to be visible and stable
   * @param {Locator} locator - Element locator
   * @param {number} timeout - Maximum wait time in ms (default: from config)
   * @returns {Promise<void>}
   */
  async waitForElementStable(locator, timeout = null) {
    const waitTimeout = timeout || config.elementVisibilityTimeout;
    await locator.waitFor({ state: 'visible', timeout: waitTimeout });
    // Wait for element to be stable (not animating) using element state
    // Check element position stability instead of fixed timeout
    let previousBounds = null;
    let stableCount = 0;
    const maxChecks = 5;
    
    for (let i = 0; i < maxChecks; i++) {
      try {
        const bounds = await locator.boundingBox();
        if (previousBounds && 
            bounds.x === previousBounds.x && 
            bounds.y === previousBounds.y &&
            bounds.width === previousBounds.width &&
            bounds.height === previousBounds.height) {
          stableCount++;
          if (stableCount >= 2) break; // Element is stable
        }
        previousBounds = bounds;
        // Small delay between checks (from config)
        await new Promise(resolve => setTimeout(resolve, config.elementStabilityCheckDelay));
      } catch (error) {
        // If we can't get bounds, element might not be stable yet
        break;
      }
    }
  }

  /**
   * Wait for element to disappear
   * @param {Locator} locator - Element locator
   * @param {number} timeout - Maximum wait time in ms (default: from config)
   * @returns {Promise<void>}
   */
  async waitForElementHidden(locator, timeout = null) {
    const waitTimeout = timeout || config.elementVisibilityTimeout;
    await locator.waitFor({ state: 'hidden', timeout: waitTimeout });
  }

  /**
   * Wait for page to stabilize after action
   * Waits for network idle or DOM ready, whichever comes first
   * @param {number} timeout - Maximum wait time in ms (default: from config)
   * @returns {Promise<void>}
   */
  async waitForPageStable(timeout = null) {
    const waitTimeout = timeout || config.pageStableTimeout;
    if (!this.page || this.page.isClosed()) {
      console.warn('Page is closed, skipping page stabilization');
      return;
    }
    try {
      await Promise.race([
        this.page.waitForLoadState('networkidle', { timeout: waitTimeout }),
        this.page.waitForLoadState('domcontentloaded', { timeout: waitTimeout })
      ]);
    } catch (error) {
      // If both time out, just continue
      console.warn('Page stabilization timeout, continuing...');
    }
  }

  /**
   * Wait for API response (if using request interception)
   * @param {string} urlPattern - URL pattern to wait for
   * @param {number} timeout - Maximum wait time in ms (default: from config)
   * @returns {Promise<Response>}
   */
  async waitForAPIResponse(urlPattern, timeout = null) {
    const waitTimeout = timeout || config.networkIdleTimeout;
    return await this.page.waitForResponse(
      response => response.url().includes(urlPattern),
      { timeout: waitTimeout }
    );
  }

  /**
   * Wait with retry logic for flaky operations
   * @param {Function} operation - Operation to retry
   * @param {number} maxRetries - Maximum number of retries (default: 3)
   * @param {number} delay - Delay between retries in ms (default: from config)
   * @returns {Promise<any>}
   */
  async waitWithRetry(operation, maxRetries = 3, delay = null) {
    const retryDelay = delay || config.retryDelay;
    let lastError;
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;
        if (attempt < maxRetries) {
          console.log(`Attempt ${attempt} failed, retrying in ${retryDelay}ms...`);
          // Use Promise-based delay instead of waitForTimeout
          await new Promise(resolve => setTimeout(resolve, retryDelay));
        }
      }
    }
    throw lastError;
  }

  /**
   * Wait for multiple conditions (all must be true)
   * @param {Array<Function>} conditions - Array of condition functions
   * @param {number} timeout - Maximum wait time in ms (default: from config)
   * @returns {Promise<void>}
   */
  async waitForAllConditions(conditions, timeout = null) {
    const waitTimeout = timeout || config.elementVisibilityTimeout;
    const startTime = Date.now();
    const checkInterval = config.elementStabilityCheckDelay;
    
    while (Date.now() - startTime < waitTimeout) {
      const results = await Promise.all(conditions.map(cond => cond().catch(() => false)));
      if (results.every(result => result === true)) {
        return;
      }
      // Use Promise-based delay instead of waitForTimeout
      await new Promise(resolve => setTimeout(resolve, checkInterval));
    }
    throw new Error('Timeout waiting for all conditions to be met');
  }

  /**
   * Smart wait - waits for element or network, whichever is faster
   * @param {Locator} locator - Element locator (optional)
   * @param {number} timeout - Maximum wait time in ms (default: 10000)
   * @returns {Promise<void>}
   */
  async smartWait(locator = null, timeout = 10000) {
    const promises = [];
    
    if (locator) {
      promises.push(locator.waitFor({ state: 'visible', timeout: waitTimeout }).catch(() => {}));
    }
    
    promises.push(
      this.page.waitForLoadState('networkidle', { timeout: waitTimeout }).catch(() => {}),
      this.page.waitForLoadState('domcontentloaded', { timeout: waitTimeout }).catch(() => {})
    );
    
    await Promise.race(promises);
  }
}

module.exports = { WaitUtils };

