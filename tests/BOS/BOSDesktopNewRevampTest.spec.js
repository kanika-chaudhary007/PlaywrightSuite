// Test: BOSDesktopNewRevampTest
// Converted from: src/test/java/com/bos/BOSDesktopNewRevampTest.java

const { test, expect, getTestData, checkVerificationFailures } = require('./baseTest');
const configLoader = require('../../utils/configLoader');
const TestLogger = require('../../utils/testLogger');
const BOSDesktopNewRevampBusiness = require('../../businessLogic/BOS/BOSDesktopNewRevampBusiness');

// Get sheet name based on environment
function getSheetName() {
  const environment = process.env.environment || '';
  const configFileName = process.env.CONFIG_FILE_NAME || configLoader.getConfig('environment') || 'live';
  
  if (environment) {
    if (environment.includes('live')) {
      return 'BOSDesktopLive';
    } else if (environment.includes('stage')) {
      return 'BOSDesktopLive';
    } else {
      return 'BOSDesktopUpdatedPrice';
    }
  } else {
    if (configFileName.includes('live')) {
      return 'BOSDesktopLive';
    } else if (configFileName.includes('stage')) {
      return 'BOSDesktopLive';
    } else {
      return 'BOSDesktopUpdatedPrice';
    }
  }
}

const SHEET_NAME = getSheetName();
const DETAIL_PAGE_DATA_SHEET = 'BOSDesktopNewRevamp';
const cookie = configLoader.getNewCookieVal();
const URL = configLoader.getSystemUrl();
const propadminURL = 'https://propadmin.99acres.com/propadmin/';

test.describe('NEW Desktop Buy Our Services Flows', () => {
  let testData = [];

  test.beforeAll(async () => {
    // Load test data
    testData = await getTestData(DETAIL_PAGE_DATA_SHEET, SHEET_NAME, '');
    console.log('Sheet Name:', SHEET_NAME);
    console.log('URL:', URL);
    console.log('########### BOS Flows #############');
  });

  /* 24. Registration of user */
  test('registerUser', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('registerUser'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const bosDesktopNewRevampBusiness = new BOSDesktopNewRevampBusiness(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const user = (dataMap.USER_TYPE && dataMap.USER_TYPE.trim() !== '') ? dataMap.USER_TYPE : 'Owner';
      testLogger.info(`[Desktop] Registration of ${user} via Desktop BOS (${i + 1}/${allDataMaps.length})`);
      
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
        }
        
        console.log(`####################### Test[Desktop]${dataMap.TEST_CASE_NAME} (${i + 1}/${allDataMaps.length}) ###########################`);
        await bosDesktopNewRevampBusiness.registerUser(dataMap, testLogger, URL, user);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE_NAME} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`registerUser -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* 9. #################### BOSS pack purchase validating ####################
   * @Author: Pallavi Sharma
   * Date: 10 May 2023
   */
  //Data-driven test: runs for each matching row (different pack durations)
  test('puchaseBOSSPack', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for puchaseBOSSPack
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('puchaseBOSSPack'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
    const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] Validating BOSS purchase flow for pack:- ${dataMap.PLAN_DURATION} (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} - ${dataMap.PLAN_DURATION} (${i + 1}/${allDataMaps.length}) ###########################`);
        await bosDesktopRevamp.purchasebossPack(dataMap, testLogger, URL);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.PLAN_DURATION} due to ${exception}`);
        console.log(`puchaseBOSSPack -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
    
    // CRITICAL: Check for verification failures BEFORE test completes
    // This ensures the test fails immediately if there are validation failures
    // This must be called AFTER all test logic completes but BEFORE the test function returns
    checkVerificationFailures(testInfo);
  });

  // /* 1. #################### BOS Owner HomePage Validation [NonLoggedIn] ######################
  //  * @Author: Pallavi Sharma
  //  * Date: 9 April 2024
  //  */
  test('bosLandingpageValidationLogout', async ({ page, utils }, testInfo) => {
    const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('bosLandingpageValidationLogout')) || testData[0];
    if (!dataMap) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Desktop] BOS Owner Landing Page Validation Without login`);
    
    try {
      const bosDesktopNewRevampBusiness = new BOSDesktopNewRevampBusiness(page, utils);
      await utils.navigateTo(URL);
  
  if (cookie && !cookie.includes('not')) {
        await page.context().clearCookies();
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
      }

      console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} ###########################`);
      await bosDesktopNewRevampBusiness.bosLandingPageValidation(dataMap, testLogger);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`bosLandingpageValidationLogout -> An error is occurring due to ${exception}`);
      throw exception;
    }
  });

