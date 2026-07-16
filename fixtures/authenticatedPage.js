// fixtures/authenticatedPage.js
// Test fixture for authenticated page with proper isolation

const { test: base } = require('@playwright/test');
const pageWithLogin = require('../utils/setupHelper');
const { getResourceManager } = require('../utils/resourceManager');

 /* Extended test fixture with authenticated page
 * Provides proper test isolation and cleanup
 */
const test = base.extend({
  authenticatedPage: async ({}, use, testInfo) => {
    let page = null;
    let context = null;
    let browser = null;
    const resourceManager = getResourceManager();
    
    try {
      // Create authenticated page
      page = await pageWithLogin();
      
      // Get browser and context for proper cleanup
      if (page) {
        context = page.context();
        browser = context?.browser();
        
        // Register resources for cleanup
        if (page) resourceManager.registerPage(page);
        if (context) resourceManager.registerContext(context);
        if (browser) resourceManager.registerBrowser(browser);
      }
      
      testInfo.annotations.push({
        type: 'authenticated',
        description: 'Page authenticated successfully'
      });
      
      // Use the page in test
      await use(page);
    } catch (error) {
      // Capture error screenshot before cleanup
      if (page && !page.isClosed()) {
        try {
          await page.screenshot({ 
            path: `errors/fixture_error_${testInfo.title?.replace(/\s+/g, '_') || 'unknown'}_${Date.now()}.png`,
            fullPage: true 
          });
        } catch (screenshotErr) {
          console.error('Failed to capture error screenshot:', screenshotErr.message);
        }
      }
      throw error;
    } finally {
      // Ensure cleanup - close in reverse order
      try {
        if (page && !page.isClosed()) {
          await page.close({ timeout: 5000 });
        }
      } catch (closeErr) {
        console.warn('Page cleanup warning:', closeErr.message);
      }
      
      try {
        if (context && !context.browser()) {
          await context.close({ timeout: 5000 });
        }
      } catch (closeErr) {
        console.warn('Context cleanup warning:', closeErr.message);
      }
      
      try {
        if (browser && browser.isConnected()) {
          await browser.close({ timeout: 5000 });
        }
      } catch (closeErr) {
        console.warn('Browser cleanup warning:', closeErr.message);
      }
    }
  },
});

module.exports = { test };

