const { test, expect } = require('@playwright/test');
const ManageListingActionLogic = require('../../businessLogic/My99/ManageListingActionLogic.js');
const pageWithLogin = require('../../utils/setupHelper.js');
const { config } = require('../../utils/config.js');
const { createErrorHandler } = require('../../utils/errorHandler.js');
const { WaitUtils } = require('../../utils/waitUtils.js');

test.describe('Manage Listing Action Test Suite', () => {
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

  test('Manage Listing Preview Actions Flow', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new ManageListingActionLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      // Check if page is still open
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }
      
      console.log('🚀 Starting Manage Listing Preview Action Flow...');
      await logic.ViewListingAction(testInfo);
      //await logic.EditListing();
       
      console.log('✅ Manage Listing Action Flow completed successfully.');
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

  test('Manage Listing Delete Actions Flow', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new ManageListingActionLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }
      
      console.log('🚀 Starting Manage Listing Delete Action Flow...');
      await logic.DeleteListing(testInfo);
      //await logic.EditListing();
       
      console.log('✅ Manage Listing Delete Flow completed successfully.');
    } catch (error) {
      await errorHandler.handleError(error);
      throw error;
    } finally {
      await page.close();
    }
  });

  test('Manage Listing Extend Actions Flow', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new ManageListingActionLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }
      
      console.log('🚀 Starting Manage Listing Extend Action Flow...');
      await logic.ExtendListing(testInfo);
      //await logic.EditListing();
       
      console.log('✅ Manage Listing Extend Flow completed successfully.');
    } catch (error) {
      await errorHandler.handleError(error);
      throw error;
    } finally {
      await page.close();
    }
  });

  
  test('Manage Listing Boost Actions Flow', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new ManageListingActionLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      // Check if page is still open
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }
      
      console.log('🚀 Starting Manage Listing Boost Action Flow...');
      await logic.BoostListing(testInfo);
      //await logic.EditListing();
       
      console.log('✅ Manage Listing Boost Flow completed successfully.');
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


       
       
      
