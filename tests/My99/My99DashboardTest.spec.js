const { test, expect } = require('@playwright/test');
const { My99DashboardLogic } = require('../../businessLogic/My99/My99DashboardLogic.js');
const pageWithLogin = require('../../utils/setupHelper.js');
const { config } = require('../../utils/config.js');

test.describe('My99 Dashboard Test Suite', () => {
  test('Validate My99 Dashboard', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // ⏱️ Timeout from config

    const page = await pageWithLogin(); // 🔐 Authenticated context
    const logic = new My99DashboardLogic(page);

    try {
      console.log('🚀 Starting My99 Dashboard flow...');
      await logic.goToMy99Dashboard();
      console.log('✅ My99 Dashboard flow completed successfully.');
    } catch (error) {
      console.error('❌ Test failed:', error.message);
      await page.screenshot({ path: `errors/My99DashboardTest_${Date.now()}.png`, fullPage: true });
      throw error;
    } finally {
      await page.close();
    }
  });
});
