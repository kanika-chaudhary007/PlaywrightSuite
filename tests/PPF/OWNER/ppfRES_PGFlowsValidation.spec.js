// Test: OwnerPpfFlowValidations
// PPF Flow Validations Test Suite

const { test, expect, getTestData } = require('../baseTest');
const configLoader = require('../../../utils/configLoader');
const TestLogger = require('../../../utils/testLogger');
const PPFPageBusinessLogic = require('../../../businessLogic/PPF/ppfPageBussinessLogic');

const SHEET_NAME = 'RES_PG_FLOWS';
const DETAIL_PAGE_DATA_SHEET = 'OwnerPpfFlowValidations';
const cookie = configLoader.getNewCookieVal();
const URL = configLoader.getSystemUrl();

test.describe('Owner PPF Flow Validations Test Suite', () => {
  let testData = [];
  let ppfPageBusinessLogic;
  let testLogger;

  test.beforeAll(async () => {
    // Load test data
    testData = await getTestData(DETAIL_PAGE_DATA_SHEET, SHEET_NAME, '');
    console.log('Sheet Name:', SHEET_NAME);
    console.log('URL:', URL);
    console.log('########### PPF Flows #############');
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

  /* PPF RES PG Property Posting Validation */
  test('ppfRES_PG_FLAT_APARTMENT_PropPostingValidation', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for ppfRES_PG_FLAT_APARTMENT_PropPostingValidation
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfRES_PG_FLAT_APARTMENT_PropPostingValidation'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF RES PG Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfRES_PG_FLAT_APARTMENT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfRES_PG_FLAT_APARTMENT_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfRES_PG_FLAT_APARTMENT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfRES_PG_FLAT_APARTMENT_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF RES PG Independent House/Villa Property Posting Validation */
  test('ppfRES_PG_INDEPENDENTHOUSE_VILLA_PropPostingValidation', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for ppfRES_PG_INDEPENDENTHOUSE_VILLA_PropPostingValidation
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfRES_PG_INDEPENDENTHOUSE_VILLA_PropPostingValidation'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF RES PG Independent House/Villa Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfRES_PG_INDEPENDENTHOUSE_VILLA_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfRES_PG_FLAT_APARTMENT_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfRES_PG_INDEPENDENTHOUSE_VILLA_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfRES_PG_INDEPENDENTHOUSE_VILLA_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF RES PG Independent/Builder Floor Property Posting Validation */
  test('ppfRES_PG_INDEPENDENT_BUILDERFLOOR_PropPostingValidation', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for ppfRES_PG_INDEPENDENT_BUILDERFLOOR_PropPostingValidation
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfRES_PG_INDEPENDENT_BUILDERFLOOR_PropPostingValidation'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF RES PG Independent/Builder Floor Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfRES_PG_INDEPENDENT_BUILDERFLOOR_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfRES_PG_FLAT_APARTMENT_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfRES_PG_INDEPENDENT_BUILDERFLOOR_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfRES_PG_INDEPENDENT_BUILDERFLOOR_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF RES PG 1RK/Studio Apartment Property Posting Validation */
  test('ppfRES_PG_ONERK_STUDIOAPARTMENT_PropPostingValidation', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for ppfRES_PG_ONERK_STUDIOAPARTMENT_PropPostingValidation
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfRES_PG_ONERK_STUDIOAPARTMENT_PropPostingValidation'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF RES PG 1RK/Studio Apartment Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfRES_PG_ONERK_STUDIOAPARTMENT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfRES_PG_FLAT_APARTMENT_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfRES_PG_ONERK_STUDIOAPARTMENT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfRES_PG_ONERK_STUDIOAPARTMENT_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF RES PG Serviced Apartment Property Posting Validation */
  test('ppfRES_PG_SERVICED_APARTMENT_PropPostingValidation', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for ppfRES_PG_SERVICED_APARTMENT_PropPostingValidation
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfRES_PG_SERVICED_APARTMENT_PropPostingValidation'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF RES PG Serviced Apartment Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfRES_PG_SERVICED_APARTMENT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfRES_PG_FLAT_APARTMENT_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfRES_PG_SERVICED_APARTMENT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfRES_PG_SERVICED_APARTMENT_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });
});

