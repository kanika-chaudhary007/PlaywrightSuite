const { test, expect } = require('@playwright/test');
const { SubscriptionStatusLogic } = require('../../businessLogic/My99/SubscriptionStatusLogic.js'); // Fixed case in path
const pageWithLogin = require('../../utils/setupHelper.js');
const { config } = require('../../utils/config.js');
const { createErrorHandler } = require('../../utils/errorHandler.js');
const { WaitUtils } = require('../../utils/waitUtils.js');

test.describe('Subscription Status Test Suite', () => {
  let page;

  test.beforeEach(async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config
    try {
      page = await pageWithLogin();
      // Wait for page to stabilize after login (from config)
      if (page && !page.isClosed()) {
        const waitUtils = new WaitUtils(page);
        await waitUtils.waitForPageStable();
      }
    } catch (error) {
      console.error('Error in beforeEach login: ' + error.message);
      throw error;
    }
  });

  test('Validate Subscription Status Page', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new SubscriptionStatusLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      // Check if page is still open
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Subscription Status Flow...');
      await logic.subscriptionStatus();
      console.log('✅ Subscription Status Flow completed successfully.');
    } catch (error) {
      await errorHandler.handleError(error);
      throw error;
    } finally {
      try {
        if (!page.isClosed()) {
          await page.close();
        }
      } catch (closeErr) {
        console.log('Page was already closed');
      }
    }
  });

  test('Validate Subscription Transaction Data', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new SubscriptionStatusLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      // Check if page is still open
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Subscription Status Flow...');
      await logic.subscriptionStatus();
      
      // Check if page is still open before getting transaction data
      if (page.isClosed()) {
        console.log('Page was closed after subscriptionStatus, cannot get transaction data');
        return;
      }

      console.log('🚀 Getting Transaction Data...');
      await logic.transactionData();
      console.log('✅ Subscription Transaction Data retrieved successfully.');
    } catch (error) {
      await errorHandler.handleError(error);
      throw error;
    } finally {
      try {
        if (!page.isClosed()) {
          await page.close();
        }
      } catch (closeErr) {
        console.log('Page was already closed');
      }
    }
  });
});

