// Test: BOSOwnerMsite
// Converted from: src/test/java/com/bos/BOSOwnerMsite.java

const { test, expect, getTestData } = require('./baseTest');
const configLoader = require('../../utils/configLoader');
const TestLogger = require('../../utils/testLogger');
const { findTestData } = require('../testHelper');
const { setupCookie } = require('./baseTest');
const OwnerBOSBL = require('../../businessLogic/BOS/OwnerBOSBL');

// Get sheet name based on environment
function getSheetName() {
  const environment = process.env.environment || '';
  const configFileName = process.env.CONFIG_FILE_NAME || configLoader.getConfig('environment') || 'live';
  
  if (environment) {
    if (environment.includes('live')) {
      return 'BOSMsiteLive';
    } else if (environment.includes('stage')) {
      return 'BOSMsiteLive';
    } else {
      return 'BOSMsiteSanity';
    }
  } else {
    if (configFileName.includes('live')) {
      return 'BOSMsiteLive';
    } else if (configFileName.includes('stage')) {
      return 'BOSMsiteLive';
    } else {
      return 'BOSMsiteSanity';
    }
  }
}

const SHEET_NAME = getSheetName();
const DETAIL_PAGE_DATA_SHEET = 'BOSDesktopNewRevamp';
let cookie = configLoader.getNewCookieVal();
const BASE_URL = configLoader.getSystemUrl();