/* 13. #################### Validation of LoggedIn User Text on BOS / BOSS ####################
   * @Author: Tushar Chhimpa
   * Date: 26 Sep 2023
   */
  // Data-driven test: runs for each matching row (different user types)
  test('validateLoggedUserOnEveryPage', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for validateLoggedUserOnEveryPage
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('validateLoggedUserOnEveryPage'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
    const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] ${dataMap.USER_TYPE} logged in user on BOSS,BOS (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} - ${dataMap.USER_TYPE} (${i + 1}/${allDataMaps.length}) ###########################`);
        await bosDesktopRevamp.checkLoggedInUser(testLogger, dataMap);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.USER_TYPE} due to ${exception}`);
        console.log(`validateLoggedUserOnEveryPage -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* 2. #################### BOS Owner HomePage Validation [LoggedIn for No Property Case] ######################
   * @Author: Pallavi Sharma
   * Date: 1 August 2024
   */
  test('ownerPageValidationZeroProp', async ({ page, utils }, testInfo) => {
    const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('ownerPageValidationZeroProp')) || testData[0];
    if (!dataMap) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Desktop] BOS Owner Page Validation After Login with user having zero property`);
    
    try {
      const bosDesktopNewRevampBusiness = new BOSDesktopNewRevampBusiness(page, utils);
      await utils.navigateTo(URL);

      if (cookie && !cookie.includes('not')) {
        await page.context().clearCookies();
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
      }

      console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} ###########################`);
      await bosDesktopNewRevampBusiness.ownerPageWithZeroProp(testLogger, dataMap);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`ownerPageValidationZeroProp -> An error is occurring due to ${exception}`);
      throw exception;
    }
  });

// /* 3. #################### Owner HomePage Validation [LoggedIn] ######################
//    * @Author: Pallavi Sharma
//    * Date: 10 April 2023
//    */
//   // Data-driven test: runs for each matching row
//   test('validationViaOwnerHomepage', async ({ page, utils }, testInfo) => {
//     // Get ALL matching rows for validationViaOwnerHomepage
//     const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('validationViaOwnerHomepage'));
      
//     if (!allDataMaps || allDataMaps.length === 0) {
//       test.skip();
//       return;
//     }

//     const testLogger = new TestLogger(testInfo);
//     const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
//     const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);

//     // Loop through each data row
//     for (let i = 0; i < allDataMaps.length; i++) {
//       const dataMap = allDataMaps[i];
//       testLogger.info(`[Desktop] Validating BOS Flow Via Owner Homepage (${i + 1}/${allDataMaps.length})`);
      
//       try {
//         // Clear cookies and reset state before each iteration
//         await page.context().clearCookies();
        
//         await utils.navigateTo(URL);

//         if (cookie && !cookie.includes('not')) {
//           await page.context().addCookies([{
//             name: '99_ab',
//             value: cookie,
//             domain: new globalThis.URL(URL).hostname,
//             path: '/'
//           }]);
//       await page.reload();
//           await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
//         }
        
//         console.log(`####################### Test ${dataMap.TEST_CASE_NAME} (${i + 1}/${allDataMaps.length}) ###########################`);
//         await bosDesktopRevamp.validationViaOwnerHomepage(dataMap, testLogger, URL);
//       } catch (exception) {
//         testLogger.fail(`An error occurred due to ${exception}`);
//         console.log(`validationViaOwnerHomepage -> An error is occurring due to ${exception}`);
//         throw exception;
//       }
//     }
//   });

