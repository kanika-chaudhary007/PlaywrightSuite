const { test, expect } = require('@playwright/test');
const { AllResponsesLogic } = require('../../businessLogic/MY99/AllResponsesLogic.js');
const pageWithLogin = require('../../utils/setupHelper.js');
const { config } = require('../../utils/config.js');
const { createErrorHandler } = require('../../utils/errorHandler.js');
const { WaitUtils } = require('../../utils/waitUtils.js');

test.describe('All Responses Test Suite', () => {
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

  test('Validate All Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate All Responses...');
      await logic.allResponsePage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnAllProductsResponsePage();
        console.log('✅ All Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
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

  test('Validate All Listings Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate All Listings Responses...');
      await logic.allListingsResponsePage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnAllListingsResponsePage();
        console.log('✅ All Listings Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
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

  /*
  test('Validate Plain Listings Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate Plain Listings Responses...');
      await logic.allPlainListingsResponsePage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnPlainListingsResponsePage();
        console.log('✅ Plain Listings Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
    } catch (error) {
      console.error('❌ Test failed:', error.message);
      try {
        if (!page.isClosed()) {
          await page.screenshot({ path: `errors/PlainListingsResponsesTest_${Date.now()}.png`, fullPage: true });
        }
      } catch (screenshotErr) {
        console.error('Could not take screenshot: ' + screenshotErr.message);
      }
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
  */


  test('Validate Premium Listings Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate Premium Listings Responses...');
      await logic.allPremiumListingsResponsePage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnPremiumListingsResponsePage();
        console.log('✅ Premium Listings Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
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

  test('Validate Infinity Listings Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate Infinity Listings Responses...');
      await logic.allInfinityListingsResponsePage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnInfinityListingsResponsePage();
        console.log('✅ Infinity Listings Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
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

  test('Validate AI Listings Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate AI Listings Responses...');
      await logic.allAiListingsResponsePage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnAiListingsResponsePage();
        console.log('✅ AI Listings Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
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



  // The following tests are responsible for validating various types of responses pages in the application.
  // Each test follows the same logic:
  //  - Set a specific timeout for the test.
  //  - Create a new instance of the AllResponsesLogic business logic object with Playwright's `page`.
  //  - Ensure the page is not closed, or fail early.
  //  - Log the start of the test for clarity in reporting.
  //  - Navigate to the relevant responses page via the correct method.
  //  - Verify if there are any responses present.
  //    - If responses exist: verify the total count and required page elements.
  //    - If not: log a message indicating that verification is skipped for an empty page.
  //  - In case of any errors during the above steps:
  //    - Log the error.
  //    - Attempt to capture a screenshot for debugging and log screenshot errors if any.
  //    - Rethrow the original test error.
  //  - At the end (finally block):
  //    - Try closing the page unless already closed, logging accordingly.

  // Validate responses for "All Product Responses" page
  /*
  test('Validate All Product Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate All Product Responses...');
      await logic.allProductsResponsePage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnAllProductsResponsePage();
        console.log('✅ All Product Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
    } catch (error) {
      console.error('❌ Test failed:', error.message);
      try {
        if (!page.isClosed()) {
          await page.screenshot({ path: `errors/AllProductResponsesTest_${Date.now()}.png`, fullPage: true });
        }
      } catch (screenshotErr) {
        console.error('Could not take screenshot: ' + screenshotErr.message);
      }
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
  */

  // Validate responses for "Super Campaign Responses" page
  /*
  test('Validate Super Campaign Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate Super Campaign Responses...');
      await logic.superCampaignPage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnSuperCampaignResponsePage();
        console.log('✅ Super Campaign Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
    } catch (error) {
      console.error('❌ Test failed:', error.message);
      try {
        if (!page.isClosed()) {
          await page.screenshot({ path: `errors/SuperCampaignResponsesTest_${Date.now()}.png`, fullPage: true });
        }
      } catch (screenshotErr) {
        console.error('Could not take screenshot: ' + screenshotErr.message);
      }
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
  */

  // Validate responses for "BBC Responses" page
  /*
  test('Validate BBC Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate BBC Responses...');
      await logic.bbcPage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnBBCResponsePage();
        console.log('✅ BBC Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
    } catch (error) {
      console.error('❌ Test failed:', error.message);
      try {
        if (!page.isClosed()) {
          await page.screenshot({ path: `errors/BBCResponsesTest_${Date.now()}.png`, fullPage: true });
        }
      } catch (screenshotErr) {
        console.error('Could not take screenshot: ' + screenshotErr.message);
      }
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
  */

  // Validate responses for "SAB Responses" page
  /*
  test('Validate SAB Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate SAB Responses...');
      await logic.sabPage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnSABResponsePage();
        console.log('✅ SAB Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
    } catch (error) {
      console.error('❌ Test failed:', error.message);
      try {
        if (!page.isClosed()) {
          await page.screenshot({ path: `errors/SABResponsesTest_${Date.now()}.png`, fullPage: true });
        }
      } catch (screenshotErr) {
        console.error('Could not take screenshot: ' + screenshotErr.message);
      }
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
  */

  // Validate responses for "NPFPPG Responses" page
  /*
  test('Validate NPFPPG Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate NPFPPG Responses...');
      await logic.fppgnpPage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnNPFPPGResponsePage();
        console.log('✅ NPFPPG Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
    } catch (error) {
      console.error('❌ Test failed:', error.message);
      try {
        if (!page.isClosed()) {
          await page.screenshot({ path: `errors/NPFPPGResponsesTest_${Date.now()}.png`, fullPage: true });
        }
      } catch (screenshotErr) {
        console.error('Could not take screenshot: ' + screenshotErr.message);
      }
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
  */

  // Validate responses for "Emailers Responses" page
  /*
  test('Validate Emailers Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate Emailers Responses...');
      await logic.emailersPage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnEmailersResponsePage();
        console.log('✅ Emailers Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
    } catch (error) {
      console.error('❌ Test failed:', error.message);
      try {
        if (!page.isClosed()) {
          await page.screenshot({ path: `errors/EmailersResponsesTest_${Date.now()}.png`, fullPage: true });
        }
      } catch (screenshotErr) {
        console.error('Could not take screenshot: ' + screenshotErr.message);
      }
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
  */

  // Validate responses for "OmniAds Responses" page
  /*
  test('Validate OmniAds Responses', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate OmniAds Responses...');
      await logic.omniAdsPage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyResponsesCount();
        await logic.verifyElementsOnOmniAdsResponsePage();
        console.log('✅ OmniAds Responses validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
    } catch (error) {
      console.error('❌ Test failed:', error.message);
      try {
        if (!page.isClosed()) {
          await page.screenshot({ path: `errors/OmniAdsResponsesTest_${Date.now()}.png`, fullPage: true });
        }
      } catch (screenshotErr) {
        console.error('Could not take screenshot: ' + screenshotErr.message);
      }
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
  */


  test('Validate View Behaviour Popup', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate View Behaviour Popup...');
      await logic.allResponsePage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyViewBehaviourPopup();
        console.log('✅ View Behaviour Popup validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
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

  test('Validate Download Responses Flow', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate Download Responses Flow...');
      await logic.allResponsePage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyDownloadScenario();
        console.log('✅ Download Responses Flow validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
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

  test('Validate Update Status Flow', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate Update Status Flow...');
      await logic.allResponsePage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyUpdateStatusFlow();
        console.log('✅ Update Status Flow validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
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

  test('Validate Email Reply Flow', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate Email Reply Flow...');
      await logic.allResponsePage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyEmailReply();
        console.log('✅ Email Reply Flow validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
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

  test('Validate Reported As Broker Flow', async ({}, testInfo) => {
    testInfo.setTimeout(config.testTimeout); // Timeout from config

    const logic = new AllResponsesLogic(page);
    const errorHandler = createErrorHandler(page, testInfo);

    try {
      if (page.isClosed()) {
        throw new Error('Page was closed before test execution');
      }

      console.log('🚀 Starting Validate Reported As Broker Flow...');
      await logic.allResponsePage();

      const responsePresent = await logic.verifyResponsePresent();
      if (responsePresent) {
        await logic.verifyReportAsBrokerPopup();
        console.log('✅ Reported As Broker Flow validated successfully.');
      } else {
        console.log('⚠️ No responses present on page, skipping verification');
      }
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

