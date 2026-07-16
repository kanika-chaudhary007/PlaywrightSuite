const { test, expect } = require('@playwright/test');
const { ListingTupleValidationLogic } = require('../../businessLogic/MY99/ListingTupleValidationLogic.js');
const pageWithLogin = require('../../utils/setupHelper.js');
const { config } = require('../../utils/config.js');
const { createErrorHandler } = require('../../utils/errorHandler.js');

test.describe('Listing Tuple Validation Test Suite', () => {
  test('Listing Tuple Validation', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const page = await pageWithLogin(); // 🔐 Use logged-in context
    const logic = new ListingTupleValidationLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      console.log('🚀 Starting Listing Tuple Validation...');
      await logic.listingTupleValidation();
      console.log('✅ Listing Tuple Validation completed successfully.');
    } catch (error) {
      await errorHandler.handleError(error);
      throw error;
    } finally {
      if (page && !page.isClosed()) {
        await page.close();
      }
    }
  });
});
