const { test, expect } = require('@playwright/test');
const { AllProductsLogic, ProjectTupleValidationLogic } = require('../../businessLogic/My99/AllProductsLogic.js');
const pageWithLogin = require('../../utils/setupHelper.js');
const { config } = require('../../utils/config.js');
const { createErrorHandler } = require('../../utils/errorHandler.js');
const { WaitUtils } = require('../../utils/waitUtils.js');

test.describe('All Products Test Suite', () => {
  let page;

test.beforeEach(async ({}, testInfo) => {
  testInfo.setTimeout(config.testTimeout); // Timeout from config
  page = await pageWithLogin();
  });
  
  test('All Products Flow', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config
     // Use the logged-in page from beforeEach
     const logic = new AllProductsLogic(page);

    const errorHandler = createErrorHandler(page, testInfo);
    try {
      console.log('🚀 Starting All Products Flow...');
      await logic.activationStatus(testInfo); // 🧠 Business logic call with report logging
      console.log('✅ All Products Flow completed successfully.');
    } catch (error) {
      await errorHandler.handleError(error);
      throw error; // Rethrow to mark test as failed
    } finally {
      if (page && !page.isClosed()) {
        await page.close(); // 🧹 Ensure browser is closed
      }
    }
  });

  test('All Products project tuple validation Flow', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config
     // Use the logged-in page from beforeEach
     const logic = new ProjectTupleValidationLogic(page);

    const errorHandler = createErrorHandler(page, testInfo);
    try {
      console.log('🚀 Starting All Products project tuple validation Flow...');
      await logic.activationStatus(testInfo); // 🧠 Business logic call with report logging
      console.log('✅ All Products project tuple validation Flow completed successfully.');
    } catch (error) {
      await errorHandler.handleError(error);
      throw error; // Rethrow to mark test as failed
    } finally {
      if (page && !page.isClosed()) {
        await page.close(); // 🧹 Ensure browser is closed
      }
    }
  });



});
