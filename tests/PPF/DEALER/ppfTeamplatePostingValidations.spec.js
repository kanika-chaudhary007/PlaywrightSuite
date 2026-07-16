// Test: DealerPpfTemplatePostingValidations
// PPF Template Posting Validations Test Suite for Dealer

const { test, expect, getTestData } = require('../baseTest');
const configLoader = require('../../../utils/configLoader');
const TestLogger = require('../../../utils/testLogger');
const PPFPageBusinessLogic = require('../../../businessLogic/PPF/ppfPageBussinessLogic');

// Get sheet name based on environment
function getSheetName() {
  const environment = process.env.environment || '';
  const configFileName = process.env.CONFIG_FILE_NAME || configLoader.getConfig('environment') || 'live';
  
  if (environment) {
    if (environment.includes('live')) {
      return 'DealerPpfTemplatePostingValidations';
    } else if (environment.includes('stage')) {
      return 'DealerPpfTemplatePostingValidations';
    } else {
      return 'DealerPpfTemplatePostingValidations';
    }
  } else {
    if (configFileName.includes('live')) {
      return 'DealerPpfTemplatePostingValidations';
    } else if (configFileName.includes('stage')) {
      return 'DealerPpfTemplatePostingValidations';
    } else {
      return 'DealerPpfTemplatePostingValidations';
    }
  }
}

const SHEET_NAME = getSheetName();
const DETAIL_PAGE_DATA_SHEET = 'DealerPpfTemplatePostingValidations';
const cookie = configLoader.getNewCookieVal();
const URL = configLoader.getSystemUrl();

test.describe('Dealer PPF Template Posting Validations Test Suite', () => {
  let testData = [];
  let ppfPageBusinessLogic;
  let testLogger;

  test.beforeAll(async () => {
    // Load test data
    testData = await getTestData(DETAIL_PAGE_DATA_SHEET, SHEET_NAME, '');
    console.log('Sheet Name:', SHEET_NAME);
    console.log('URL:', URL);
    console.log('########### Dealer PPF Template Posting Validations #############');
  });

  test.afterEach(async ({ page, utils }, testInfo) => {
    // Delete user after every test regardless of pass or fail
    try {
      if (!testLogger) {
        testLogger = new TestLogger(testInfo);
      }
      if (!ppfPageBusinessLogic) {
        ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
      }
      
      testLogger.info('Deleting user after test completion');
      await ppfPageBusinessLogic.deleteUser(testLogger);
      testLogger.info('✅ User deletion completed');
    } catch (error) {
      // Log error but don't fail the test
      console.log(`⚠️ User deletion failed (non-critical): ${error.message}`);
      if (testLogger) {
        testLogger.info(`⚠️ User deletion failed (non-critical): ${error.message}`);
      }
    }
  });

  /* PPF Template Posting Validation */
  test('ppfTemplatePostingValidation', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for ppfTemplatePostingValidation
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfTemplatePostingValidation'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF Template Posting Validation (${i + 1}/${allDataMaps.length})`);
      
      try {
        // Clear cookies and reset state before each iteration
        await page.context().clearCookies();
        
        await utils.navigateTo(URL);

        if (cookie && !cookie.includes('not')) {
          await page.context().addCookies([{
            name: '99_ab',
            value: cookie,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfTemplatePostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        // TODO: Replace with actual business logic method for template posting validation
        // await ppfPageBusinessLogic.ppfTemplatePostingValidation(dataMap, testLogger);
        testLogger.info('Template posting validation test - implementation pending');
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfTemplatePostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfTemplatePostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  // Add more test cases as needed
  // Example:
  // test('ppfTemplatePostingValidationSpecificType', async ({ page, utils }, testInfo) => {
  //   // Implementation here
  // });
});

