const { test, expect } = require("@playwright/test");
const { CreditUsageHistoryLogic } = require("../../businessLogic/My99/CreditUsageHistoryLogic.js");
const pageWithLogin = require("../../utils/setupHelper.js");
const { config } = require("../../utils/config.js");
const { createErrorHandler } = require("../../utils/errorHandler.js");

test("CreditUsageHistoryTest", async ({}, testInfo) => {
  testInfo.setTimeout(config.testTimeout); // Timeout from config
  const page = await pageWithLogin();
  const creditusagehistory = new CreditUsageHistoryLogic(page);
  const errorHandler = createErrorHandler(page, testInfo);

  try {
    console.log('🚀 Starting Credit Usage History Test...');
    await creditusagehistory.CreditUsageHistory();
    console.log('✅ Credit Usage History Test completed successfully.');
  } catch (error) {
    await errorHandler.handleError(error);
    throw error;
  } finally {
    if (page && !page.isClosed()) {
      await page.close();
    }
  }
});

 