//   /* 4. #################### Validation VIA PPF thankyou page ######################
//    * @Author: Pallavi Sharma
//    * Date: 10 April 2023
//    */
//   test.skip('validationViaPPFThankyouPage', async ({ page, utils }, testInfo) => {
//     const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('validationViaPPFThankyouPage')) || testData[0];
//     if (!dataMap) {
//       test.skip();
//       return;
//     }

//     const testLogger = new TestLogger(testInfo);
//     testLogger.info(`[Desktop] Validating BOS Flow via PPF thankyou page`);
    
//     try {
//       const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
//       const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);
      
//       await utils.navigateTo(URL);

//       console.log(`####################### Test ${dataMap.TEST_CASE_NAME} ###########################`);
//       await bosDesktopRevamp.validationViaPPFThankyouPage(dataMap, testLogger);
//     } catch (exception) {
//       testLogger.fail(`An error occurred due to ${exception}`);
//       console.log(`validationViaPPFThankyouPage -> An error is occurring due to ${exception}`);
//       throw exception;
//     }
//   }); 

  /* 5. #################### Dealer HomePage Validation [NonLoggedIn] ######################
   * @Author: Pallavi Sharma
   * Date: 2 April 2023
   */
  test('dealerHomepageValidationNonLoggedIn', async ({ page, utils }, testInfo) => {
    const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('dealerHomepageValidationNonLoggedIn')) || testData[0];
    if (!dataMap) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Desktop] Dealer (Sachet Pack) Pack validation for Non LoggedIn User`);
    
    try {
      const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
      const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);
      
      console.log(`################## Test[Desktop]:- ${dataMap.TEST_CASE_NAME} #################################`);
      await page.goto(URL + '/do/buyourservices');

      if (cookie && !cookie.includes('not')) {
        await page.context().clearCookies();
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
        await page.reload();
        await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
      }
      
      await bosDesktopRevamp.dealerSachetPackValidation(dataMap, testLogger, URL);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`dealerHomepageValidationNonLoggedIn -> An error is occurring due to ${exception}`);
      throw exception;
    }
  });

  /* 6. ################ Validating BOSS Pack Flow for logged in Owner #####################
   * @Author: Pallavi Sharma
   * Date: 2 April 2023
   */
  test('bossForOwner', async ({ page, utils }, testInfo) => {
    const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('bossForOwner')) || testData[0];
    if (!dataMap) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Desktop] Boss is not working for logged in Owner`);
    
    try {
      const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
      const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);
      
      console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} ###########################`);
      await utils.navigateTo(URL);

      if (cookie && !cookie.includes('not')) {
        await page.context().clearCookies();
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
        await page.reload();
        await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
      }
      
      await bosDesktopRevamp.bossOwnerCheck(dataMap, testLogger, URL);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      throw exception;
    }
  });

  /* 7. ################ Wrong user validation Case VIA BOS #####################
   * @Author: Pallavi Sharma
   * Date: 2 April 2023
   */
  //Data-driven test: runs for each matching row (owner and dealer)
  test('wrongUserValidation', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for wrongUserValidation (owner and dealer)
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('wrongUserValidation'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
    const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);

    // Loop through each data row (owner, dealer, etc.)
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] Checking wrong user login via BOS for ${dataMap.USER_TYPE} plans. (${i + 1}/${allDataMaps.length})`);
      
      try {
        // Clear cookies and reset state before each iteration
        await page.context().clearCookies();
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} - ${dataMap.USER_TYPE} (${i + 1}/${allDataMaps.length}) ###########################`);
        await utils.navigateTo(URL + '/do/buyourservices');
        await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});

        if (cookie && !cookie.includes('not')) {
          await page.context().clearCookies();
          await page.context().addCookies([{
            name: '99_ab',
            value: cookie,
            domain: new globalThis.URL(URL).hostname,
            path: '/'
          }]);
          await page.reload();
          await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        }
        
        // Wait for user type selection tabs to be visible
        await page.waitForTimeout(2000);
        
        await bosDesktopRevamp.wrongUserValidation(dataMap, testLogger);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.USER_TYPE} due to ${exception}`);
        throw exception;
      }
    }
  });

  /* 8. #################### BOSS landing page validation WITHOUT LOGIN ####################
   * @Author: Pallavi Sharma
   * Date: 10 May 2023
   */
  test('bossLandingPageValidation', async ({ page, utils }, testInfo) => {
    const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('bossLandingPageValidation')) || testData[0];
    if (!dataMap) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Desktop] Validating BOSS landing page without login:-`);
    
    try {
      const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
      const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);
      
      await utils.navigateTo(URL + '/plans/boss');

      if (cookie && !cookie.includes('not')) {
        await page.context().clearCookies();
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
        await page.reload();
      }
      
      console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} ###########################`);
      await bosDesktopRevamp.bossLandingPageValidation(dataMap, testLogger);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`bossLandingPageValidation -> An error is occurring due to ${exception}`);
      throw exception;
    }
  });

  /* 10. #################### Validation of manage payment flow ####################
   * @Author: Pallavi Sharma
   * Date: 10 May 2023
   */
  // Data-driven test: runs for each matching row (different user types)
  test('managePaymentValidation', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for managePaymentValidation
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('managePaymentValidation'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
    const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] Validating Manage Payment flow for ${dataMap.USER_TYPE} (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} - ${dataMap.USER_TYPE} (${i + 1}/${allDataMaps.length}) ###########################`);
        await bosDesktopRevamp.managePaymentFlow(dataMap, testLogger, URL);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.USER_TYPE} due to ${exception}`);
        console.log(`managePaymentValidation -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* 11. #################### Validation of Builder Page [NON LoggedIn] ####################
   * @Author: Pallavi Sharma
   * Date: 25 July 2023
   */
  test('builderNonloggedinFlow', async ({ page, utils }, testInfo) => {
    const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('builderNonloggedinFlow')) || testData[0];
    if (!dataMap) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Desktop] Validating Builder homepage for NON LoggedIn`);
    
    try {
      const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
      const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);
      
      await utils.navigateTo(URL);

      if (cookie && !cookie.includes('not')) {
        await page.context().clearCookies();
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
        await page.reload();
      }
      
      console.log(`####################### Test[Desktop]${dataMap.TEST_CASE_NAME} ###########################`);
      await bosDesktopRevamp.builderPageValidation(dataMap, testLogger, URL);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`builder homepage validation in non logged in Flow -> An error is occurring due to ${exception}`);
      throw exception;
    }
  });

  /* 12. #################### Validation of Builder Page [LoggedIn] ####################
   * @Author: Pallavi Sharma
   * Date: 25 July 2023
   */
  test('builderLoggedinFlow', async ({ page, utils }, testInfo) => {
    const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('builderLoggedinFlow')) || testData[0];
    if (!dataMap) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Desktop] Validating Builder homepage for LoggedIn User`);
    
    try {
      const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
      const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);
      
      await utils.navigateTo(URL);

      if (cookie && !cookie.includes('not')) {
        await page.context().clearCookies();
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
        await page.reload();
      }
      
      console.log(`####################### Test[Desktop]${dataMap.TEST_CASE_NAME} ###########################`);
      await bosDesktopRevamp.builderPageValidation(dataMap, testLogger, URL);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`builder homepage validation in logged in Flow -> An error is occurring due to ${exception}`);
      throw exception;
    }
  });

  /* 14. #################### BOSS pack purchase validating with user already having BOSS pack ####################
   * @Author: Pallavi Sharma
   * Date: 10 May 2023
   */
  // Data-driven test: runs for each matching row
  test('existingBOSSPack', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for existingBOSSPack
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('existingBOSSPack'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
    const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] Validating BOSS purchase flow for user having BOSS pack (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} (${i + 1}/${allDataMaps.length}) ###########################`);
        await bosDesktopRevamp.existingBOSSPack(dataMap, testLogger, URL);
      } catch (exception) {
        testLogger.fail(`An error occurred due to ${exception}`);
        console.log(`existingBOSSPack -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* 15. ###### Validating request callback layer via dealer other services widget #############
   * @Author: Pallavi Sharma
   * Date: 25 July 2023
   */
  test('validatingDealerRequestCallbackLayer', async ({ page, utils }, testInfo) => {
    const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('validatingDealerRequestCallbackLayer')) || testData[0];
    if (!dataMap) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Desktop] Validating Request Callback layer`);
    
    try {
      const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
      const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);
      
      await utils.navigateTo(URL);

      if (cookie && !cookie.includes('not')) {
        await page.context().clearCookies();
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
        await page.reload();
      }
      
      console.log(`####################### Test[Desktop]${dataMap.TEST_CASE_NAME} ###########################`);
      await bosDesktopRevamp.requestCallbackLayer(dataMap, testLogger, URL);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`validating request callback layer -> An error is occurring due to ${exception}`);
      throw exception;
    }
  });

  /* 16. ###### Validating logout case on BOS/BOSS/Expert page #############
   * @Author: Pallavi Sharma
   * Date: 13 Jan 2024
   */
  test('validatingLogoutCase', async ({ page, utils }, testInfo) => {
    const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('validatingLogoutCase')) || testData[0];
    if (!dataMap) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Desktop] Validating Logout Case on BOS/BOSS`);
    
    try {
      const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
      const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);
      
      await utils.navigateTo(URL);

      if (cookie && !cookie.includes('not')) {
        await page.context().clearCookies();
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
        await page.reload();
      }
      
      console.log(`####################### Test[Desktop]${dataMap.TEST_CASE_NAME} ###########################`);
      await bosDesktopRevamp.logoutFlow(dataMap, testLogger, URL);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`validating Logout case -> An error is occurring due to ${exception}`);
      throw exception;
    }
  });

  /* 17. ###### Validating subuser flow on BOS/BOSS #############
   * @Author: Pallavi Sharma
   * Date: 13 Jan 2024
   */
  test('validatingSubuserCase', async ({ page, utils }, testInfo) => {
    const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('validatingSubuserCase')) || testData[0];
    if (!dataMap) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Desktop] Validating Subuser Case on BOS/BOSS`);
    
    try {
      const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
      const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);
      
      await utils.navigateTo(URL);

      if (cookie && !cookie.includes('not')) {
        await page.context().clearCookies();
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
        await page.reload();
      }
      
      console.log(`####################### Test[Desktop]${dataMap.TEST_CASE_NAME} ###########################`);
      await bosDesktopRevamp.subuserCase(dataMap, testLogger, URL);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`validating Subuser case -> An error is occurring due to ${exception}`);
      throw exception;
    }
  });

  /* 18. ###### Validating Upgrade flow via homepage #############
   * @Author: Pallavi Sharma
   * Date: 04 Jan 2024
   */
  /*test.skip('validatingUpgradeFlow', async ({ page, utils }, testInfo) => {
    const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('validatingUpgradeFlow')) || testData[0];
    if (!dataMap) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    testLogger.info(`[Desktop] Validating Upgrade Flow via My99`);
    
    try {
      const BOSDesktopRevamp = require('../../businessLogic/BOS/BOSDesktopRevampBusiness');
      const bosDesktopRevamp = new BOSDesktopRevamp(page, utils);
      
      await utils.navigateTo(URL);

      if (cookie && !cookie.includes('not')) {
        await page.context().clearCookies();
        await page.context().addCookies([{
          name: '99_ab',
          value: cookie,
          domain: new globalThis.URL(URL).hostname,
          path: '/'
        }]);
        await page.reload();
      }
      
      console.log(`####################### Test[Desktop]${dataMap.TEST_CASE_NAME} ###########################`);
      await bosDesktopRevamp.validatingUpgradeFlow(dataMap, testLogger, URL);
    } catch (exception) {
      testLogger.fail(`An error occurred due to ${exception}`);
      console.log(`validatingUpgradeFlow case -> An error is occurring due to ${exception}`);
      throw exception;
    }
  });*/

  /* 19. ###### Validating Residential Sell Packs on BOS homepage #############
   * @Author: Pallavi Sharma
   * Date: 04 Jan 2024
   */
  // Data-driven test: runs for each matching row (different price ranges)
  test('validatingResSell', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for validatingResSell
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('validatingResSell'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const bosDesktopNewRevampBusiness = new BOSDesktopNewRevampBusiness(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] Validating Packs Price for Residential Sell ${dataMap.PRICE_RANGE} (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} - ${dataMap.PRICE_RANGE} (${i + 1}/${allDataMaps.length}) ###########################`);
        await bosDesktopNewRevampBusiness.validatingPacksonBOSHomepage(dataMap, testLogger, URL);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.PRICE_RANGE} due to ${exception}`);
        console.log(`validatingResSell case -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* 20. ###### Validating Residential Rent Packs on BOS homepage #############
   * @Author: Pallavi Sharma
   * Date: 04 Jan 2024
   */
  // Data-driven test: runs for each matching row (different price ranges)
  test('validatingResRent', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for validatingResRent
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('validatingResRent'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const bosDesktopNewRevampBusiness = new BOSDesktopNewRevampBusiness(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] Validating Packs Price for Residential Rent ${dataMap.PRICE_RANGE} (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} - ${dataMap.PRICE_RANGE} (${i + 1}/${allDataMaps.length}) ###########################`);
        await bosDesktopNewRevampBusiness.validatingPacksonBOSHomepage(dataMap, testLogger, URL);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.PRICE_RANGE} due to ${exception}`);
        console.log(`validatingResRent case -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* 21. ###### Validating Commercial Sell Packs on BOS homepage #############
   * @Author: Pallavi Sharma
   * Date: 04 Jan 2024
   */
  // Data-driven test: runs for each matching row (different price ranges)
  test('validatingCommSell', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for validatingCommSell
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('validatingCommSell'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const bosDesktopNewRevampBusiness = new BOSDesktopNewRevampBusiness(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] Validating Packs Price for Commercial Sell ${dataMap.PRICE_RANGE} (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} - ${dataMap.PRICE_RANGE} (${i + 1}/${allDataMaps.length}) ###########################`);
        await bosDesktopNewRevampBusiness.validatingPacksonBOSHomepage(dataMap, testLogger, URL);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.PRICE_RANGE} due to ${exception}`);
        console.log(`validatingCommSell -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

  /* 22. ###### Validating Commercial Lease Packs on BOS homepage #############
   * @Author: Pallavi Sharma
   * Date: 04 Jan 2024
   */
  // Data-driven test: runs for each matching row (different price ranges)
  test('validatingCommLease', async ({ page, utils }, testInfo) => {
    // Get ALL matching rows for validatingCommLease
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('validatingCommLease'));
    
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const bosDesktopNewRevampBusiness = new BOSDesktopNewRevampBusiness(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] Validating Packs Price for Commercial Lease ${dataMap.PRICE_RANGE} (${i + 1}/${allDataMaps.length})`);
      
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
        
        console.log(`####################### Test[Desktop] ${dataMap.TEST_CASE_NAME} - ${dataMap.PRICE_RANGE} (${i + 1}/${allDataMaps.length}) ###########################`);
        await bosDesktopNewRevampBusiness.validatingPacksonBOSHomepage(dataMap, testLogger, URL);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.PRICE_RANGE} due to ${exception}`);
        console.log(`validatingCommLease -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });

//   /* 23. Deletion via Propadmin - DISABLED */
//   test.skip('deleteViaPropadmin', async ({ page, utils }, testInfo) => {
//     const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('deleteViaPropadmin')) || testData[0];
//     if (!dataMap) {
//       test.skip();
//       return;
//     }

//     const testLogger = new TestLogger(testInfo);
//     testLogger.info(`[Desktop] Deletion of User via Propadmin`);
    
//     try {
//       const bosDesktopNewRevampBusiness = new BOSDesktopNewRevampBusiness(page, utils);
      
//       await utils.navigateTo(URL);

//       if (cookie && !cookie.includes('not')) {
//         await page.context().clearCookies();
//         await page.context().addCookies([{
//           name: '99_ab',
//           value: cookie,
//           domain: new globalThis.URL(URL).hostname,
//           path: '/'
//         }]);
//         await page.reload();
//       }
      
//       console.log(`####################### Test[Desktop]${dataMap.TEST_CASE_NAME} ###########################`);
//       await bosDesktopNewRevampBusiness.deleteViaPropadmin(dataMap, testLogger, propadminURL);
//     } catch (exception) {
//       testLogger.fail(`An error occurred due to ${exception}`);
//       console.log(`deleteViaPropadmin -> An error is occurring due to ${exception}`);
//       throw exception;
//     }
//   });

  // /* 25. Registration of buyer - DISABLED */
  // test.skip('registerBuyer', async ({ page, utils }, testInfo) => {
  //   const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('registerBuyer')) || testData[0];
  //   if (!dataMap) {
  //     test.skip();
  //     return;
  //   }

  //   const user = (dataMap.USER_TYPE && dataMap.USER_TYPE.trim() !== '') ? dataMap.USER_TYPE : 'Owner';
  //   const testLogger = new TestLogger(testInfo);
  //   testLogger.info(`[Desktop] Registration of ${user} via Desktop BOS`);
    
  //   try {
  //     const bosDesktopNewRevampBusiness = new BOSDesktopNewRevampBusiness(page, utils);
      
  //     await utils.navigateTo(URL);

  //     if (cookie && !cookie.includes('not')) {
  //       await page.context().clearCookies();
  //       await page.context().addCookies([{
  //         name: '99_ab',
  //         value: cookie,
  //         domain: new globalThis.URL(URL).hostname,
  //         path: '/'
  //       }]);
  //       await page.reload();
  //     }
      
  //     console.log(`####################### Test[Desktop]${dataMap.TEST_CASE_NAME} ###########################`);
  //     await bosDesktopNewRevampBusiness.registerUser(dataMap, testLogger, URL, user);
  //   } catch (exception) {
  //     testLogger.fail(`An error occurred due to ${exception}`);
  //     console.log(`registerBuyer -> An error is occurring due to ${exception}`);
  //     throw exception;
  //   }
  // });

  // /* 26. BOSS Session Layer - DISABLED */
  // test.skip('bossSessionLayer', async ({ page, utils }, testInfo) => {
  //   const dataMap = testData.find(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('bossSessionLayer')) || testData[0];
  //   if (!dataMap) {
  //     test.skip();
  //     return;
  //   }

  //   const user = (dataMap.USER_TYPE && dataMap.USER_TYPE.trim() !== '') ? dataMap.USER_TYPE : 'Owner';
  //   const testLogger = new TestLogger(testInfo);
  //   testLogger.info(`[Desktop] Validating BOSS Session Layer on BOS`);
    
  //   try {
  //     await utils.navigateTo(URL);

  //     if (cookie && !cookie.includes('not')) {
  //       await page.context().clearCookies();
  //       await page.context().addCookies([{
  //         name: '99_ab',
  //         value: cookie,
  //         domain: new globalThis.URL(URL).hostname,
  //         path: '/'
  //       }]);
  //       await page.reload();
  //     }
      
  //     console.log(`####################### Test[Desktop]${dataMap.TEST_CASE_NAME} ###########################`);
  //     // BOSDesktopRevamp.bossLaunchLayer(dataMap, testLogger);
  //   } catch (exception) {
  //     testLogger.fail(`An error occurred due to ${exception}`);
  //     console.log(`bossSessionLayer -> An error is occurring due to ${exception}`);
  //     throw exception;
  //   }
  // });

  /* 27. Validating User Deletion Flow via My99 */
  test('deleteUser', async ({ page, utils }, testInfo) => {
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('deleteUser'));
    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    const testLogger = new TestLogger(testInfo);
    const bosDesktopNewRevampBusiness = new BOSDesktopNewRevampBusiness(page, utils);

    // Loop through each data row
    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      testLogger.info(`[Desktop] Validating User Deletion Flow via My99 (${i + 1}/${allDataMaps.length})`);
      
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
        }
        
        console.log(`####################### Test[Desktop]${dataMap.TEST_CASE_NAME} (${i + 1}/${allDataMaps.length}) ###########################`);
        await bosDesktopNewRevampBusiness.deleteUser(dataMap, testLogger, URL);
      } catch (exception) {
        testLogger.fail(`An error occurred for ${dataMap.TEST_CASE_NAME} (${i + 1}/${allDataMaps.length}) due to ${exception}`);
        console.log(`deleteUser -> An error is occurring due to ${exception}`);
        throw exception;
      }
    }
  });
});
