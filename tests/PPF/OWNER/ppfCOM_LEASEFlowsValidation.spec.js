// Test: OwnerPpfFlowValidations
// PPF Flow Validations Test Suite

const { test, expect, getTestData } = require('../baseTest');
const configLoader = require('../../../utils/configLoader');
const TestLogger = require('../../../utils/testLogger');
const PPFPageBusinessLogic = require('../../../businessLogic/PPF/ppfPageBussinessLogic');

const SHEET_NAME = 'COM_LEASE_FLOWS';
const DETAIL_PAGE_DATA_SHEET = 'OwnerPpfFlowValidations';
const cookie = configLoader.getNewCookieVal();
const cookieValue = configLoader.getCookieValue();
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

  // test.afterEach(async ({ page, utils }, testInfo) => {
  //   // Delete user after every test regardless of pass or fail
  //   try {
  //     if (!testLogger) {
  //       testLogger = new TestLogger(testInfo);
  //     }
  //     if (!ppfPageBusinessLogic) {
  //       ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //     }
      
  //     testLogger.info('Deleting user after test completion');
  //     await ppfPageBusinessLogic.deleteUser(testLogger);
  //     testLogger.info('✅ User deletion completed');
  //   } catch (error) {
  //     // Log error but don't fail the test
  //     console.log(`⚠️ User deletion failed (non-critical): ${error.message}`);
  //     if (testLogger) {
  //       testLogger.info(`⚠️ User deletion failed (non-critical): ${error.message}`);
  //     }
  //   }
  // });

  /* PPF COM LEASE Ready to Move Office Property Posting Validation */
  test('ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Ready to Move Office Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Bare Shell Office Property Posting Validation */
  test('ppfCOM_LEASE_BARESHELLOFFICE_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_BARESHELLOFFICE_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Bare Shell Office Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_BARESHELLOFFICE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_BARESHELLOFFICE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_BARESHELLOFFICE_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Co-working Office Property Posting Validation */
  test('ppfCOM_LEASE_COWORKINGOFFICE_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_COWORKINGOFFICE_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Co-working Office Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_COWORKINGOFFICE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_COWORKINGOFFICE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_COWORKINGOFFICE_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial Shops Malls Property Posting Validation */
  test('ppfCOM_LEASE_SHOPS_MALLS_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_SHOPS_MALLS_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial Shops Malls Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOPS_MALLS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOPS_MALLS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_SHOPS_MALLS_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial Shops Commercial Project Property Posting Validation */
  test('ppfCOM_LEASE_SHOPS_COMMERCIAL_PROJECT_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_SHOPS_COMMERCIAL_PROJECT_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial Shops Commercial Project Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOPS_COMMERCIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOPS_COMMERCIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_SHOPS_COMMERCIAL_PROJECT_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial Shops Residential Project Property Posting Validation */
  test('ppfCOM_LEASE_SHOPS_RESIDENTIAL_PROJECT_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_SHOPS_RESIDENTIAL_PROJECT_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial Shops Residential Project Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOPS_RESIDENTIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOPS_RESIDENTIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_SHOPS_RESIDENTIAL_PROJECT_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial Shops Retail Complex Property Posting Validation */
  test('ppfCOM_LEASE_SHOPS_REATIL_COMPLEX_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_SHOPS_REATIL_COMPLEX_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial Shops Retail Complex Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOPS_REATIL_COMPLEX_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOPS_REATIL_COMPLEX_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_SHOPS_REATIL_COMPLEX_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial Shops Market Highstreets Property Posting Validation */
  test('ppfCOM_LEASE_SHOPS_MARKET_HIGHSTREETS_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_SHOPS_MARKET_HIGHSTREETS_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial Shops Market Highstreets Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOPS_MARKET_HIGHSTREETS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOPS_MARKET_HIGHSTREETS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_SHOPS_MARKET_HIGHSTREETS_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial Shops Others Property Posting Validation */
  test('ppfCOM_LEASE_SHOPS_OTHERS_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_SHOPS_OTHERS_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial Shops Others Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOPS_OTHERS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOPS_OTHERS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_SHOPS_OTHERS_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial Showrooms Malls Property Posting Validation */
  test('ppfCOM_LEASE_SHOWROOMS_MALLS_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_SHOWROOMS_MALLS_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial Showrooms Malls Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOWROOMS_MALLS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOWROOMS_MALLS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_SHOWROOMS_MALLS_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial Showrooms Commercial Project Property Posting Validation */
  test('ppfCOM_LEASE_SHOWROOMS_COMMERCIAL_PROJECT_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_SHOWROOMS_COMMERCIAL_PROJECT_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial Showrooms Commercial Project Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOWROOMS_COMMERCIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOWROOMS_COMMERCIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_SHOWROOMS_COMMERCIAL_PROJECT_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial Showrooms Residential Project Property Posting Validation */
  test('ppfCOM_LEASE_SHOWROOMS_RESIDENTIAL_PROJECT_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_SHOWROOMS_RESIDENTIAL_PROJECT_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial Showrooms Residential Project Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOWROOMS_RESIDENTIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOWROOMS_RESIDENTIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_SHOWROOMS_RESIDENTIAL_PROJECT_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial Showrooms Retail Complex Property Posting Validation */
  test('ppfCOM_LEASE_SHOWROOMS_REATIL_COMPLEX_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_SHOWROOMS_REATIL_COMPLEX_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial Showrooms Retail Complex Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOWROOMS_REATIL_COMPLEX_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOWROOMS_REATIL_COMPLEX_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_SHOWROOMS_REATIL_COMPLEX_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial Showrooms Market Highstreets Property Posting Validation */
  test('ppfCOM_LEASE_SHOWROOMS_MARKET_HIGHSTREETS_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_SHOWROOMS_MARKET_HIGHSTREETS_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial Showrooms Market Highstreets Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOWROOMS_MARKET_HIGHSTREETS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOWROOMS_MARKET_HIGHSTREETS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_SHOWROOMS_MARKET_HIGHSTREETS_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial Showrooms Others Property Posting Validation */
  test('ppfCOM_LEASE_SHOWROOMS_OTHERS_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_SHOWROOMS_OTHERS_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial Showrooms Others Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOWROOMS_OTHERS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_SHOWROOMS_OTHERS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_SHOWROOMS_OTHERS_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Commercial/Industrial Land Property Posting Validation */
  test('ppfCOM_LEASE_COMM_INDSTLAND_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_COMM_INDSTLAND_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Commercial/Industrial Land Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_COMM_INDSTLAND_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_COMM_INDSTLAND_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_COMM_INDSTLAND_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Agricultural/Farmland Property Posting Validation */
  test('ppfCOM_LEASE_AGRI_FARMLAND_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_AGRI_FARMLAND_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Agricultural/Farmland Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_AGRI_FARMLAND_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_AGRI_FARMLAND_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_AGRI_FARMLAND_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Industrial Land/Plots Property Posting Validation */
  test('ppfCOM_LEASE_INDSTLAND_PLOTS_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_INDSTLAND_PLOTS_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Industrial Land/Plots Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_INDSTLAND_PLOTS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_INDSTLAND_PLOTS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_INDSTLAND_PLOTS_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Warehouse Property Posting Validation */
  test('ppfCOM_LEASE_WAREHOUSE_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_WAREHOUSE_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Warehouse Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_WAREHOUSE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_WAREHOUSE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_WAREHOUSE_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Cold Storage Property Posting Validation */
  test('ppfCOM_LEASE_COLDSTORAGE_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_COLDSTORAGE_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Cold Storage Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_COLDSTORAGE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_COLDSTORAGE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_COLDSTORAGE_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Factory Property Posting Validation */
  test('ppfCOM_LEASE_FACTORY_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_FACTORY_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Factory Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_FACTORY_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_FACTORY_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_FACTORY_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Manufacturing Property Posting Validation */
  test('ppfCOM_LEASE_MANUFACTURING_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_MANUFACTURING_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Manufacturing Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_MANUFACTURING_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_MANUFACTURING_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_MANUFACTURING_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Hotel/Resorts Property Posting Validation */
  test('ppfCOM_LEASE_HOTAL_RESORTS_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_HOTAL_RESORTS_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Hotel/Resorts Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_HOTAL_RESORTS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_HOTAL_RESORTS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_HOTAL_RESORTS_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Guesthouse/Banquet Hall Property Posting Validation */
  test('ppfCOM_LEASE_GUESTHOUSE_BANQUETHALL_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_GUESTHOUSE_BANQUETHALL_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Guesthouse/Banquet Hall Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_GUESTHOUSE_BANQUETHALL_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READY_TOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_GUESTHOUSE_BANQUETHALL_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_GUESTHOUSE_BANQUETHALL_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* PPF COM LEASE Other Property Posting Validation */
  test('ppfCOM_LEASE_OTHER_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_LEASE_OTHER_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM LEASE Other Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        if (cookieValue && !cookieValue.includes('not')) {
          await page.context().addCookies([{
            name: 'xAB',
            value: cookieValue,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_LEASE_OTHER_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_LEASE_READYTOMOVEOFFICE_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_LEASE_OTHER_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_LEASE_OTHER_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });
});