test.describe('BOS Msite Owner Revamp Flows', () => {
  let testData = [];

  test.beforeAll(async () => {
    // Load test data
    testData = await getTestData(DETAIL_PAGE_DATA_SHEET, SHEET_NAME, '');
    console.log('Sheet Name:', SHEET_NAME);
    console.log('########### url is this #############', BASE_URL);
    console.log('########### BOS Flows #############');
  });

  // 10. Registering user via BOS on Msite
  test('registerUser', async ({ page, utils }, testInfo) => {
    const dataMap = findTestData(testData, 'registerUser');
    if (!dataMap) {
      test.skip();
      return;
    }

    const user = (dataMap.USER_TYPE && dataMap.USER_TYPE.trim() !== '') ? dataMap.USER_TYPE : 'Owner';
    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Msite] Registering ${user} via BOS on Msite`);
    
    try {
      const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
      await utils.navigateTo(BASE_URL);
      
      if (cookie && !cookie.includes('not')) {
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(BASE_URL).hostname,
          path: '/'
        }]);
      }
      
      console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} ###########################`);
      await bosMsiteRevampBusiness.registerUser(dataMap, testLogger);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`registerUser -> An error is occurring due to ${exception}`);
      throw exception;
    }
  }); 

  //1. BOS Owner Page with 0 Listings
  test('ownerPageValidationZeroProp', async ({ page, utils }, testInfo) => {
    const dataMap = findTestData(testData, 'ownerPageValidationZeroProp');
    if (!dataMap) {
      test.skip();
      return;
    }

    cookie = '20';
    const testLogger = new TestLogger(testInfo);
    testLogger.info('[Msite] BOS Owner Page with 0 Listings');
    
    try {
      const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
      await utils.navigateTo(BASE_URL);
      
      if (cookie && !cookie.includes('not')) {
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(BASE_URL).hostname,
          path: '/'
        }]);
      }
      
      console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} ###########################`);
      await bosMsiteRevampBusiness.ownerPageWithZeroProp(testLogger, dataMap);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`bosLandingpageValidationLogout -> An error is occurring due to ${exception}`);
      throw exception;
    }
  });

  // // 2. BOS Owner Page, property selection, payment cards and plans table Validation [2 Listing Owner]
  // test.skip('ownerPageValidationTwoProp', async ({ page, utils }) => {
  //   const dataMap = findTestData(testData, 'ownerPageValidationTwoProp');
  //   if (!dataMap) {
  //     test.skip();
  //     return;
  //   }

  //   cookie = '20';
  //   const testLogger = new TestLogger(testInfo);
  //   testLogger.info('[Msite] BOS Owner Page, property selection, payment cards and plans table Validation [2 Listing Owner]');
    
  //   try {
  //     const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
  //     await utils.navigateTo(URL);
      
  //     if (cookie && !cookie.includes('not')) {
  //       await page.context().addCookies([{
  //         name: '99_ab',
  //         value: cookie,
  //         domain: new URL(URL).hostname,
  //         path: '/'
  //       }]);
  //     }
      
  //     console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} ###########################`);
  //     await bosMsiteRevampBusiness.ownerPageWithTwoProp(testLogger, dataMap);
  //   } catch (exception) {
  //     testLogger.fail(`An error occurred due to ${exception}`);
  //     console.log(`bosLandingpageValidationLogout -> An error is occurring due to ${exception}`);
  //     throw exception;
  //   }
  // });

  // // 3. Upgrade touch points from homepage
  // test.skip('ownerHomePageUpgradeValidation', async ({ page, utils }) => {
  //   const dataMap = findTestData(testData, 'ownerHomePageUpgradeValidation');
  //   if (!dataMap) {
  //     test.skip();
  //     return;
  //   }

  //   cookie = '20';
  //   const testLogger = new TestLogger(testInfo);
  //   testLogger.info('[Msite] Upgrade touch points from homepage');
    
  //   try {
  //     const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
  //     await utils.navigateTo(URL);
      
  //     if (cookie && !cookie.includes('not')) {
  //       await page.context().addCookies([{
  //         name: '99_ab',
  //         value: cookie,
  //         domain: new URL(URL).hostname,
  //         path: '/'
  //       }]);
  //     }
      
  //     console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} ###########################`);
  //     await bosMsiteRevampBusiness.homePageUpgrade(testLogger, dataMap);
  //   } catch (exception) {
  //     testLogger.fail(`An error occurred due to ${exception}`);
  //     console.log(`bosLandingpageValidationLogout -> An error is occurring due to ${exception}`);
  //     throw exception;
  //   }
  // });

  // // 4. All three Recall touch points from homepages
  // test.skip('ownerHomePageRecallValidation', async ({ page, utils }) => {
  //   const dataMap = findTestData(testData, 'ownerHomePageRecallValidation');
  //   if (!dataMap) {
  //     test.skip();
  //     return;
  //   }

  //   cookie = '20';
  //   const testLogger = new TestLogger(testInfo);
  //   testLogger.info('[Msite] All three Recall touch points from homepages');
    
  //   try {
  //     const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
  //     await utils.navigateTo(URL);
      
  //     if (cookie && !cookie.includes('not')) {
  //       await page.context().addCookies([{
  //         name: '99_ab',
  //         value: cookie,
  //         domain: new URL(URL).hostname,
  //         path: '/'
  //       }]);
  //     }
      
  //     console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} ###########################`);
  //     await bosMsiteRevampBusiness.homePageRecall(testLogger, dataMap);
  //   } catch (exception) {
  //     testLogger.fail(`An error occurred due to ${exception}`);
  //     console.log(`bosLandingpageValidationLogout -> An error is occurring due to ${exception}`);
  //     throw exception;
  //   }
  // });

  // // 5. Dealer try to buy on Owner pack
  // test.skip('dealerLoginOnOwnerpage', async ({ page, utils }) => {
  //   const dataMap = findTestData(testData, 'dealerLoginOnOwnerpage');
  //   if (!dataMap) {
  //     test.skip();
  //     return;
  //   }

  //   cookie = '20';
  //   const testLogger = new TestLogger(testInfo);
  //   testLogger.info('[Msite] Dealer try to buy on Owner pack');
    
  //   try {
  //     const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
  //     await utils.navigateTo(URL);
      
  //     if (cookie && !cookie.includes('not')) {
  //       await page.context().addCookies([{
  //         name: '99_ab',
  //         value: cookie,
  //         domain: new URL(URL).hostname,
  //         path: '/'
  //       }]);
  //     }
      
  //     console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} ###########################`);
  //     await bosMsiteRevampBusiness.dealerLogin(dataMap, testLogger);
  //   } catch (exception) {
  //     testLogger.fail(`An error occurred due to ${exception}`);
  //     console.log(`bosLandingpageValidationLogout -> An error is occurring due to ${exception}`);
  //     throw exception;
  //   }
  // });

  // // 6. Builder try to buy Owner pack
  // test.skip('builderLoginOnOwnerpage', async ({ page, utils }) => {
  //   const dataMap = findTestData(testData, 'builderLoginOnOwnerpage');
  //   if (!dataMap) {
  //     test.skip();
  //     return;
  //   }

  //   cookie = '20';
  //   const testLogger = new TestLogger(testInfo);
  //   testLogger.info('[Msite] Builder try to buy Owner pack');
    
  //   try {
  //     const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
  //     await utils.navigateTo(URL);
      
  //     if (cookie && !cookie.includes('not')) {
  //       await page.context().addCookies([{
  //         name: '99_ab',
  //         value: cookie,
  //         domain: new URL(URL).hostname,
  //         path: '/'
  //       }]);
  //     }
      
  //     console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} ###########################`);
  //     await bosMsiteRevampBusiness.builderLogin(dataMap, testLogger);
  //   } catch (exception) {
  //     testLogger.fail(`An error occurred due to ${exception}`);
  //     console.log(`bosLandingpageValidationLogout -> An error is occurring due to ${exception}`);
  //     throw exception;
  //   }
  // });

  // // 7. Sub user try to buy owner pack
  // test.skip('subUserLoginOnOwnerpage', async ({ page, utils }) => {
  //   const dataMap = findTestData(testData, 'subUserLoginOnOwnerpage');
  //   if (!dataMap) {
  //     test.skip();
  //     return;
  //   }

  //   cookie = '20';
  //   const testLogger = new TestLogger(testInfo);
  //   testLogger.info('[Msite] Sub user try to buy owner pack');
    
  //   try {
  //     const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
  //     await utils.navigateTo(URL);
      
  //     if (cookie && !cookie.includes('not')) {
  //       await page.context().addCookies([{
  //         name: '99_ab',
  //         value: cookie,
  //         domain: new URL(URL).hostname,
  //         path: '/'
  //       }]);
  //     }
      
  //     console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} ###########################`);
  //     await bosMsiteRevampBusiness.dealerLogin(dataMap, testLogger);
  //   } catch (exception) {
  //     testLogger.fail(`An error occurred due to ${exception}`);
  //     console.log(`bosLandingpageValidationLogout -> An error is occurring due to ${exception}`);
  //     throw exception;
  //   }
  // });

  // // 8. Validate Owner/Dealer/Builder tabs and continue to login button on Login layer
  // test.skip('validateAllTabsOnLoginLayer', async ({ page, utils }) => {
  //   const dataMap = findTestData(testData, 'validateAllTabsOnLoginLayer');
  //   if (!dataMap) {
  //     test.skip();
  //     return;
  //   }

  //   cookie = '20';
  //   const testLogger = new TestLogger(testInfo);
  //   testLogger.info('[Msite] Validate Owner/Dealer/Builder tabs and continue to login button on Login layer');
    
  //   try {
  //     const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
  //     await utils.navigateTo(URL);
      
  //     if (cookie && !cookie.includes('not')) {
  //       await page.context().addCookies([{
  //         name: '99_ab',
  //         value: cookie,
  //         domain: new URL(URL).hostname,
  //         path: '/'
  //       }]);
  //     }
      
  //     console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} ###########################`);
  //     await bosMsiteRevampBusiness.checkTabsOnLoginLayer(dataMap, testLogger);
  //   } catch (exception) {
  //     testLogger.fail(`An error occurred due to ${exception}`);
  //     console.log(`bosLandingpageValidationLogout -> An error is occurring due to ${exception}`);
  //     throw exception;
  //   }
  // });

  // // 9. Validate Owner/Dealer/Builder and continue to login button on Login layer
  // test.skip('validateAllButtons', async ({ page, utils }) => {
  //   const dataMap = findTestData(testData, 'validateAllButtons');
  //   if (!dataMap) {
  //     test.skip();
  //     return;
  //   }

  //   cookie = '20';
  //   const testLogger = new TestLogger(testInfo);
  //   testLogger.info('[Msite] Validate Owner/Dealer/Builder and continue to login button on Login layer');
    
  //   try {
  //     const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
  //     await utils.navigateTo(URL);
      
  //     if (cookie && !cookie.includes('not')) {
  //       await page.context().addCookies([{
  //         name: '99_ab',
  //         value: cookie,
  //         domain: new URL(URL).hostname,
  //         path: '/'
  //       }]);
  //     }
      
  //     console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} ###########################`);
  //     await bosMsiteRevampBusiness.validateViewAllUpgradePlans(dataMap, testLogger);
  //   } catch (exception) {
  //     testLogger.fail(`An error occurred due to ${exception}`);
  //     console.log(`bosLandingpageValidationLogout -> An error is occurring due to ${exception}`);
  //     throw exception;
  //   }
  // });

  //11. Validating price ranges
  test('validatingPriceRanges', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME === 'validatingPriceRanges');
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
    
    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Msite] Validating ${dataMap.RES_COM} , ${dataMap.PREFERENCE} prices for Range ${dataMap.PRICE_RANGE} (${i + 1}/${allDataMaps.length})`);
      
      try {
        // Clear cookies and reset state before each iteration
        await page.context().clearCookies();
        await utils.navigateTo(BASE_URL);
        
        if (cookie && !cookie.includes('not')) {
          await page.context().addCookies([{
            name: '99_ab',
            value: cookie,
            domain: new globalThis.URL(BASE_URL).hostname,
            path: '/'
          }]);
          await page.reload();
        }
        
        console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} (${i + 1}/${allDataMaps.length}) ###########################`);
        await bosMsiteRevampBusiness.validatingPrices(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for validatingPriceRanges (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`validatingPriceRanges -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  //11. Validating price ranges
  test('validatingPriceRangesRent_Lease', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('validatingPriceRangesRent_Lease'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
    
    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Msite] Validating ${dataMap.RES_COM} , ${dataMap.PREFERENCE} prices for Range ${dataMap.PRICE_RANGE} (${i + 1}/${allDataMaps.length})`);
      
      try {
        // Clear cookies and reset state before each iteration
        await page.context().clearCookies();
        await utils.navigateTo(BASE_URL);
        
        if (cookie && !cookie.includes('not')) {
          await page.context().addCookies([{
            name: '99_ab',
            value: cookie,
            domain: new globalThis.URL(BASE_URL).hostname,
            path: '/'
          }]);
          await page.reload();
        }
        
        console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} (${i + 1}/${allDataMaps.length}) ###########################`);
        await bosMsiteRevampBusiness.validatingPrices(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for validatingPriceRanges (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`validatingPriceRanges -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  // 12. Deleting user on Msite
  test('deleteUser', async ({ page, utils }, testInfo) => {
    const dataMap = findTestData(testData, 'deleteUser');
    if (!dataMap) {
      test.skip();
      return;
    }

    const user = (dataMap.USER_TYPE && dataMap.USER_TYPE.trim() !== '') ? dataMap.USER_TYPE : 'Owner';
    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Msite] Deleting ${user} on Msite`);
    
    try {
      const bosMsiteRevampBusiness = new OwnerBOSBL(page, utils);
      await utils.navigateTo(BASE_URL);
      
      if (cookie && !cookie.includes('not')) {
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(BASE_URL).hostname,
          path: '/'
        }]);
      }
      
      console.log(`####################### Test[Msite] ${dataMap.TEST_CASE_NAME} ###########################`);
      await bosMsiteRevampBusiness.deleteUser(dataMap, testLogger);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`deleteUser -> An error is occurring due to ${exception}`);
      throw exception;
    }
  });
});