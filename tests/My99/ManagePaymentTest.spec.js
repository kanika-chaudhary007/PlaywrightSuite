const { test, expect } = require("@playwright/test");
const { ManagePaymentLogic } = require("../../businessLogic/MY99/ManagePaymentLogic.js");
const { runTestForAllUsers } = require('../../utils/testRunner.js');
const { config } = require('../../utils/config.js');

test.describe('Manage Payment Test Suite', () => {
  // This test will run for each user from CSV (Dealer, Owner, Builder)
  runTestForAllUsers(
    test,
    'ManagePaymentTest',
    async (page, user, testInfo) => {
      const managePaymentLogic = new ManagePaymentLogic(page);
      console.log(`🚀 Starting Manage Payment test for ${user.userName}...`);
      await managePaymentLogic.managePaymentIcon();
      console.log(`✅ Manage Payment test completed successfully for ${user.userName}.`);
    },
    { timeout: config.testTimeout } // Timeout from config
  );
});