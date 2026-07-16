// Test: OwnerPpfFlowValidations
// PPF Flow Validations Test Suite

const { test, expect, getTestData } = require('../baseTest');
const configLoader = require('../../../utils/configLoader');
const TestLogger = require('../../../utils/testLogger');
const PPFPageBusinessLogic = require('../../../businessLogic/PPF/ppfPageBussinessLogic');

const SHEET_NAME = 'COM_SELL_FLOWS';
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

    // /* PPF COM SELL Ready to Move Office Property Posting Validation */
    // test('ppfCOM_SELL_READYTOMOVEOFFICE_PropPostingValidation', async ({ page, utils }, testInfo) => {
    //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_READYTOMOVEOFFICE_PropPostingValidation'));
    //   if (!allDataMaps || allDataMaps.length === 0) {
    //     test.skip();
    //     return;
    //   }
    //   const testLogger = new TestLogger(testInfo);
    //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    //   for (let i = 0; i < allDataMaps.length; i++) {
    //     const dataMap = allDataMaps[i];
    //     testLogger.info(`[Desktop] PPF COM SELL Ready to Move Office Property Posting Validation (${i + 1}/${allDataMaps.length})`);
    //     try {
    //       await page.context().clearCookies();
    //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_READYTOMOVEOFFICE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
    //       await ppfPageBusinessLogic.ppfCOM_SELL_OFFICE_PropPostingValidation(dataMap, testLogger);
    //     } catch (exception) {
    //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_READYTOMOVEOFFICE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
    //       console.log(`ppfCOM_SELL_READYTOMOVEOFFICE_PropPostingValidation -> An error is occurring due to ${exception}`);
    //       throw exception;
    //     }
    //   }
    // });

  // /* PPF COM SELL Bare Shell Office Property Posting Validation */
  // test('ppfCOM_SELL_BARESHELLOFFICE_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_BARESHELLOFFICE_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Bare Shell Office Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_BARESHELLOFFICE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_OFFICE_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_BARESHELLOFFICE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_BARESHELLOFFICE_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Co-working Office Property Posting Validation */
  // test('ppfCOM_SELL_COWORKINGOFFICE_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COWORKINGOFFICE_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Co-working Office Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COWORKINGOFFICE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_OFFICE_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COWORKINGOFFICE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COWORKINGOFFICE_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Commercial Shops Malls Property Posting Validation */
  // test('ppfCOM_SELL_COMMERCIAL_SHOPS_MALLS_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMMERCIAL_SHOPS_MALLS_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Commercial Shops Malls Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOPS_MALLS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOPS_MALLS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COMMERCIAL_SHOPS_MALLS_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Commercial Shops Commercial Project Property Posting Validation */
  // test('ppfCOM_SELL_COMMERCIAL_SHOPS_COMMERCIAL_PROJECT_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMMERCIAL_SHOPS_COMMERCIAL_PROJECT_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Commercial Shops Commercial Project Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOPS_COMMERCIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOPS_COMMERCIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COMMERCIAL_SHOPS_COMMERCIAL_PROJECT_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Commercial Shops Residential Project Property Posting Validation */
  // test('ppfCOM_SELL_COMMERCIAL_SHOPS_RESIDENTIAL_PROJECT_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMMERCIAL_SHOPS_RESIDENTIAL_PROJECT_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Commercial Shops Residential Project Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
  //       await page.context().addCookies([{
  //         name: 'xAB',
  //         value: cookieValue,
  //         domain: new globalThis.URL(URL).hostname,
  //         path: '/'
  //       }]);
  //       await page.reload();
  //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOPS_RESIDENTIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOPS_RESIDENTIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COMMERCIAL_SHOPS_RESIDENTIAL_PROJECT_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Commercial Shops Retail Complex Property Posting Validation */
  // test('ppfCOM_SELL_COMMERCIAL_SHOPS_REATIL_COMPLEX_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMMERCIAL_SHOPS_REATIL_COMPLEX_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Commercial Shops Retail Complex Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOPS_REATIL_COMPLEX_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOPS_REATIL_COMPLEX_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COMMERCIAL_SHOPS_REATIL_COMPLEX_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Commercial Shops Market Highstreets Property Posting Validation */
  // test('ppfCOM_SELL_COMMERCIAL_SHOPS_MARKET_HIGHSTREETS_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMMERCIAL_SHOPS_MARKET_HIGHSTREETS_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Commercial Shops Market Highstreets Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOPS_MARKET_HIGHSTREETS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOPS_MARKET_HIGHSTREETS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COMMERCIAL_SHOPS_MARKET_HIGHSTREETS_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Commercial Shops Others Property Posting Validation */
  // test('ppfCOM_SELL_COMMERCIAL_SHOPS_OTHERS_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMMERCIAL_SHOPS_OTHERS_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Commercial Shops Others Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOPS_OTHERS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOPS_OTHERS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COMMERCIAL_SHOPS_OTHERS_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Commercial Showrooms Malls Property Posting Validation */
  // test('ppfCOM_SELL_COMMERCIAL_SHOWROOMS_MALLS_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMMERCIAL_SHOWROOMS_MALLS_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Commercial Showrooms Malls Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOWROOMS_MALLS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOWROOMS_MALLS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COMMERCIAL_SHOWROOMS_MALLS_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Commercial Showrooms Commercial Project Property Posting Validation */
  // test('ppfCOM_SELL_COMMERCIAL_SHOWROOMS_COMMERCIAL_PROJECT_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMMERCIAL_SHOWROOMS_COMMERCIAL_PROJECT_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Commercial Showrooms Commercial Project Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOWROOMS_COMMERCIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOWROOMS_COMMERCIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COMMERCIAL_SHOWROOMS_COMMERCIAL_PROJECT_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Commercial Showrooms Residential Project Property Posting Validation */
  // test('ppfCOM_SELL_COMMERCIAL_SHOWROOMS_RESIDENTIAL_PROJECT_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMMERCIAL_SHOWROOMS_RESIDENTIAL_PROJECT_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Commercial Showrooms Residential Project Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOWROOMS_RESIDENTIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOWROOMS_RESIDENTIAL_PROJECT_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COMMERCIAL_SHOWROOMS_RESIDENTIAL_PROJECT_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Commercial Showrooms Retail Complex Property Posting Validation */
  // test('ppfCOM_SELL_COMMERCIAL_SHOWROOMS_REATIL_COMPLEX_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMMERCIAL_SHOWROOMS_REATIL_COMPLEX_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Commercial Showrooms Retail Complex Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOWROOMS_REATIL_COMPLEX_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOWROOMS_REATIL_COMPLEX_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COMMERCIAL_SHOWROOMS_REATIL_COMPLEX_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Commercial Showrooms Market Highstreets Property Posting Validation */
  // test('ppfCOM_SELL_COMMERCIAL_SHOWROOMS_MARKET_HIGHSTREETS_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMMERCIAL_SHOWROOMS_MARKET_HIGHSTREETS_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Commercial Showrooms Market Highstreets Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOWROOMS_MARKET_HIGHSTREETS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOWROOMS_MARKET_HIGHSTREETS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COMMERCIAL_SHOWROOMS_MARKET_HIGHSTREETS_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Commercial Showrooms Others Property Posting Validation */
  // test('ppfCOM_SELL_COMMERCIAL_SHOWROOMS_OTHERS_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMMERCIAL_SHOWROOMS_OTHERS_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Commercial Showrooms Others Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOWROOMS_OTHERS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_RETAIL_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMMERCIAL_SHOWROOMS_OTHERS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COMMERCIAL_SHOWROOMS_OTHERS_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  /* PPF COM SELL Commercial/Industrial Land Property Posting Validation */
  /*test('ppfCOM_SELL_COMM_INDSTLAND_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COMM_INDSTLAND_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM SELL Commercial/Industrial Land Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        await page.context().addCookies([{
          name: 'xAB',
          value: cookieValue,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
        await page.reload();
        await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMM_INDSTLAND_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_SELL_PLOT_LAND_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COMM_INDSTLAND_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_SELL_COMM_INDSTLAND_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });*/

  /* PPF COM SELL Agricultural/Farmland Property Posting Validation */
  /*test('ppfCOM_SELL_AGRI_FARMLAND_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_AGRI_FARMLAND_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM SELL Agricultural/Farmland Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        await page.context().addCookies([{
          name: 'xAB',
          value: cookieValue,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
        await page.reload();
        await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_AGRI_FARMLAND_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_SELL_PLOT_LAND_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_AGRI_FARMLAND_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_SELL_AGRI_FARMLAND_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });*/

  /* PPF COM SELL Industrial Land/Plots Property Posting Validation */
  /*test('ppfCOM_SELL_INDSTLAND_PLOTS_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_INDSTLAND_PLOTS_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM SELL Industrial Land/Plots Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
        await page.context().addCookies([{
          name: 'xAB',
          value: cookieValue,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
        await page.reload();
        await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_INDSTLAND_PLOTS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_SELL_PLOT_LAND_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_INDSTLAND_PLOTS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_SELL_INDSTLAND_PLOTS_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });*/

  // /* PPF COM SELL Warehouse Property Posting Validation */
  // test('ppfCOM_SELL_WAREHOUSE_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_WAREHOUSE_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Warehouse Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_WAREHOUSE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_STORAGE_INDUSTRY_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_WAREHOUSE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_WAREHOUSE_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Cold Storage Property Posting Validation */
  // test('ppfCOM_SELL_COLDSTORAGE_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_COLDSTORAGE_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Cold Storage Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_COLDSTORAGE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_STORAGE_INDUSTRY_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_COLDSTORAGE_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_COLDSTORAGE_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Factory Property Posting Validation */
  // test('ppfCOM_SELL_FACTORY_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_FACTORY_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Factory Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_FACTORY_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_STORAGE_INDUSTRY_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_FACTORY_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_FACTORY_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Manufacturing Property Posting Validation */
  // test('ppfCOM_SELL_MANUFACTURING_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_MANUFACTURING_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Manufacturing Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_MANUFACTURING_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_STORAGE_INDUSTRY_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_MANUFACTURING_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_MANUFACTURING_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Hotel/Resorts Property Posting Validation */
  // test('ppfCOM_SELL_HOTAL_RESORTS_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_HOTAL_RESORTS_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Hotel/Resorts Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
      //       await page.context().addCookies([{
      //         name: 'xAB',
      //         value: cookieValue,
      //         domain: new globalThis.URL(URL).hostname,
      //         path: '/'
      //       }]);
      //       await page.reload();
      //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_HOTAL_RESORTS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_HOSPITALITY_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_HOTAL_RESORTS_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_HOTAL_RESORTS_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  // /* PPF COM SELL Guesthouse/Banquet Hall Property Posting Validation */
  // test('ppfCOM_SELL_GUESTHOUSE_BANQUETHALL_PropPostingValidation', async ({ page, utils }, testInfo) => {
  //   const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_GUESTHOUSE_BANQUETHALL_PropPostingValidation'));
  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }
  //   const testLogger = new TestLogger(testInfo);
  //   const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     testLogger.info(`[Desktop] PPF COM SELL Guesthouse/Banquet Hall Property Posting Validation (${i + 1}/${allDataMaps.length})`);
  //     try {
  //       await page.context().clearCookies();
  //       await utils.navigateTo(URL);
  //       await page.context().addCookies([{
  //         name: 'xAB',
  //         value: cookieValue,
  //         domain: new globalThis.URL(URL).hostname,
  //         path: '/'
  //       }]);
  //       await page.reload();
  //       await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  //       console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_GUESTHOUSE_BANQUETHALL_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
  //       await ppfPageBusinessLogic.ppfCOM_SELL_HOSPITALITY_PropPostingValidation(dataMap, testLogger);
  //     } catch (exception) {
  //       testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_GUESTHOUSE_BANQUETHALL_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
  //       console.log(`ppfCOM_SELL_GUESTHOUSE_BANQUETHALL_PropPostingValidation -> An error is occurring due to ${exception}`);
  //       throw exception;
  //     }
  //   }
  // });

  /* PPF COM SELL Other Property Posting Validation */
  test('ppfCOM_SELL_OTHER_PropPostingValidation', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE && d.TEST_CASE.includes('ppfCOM_SELL_OTHER_PropPostingValidation'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }
    const testLogger = new TestLogger(testInfo);
    const ppfPageBusinessLogic = new PPFPageBusinessLogic(page, utils);
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] PPF COM SELL Other Property Posting Validation (${i + 1}/${allDataMaps.length})`);
      try {
        await page.context().clearCookies();
        await utils.navigateTo(URL);
            await page.context().addCookies([{
              name: 'xAB',
              value: cookieValue,
              domain: new globalThis.URL(URL).hostname,
              path: '/'
            }]);
            await page.reload();
            await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE || 'ppfCOM_SELL_OTHER_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) ###########################`);
        await ppfPageBusinessLogic.ppfCOM_SELL_HOSPITALITY_PropPostingValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE || 'ppfCOM_SELL_OTHER_PropPostingValidation'} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`ppfCOM_SELL_OTHER_PropPostingValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });
});

