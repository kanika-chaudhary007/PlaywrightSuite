const { test, expect } = require('@playwright/test');
const { ModifyProfileLogic } = require('../../businessLogic/My99/ModifyProfileLogic.js');
const pageWithLogin = require('../../utils/setupHelper.js');
const { config } = require('../../utils/config.js');
const { createErrorHandler } = require('../../utils/errorHandler.js');

test.describe('Modify Profile Test Suite', () => {
  test('Validate Modify Profile Page', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const page = await pageWithLogin(); // 🔐 Authenticated session
    const logic = new ModifyProfileLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      console.log('🚀 Starting Modify Profile Flow...');
      await logic.validateModifyProfilePage();
      console.log('✅ Modify Profile Flow completed successfully.');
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
