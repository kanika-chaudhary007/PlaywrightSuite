// Business Logic: BOSLoginBusiness
// Converted from: src/main/java/com/bos/businessLogic/BOSLoginBusiness.java

const BOSLoginPage = require('../../pagesObject/BOS/BOSLoginPage');
const BOSDesktopRevampHomepage = require('../../pagesObject/BOS/BOSDesktopRevampHomepage');
const CommonUtils = require('../../utils/commonUtils');
const TestLogger = require('../../utils/testLogger');

class BOSLoginBusiness {
  constructor(page, utils) {
    this.page = page;
    this.utils = utils;
    this.bosLoginPage = new BOSLoginPage(page, utils);
    this.desktopHome = new BOSDesktopRevampHomepage(page, utils);
    this.util = new CommonUtils(page);
  }

  /*############# below method is used to do login from BOS LandingPage ##############*/
  async loginFromBOSHomePage(dataMap, test) {
    await this.page.waitForTimeout(2000);
    await this.bosLoginPage.clickHamberger();
    await this.page.waitForTimeout(2000);
    await this.bosLoginPage.clickLogin();
    await this.page.waitForTimeout(2000);
    await this.seamlessLogin(test, dataMap);
  }

  /* #### below method is used to do login via new login screen ######## */
  async seamlessLogin(test, dataMap) {
    const isLoginSection = await this.bosLoginPage.isLoginSectionDisplay();
    if (isLoginSection) {
      try {
        if (!dataMap.USERNAME || dataMap.USERNAME.trim() === '') {
          const maxRetries = 3;
          let otpEntered = false;
          
          for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
              await this.bosLoginPage.setMobile(dataMap.MOBILE);
              await this.bosLoginPage.clickMobileContinue();
              
              // Wait a bit for error messages to appear
              await this.page.waitForTimeout(2000);
              
              // Check for session expired or OTP generation limit exceeded
              if (await this.bosLoginPage.isSessionExpiredError() || await this.bosLoginPage.otpGenerationLimitExceeded()) {
                test.info(`Session expired or OTP limit exceeded (attempt ${attempt}/${maxRetries}). Reloading page and retrying...`);
                
                if (attempt < maxRetries) {
                  await this.page.reload({ waitUntil: 'networkidle' });
                  await this.page.waitForTimeout(2000);
                  // Continue to next iteration to retry
                  continue;
                } else {
                  throw new Error(`OTP generation limit exceeded or session expired after ${maxRetries} attempts`);
                }
              }
              
              // If no error, proceed to enter OTP
              await this.page.waitForTimeout(3000);
              await this.bosLoginPage.enterOTP('7982');
              await this.bosLoginPage.clickOtpSubmit();
              otpEntered = true;
              break; // Exit retry loop on success
            } catch (retryError) {
              if (attempt === maxRetries) {
                throw retryError;
              }
              test.info(`Attempt ${attempt} failed, retrying...`);
              await this.page.reload({ waitUntil: 'networkidle' });
              await this.page.waitForTimeout(2000);
            }
          }
          
          if (!otpEntered) {
            throw new Error('Failed to enter OTP after maximum retries');
          }
        } else {
          await this.bosLoginPage.clickEmailLogin();
          await this.bosLoginPage.setUserName(dataMap.USERNAME);
          await this.bosLoginPage.clickEmailContinue();
          await this.bosLoginPage.setPassword(dataMap.PASSWORD);
          await this.bosLoginPage.clickNewSubmit();
        }
        await this.page.waitForTimeout(5000);
        test.info('login is done via hamberger on BOS page');
        const url = await this.util.getCurrentUrl();
        if (url.includes('sanity')) {
          test.info('Credentials:- ' + dataMap.USERNAME);
        }
      } catch (e) {
        try {
          if (!this.page.isClosed()) {
            await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
          }
        } catch (screenshotError) {
          // Page might be closed, skip screenshot
        }
        test.log(TestLogger.Status.FAIL, 'Password layer is not appearing after Entering Mobile/Email on BOS Homepage');
        throw e;
      }
    } else {
      try {
        if (!this.page.isClosed()) {
          await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
        }
      } catch (screenshotError) {
        // Page might be closed, skip screenshot
      }
      test.log(TestLogger.Status.FAIL, 'login layer is not appearing via Hamberger on BOS Homepage');
      throw new Error('login layer is not appearing via Hamberger on BOS Homepage');
    }
  }

  /* below method is used to register new user via seamless login/register screen */
  async seamlessRegisterViaMobile(test, dataMap, user_type, url) {
    const isLoginSection = await this.bosLoginPage.isLoginSectionDisplay();
    if (isLoginSection) {
      const maxRetries = 3;
      let otpEntered = false;
      
      for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
          await this.bosLoginPage.setMobile(dataMap.MOBILE);
          await this.bosLoginPage.clickMobileContinue();
          
          // Wait a bit for error messages to appear
          await this.page.waitForTimeout(2000);
          
          // Check for session expired or OTP generation limit exceeded
          if (await this.bosLoginPage.isSessionExpiredError() || await this.bosLoginPage.otpGenerationLimitExceeded()) {
            test.info(`Session expired or OTP limit exceeded (attempt ${attempt}/${maxRetries}). Reloading page and retrying...`);
            
            if (attempt < maxRetries) {
              await this.page.reload({ waitUntil: 'networkidle' });
              await this.page.waitForTimeout(2000);
              // Continue to next iteration to retry
              continue;
            } else {
              throw new Error(`OTP generation limit exceeded or session expired after ${maxRetries} attempts`);
            }
          }
          
          // If no error, proceed to enter OTP
          await this.bosLoginPage.enterOTP('7982');
          await this.bosLoginPage.clickOtpSubmit();
          otpEntered = true;
          break; // Exit retry loop on success
        } catch (retryError) {
          if (attempt === maxRetries) {
            throw retryError;
          }
          test.info(`Attempt ${attempt} failed, retrying...`);
          await this.page.reload({ waitUntil: 'networkidle' });
          await this.page.waitForTimeout(2000);
        }
      }
      
      if (!otpEntered) {
        throw new Error('Failed to enter OTP after maximum retries');
      }
      await this.page.waitForTimeout(3000);
      await this.page.waitForLoadState('domcontentloaded');
      if (await this.bosLoginPage.isRegisterDisplayed()) {
        await this.bosLoginPage.doRegistration(dataMap.USERNAME, dataMap.PASSWORD, dataMap.USER_TYPE);
      } 
      else if (await this.bosLoginPage.isBuyerLayerDisplayed()) {
        await this.bosLoginPage.isEmailVisible(dataMap.PASSWORD);
        if (await this.bosLoginPage.isCityVisible()) {
          await this.bosLoginPage.enterCity();
        }
        await this.bosLoginPage.isUsertypeVisible(dataMap.USER_TYPE);
        await this.bosLoginPage.clickBuyerLayerContinue();
      } 
      else if (await this.bosLoginPage.isSessionExpiredError()) {
        await this.page.waitForTimeout(5000);
        await this.page.reload();
      } 
      else if (await this.bosLoginPage.checkDealer() || await this.bosLoginPage.checkOwner()) {
        await this.page.goto(url + '/my99acres/editProfile');
        await this.page.waitForTimeout(3000);
        try {
          await this.desktopHome.clickDeleteUser();
          await this.page.goto(url + '/do/buyourservices');
          
          // Retry logic for OTP generation limit exceeded
          const maxRetriesDelete = 3;
          let mobileContinueSuccess = false;
          
          for (let attempt = 1; attempt <= maxRetriesDelete; attempt++) {
            try {
              await this.bosLoginPage.setMobile(dataMap.MOBILE);
              await this.bosLoginPage.clickMobileContinue();
              
              // Wait a bit for error messages to appear
              await this.page.waitForTimeout(2000);
              
              // Check for session expired or OTP generation limit exceeded
              if (await this.bosLoginPage.isSessionExpiredError() || await this.bosLoginPage.otpGenerationLimitExceeded()) {
                test.info(`Session expired or OTP limit exceeded after user deletion (attempt ${attempt}/${maxRetriesDelete}). Reloading page and retrying...`);
                
                if (attempt < maxRetriesDelete) {
                  await this.page.reload({ waitUntil: 'networkidle' });
                  await this.page.waitForTimeout(2000);
                  // Continue to next iteration to retry
                  continue;
                } else {
                  throw new Error(`OTP generation limit exceeded or session expired after ${maxRetriesDelete} attempts`);
                }
              }
              
              mobileContinueSuccess = true;
              break; // Exit retry loop on success
            } catch (retryError) {
              if (attempt === maxRetriesDelete) {
                throw retryError;
              }
              test.info(`Attempt ${attempt} failed after user deletion, retrying...`);
              await this.page.reload({ waitUntil: 'networkidle' });
              await this.page.waitForTimeout(2000);
            }
          }
          
          if (!mobileContinueSuccess) {
            throw new Error('Failed to proceed after mobile continue after maximum retries');
          }
          
          if (await this.bosLoginPage.isRegisterDisplayed()) {
            await this.bosLoginPage.doRegistration(dataMap.USERNAME, dataMap.PASSWORD, dataMap.USER_TYPE);
          } else {
            await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
            test.log(TestLogger.Status.FAIL, 'Registration layer is not appearing on BOS Homepage for Deleted User');
          }
          if (user_type && user_type.toLowerCase() === 'owner') {
            await this.bosLoginPage.enterOTP('7982');
            await this.bosLoginPage.clickOtpSubmit();
          }
        } catch (e) {
          await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
          test.log(TestLogger.Status.FAIL, e.message);
        }
      } 
      else {
        await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
        test.log(TestLogger.Status.FAIL, 'Registration / Buyer layer is not appearing via Mobile Number');
        throw new Error('Registration / Buyer layer is not appearing via Mobile Number');
      }
    } 
    else {
      await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
      test.log(TestLogger.Status.FAIL, 'login layer is not appearing via Hamberger on BOS Homepage');
    }
    await this.util.verifyTextwithScreenshot(await this.bosLoginPage.checkRegistration(user_type), 'Registration is Done', 'Validating registartion is done or Not', test);
    await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
  }

  /* below user is registered via homepage */
  async registerViaHomepage(test, dataMap) {
    if (await this.bosLoginPage.isHomepageRegistrationAppearing()) {
      await this.bosLoginPage.enterName(dataMap.HEADINGS);
      await this.bosLoginPage.enterEmail(dataMap.PASSWORD);
      await this.bosLoginPage.setRealEstate();
      await this.bosLoginPage.clickCheckbox();
    } else {
      await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
      test.log(TestLogger.Status.FAIL, 'Registration layer is not appearing on  Website Homepage');
      throw new Error('Registration layer is not appearing on  Website Homepage');
    }
  }

  /* below method is used to register new user via seamless login/register screen on Msite */
  async seamlessRegisterViaMobileonMsite(test, dataMap) {
    
    const user = (!dataMap.USER_TYPE || dataMap.USER_TYPE.trim() === '') ? 'Owner' : dataMap.USER_TYPE;
    const isLoginSection = await this.bosLoginPage.isLoginSectionDisplay();
    if (isLoginSection) {
      const maxRetries = 3;
      let otpEntered = false;
      
      for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
          await this.bosLoginPage.setMobile(dataMap.MOBILE);
          await this.bosLoginPage.clickMobileContinue();
          
          // Wait a bit for error messages to appear
          await this.page.waitForTimeout(2000);
          
          // Check for session expired or OTP generation limit exceeded
          if (await this.bosLoginPage.isSessionExpiredError() || await this.bosLoginPage.otpGenerationLimitExceeded()) {
            test.info(`Session expired or OTP limit exceeded (attempt ${attempt}/${maxRetries}). Reloading page and retrying...`);
            
            if (attempt < maxRetries) {
              await this.page.reload({ waitUntil: 'networkidle' });
              await this.page.waitForTimeout(2000);
              // Continue to next iteration to retry
              continue;
            } else {
              throw new Error(`OTP generation limit exceeded or session expired after ${maxRetries} attempts`);
            }
          }
          
          // If no error, proceed to enter OTP
          await this.page.waitForTimeout(3000);
          await this.bosLoginPage.enterOTP('7982');
          await this.bosLoginPage.clickOtpSubmit();
          otpEntered = true;
          break; // Exit retry loop on success
        } catch (retryError) {
          if (attempt === maxRetries) {
            throw retryError;
          }
          test.info(`Attempt ${attempt} failed, retrying...`);
          await this.page.reload({ waitUntil: 'networkidle' });
          await this.page.waitForTimeout(2000);
        }
      }
      
      if (!otpEntered) {
        throw new Error('Failed to enter OTP after maximum retries');
      }
      await this.bosLoginPage.waitUntilRegisterDisplayed();
      if (await this.bosLoginPage.isRegisterDisplayed()) {
        await this.bosLoginPage.enterName(dataMap.USERNAME);
        await this.bosLoginPage.enterEmail(dataMap.PASSWORD);
        await this.bosLoginPage.enterCityMsite();
        await this.bosLoginPage.selectUserType(dataMap.USER_TYPE);
        await this.bosLoginPage.clickCheckbox();
        await this.page.waitForTimeout(3000);
        await this.bosLoginPage.clickMsiteContinueButton();
      } else if (await this.bosLoginPage.isBuyerLayerMsite()) {
        await this.bosLoginPage.enterCityMsite();
        await this.bosLoginPage.selectUserType(dataMap.USER_TYPE);
        await this.bosLoginPage.clickBuyerLayerSubmitMsite();
      } else if (!(await this.bosLoginPage.checkOwnerMSite())) {
        await this.page.goto('https://www.99acres.com/profile/editProfile');
        await this.page.waitForTimeout(4000);
        await this.page.locator('(//img[@draggable=\'false\'])[1]').click();
        await this.page.waitForTimeout(4000);
        await this.page.locator('//*[text()=\'Yes, Please continue to delete\']').click();
        await this.page.waitForTimeout(4000);
        await this.util.verifyTextwithScreenshot(this.page.url(), 'https://www.99acres.com/', 'Validating that user is deleted on Msite', test);
        await this.page.goto('https://www.99acres.com/do/buyourservices');
        
        // Retry logic for OTP generation limit exceeded
        const maxRetriesDeleteMsite = 3;
        let mobileContinueSuccessMsite = false;
        
        for (let attempt = 1; attempt <= maxRetriesDeleteMsite; attempt++) {
          try {
            await this.bosLoginPage.setMobile(dataMap.MOBILE);
            await this.bosLoginPage.clickMobileContinue();
            
            // Wait a bit for error messages to appear
            await this.page.waitForTimeout(2000);
            
            // Check for session expired or OTP generation limit exceeded
            if (await this.bosLoginPage.isSessionExpiredError() || await this.bosLoginPage.otpGenerationLimitExceeded()) {
              test.info(`Session expired or OTP limit exceeded after user deletion on Msite (attempt ${attempt}/${maxRetriesDeleteMsite}). Reloading page and retrying...`);
              
              if (attempt < maxRetriesDeleteMsite) {
                await this.page.reload({ waitUntil: 'networkidle' });
                await this.page.waitForTimeout(2000);
                // Continue to next iteration to retry
                continue;
              } else {
                throw new Error(`OTP generation limit exceeded or session expired after ${maxRetriesDeleteMsite} attempts`);
              }
            }
            
            mobileContinueSuccessMsite = true;
            break; // Exit retry loop on success
          } catch (retryError) {
            if (attempt === maxRetriesDeleteMsite) {
              throw retryError;
            }
            test.info(`Attempt ${attempt} failed after user deletion on Msite, retrying...`);
            await this.page.reload({ waitUntil: 'networkidle' });
            await this.page.waitForTimeout(2000);
          }
        }
        
        if (!mobileContinueSuccessMsite) {
          throw new Error('Failed to proceed after mobile continue after maximum retries');
        }
        
        if (await this.bosLoginPage.isRegisterDisplayed()) {
          await this.bosLoginPage.enterName(dataMap.USERNAME);
          await this.bosLoginPage.enterEmail(dataMap.PASSWORD);
          await this.bosLoginPage.enterCityMsite();
          await this.bosLoginPage.selectUserType(dataMap.USER_TYPE);
          await this.bosLoginPage.clickCheckbox();
          await this.page.waitForTimeout(3000);
          await this.bosLoginPage.enterOTP('7982');
          await this.bosLoginPage.clickOtpSubmit();
          await this.page.waitForTimeout(3000);
        } else {
          await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
          test.log(TestLogger.Status.FAIL, 'Registration layer is not appearing via Mobile after deleting user');
          throw new Error('Registration layer is not appearing via Mobile after deleting user');
        }
      } else if (await this.bosLoginPage.checkOwnerMSite()) {
        // Empty block - no action needed
      } else {
        await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
        test.log(TestLogger.Status.FAIL, 'Registration layer is not appearing via Mobile');
        throw new Error('Registration layer is not appearing via Mobile');
      }
    } else {
      await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
      test.log(TestLogger.Status.FAIL, 'login layer is not appearing via Hamberger on BOS Homepage');
      throw new Error('login layer is not appearing via Hamberger on BOS Homepage');
    }
  }

  async oldLoginMsite(dataMap, test) {
    if (await this.bosLoginPage.msiteLoginLayerDisplayed()) {
      if (!dataMap.USERNAME || dataMap.USERNAME.trim() === '') {
        await this.bosLoginPage.setMsiteMobileOld(dataMap.MOBILE);
        await this.bosLoginPage.clickMsiteContinueOld();
        await this.bosLoginPage.setMsiteOtpOld(dataMap.PASSWORD);
      } else {
        await this.bosLoginPage.setMsiteUsernameOld(dataMap.USERNAME);
        await this.bosLoginPage.clickMsiteContinueOld();
        await this.bosLoginPage.setMsitePasswordOld(dataMap.PASSWORD);
      }
      await this.bosLoginPage.clickMsiteContinueOld();
    } else {
      await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
      test.log(TestLogger.Status.FAIL, 'old login layer is not appearing after clicking buy button');
    }
  }
}

module.exports = BOSLoginBusiness;
