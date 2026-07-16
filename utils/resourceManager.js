// utils/resourceManager.js
// Resource management and cleanup utilities

/**
 * Resource Manager for proper cleanup and resource management
 */
class ResourceManager {
  constructor() {
    this.resources = {
      pages: [],
      contexts: [],
      browsers: []
    };
  }

  /**
   * Register a page for cleanup
   * @param {Page} page - Playwright page object
   */
  registerPage(page) {
    if (page && !this.resources.pages.includes(page)) {
      this.resources.pages.push(page);
    }
  }

  /**
   * Register a context for cleanup
   * @param {BrowserContext} context - Playwright browser context
   */
  registerContext(context) {
    if (context && !this.resources.contexts.includes(context)) {
      this.resources.contexts.push(context);
    }
  }

  /**
   * Register a browser for cleanup
   * @param {Browser} browser - Playwright browser object
   */
  registerBrowser(browser) {
    if (browser && !this.resources.browsers.includes(browser)) {
      this.resources.browsers.push(browser);
    }
  }

  /**
   * Cleanup all registered resources
   * @returns {Promise<void>}
   */
  async cleanup() {
    const cleanupErrors = [];

    // Close all pages
    for (const page of this.resources.pages) {
      try {
        if (page && !page.isClosed()) {
          await page.close({ timeout: 5000 });
        }
      } catch (error) {
        cleanupErrors.push(`Page cleanup error: ${error.message}`);
      }
    }

    // Close all contexts
    for (const context of this.resources.contexts) {
      try {
        // Check if context is still valid (has browser) and not already closed
        if (context && context.browser()) {
          await context.close({ timeout: 5000 });
        }
      } catch (error) {
        cleanupErrors.push(`Context cleanup error: ${error.message}`);
      }
    }

    // Close all browsers
    for (const browser of this.resources.browsers) {
      try {
        if (browser && browser.isConnected()) {
          await browser.close({ timeout: 5000 });
        }
      } catch (error) {
        cleanupErrors.push(`Browser cleanup error: ${error.message}`);
      }
    }

    // Clear resources
    this.resources.pages = [];
    this.resources.contexts = [];
    this.resources.browsers = [];

    // Log any cleanup errors
    if (cleanupErrors.length > 0) {
      console.warn('Resource cleanup warnings:', cleanupErrors);
    }
  }

  /**
   * Get resource statistics
   * @returns {Object} Resource statistics
   */
  getStats() {
    return {
      pages: this.resources.pages.length,
      contexts: this.resources.contexts.length,
      browsers: this.resources.browsers.length
    };
  }
}

// Global resource manager instance
let globalResourceManager = null;

/**
 * Get or create global resource manager
 * @returns {ResourceManager}
 */
function getResourceManager() {
  if (!globalResourceManager) {
    globalResourceManager = new ResourceManager();
  }
  return globalResourceManager;
}

/**
 * Reset global resource manager (useful for testing)
 */
function resetResourceManager() {
  globalResourceManager = null;
}

module.exports = {
  ResourceManager,
  getResourceManager,
  resetResourceManager
};

