// Business Logic: BOSmsiteRevamp
// Converted from: src/main/java/com/bos/businessLogic/BOSmsiteRevamp.java

const path = require('path');
const fs = require('fs');
const MsiteBOSRevampHomePage = require('../../pagesObject/BOS/MsiteBOSRevampHomePage');
const MsiteBOSRevampPaymentMethodPage = require('../../pagesObject/BOS/MsiteBOSRevampPaymentMethodPage');
const MsiteBOSRevampCartPage = require('../../pagesObject/BOS/MsiteBOSRevampCartPage');
const MsiteBOSRevampLoginPage = require('../../pagesObject/BOS/MsiteBOSRevampLoginPage');
const DbOperations = require('./DbOperations');
const CommonUtils = require('../../utils/commonUtils');
const TestLogger = require('../../utils/testLogger');
const configLoader = require('../../utils/configLoader');

class BOSmsiteRevamp {
  constructor(page, utils) {
    this.page = page;
    this.utils = utils;
    this.util = new CommonUtils(page);
    this.MsiteHome = new MsiteBOSRevampHomePage(page, utils);
    this.method = new MsiteBOSRevampPaymentMethodPage(page, utils);
    this.cart = new MsiteBOSRevampCartPage(page, utils);
    this.login = new MsiteBOSRevampLoginPage(page, utils);
    this.operation = new DbOperations(page);
  }

  static BOS_EXPECTED_IMAGES_PATH = path.join(process.cwd(), '/Images/BOS/Expected/');
  static CONFIG_FILE_NAME = 'sanity';
  static PORTTESTDB = configLoader.getConfig('portTestDB') || '';
  static PORTNO = configLoader.getConfig('portno') || '';
  static USERNAME = configLoader.getConfig('userNameTestDB') || '';
  static PASSWORD = configLoader.getConfig('passwordTestDB') || '';

  /* 1. #################### Owner HomePage Validation ###################### */
  async ownerHomeValidation(dataMap, test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('< 25 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.bosHomePageValidation(dataMap, test);
    await this.util.verifyText(String(await this.MsiteHome.isAdvancePackTuple()), 'true', 'validating advance packs are appearing or not', test);
    await this.util.verifyText(String(await this.MsiteHome.isAssistPackContainer()), 'true', 'validating assist packs are appearing or not', test);
    await this.util.verifyText(await this.MsiteHome.getViewAllButton(), 'View all plans', 'verify All Plans button on BOS page', test);
    await this.util.verifyText(await this.MsiteHome.getReqCallbackButton(), 'Get callback from us', 'verify request callback is appearing or not', test);
    await this.faq(dataMap, test);
  }

  /* 2. #################### Owner HomePage Validation withLogin ###################### */
  async ownerHomeValidationWithLogin(dataMap, test) {
    await this.loginFromHambergerBOS(test, dataMap);
    await this.validateHomePageAfterLoggedIn(dataMap, test);
  }

  /* ########## validation of bottom sheet ################ */
  async validateBottomSheet(dataMap, test) {
    const isBottomSheet = await this.MsiteHome.isBottomSheetAppearing();
    if (isBottomSheet) {
      const bottomSheetHeader = await this.MsiteHome.getBottomSheetHeader();
      const bottomSheetSubheader = await this.MsiteHome.getBottomSheetSubHeader();
      const userTypeHeading = await this.MsiteHome.getUserTypeHeading();
      await this.util.verifyText(bottomSheetHeader, 'Get your customised plan', 'verifying bottom sheet\'s heading', test);
      await this.util.verifyText(bottomSheetSubheader, 'Share your property details to get yours', 'verifying bottom sheet\'s subheading', test);
      await this.util.verifyText(userTypeHeading, 'You are an', 'verifying user type\'s heading', test);
      const AllUser = await this.MsiteHome.getUsers();
      await this.util.verifyText(AllUser, 'Owner, Dealer, Builder', 'All Users From Homepage :- ', test);
      await this.util.verifyText(await this.MsiteHome.checkOwnerSelection(), 'owner is selected by default', 'owner is selected by default or not', test);
      const prefHeading = await this.MsiteHome.getPrefHeading();
      await this.util.verifyText(prefHeading, 'Looking to', 'verify preference heading', test);
      const allPreference = await this.MsiteHome.getPreference();
      await this.util.verifyText(allPreference, 'Sell, Rent/Lease, Paying Guest (PG)', 'All Preference From BOS Homepage :- ', test);
      await this.util.verifyText(await this.MsiteHome.checkSellSelection(), 'sell is selected by deafult', 'verify sell is selected by default as preference', test);
      const resComHeading = await this.MsiteHome.getResComHeading();
      await this.util.verifyText(resComHeading, 'Property Type', 'verify resCom heading', test);
      const allResCom = await this.MsiteHome.getAllRESCOM();
      await this.util.verifyText(allResCom, 'Residential, Commercial', 'All RES_COM :- ', test);
      const priceHeading = await this.MsiteHome.getPriceHeading();
      await this.util.verifyText(priceHeading, 'Property Price', 'verify price range heading', test);
      const allPrice = await this.MsiteHome.getAllPriceRange();
      await this.util.verifyText(allPrice, '< 25 Lacs, 25 - 50 Lacs, 50 - 75 Lacs, 75 Lacs - 1.5 Cr, > 1.5 Cr', 'All Price Range :- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Bottom Sheet is not displaying');
    }
  }

  /* 3. ####### Select Owner Preference and Packs Tuple Validation ######### */
  async selectPreferenceAndPacksTupleValidation(dataMap, test) {
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTuple(dataMap, test);
    await this.advancePlusPackTuple(dataMap, test);
    await this.assistPackTuple(dataMap, test);
    await this.assistPlusPackTuple(dataMap, test);
  }

  /* 4. #################### Purchase Owner Advance Pack ###################### */
  async purcahseAdvancePack(dataMap, test) {
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTuple(dataMap, test);
    await this.page.waitForTimeout(3000);
    await this.MsiteHome.AdvanceViewDetailBtn();
    await this.MsiteHome.verifyMonth(dataMap.MONTHS);
    await this.MsiteHome.clickOnBuyAdvancePackOption();
    await this.loginFromBOS(dataMap);
    await this.page.waitForTimeout(4000);
    await this.cartPage(dataMap, test);
    await this.MsiteHome.clickOnPayment();
    await this.confirmPay(dataMap, test);
    if (await this.validateServer()) {
      await this.payuPayment(dataMap, test);
      await this.thankyouPageValidation(dataMap, test);
    } else {
      await this.MsiteHome.clickMakePayment();
      await this.util.verifyText(await this.MsiteHome.checkPayuPage(), 'payu page is apeparing', 'verifying payu page is appearing or not', test);
    }
  }

  /* 5. #################### Purchase Owner Advance Plus Pack ################# */
  async purcahseAdvancePlusPack(dataMap, test) {
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePlusPackTuple(dataMap, test);
    await this.MsiteHome.AdvancePlusViewDetailBtn();
    await this.MsiteHome.clickOnBuyAdvancePlusPackOption();
    await this.loginFromBOS(dataMap);
    await this.page.waitForTimeout(5000);
    await this.cartPage(dataMap, test);
    await this.MsiteHome.clickOnPayment();
    await this.confirmPay(dataMap, test);
    if (await this.validateServer()) {
      await this.payuPayment(dataMap, test);
      await this.thankyouPageValidation(dataMap, test);
    } else {
      await this.MsiteHome.clickMakePayment();
      await this.util.verifyText(await this.MsiteHome.checkPayuPage(), 'payu page is apeparing', 'verifying payu page is appearing or not', test);
    }
  }

  /* 6. #################### Purchase Owner Assist Pack ######################## */
  async purcahseAssistPack(dataMap, test) {
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.page.waitForTimeout(3000);
    await this.assistPackTuple(dataMap, test);
    await this.MsiteHome.AssistViewDetailBtn();
    await this.MsiteHome.clickOnBuyAssistPackOption();
    await this.loginFromBOS(dataMap);
    await this.page.waitForTimeout(5000);
    await this.cartPage(dataMap, test);
    await this.MsiteHome.clickOnPayment();
    await this.confirmPay(dataMap, test);
    if (await this.validateServer()) {
      await this.payuPayment(dataMap, test);
      await this.thankyouPageValidation(dataMap, test);
    } else {
      await this.MsiteHome.clickMakePayment();
      await this.util.verifyText(await this.MsiteHome.checkPayuPage(), 'payu page is apeparing', 'verifying payu page is appearing or not', test);
    }
  }

  /* 7. #################### Purchase Owner Assist Plus Pack #################### */
  async purcahseAssistPlusPack(dataMap, test) {
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.assistPlusPackTuple(dataMap, test);
    await this.MsiteHome.AssistPlusViewDetailBtn();
    await this.MsiteHome.clickOnBuyAssistPlusPackOption();
    await this.loginFromBOS(dataMap);
    await this.page.waitForTimeout(5000);
    await this.cartPage(dataMap, test);
    await this.MsiteHome.clickOnPayment();
    await this.confirmPay(dataMap, test);
    if (await this.validateServer()) {
      await this.payuPayment(dataMap, test);
      await this.thankyouPageValidation(dataMap, test);
    } else {
      await this.MsiteHome.clickMakePayment();
      await this.util.verifyText(await this.MsiteHome.checkPayuPage(), 'payu page is apeparing', 'verifying payu page is appearing or not', test);
    }
  }

  /* 8. #################### Dealer Homepage Validations #################### */
  async dealerHomePageValidation(dataMap, test) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.dealerPacksValidation(dataMap, test);
  }

  /* 9. #################### Request Information Form #################### */
  async requestInformationFormValidation(dataMap, test) {
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.page.waitForTimeout(2000);
    const isFormButtonClicked = await this.MsiteHome.clickOnRequestInfoLink();
    if (isFormButtonClicked) {
      await this.requestInformationForm(dataMap, test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Request Information Form Link is Not Coming on Mobile BOS Homepage');
    }
  }

  /* 10. ################## Login With Username #################### */
  async emailLogin(test, dataMap) {
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTuple(dataMap, test);
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.loginFromBOS(dataMap);
      const IsCartPage = await this.cart.isMyCartHeader();
      if (IsCartPage) {
        test.log(TestLogger.Status.PASS, 'This is a Cart page and login Successfully');
      } else {
        test.log(TestLogger.Status.FAIL, 'This is not Cart page and login Unsuccessfully');
      }
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /* 11. ################## Login With Mobile Number OTP #################### */
  async loginWithMobileNumber(test, dataMap) {
    await this.bosHomePageValidation(dataMap, test);
    await this.advancePackTuple(dataMap, test);
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.loginWithMobile(test, dataMap);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /* 12. ################## Owner Profile Conversion #################### */
  async ownerRegistrationAndProfileConversion(test, dataMap) {
    await this.advancePackTuple(dataMap, test);
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.registration(dataMap, test);
      await this.ownerProfileConversionAfterRegistration(dataMap, test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /* 13. ################## Dealer Profile Conversion #################### */
  async dealerRegistrationAndProfileConversion(test, dataMap) {
    await this.bosHomePageValidation(dataMap, test);
    await this.advancePackTuple(dataMap, test);
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.registration(dataMap, test);
      await this.dealerBuilderProfileConversion(dataMap, test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /* 14. ################## Multiple Email Id link login #################### */
  async multipleEmailLinkedProfileLogin(test, dataMap) {
    await this.advancePackTuple(dataMap, test);
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.LoginViaUsernamePasswordForMultipleZ(dataMap, test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /* 15. ################## Missed Call Layer Validation #################### */
  async missedcallLayerValidation(test, dataMap) {
    await this.bosHomePageValidation(dataMap, test);
    await this.advancePackTuple(dataMap, test);
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.loginViaMissedCall(dataMap, test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /* 16. ################## Reset Password Layer Validation #################### */
  async resetPasswordLayerValidation(test, dataMap) {
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTuple(dataMap, test);
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.resetPasswordLayer(dataMap, test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /* 17. ################## Builder Profile Conversion #################### */
  async builderRegistrationAndProfileConversion(test, dataMap) {
    await this.bosHomePageValidation(dataMap, test);
    await this.advancePackTuple(dataMap, test);
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.registration(dataMap, test);
      await this.dealerBuilderProfileConversion(dataMap, test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /* 18. ################## Empty Cart Validation #################### */
  async emptyCartValidation(test, dataMap) {
    await this.MsiteHome.selectPriceForPurchaseThePack(dataMap.PRICE_RANGE);
    await this.page.waitForTimeout(4000);
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.cart.clickOncartIcon();
    await this.emptyCart(dataMap, test);
  }

  /* ##########validate the default flow of dealer ############# */
  async dealerDefaultFlowValidtaion(test, dataMap) {
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.MsiteHome.clickViewAllButton();
    await this.MsiteHome.clickOnBuyAdvancePlusPackOption();
    await this.loginFromBOS(dataMap);
    await this.cartPage(dataMap, test);
    await this.MsiteHome.clickContinueOnCart();
    await this.MsiteHome.clickMakePayment();
    await this.MsiteHome.checkPayuPage();
  }

  /* ##################### validate recommended packs for owners residential sale ############## */
  async recommendedPacksValidationResSale(test, dataMap) {
    await this.MsiteHome.selectUser('Owner');
    await this.MsiteHome.selectResCom('Residential');
    await this.MsiteHome.selectPreferenceSellRentPg('Sell');
    await this.validateLessThan25LacRecommeded(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate25LacTo50LacRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate50LacTo75LacRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate75LacTo1CrRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validateGreaterThan1CrRecommended(test);
  }

  /* ####### validate recommended packs for residential rent packs ######## */
  async recommendedPacksValidationResRentPG(test, dataMap) {
    await this.MsiteHome.selectUser('Owner');
    await this.MsiteHome.selectResCom('Residential');
    await this.MsiteHome.selectPreferenceSellRentPg('Rent/Lease');
    await this.validateLessThan5KRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate5To15KRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate15to25KRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate25Kto40KRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.vaidateGreaterThan40KRecommended(test);
  }

  /* ############# validate commercial sell recommended packs ######################### */
  async recommendedPacksValidationCommSell(test, dataMap) {
    await this.MsiteHome.selectUser('Owner');
    await this.MsiteHome.selectResCom('Commercial');
    await this.MsiteHome.selectPreferenceSellRentPg('Sell');
    await this.MsiteHome.selectResCom('Commercial');
    await this.validateCommLessThan25LacRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validateComm25Lacto50LacRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validateComm50Lacto75LacRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validateComm75Lacto1CrRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validaeCommGreaterThan1CrRecommended(test);
  }

  async recommendedPacksValidationCommlease(test, dataMap) {
    await this.MsiteHome.selectUser('Owner');
    await this.MsiteHome.selectResCom('Commercial');
    await this.MsiteHome.selectPreferenceSellRentPg('Rent/Lease');
    await this.validateLessThan15KRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validateLEase15KTo25KRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate25Kto50KRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate50Kto75KRecommended(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validateGreaterThan75KRecommended(test);
  }

  /*######## below method is used to check bos flow from thankyou page########### */
  async thankyouPageValidation(test, dataMap) {
    await this.loginFromHambergerBOS(test, dataMap);
    await this.page.goto('https://www.99acres.com/postproperty/thankyou?prop_id=K64544176');
  }

  /*######## below method is used to check wrong Login flow########### */
  async wrongLoginFlow(test, dataMap) {
    await this.selectPreferenceAndPrice(dataMap, test);
    if (dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'owner') {
      await this.MsiteHome.buyAnyPack();
      await this.MsiteHome.clickOnBuyAdvancePlusPackOption();
      await this.loginFromBOS(dataMap);
      await this.util.verifyText(await this.MsiteHome.getMainMsg(), 'You are trying to purchase a Owner plan using a Dealer account!', 'validating main message on dealer purchase card', test);
      await this.util.verifyText(await this.MsiteHome.getSubMsg(), 'Login with an Owner account if you wish to purchase this plan or browse Dealer plans.', 'validating sub message on dealer purchase card', test);
      await this.util.verifyText(await this.MsiteHome.getBrowseText(), 'Browse Dealer Plans', 'validating text of browse button in case of dealer login while browsing owner plans', test);
      await this.MsiteHome.clickBrowseBtn();
    }
    if (dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'dealer') {
      await this.MsiteHome.clickViewAllButton();
      await this.MsiteHome.clickOnBuyAdvancePlusPackOption();
      await this.loginFromBOS(dataMap);
      await this.util.verifyText(await this.MsiteHome.getMainMsg(), 'You are trying to purchase a Dealer plan using a Owner account!', 'validating main message on dealer purchase card', test);
      await this.util.verifyText(await this.MsiteHome.getSubMsg(), 'Login with an Dealer account if you wish to purchase this plan or browse Owner plans.', 'validating sub message on dealer purchase card', test);
      await this.util.verifyText(await this.MsiteHome.getBrowseText(), 'Browse Owner Plans', 'validating text of browse button in case of owner login', test);
      await this.MsiteHome.clickBrowseBtn();
    }
  }

  /* #################### BOS landing page ############################## */
  async bosHomePageValidation(dataMap, test) {
    const isPageHeaderDisplay = await this.MsiteHome.isPageHeader();
    if (isPageHeaderDisplay) {
      await this.page.waitForTimeout(4000);
      const homepageHeader = await this.MsiteHome.getBosPageMainHeader();
      const homepageSubHeader = await this.MsiteHome.getBosPageMainSubHeader();
      const planCriteria = await this.MsiteHome.getPackCriteriaHeader();
      test.log(TestLogger.Status.INFO, 'Homepage Header :-' + homepageHeader);
      await this.util.verifyText(homepageSubHeader, 'Showing plans for', 'BOS Homepage SubHeader :- ', test);
      await this.page.waitForTimeout(5000);
      await this.util.verifyText(planCriteria.trim(), dataMap.PACK_CRITERIA.trim(), 'verify pack criteria', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'BOS Mobile Homepage is not displaying');
    }
    return isPageHeaderDisplay;
  }

  /* ######################### Select Preference ############################ */
  async selectPreferenceAndPrice(dataMap, test) {
    const isBottomSheet = await this.MsiteHome.isBottomSheetAppearing();
    if (isBottomSheet) {
      await this.MsiteHome.selectUser(dataMap.USER_TYPE);
      if (dataMap.PREFERENCE && dataMap.PREFERENCE.includes('Paying')) {
        await this.MsiteHome.selectPreferenceSellRentPg('Rent/Lease');
        await this.MsiteHome.selectPreferenceSellRentPg(dataMap.PREFERENCE);
      } else {
        await this.MsiteHome.selectPreferenceSellRentPg(dataMap.PREFERENCE);
      }
      await this.MsiteHome.selectResCom(dataMap.RES_COM);
      if (dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'Dealer') {
        await this.MsiteHome.clickOnSuggestor('Noida');
        await this.MsiteHome.clickOnCurrentViewPlanButton();
      } else {
        await this.page.waitForTimeout(4000);
        await this.MsiteHome.selectPriceForPurchaseThePack(dataMap.PRICE_RANGE);
        await this.page.waitForTimeout(4000);
        await this.MsiteHome.clickOnCurrentViewPlanButton();
        const selfHeader = await this.MsiteHome.getSelfServiceHeader();
        const siteBack = await this.MsiteHome.getSitBackAssistPlanHeader();
        await this.util.verifyText(selfHeader, 'Self service plans to improve buyer responses & views', 'Selfservice Header :- ', test);
        await this.util.verifyText(siteBack, 'Sit back and relax with these assisted plans', 'Sit Back assist Header :- ', test);
      }
    } else {
      test.log(TestLogger.Status.FAIL, 'Preference and Price Range Section is not displaying');
    }
  }

  async validateHomePageAfterLoggedIn(dataMap, test) {
    await this.util.verifyText(await this.MsiteHome.getPackCriteriaHeader(), dataMap.PACK_CRITERIA.trim(), 'validating bottom sheet is getting closed for loggedIn user', test);
    await this.MsiteHome.buyAnyPack();
    await this.MsiteHome.clickOnBuyAdvancePlusPackOption();
    await this.util.verifyText(await this.MsiteHome.validatePropInCart(), 'appearing', 'validate property is appearing or not on cart page for loggedIn user', test);
    await this.MsiteHome.clickContinueOnCart();
    await this.MsiteHome.clickMakePayment();
    await this.util.verifyText(await this.MsiteHome.checkPayuPage(), 'payu page is apeparing', 'validate payu page is appearing or not', test);
  }

  /* #################### Advance Pack Tuple ############################## */
  async advancePackTuple(dataMap, test) {
    const isAdvanceTuple = await this.MsiteHome.isAdvancePackTuple();
    await this.page.waitForTimeout(4000);
    if (isAdvanceTuple) {
      await this.advancePackTupleValidation(dataMap, test);
      if (dataMap.TEST_CASE_NAME && (dataMap.TEST_CASE_NAME.includes('reset') || dataMap.TEST_CASE_NAME.includes('Email'))) {
        await this.MsiteHome.clickAdvancePackMorebenifitOption();
        await this.page.waitForTimeout(4000);
        await this.MsiteHome.clickOnBuyAdvancePackOption();
      }
    } else {
      test.log(TestLogger.Status.FAIL, 'Advance Pack Tuple is not displaying');
    }
  }

  /* #################### Advance Pack Tuple Validation ########### */
  async advancePackTupleValidation(dataMap, test) {
    const header = await this.MsiteHome.getAdvanceTupleHeader();
    const defaultHeader = await this.MsiteHome.getAdvancePackDefaultHeader();
    const validity = await this.MsiteHome.getAdvancePackValidity();
    const benefit_1 = await this.MsiteHome.getAdvancePackFirstBenefit();
    const benefit_2 = await this.MsiteHome.getAdvanceSecondBenefit();
    const benefit_3 = await this.MsiteHome.getAdvanceThirdBenefit();
    const actualPrice = await this.MsiteHome.getAdvancePackActualPrice();
    await this.MsiteHome.clickAdvancePackMorebenifitOption();
    const otherBenefit_1 = await this.MsiteHome.getFirstOtherBenefit();
    const otherBenefit_2 = await this.MsiteHome.getSecondOtherBenefit();
    const speedometerText = await this.MsiteHome.getSpeedometerText(dataMap.SPEEDOMETER_ID);
    await this.util.verifyText(speedometerText, dataMap.VISIBILITY.trim(), 'verify speedometer text on view detail page', test);
    await this.util.verifyText(benefit_1, dataMap.ADVANCED_EXP_FIRST_BENEFIT.trim(), 'verify first benefit of advance pack', test);
    await this.util.verifyText(benefit_2, dataMap.ADVANCED_EXP_SECOND_BENEFIT.trim(), 'verify second benefit of advance pack', test);
    await this.util.verifyText(benefit_3, dataMap.ADVANCED_EXP_THIRD_BENEFIT.trim(), 'verify third benefit of advance pack', test);
    await this.util.verifyText(otherBenefit_1, dataMap.OTHER_BENEFIT_FIRST.trim(), 'verify first other benefit of advance pack on plan detail page', test);
    await this.util.verifyText(otherBenefit_2, dataMap.OTHER_BENEFIT_SECOND.trim(), 'verify second other benefit of advance pack on plan detail page', test);
    await this.util.verifyText(header, 'Advanced', 'Advance Pack Tuple Header :- ', test);
    await this.util.verifyText(defaultHeader, 'Starter must-have plan for your listing', 'Advance Pack Defalt Header :- ', test);
    const cookies = await this.util.getCookieVal('99_ab');
    const Cookiesvalue = parseInt(cookies);
    await this.util.verifyText(validity, dataMap.PACK_VALIDITY, 'Advance Pack Validity for cookie value ' + Cookiesvalue, test);
    await this.util.verifyText(actualPrice, dataMap.STARTING_PRICE, 'Advance Pack Actual Price :- ', test);
    await this.MsiteHome.clickOnBackBtn();
  }

  /* #################### Advance Plus Pack Tuple ###################### */
  async advancePlusPackTuple(dataMap, test) {
    const isAdvanceTuple = await this.MsiteHome.isAdvancePackPlusTuple();
    await this.page.waitForTimeout(3000);
    if (isAdvanceTuple) {
      await this.advancePlusPackTupleValidation(dataMap, test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Advance Plus Pack Tuple is not displaying');
    }
  }

  /* #################### Advance Plus Pack Tuple Validation ########### */
  async advancePlusPackTupleValidation(dataMap, test) {
    const header = await this.MsiteHome.getAdvancePlusTupleHeader();
    const defaultHeader = await this.MsiteHome.getAdvancePlusPackDefaultHeader();
    const validity = await this.MsiteHome.getAdvancePlusPackValidity();
    const benefit_1 = await this.MsiteHome.getAdvancePlusFirstBenefitOption();
    const benefit_2 = await this.MsiteHome.getAdvancePlusSecondBenefitOption();
    const benefit_3 = await this.MsiteHome.getAdvancePlusThirdbenifitOption();
    const actualPrice = await this.MsiteHome.getAdvancePlusPackActualPrice();
    await this.MsiteHome.clickAdvancePlusPackMorebenifitOption();
    await this.page.waitForTimeout(3000);
    const otherBenefit_1 = await this.MsiteHome.getFirstOtherBenefitAdvancePlus();
    const otherBenefit_2 = await this.MsiteHome.getSecondOtherBenefitAdvancePlus();
    await this.util.verifyText(benefit_1, dataMap.ADVANCED_PLUS_EXP_FIRST_BENEFIT.trim(), 'verify first benefit of advance Plus pack', test);
    await this.util.verifyText(benefit_2, dataMap.ADVANCED_PLUS_EXP_SECOND_BENEFIT.trim(), 'verify second benefit of advance Plus pack', test);
    await this.util.verifyText(benefit_3, dataMap.ADVANCED_PLUS_EXP_THIRD_BENEFIT.trim(), 'verify third benefit of advance Plus pack', test);
    await this.util.verifyText(otherBenefit_1, dataMap.OTHER_BENEFIT_FIRST.trim(), 'verify first other benefit of advance Plus pack on plan detail page', test);
    await this.util.verifyText(otherBenefit_2, dataMap.OTHER_BENEFIT_SECOND.trim(), 'verify second other benefit of advance Plus pack on plan detail page', test);
    await this.util.verifyText(header, 'Advanced Plus', 'Advance Plus Pack Tuple Header :- ', test);
    await this.util.verifyText(defaultHeader, 'Reach buyers - both inside & outside 99Acres'.trim(), 'Advance Plus Pack Default Header :- ', test);
    await this.util.verifyText(validity, '4 Months', 'Advance Plus Pack Validity :- ', test);
    await this.util.verifyText(actualPrice, '₹5,898/- onwards ~ ₹48 / day cost for you', 'Advance Plus Pack Actual Price :- ', test);
    await this.MsiteHome.clickOnBackBtn();
  }

  /* #################### Assist Pack Tuple ###################### */
  async assistPackTuple(dataMap, test) {
    const isAssistTuple = await this.MsiteHome.isAssistPackTuple();
    await this.page.waitForTimeout(3000);
    if (isAssistTuple) {
      await this.assistPackTupleValidation(dataMap, test);
      await this.MsiteHome.isAssistPackTuple();
    } else {
      test.log(TestLogger.Status.INFO, 'Assist Pack Tuple is not displaying');
    }
  }

  /* #################### Assist Pack Tuple Validation ########### */
  async assistPackTupleValidation(dataMap, test) {
    const header = await this.MsiteHome.getAssistTupleHeader();
    const defaultHeader = await this.MsiteHome.getAssistPackDefaultHeader();
    const validity = await this.MsiteHome.getAssistPackValidity();
    const benefit_1 = await this.MsiteHome.getAssistFirstbenefitOption();
    const benefit_2 = await this.MsiteHome.getAssistSecondbenefitOption();
    const benefit_3 = await this.MsiteHome.getAssistThirdbenefitOption();
    const actualPrice = await this.MsiteHome.getAssistPackActualPrice();
    await this.MsiteHome.clickAssistPackMorebenifitOption();
    await this.page.waitForTimeout(4000);
    const otherBenefit_1 = await this.MsiteHome.getFirstOtherBenefitAssist();
    const otherBenefit_2 = await this.MsiteHome.getSecondOtherBenefitAssist();
    await this.util.verifyText(benefit_1, dataMap.ASSIST_EXP_FIRST_BENEFIT.trim(), 'verify first benefit of Assist pack', test);
    await this.util.verifyText(benefit_2, dataMap.ASSIST_EXP_SECOND_BENEFIT.trim(), 'verify second benefit of Assist pack', test);
    await this.util.verifyText(benefit_3, dataMap.ASSIST_EXP_THIRD_BENEFIT.trim(), 'verify third benefit of Assist pack', test);
    await this.util.verifyText(otherBenefit_1, dataMap.OTHER_BENEFIT_FIRST.trim(), 'verify first other benefit of Assist pack on plan detail page', test);
    await this.util.verifyText(otherBenefit_2, dataMap.OTHER_BENEFIT_SECOND.trim(), 'verify second other benefit of Assist pack on plan detail page', test);
    await this.util.verifyText(header, 'Assist', 'Assist Pack Tuple Header :- ', test);
    await this.util.verifyText(defaultHeader, 'The hassle-free plan. You get assistance', 'Assist Pack Defalt Header :- ', test);
    await this.util.verifyText(validity, '3 Months • 6 Months', 'Assist Pack Validity :- ', test);
    await this.util.verifyText(actualPrice, '₹11,999/- onwards ~ ₹132 / day cost for you', 'Assist Pack Actual Price :- ', test);
    await this.MsiteHome.clickOnBackBtn();
  }

  /* #################### Assist Plus Pack Tuple ###################### */
  async assistPlusPackTuple(dataMap, test) {
    const isAdvanceTuple = await this.MsiteHome.isAssistPlusPackTuple();
    await this.page.waitForTimeout(4000);
    if (isAdvanceTuple) {
      await this.assistPlusPackTupleValidation(dataMap, test);
      await this.MsiteHome.isAssistPlusPackTuple();
    } else {
      test.log(TestLogger.Status.FAIL, 'Assist Plus Pack Tuple is not displaying');
    }
  }

  /* #################### Assist Pack Tuple Validation ########### */
  async assistPlusPackTupleValidation(dataMap, test) {
    const header = await this.MsiteHome.getAssistPlusTupleHeader();
    const defaultHeader = await this.MsiteHome.getAssistPlusPackDefaultHeader();
    const validity = await this.MsiteHome.getAssistPlusPackValidity();
    const benefit_1 = await this.MsiteHome.getAssistPlusFirstBenefitOption();
    const benefit_2 = await this.MsiteHome.getAssistPlusSecondBenefitOption();
    const benefit_3 = await this.MsiteHome.getAssistPlusThirdBenefitOption();
    const actualPrice = await this.MsiteHome.getAssistPlusPackActualPrice();
    await this.MsiteHome.clickAssistPlusPackMorebenifitOption();
    await this.page.waitForTimeout(4000);
    const otherBenefit_1 = await this.MsiteHome.getFirstOtherBenefitAssistPlus();
    const otherBenefit_2 = await this.MsiteHome.getSecondOtherBenefitAssistPlus();
    await this.util.verifyText(benefit_1, dataMap.ASSIST_PLUS_EXP_FIRST_BENEFIT.trim(), 'verify first benefit of Assist Plus pack', test);
    await this.util.verifyText(benefit_2, dataMap.ASSIST_PLUS_EXP_SECOND_BENEFIT.trim(), 'verify second benefit of Assist Plus pack', test);
    await this.util.verifyText(benefit_3, dataMap.ASSIST_PLUS_EXP_THIRD_BENEFIT.trim(), 'verify third benefit of Assist Plus pack', test);
    await this.util.verifyText(otherBenefit_1, dataMap.OTHER_BENEFIT_FIRST.trim(), 'verify first other benefit of Assist Plus Pack on plan detail page', test);
    await this.util.verifyText(otherBenefit_2, dataMap.OTHER_BENEFIT_SECOND.trim(), 'verify second other benefit of Assist Plus Pack on plan detail page', test);
    await this.util.verifyText(header, 'Assist Plus', 'Assist Plus Pack Tuple Header :- ', test);
    await this.util.verifyText(defaultHeader, 'The best of all worlds. You get everything', 'Assist Plus Pack Defalt Header :- ', test);
    await this.util.verifyText(validity, '3 Months • 6 Months', 'Assist Plus Pack Validity :- ', test);
    await this.util.verifyText(actualPrice, '₹17,998/- onwards ~ ₹198 / day cost for you', 'Assist Plus Pack Actual Price :- ', test);
    await this.MsiteHome.clickOnBackBtn();
  }

  /* #################### compare the plans ###################### */
  async compareOwnerPlanOnBOSHomepage(dataMap, test) {
    const isComparePlanSection = await this.MsiteHome.isComparePlanSection();
    if (isComparePlanSection) {
      const header = await this.MsiteHome.getComparePlanHeader();
      const selfServiceHeader = await this.MsiteHome.getSelfServiceInComparePlanHeader();
      const AssistPlanHeader = await this.MsiteHome.getAssistPlanInComparePlanHeader();
      const allPlanHeader = await this.MsiteHome.getAllPlansHeader();
      const allBenifits = await this.MsiteHome.getAllPlanBenifit();
      const allDuration = await this.MsiteHome.getAllPlanDuration();
      const allBuyNowButton = await this.MsiteHome.getAllBuyNowButtons();
      const stillConfused = await this.MsiteHome.getStillConfusedTextWhatsapp();
      const whyUpgradeHeader = await this.MsiteHome.getWhyUpgradeMyPostingheader();
      const whySubHeader = await this.MsiteHome.getWhyUpgradeMyPostingSubheader();
      const getRentAggHeader = await this.MsiteHome.getRentAggWidgetHeader();
      const getRentAggSubHeader = await this.MsiteHome.getRentAggWidgetSubHeader();
      await this.MsiteHome.clickOnRentAggKnowMoreButton();
      const getWhyYouHappy = await this.MsiteHome.getWhyYouHappySectionHeader();
      await this.util.verifyText(header, 'Compare plans and benefits', 'Compare Plan Section Header :- ', test);
      await this.util.verifyText(selfServiceHeader, 'SELF SERVICE PLANS', 'Self Service Header In Compare Plan Secrion :- ', test);
      await this.util.verifyText(AssistPlanHeader, 'ASSISTED PLANS', 'Assist Plan Header In Compare Plan Secrion :- ', test);
      await this.util.verifyText(allBuyNowButton, 'View Details, View Details, View Details, View Details, View Details, View Details, View Details, View Details', 'All View Details Button :- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Owner Compare Plan Section is not displaying');
    }
    return '';
  }

  /* #################### FAQ ###################### */
  async faq(dataMap, test) {
    const isFAQ = await this.MsiteHome.isFAQ();
    if (isFAQ) {
      const header = await this.MsiteHome.getfaqHeader();
      await this.util.verifyText(header, 'Frequently Asked Questions', 'FAQ  Header :- ', test);
      await this.util.verifyText(await this.MsiteHome.validateFaqHorizontalView(), 'horizontal view is appearing', 'validating faq are appearing or not in horizontal view', test);
      await this.util.verifyText(await this.MsiteHome.checkFaqLayer(), 'faq layer is opening', 'validate faq layer is opening or not', test);
      await this.util.verifyText(String(await this.MsiteHome.FaqCloseBtn()), 'true', 'validating cross button is appearing or not on FAQ layer', test);
      await this.DisclaimerText(dataMap, test);
    } else {
      test.log(TestLogger.Status.FAIL, 'FAQ Section is not displaying');
      test.log(TestLogger.Status.FAIL, 'DisclaimerText Section is not displaying');
    }
  }

  async DisclaimerText(dataMap, test) {
    const isDisclaimerText = await this.MsiteHome.isDisclaimerBOX();
    if (isDisclaimerText) {
      await this.util.verifyText(await this.MsiteHome.getDisclaimerText(), dataMap.MOBILE, 'verifying disclaimer text on BOS homepage', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'DisclaimerText Section is not displaying');
    }
  }

  /* #################### dealer packs validation ############################ */
  async dealerPacksValidation(dataMap, test) {
    if (await this.MsiteHome.isDealerPack()) {
      await this.util.verifyText(await this.MsiteHome.validateDealetPackName(), 'Sachet Pack,Upto pack of 25,Get platinum pack for posting multiple properties and sell faster,', 'validating dealer pack\'s name and subheading', test);
      await this.util.verifyText(await this.MsiteHome.validateDealerPackSummary(), 'Upto 5X increase in buyer responses,Free verification & photoshoot*,Post any property(resale/rent/commercial),Applicable PAN India,Listing Duration: 2 months,3 months validity,', 'validating summary of dealer pack', test);
      await this.util.verifyText(await this.MsiteHome.getDefaultPrice(), '₹1,178/- onwards₹3350 71% Off', 'validating default price of dealer pack:- ', test);
      await this.util.verifyText(await this.MsiteHome.getViewAllButton(), 'View all plans', 'verify All Plans button on BOS page', test);
      await this.util.verifyText(await this.MsiteHome.getReqCallbackButton(), 'Get callback from us', 'verify request callback is appearing or not', test);
      await this.validateplanDetailsPageForDealer(test);
    } else {
      test.log(TestLogger.Status.FAIL, 'dealer plans are not appearing');
    }
  }

  /* ######## for validation of plan detail page of dealer ############### */
  async validateplanDetailsPageForDealer(test) {
    await this.MsiteHome.clickViewDetail();
    await this.util.verifyText(await this.MsiteHome.validate3Listings(), '3 Listings,₹1,178/-,Incl. GST,', 'validate 3 listings packs of dealer', test);
    await this.util.verifyText(await this.MsiteHome.validate5Listings(), '5 Listings,₹1,964/-,Incl. GST,', 'validate 5 listings packs of dealer', test);
    await this.util.verifyText(await this.MsiteHome.validate10Listings(), '10 Listings,₹3,929/-,Incl. GST,', 'validate 10 listings packs of dealer', test);
    await this.util.verifyText(await this.MsiteHome.validate25Listings(), '25 Listings,₹9,823/-,Incl. GST,', 'validate 25 listings packs of dealer', test);
    await this.util.verifyText(await this.MsiteHome.validateViewSampleBtn(), 'View sample and benefits', 'validating view sample button on plan detail page', test);
    await this.MsiteHome.clickOnBackBtn();
  }

  /* #################### Dealer Other Services ###################### */
  async dealerOtherServices(dataMap, test) {
    const isDealerOtherService = await this.MsiteHome.isDealerServiceWidget();
    if (isDealerOtherService) {
      const header = await this.MsiteHome.getDealerOtherServiceHeader();
      await this.validateTopDealerCard(dataMap, test);
      await this.validateNewProjectCard(dataMap, test);
      await this.validateFeaturedProjectCard(dataMap, test);
      await this.validateProjectGallCard(dataMap, test);
      await this.validateBannerCard(dataMap, test);
      await this.validatePremiumCard(dataMap, test);
      await this.validateRentalCard(dataMap, test);
      await this.validateFeaturedListingCard(dataMap, test);
      await this.validateDealerInFocusCard(dataMap, test);
      await this.util.verifyText(header, 'Additional Services for Dealers', 'Dealer Other Service Header :-', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Dealer Other Service Widget is not displaying');
    }
  }

  /* ############# Below method is used to validate top dealer card on dealer page ########## */
  async validateTopDealerCard(dataMap, test) {
    if (await this.MsiteHome.isTopDealerVisible()) {
      await this.util.verifyText(await this.MsiteHome.getTopDealerHeading(), 'Top Dealer', 'validate top dealer card\'s heading', test);
      await this.util.verifyText(await this.MsiteHome.getTopDealerSubheading(), dataMap.TOP_DEALER_SUBHEADING, 'validate top dealer card\'s subheading', test);
      await this.util.verifyText(await this.MsiteHome.isTDKnowMoreVisible(), 'appearing', 'verify know more link is appearing or not on top dealer card', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'top dealer card is not appearing on dealer page');
    }
  }

  /* #### below method is used to validate new project card on dealer homepage ### */
  async validateNewProjectCard(dataMap, test) {
    if (await this.MsiteHome.isNPcardVisible()) {
      await this.util.verifyText(await this.MsiteHome.getNPPlanHeader(), 'New Project', 'New project card Header :- ', test);
      await this.util.verifyText(await this.MsiteHome.getNPPlanDefaultText(), dataMap.NEWPROJECT_SUB_HEADING, 'new project card sub header ', test);
      await this.util.verifyText(await this.MsiteHome.getNPKnowMore(), 'Know more', 'verify know more link is appearing or not on new project card', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'New Project card is not appearing on dealer homepage');
    }
  }

  /* #################### validate featured project card ########################## */
  async validateFeaturedProjectCard(dataMap, test) {
    if (await this.MsiteHome.isFPVisible()) {
      await this.util.verifyText(await this.MsiteHome.getFPHeader(), 'Featured Project', 'Featured project card Header ', test);
      await this.util.verifyText(await this.MsiteHome.getFPSubHeader(), dataMap.FEATURED_PROJ_SUB_HEADING, 'Featured project card sub header ', test);
      await this.util.verifyText(await this.MsiteHome.getFPKnowMore(), 'Know more'.trim(), 'verify know more link is appearing or not on Featured project card', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'featured project card is not appearing');
    }
  }

  /* ######################## validate project gallery card ################## */
  async validateProjectGallCard(dataMap, test) {
    if (await this.MsiteHome.isProjGallCard()) {
      await this.util.verifyText(await this.MsiteHome.getProjGallHeader(), 'Project Gallery', 'Project Gallery card Header', test);
      await this.util.verifyText(await this.MsiteHome.getProjGallSubHeader(), dataMap.PROJECT_GALL_SUB_HEADING.trim(), 'Project Gallery card subheader ', test);
      await this.util.verifyText(await this.MsiteHome.getProjGallKnowMore(), 'Know more', 'Project Gallery card Know More :- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Project Gallery card is not visible');
    }
  }
  
  async validateBannerCard(dataMap, test) {
    if (await this.MsiteHome.isBannerCardVisible()) {
      await this.page.waitForTimeout(4000);
      await this.util.verifyText(await this.MsiteHome.getBannerHeader(), 'Banners', 'Banner card Header', test);
      await this.util.verifyText(await this.MsiteHome.getBannerSubHeader(), dataMap.BANNER_SUB_HEADING.trim(), 'Banner card subheader ', test);
      await this.util.verifyText(await this.MsiteHome.getBannerKnowMore(), 'Know more', 'Banner card Know More', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Banner card is not visible');
    }
  }

  /* ####################### validate premium card ########################### */
  async validatePremiumCard(dataMap, test) {
    if (await this.MsiteHome.isPremiumVisible()) {
      await this.util.verifyText(await this.MsiteHome.getPremiumPlanHeader(), 'Premium Plan', 'Dealer Premium Other Service Header :- ', test);
      await this.util.verifyText(await this.MsiteHome.getPremiumPlanDefaultText(), dataMap.PREMIUM_SUB_HEADING, 'Dealer Premium Other Service subheader ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'premium card is not visible');
    }
  }

  /* ####################### validate rental agreement card ########################### */
  async validateRentalCard(dataMap, test) {
    if (await this.MsiteHome.isRentalVisible()) {
      await this.util.verifyText(await this.MsiteHome.getRentalHeader(), 'Rental Agreement', 'validate Rental card header', test);
      await this.util.verifyText(await this.MsiteHome.getRentalSubHeader(), dataMap.RENTAL_SUB_HEADING, 'validate Rental card subheader ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'rental agreement card is not visible');
    }
  }

  /* ####################### validate featured listing card ########################### */
  async validateFeaturedListingCard(dataMap, test) {
    if (await this.MsiteHome.isFLVisible()) {
      await this.util.verifyText(await this.MsiteHome.getFLHeader(), 'Featured Listing', 'featured listing card header', test);
      await this.util.verifyText(await this.MsiteHome.getFLSubHeader(), dataMap.FEATURED_LIST_SUB_HEADING.trim(), 'featured listing card subheader', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'featured listing card is not visible');
    }
  }

  /* ####################### validate dealer in focus card ########################### */
  async validateDealerInFocusCard(dataMap, test) {
    if (await this.MsiteHome.isDIFVisible()) {
      await this.util.verifyText(await this.MsiteHome.getDIFPlanHeader(), 'Dealer in Focus', 'dealer in focus card header', test);
      await this.util.verifyText(await this.MsiteHome.getDIFPlanDefaultText(), dataMap.DEALERINFOCUS_SUB_HEADING.trim(), 'dealer in focus card subheader', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'featured listing card is not visible');
    }
  }

  /* #################### Request Information Form ###################### */
  async requestInformationForm(dataMap, test) {
    const isRequestInfoForm = await this.MsiteHome.isRequestInformationForm();
    if (isRequestInfoForm) {
      const header = await this.MsiteHome.getRequestInformationHeader();
      const subHeader = await this.MsiteHome.getRequestInformationSubHeader();
      await this.util.verifyText(header, 'Request information', 'Request Information Form Header', test);
      await this.util.verifyText(subHeader, 'Request a callback to know more about our services', 'Request Information Form SubHeader', test);
      await this.util.verifyText(await this.MsiteHome.getWhatsppText(), 'I agree to be contacted by 99Acres and others for similar properties or related services via WhatsApp, phone, sms, e-mail etc.', 'validating whatsapp message on request callbak page', test);
      await this.MsiteHome.setName('Test Request');
      await this.MsiteHome.setEmail('testemail@99acres.com');
      await this.MsiteHome.clickOnCityDropdown();
      await this.MsiteHome.selectCity('Noida');
      await this.MsiteHome.selectClass(dataMap.COOKIE);
      await this.MsiteHome.setMobile('1122228818');
      await this.MsiteHome.clickOnSendRequstButton();
      if (await this.MsiteHome.backButtonDisplayed()) {
        await this.util.verifyText('form is submitted', 'form is submitted', 'validating that request form is submitted or not', test);
      }
    } else {
      test.log(TestLogger.Status.FAIL, 'Request Information Form is not displaying');
    }
  }

  /* #################### Cart Page ###################### */
  async cartPage(dataMap, test) {
    let priceRange;
    const isCartPage = await this.cart.isMyCartHeader();
    if (isCartPage) {
      await this.page.waitForTimeout(5000);
      const header = await this.cart.getMyCartHeader();
      if (dataMap.USER_TYPE && dataMap.USER_TYPE === 'Dealer') {
        priceRange = await this.cart.getPriceRangeTextforDealer();
      } else {
        priceRange = await this.cart.getPriceRangeText();
      }
      const yourCartHeader = await this.cart.getYourCartHeader();
      const productPrice = await this.cart.getProductPrice();
      const packName = await this.cart.getPackName();
      const GST = await this.cart.getGst();
      await this.util.verifyText(header, 'My Cart', 'Cart Page Header :- ', test);
      await this.util.verifyText(priceRange, dataMap.TOTAL_PACK_PRICE, 'Price Range text :- ', test);
      await this.util.verifyText(yourCartHeader, 'Review your order', 'Your Cart Header :- ', test);
      await this.util.verifyText(productPrice, dataMap.PACK_PRICE, 'Validate Pack Price', test);
      await this.util.verifyText(GST, dataMap.GST_PRICE, 'Validate Discount Text', test);
      await this.util.verifyText(packName, dataMap.PACK_NAME_COUNT, 'Validate Pack Name and listing count', test);
      await this.util.verifyText(await this.cart.getMsgHeading(), 'You do not have a posted property to upgrade!', 'verifying heading of message on cart page', test);
      await this.util.verifyText(await this.cart.getMsgSubHeading(), dataMap.CART_MSG, 'verifying SubHeading of message on cart page', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Cart Page Form is not displaying');
    }
  }

  async confirmPay(dataMap, test) {
    const isPayPage = await this.cart.pay();
    if (isPayPage) {
      await this.page.waitForTimeout(2000);
      const paymentoption = await this.cart.getPaymentOption();
      await this.util.verifyText(await this.cart.getConfirmPageHeading(), 'Confirm and pay', 'Verifying Payment Option\'s Page Heading :- ', test);
      await this.util.verifyText(paymentoption, 'Credit Card,EMI,Net Banking,Wallet/QR,Debit Card,UPI,100% safe and secure payments using', 'Verifying Payment Options Available', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Confirm and Pay Page Form is not displaying');
    }
  }

  /* #################### Empty Cart Page ################# */
  async emptyCart(dataMap, test) {
    const isEmptyCart = await this.cart.isEmptyCart();
    if (isEmptyCart) {
      const header = await this.cart.getEmptyCartHeader();
      await this.util.verifyText(header, 'My Cart', 'Empty Cart Page Header :- ', test);
      await this.cart.clickOnBrowsePlanButton();
      await this.util.verifyText(await this.MsiteHome.getBottomSheetHeader(), 'Get your customised plan', 'validate BOS page is appearing or not', test);
    } else {
      test.log(TestLogger.Status.INFO, 'Empty Cart is displaying');
    }
  }

  /* #################### GST Form and Validation ################# */
  async gstForValidation(dataMap, test) {
    await this.cart.clickEnterGST();
    const isGSTForm = await this.cart.isGSTForm();
    if (isGSTForm) {
      const header = await this.cart.getGstLayerHeader();
      const subHeader = await this.cart.getGtLayerSubHeader();
      await this.util.verifyText(header, '#', 'Empty Cart Page Header :- ', test);
      await this.util.verifyText(subHeader, '#', 'Empty Cart Page SubHeader :- ', test);
      await this.cart.setGst('HHHAHHAA6667A');
      await this.cart.setGstAddress('Noida');
      await this.cart.selectGstCity('Noida');
      const gstState = await this.cart.getGstState();
      test.log(TestLogger.Status.PASS, 'GST State :- ' + gstState);
      await this.cart.clickOnAddGstDetailsButton();
    } else {
      test.log(TestLogger.Status.FAIL, 'GST Form is not displaying');
    }
    return '';
  }

  /* #################### Payment Method Page ################# */
  async paymentMethodPage(dataMap, test) {
    const isPaymentMethod = await this.method.isPaymentMethodPage();
    if (isPaymentMethod) {
      const header = await this.method.getPaymentMethodPageHeader();
      const subHeader = await this.method.getPaymentMethodPageSubHeader();
      const allMethod = await this.method.getAllPaymentOption();
      await this.method.selectPaymentOptions('Credit Card');
      const orderSammuryText = await this.method.getOrderSummury();
      await this.util.verifyText(header, '#', 'Payment Method Page Header :- ', test);
      await this.util.verifyText(subHeader, '#', 'Payment Method Page SubHeader :- ', test);
      await this.util.verifyText(allMethod, '#', 'Payment Method Page Header :- ', test);
      await this.util.verifyText(orderSammuryText, '#', 'Order Sammury Text :- ', test);
      await this.method.clickOnProceedToPayment();
    } else {
      test.log(TestLogger.Status.INFO, 'Payment Method Page is displaying');
    }
    return '';
  }

  /* #################### Fill Payu Details ######### */
  async payuPayment(dataMap, test) {
    await this.method.fillCardNo('5123 4567 8901 2346');
    await this.method.fillExpiry('0521');
    await this.method.fillCvv('123');
    await this.method.fillName('Infoedge India Ltd');
    await this.method.clickOnProceedButton();
    await this.method.fillOTP('123456');
    await this.method.clickOnPayButton();
  }

  /* ###### Subscription Thankyou Page After Successful payment ############ */
  async thankyouPageValidation(dataMap, test) {
    const isPage = await this.method.isThankyouPage();
    if (isPage) {
      const header = await this.method.getthankyouPageHeader();
      const defaultText = await this.method.getDefaultText();
      const packCount = await this.method.getPacksCount();
      const packName = await this.method.getPacksNameInTuple();
      const validity = await this.method.getPacksValidity();
      const orderDetailsText = await this.method.getOrderDetailsText();
      await this.util.verifyText(header, '#', 'Thankyou Page Header :- ', test);
      await this.util.verifyText(defaultText, '#', 'Thankyou Page Default Text :- ', test);
      await this.util.verifyText(packName, '#', 'Pack Name :- ', test);
      await this.util.verifyText(validity, '#', 'Validity Of Pack :- ', test);
      await this.util.verifyText(orderDetailsText, '#', 'Order Details Text :- ', test);
      test.log(TestLogger.Status.PASS, 'Pack Count :- ' + packCount);
      await this.method.clickOnViewYourPlansButton();
      await this.method.clickOnGoHomePageButtons();
    } else {
      test.log(TestLogger.Status.FAIL, 'Mobile BOS Thankyou Page is not displaying');
    }
    return '';
  }

  /* ################# Validate Pack Price ############ */
  async validatePackPrice(test, data, pack) {
    await this.page.waitForTimeout(2000);
    const txt = data;
    const price = await this.MsiteHome.validatePack();
    console.log('price =' + price);
    let price2 = price.replace(/ incl. GST/g, '').replace(/\/- onwards/g, '');
    console.log('Price2 =' + price2);
    const text = price2.replace(/₹/g, '').replace(/,/g, '').trim();
    console.log('Text =' + text);
    if (text === txt) {
      test.log(TestLogger.Status.PASS, pack);
    } else {
      test.log(TestLogger.Status.FAIL, 'Pack price on live -->' + text);
      test.log(TestLogger.Status.FAIL, 'Expected pack price -->' + txt);
    }
    await this.page.waitForTimeout(2000);
  }

  async validateDetailPage(test, data, pack) {
    const txt = data;
    const price = await this.MsiteHome.getPrice();
    if (txt === price) {
      test.log(TestLogger.Status.PASS, pack);
    } else {
      test.log(TestLogger.Status.FAIL, 'Pack price on live -->' + price);
      test.log(TestLogger.Status.FAIL, 'Expected pack price -->' + data);
    }
  }

  async validateDetailPagesData(test, pack1, pack2, pack3, pack4, p1, p2, p3, p4) {
    await this.MsiteHome.clickOnpack1();
    await this.validateDetailPage(test, pack1, p1);
    await this.util.pageNavigateBackword();
    await this.MsiteHome.clickOnpack2();
    await this.validateDetailPage(test, pack2, p2);
    await this.MsiteHome.clickOnBackBtn();
    await this.MsiteHome.clickOnpack3();
    await this.validateDetailPage(test, pack3, p3);
    await this.MsiteHome.clickOnBackBtn();
    await this.MsiteHome.clickOnpack4();
    await this.validateDetailPage(test, pack4, p4);
    await this.MsiteHome.clickOnBackBtn();
  }

  /* ################# Validate Residential Pack Price ############ */
  async validateResidentialSale(test, dataMap) {
    await this.MsiteHome.selectUser('Owner');
    await this.MsiteHome.selectResCom('Residential');
    await this.MsiteHome.selectPreferenceSellRentPg('Sell');
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.validateLessThan25Lac(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate25LacTo50Lac(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate50LacTo75Lac(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate75LacTo1Cr(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validateGreaterThan1Cr(test);
  }

  /* ################# Validate Residential Rental/PG Pack Price ############ */
  async validateResidentialRentPG(test, dataMap) {
    await this.MsiteHome.selectUser('Owner');
    await this.MsiteHome.selectResCom('Residential');
    await this.MsiteHome.selectPreferenceSellRentPg('Rent/Lease');
    await this.validateLessThan5K(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate5To15K(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate15to25K(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate25Kto40K(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.vaidateGreaterThan40K(test);
  }

  /* ################# Validate Residential PG Pack Price ############ */
  async validateResidentialPG(test, dataMap) {
    await this.MsiteHome.selectUser('Owner');
    await this.MsiteHome.selectResCom('Residential');
    await this.MsiteHome.selectPreferenceSellRentPg('Paying Guest (PG)');
    await this.validateLessThan5K(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate5To15K(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate15to25K(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate25Kto40K(test);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.vaidateGreaterThan40K(test);
  }

  /* ################# Validate Commercial Sale Pack Price ############ */
  async validateCommercialSale(test, dataMap) {
    await this.MsiteHome.selectUser('Owner');
    await this.MsiteHome.selectResCom('Commercial');
    await this.MsiteHome.selectPreferenceSellRentPg('Sell');
    await this.MsiteHome.selectResCom('Commercial');
    await this.validateCommLessThan25Lac(test, dataMap.COOKIE);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validateComm25Lacto50Lac(test, dataMap.COOKIE);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validateComm50Lacto75Lac(test, dataMap.COOKIE);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validateComm75Lacto1Cr(test, dataMap.COOKIE);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validaeCommGreaterThan1Cr(test, dataMap.COOKIE);
  }

  /* ################# Validate Commercial Lease Pack Price ############ */
  async validateCommercialLease(test, dataMap) {
    await this.MsiteHome.selectUser('Owner');
    await this.MsiteHome.selectResCom('Commercial');
    await this.MsiteHome.selectPreferenceSellRentPg('Rent/Lease');
    await this.validateLessThan15K(test, dataMap.COOKIE);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validateLEase15KTo25K(test, dataMap.COOKIE);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate25Kto50K(test, dataMap.COOKIE);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validate50Kto75K(test, dataMap.COOKIE);
    await this.MsiteHome.clickOnShowingplansFor();
    await this.validateGreaterThan75K(test, dataMap.COOKIE);
  }

  /* ################# Commercial Lease Pack Price ############ */
  async validateLessThan15K(test, cookieVal) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price < 15K');
    await this.MsiteHome.selectPriceForPurchaseThePack('< 15000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    if (parseInt(cookieVal) < 50) {
      await this.validatePackPrice(test, '999 6298 10499 13598', 'Advanced - 999, Advanced Plus - 6298, Assist - 10499, Assist Plus - 13598');
    } else {
      await this.validatePackPrice(test, '999 7498 10499 13598', 'Advanced - 999, Advanced Plus - 7498, Assist - 10499, Assist Plus - 13598');
    }
  }

  async validateLessThan15KRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('< 15000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusCommSell(), 'true', 'validate advance plus recommended packs for commercial lease for < 15000', test);
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusCommSell(), 'true', 'validate assist plus pack for commercial lease for < 15000', test);
  }

  async validateLEase15KTo25K(test, cookieVal) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 15K-25K');
    await this.MsiteHome.selectPriceForPurchaseThePack('15000 - 25000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    if (parseInt(cookieVal) < 50) {
      await this.validatePackPrice(test, '3798 6298 10499 13598', 'Advanced - 6298, Advanced Plus - 6298, Assist - 10499, Assist Plus - 13598');
    } else {
      await this.validatePackPrice(test, '3798 7498 10499 13598', 'Advanced - 6298, Advanced Plus - 7498, Assist - 10499, Assist Plus - 13598');
    }
  }

  async validateLEase15KTo25KRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('15000 - 25000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusCommSell(), 'true', 'validate advance plus recommended packs for commercial lease for 15000 - 25000', test);
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusCommSell(), 'true', 'validate assist plus recommended packs for commercial lease for 15000 - 25000', test);
  }

  async validate25Kto50K(test, cookieVal) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 25K - 50 K');
    await this.MsiteHome.selectPriceForPurchaseThePack('25000 - 50000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    if (parseInt(cookieVal) < 50) {
      await this.validatePackPrice(test, '4499 6998 11899 15599', 'Advanced - 4499, Advanced Plus - 6998, Assist - 11899, Assist Plus - 15599');
    } else {
      await this.validatePackPrice(test, '4499 8499 11899 15599', 'Advanced - 4499, Advanced Plus - 8499, Assist - 11899, Assist Plus - 15599');
    }
  }

  async validate25Kto50KRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('25000 - 50000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusCommSell(), 'true', 'validate advance plus recommended packs for commercial lease for 25000 - 50000', test);
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusCommSell(), 'true', 'validate assist plus pack for commercial lease for 25000 - 50000', test);
  }

  async validate50Kto75K(test, cookieVal) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 50K -75K');
    await this.MsiteHome.selectPriceForPurchaseThePack('50000 - 75000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    if (parseInt(cookieVal) < 50) {
      await this.validatePackPrice(test, '5999 8498 13998 17999', 'Advanced - 5999, Advanced Plus - 8498, Assist - 13998, Assist Plus - 17999');
    } else {
      await this.validatePackPrice(test, '5999 11499 13998 17999', 'Advanced - 5999, Advanced Plus - 11499, Assist - 13998, Assist Plus - 17999');
    }
  }

  async validate50Kto75KRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('50000 - 75000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusCommSell(), 'true', 'validate advance plus recommended packs for commercial lease for 50000 - 75000', test);
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusCommSell(), 'true', 'validate assist plus pack for commercial lease for 50000 - 75000', test);
  }

  async validateGreaterThan75K(test, cookieVal) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price >75K');
    await this.MsiteHome.selectPriceForPurchaseThePack('> 75000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    if (parseInt(cookieVal) < 50) {
      await this.validatePackPrice(test, '5999 8498 13998 20999', 'Advanced - 599, Advanced Plus - 8498, Assist - 13998, Assist Plus - 20999 for cookie < 50');
    } else {
      await this.validatePackPrice(test, '5999 11499 13998 20999', 'Advanced - 599, Advanced Plus - 11499, Assist - 13998, Assist Plus - 20999 for cookie > 50');
    }
  }

  async validateGreaterThan75KRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('> 75000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusCommSell(), 'true', 'validate advance plus recommended packs for commercial lease for > 75000', test);
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusCommSell(), 'true', 'validate assist plus pack for commercial lease for > 75000', test);
  }

  /* ################# Commercial Sale Pack Price ############ */
  async validateCommLessThan25Lac(test, cookieVal) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price <25Lac');
    await this.MsiteHome.selectPriceForPurchaseThePack('< 25 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    if (parseInt(cookieVal) < 50) {
      await this.validatePackPrice(test, '2999 6998 12399 14999', 'Advanced - 2999, Advanced Plus - 6998, Assist - 12399, Assist Plus - 14999 For Cookie value < 50');
    } else {
      await this.validatePackPrice(test, '2999 8799 12399 14999', 'Advanced - 2999, Advanced Plus - 8799, Assist - 12399, Assist Plus - 14999 For Cookie value > 50');
    }
  }

  async validateCommLessThan25LacRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('< 25 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusCommSell(), 'true', 'validate advance plus recommended packs for commercial sell for < 25 Lacs', test);
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusCommSell(), 'true', 'validate assist plus pack for commercial sell for < 25 Lacs', test);
  }

  async validateComm25Lacto50Lac(test, cookieVal) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 25Lac -50Lac');
    await this.MsiteHome.selectPriceForPurchaseThePack('25 - 50 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    if (parseInt(cookieVal) < 50) {
      await this.validatePackPrice(test, '4499 6998 12399 14999', 'Advanced - 4499, Advanced Plus - 6998, Assist - 12399, Assist Plus - 14999 For Cookie value < 50');
    } else {
      await this.validatePackPrice(test, '4499 8799 12399 14999', 'Advanced - 4499, Advanced Plus - 8799, Assist - 12399, Assist Plus - 14999 For Cookie value > 50');
    }
  }

  async validateComm25Lacto50LacRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('25 - 50 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusCommSell(), 'true', 'validate advance plus recommended packs for commercial sell for 25 - 50 Lacs', test);
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusCommSell(), 'true', 'validate assist plus pack for commercial sell for 25 - 50 Lacs', test);
  }

  async validateComm50Lacto75Lac(test, cookieVal) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 50Lac-75Lac');
    await this.MsiteHome.selectPriceForPurchaseThePack('50 - 75 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    if (parseInt(cookieVal) < 50) {
      await this.validatePackPrice(test, '5199 7698 13998 16999', 'Advanced - 5199, Advanced Plus - 7698, Assist - 13998, Assist Plus - 16999 For Cookie value < 50');
    } else {
      await this.validatePackPrice(test, '5199 9999 13998 16999', 'Advanced - 5199, Advanced Plus - 9999, Assist - 13998, Assist Plus - 16999 For Cookie value > 50');
    }
  }

  async validateComm50Lacto75LacRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('50 - 75 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusCommSell(), 'true', 'validate advance plus recommended packs for commercial sell for 50 - 75 Lacs', test);
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusCommSell(), 'true', 'validate assist plus pack for commercial sell for 50 - 75 Lacs', test);
  }

  async validateComm75Lacto1Cr(test, cookieVal) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 75Lac - 1Cr');
    await this.MsiteHome.selectPriceForPurchaseThePack('75 Lacs - 1 Cr');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    if (parseInt(cookieVal) < 50) {
      await this.validatePackPrice(test, '5199 7698 13998 16999', 'Advanced - 5199, Advanced Plus - 7698, Assist - 13998, Assist Plus - 16999 For Cookie value < 50');
    } else {
      await this.validatePackPrice(test, '5199 9999 13998 16999', 'Advanced - 5199, Advanced Plus - 9999, Assist - 13998, Assist Plus - 16999 for Cookie value > 50');
    }
  }

  async validateComm75Lacto1CrRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('75 Lacs - 1 Cr');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusCommSell(), 'true', 'validate advance plus recommended packs for commercial sell for 75 Lacs - 1 Cr', test);
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusCommSell(), 'true', 'validate assist plus pack for commercial sell for 75 Lacs - 1 Cr', test);
  }

  async validaeCommGreaterThan1Cr(test, cookieVal) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price > 1Cr');
    await this.MsiteHome.selectPriceForPurchaseThePack('> 1 Cr');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    if (parseInt(cookieVal) < 50) {
      await this.validatePackPrice(test, '6998 9499 16498 28499', 'Advanced - 6998, Advanced Plus - 9499, Assist - 16498, Assist Plus - 28499 For Cookie value < 50');
    } else {
      await this.validatePackPrice(test, '6998 13499 16498 28499', 'Advanced - 6998, Advanced Plus - 13499, Assist - 16498, Assist Plus - 28499 For Cookie value > 50');
    }
  }

  async validaeCommGreaterThan1CrRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('> 1 Cr');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusCommSell(), 'true', 'validate advance plus recommended packs for commercial sell for >1 Cr', test);
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusCommSell(), 'true', 'validate assist plus pack for commercial sell for >1 Cr', test);
  }

  /* ################# Residential Rent/PG Pack Price ############ */
  async validateLessThan5K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price < 5K');
    await this.MsiteHome.selectPriceForPurchaseThePack('< 5000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.validatePackPrice(test, '499 798 6499', 'Advanced - 499, Advance Plus - 798, Assist - 6499');
  }

  async validateLessThan5KRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('< 5000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.validateRentRecommended(test, '< 5000');
  }

  async validate5To15K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 5K-15K');
    await this.MsiteHome.selectPriceForPurchaseThePack('5000 - 15000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.validatePackPrice(test, '698 1099 6499', 'Advanced - 698, Assist - 1099, Assist Plus - 6499');
  }

  async validate5To15KRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('5000 - 15000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.validateRentRecommended(test, '5000 - 15000');
  }

  async validate15to25K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 15K -25K');
    await this.MsiteHome.selectPriceForPurchaseThePack('15000 - 25000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.validatePackPrice(test, '899 1399 6499', 'Advanced - 899, Assist - 1399, Assist Plus - 6499');
  }

  async validate15to25KRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('15000 - 25000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.validateRentRecommended(test, '15000 - 25000');
  }

  async validate25Kto40K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 25K - 40K');
    await this.MsiteHome.selectPriceForPurchaseThePack('25000 - 40000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.validatePackPrice(test, '999 1598 6499', 'Advanced - 999, Assist - 1598, Assist Plus - 6499');
  }

  async validate25Kto40KRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('25000 - 40000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.validateRentRecommended(test, '25000 - 40000');
  }

  async vaidateGreaterThan40K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price > 40K');
    await this.MsiteHome.selectPriceForPurchaseThePack('> 40000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.validatePackPrice(test, '1299 1998 6499 11999', 'Advanced - 1299, Advanced Plus - 1998, Assist - 6499, Assist Plus - 11999');
  }

  async vaidateGreaterThan40KRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('> 40000');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.validateRentRecommended(test, '> 40000');
  }

  async validateRentRecommended(test, price) {
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusRentRecommended(), 'true', 'validate advanced plus is appearing recommended or not for ' + price, test);
  }

  /* ################# Residential Sale Pack Price ############ */
  /* ################# Validate Residential <25 Lac Pack Price ############ */
  async validateLessThan25Lac(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price < 25 Lac');
    await this.MsiteHome.selectPriceForPurchaseThePack('< 25 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    const cookies = await this.util.getCookieVal('99_ab');
    const Cookiesvalue = parseInt(cookies);
    if (Cookiesvalue <= 50) {
      await this.validatePackPrice(test, '1198 5898 11999 17998', 'Advanced - 1198, Advanced Plus - 5898, Assist - 11999, Assist Plus - 17998');
    }
    if (Cookiesvalue > 50) {
      await this.validatePackPrice(test, '999 5898 11999 17998', 'Advanced - 999, Advanced Plus - 5898, Assist - 11999, Assist Plus - 17998');
    }
  }

  /* ################# Validate Residential <25 Lac Recommended Packs ############ */
  async validateLessThan25LacRecommeded(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('< 25 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusRecommended(), 'true', 'validate assist plus is appearing recommended or not for <25 lacs', test);
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusRecommended(), 'true', 'validate advance plus is appearing recommended or not for <25 lacs', test);
  }

  /* ################# Validate Residential 25 to 50 Lac Pack Price ###### */
  async validate25LacTo50Lac(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 25 Lac - 50 Lac');
    await this.MsiteHome.selectPriceForPurchaseThePack('25 - 50 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    const cookies = await this.util.getCookieVal('99_ab');
    const Cookiesvalue = parseInt(cookies);
    if (Cookiesvalue <= 50) {
      await this.validatePackPrice(test, '1399 5898 11999 17998', 'Advanced - 1399, Advanced Plus - 5898, Assist - 11999, Assist Plus - 17998');
    }
    if (Cookiesvalue > 50) {
      await this.validatePackPrice(test, '2999 5898 11999 17998', 'Advanced - 2999, Advanced Plus - 5898, Assist - 11999, Assist Plus - 17998');
    }
  }

  /* ################# Validate Residential 25 to 50 Lac Recommended packs ###### */
  async validate25LacTo50LacRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('25 - 50 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusRecommended(), 'true', 'validate assist plus is appearing recommended or not for 25 to 50 Lac', test);
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusRecommended(), 'true', 'validate advance plus is appearing recommended or not for 25 to 50 Lac', test);
  }

  /* ################# Validate Residential 50 to 75 Lac Pack Price ####### */
  async validate50LacTo75Lac(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 50 Lac - 75 Lac');
    await this.MsiteHome.selectPriceForPurchaseThePack('50 - 75 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    const cookies = await this.util.getCookieVal('99_ab');
    const Cookiesvalue = parseInt(cookies);
    if (Cookiesvalue <= 50) {
      await this.validatePackPrice(test, '1598 6598 11999 17998', 'Advanced - 1598, Advanced Plus - 6598, Assist - 11999, Assist Plus - 17998');
    }
    if (Cookiesvalue > 50) {
      await this.validatePackPrice(test, '3498 6598 11999 17998', 'Advanced - 3498, Advanced Plus - 6598, Assist - 11999, Assist Plus - 17998');
    }
  }

  /* ################# Validate Residential 50 to 75 Lac Recommended packs ####### */
  async validate50LacTo75LacRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('50 - 75 Lacs');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusRecommended(), 'true', 'validate assist plus is appearing recommended or not for 50 to 75 Lac', test);
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusRecommended(), 'true', 'validate advance plus is appearing recommended or not for 50 to 75 Lac', test);
  }

  /* ################# Validate Residential 75 Lac to 1.5 Cr Pack Price ###### */
  async validate75LacTo1Cr(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 75 Lac - 1.5Cr');
    await this.MsiteHome.selectPriceForPurchaseThePack('75 Lacs - 1.5 Cr');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    const cookies = await this.util.getCookieVal('99_ab');
    const Cookiesvalue = parseInt(cookies);
    if (Cookiesvalue <= 50) {
      await this.validatePackPrice(test, '1798 6598 11999 17998', 'Advanced - 1798, Advanced Plus - 6598, Assist - 11999, Assist Plus - 17998');
    }
    if (Cookiesvalue > 50) {
      await this.validatePackPrice(test, '3498 6598 11999 17998', 'Advanced - 3498, Advanced Plus - 6598, Assist - 11999, Assist Plus - 17998');
    }
  }

  /* ################# Validate Residential 75 Lac to 1.5 Cr Recommended pack ###### */
  async validate75LacTo1CrRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('75 Lacs - 1.5 Cr');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusRecommended(), 'true', 'validate assist plus is appearing recommended or not for 75 Lac to 1.5 Cr', test);
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusRecommended(), 'true', 'validate advance plus is appearing recommended or not for 75 Lac to 1.5 Cr', test);
  }

  /* ################# Validate Residential More Than 1.5 Cr Pack Price ###### */
  async validateGreaterThan1Cr(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price >1.5 Cr');
    await this.MsiteHome.selectPriceForPurchaseThePack('> 1.5 Cr');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    const cookies = await this.util.getCookieVal('99_ab');
    const Cookiesvalue = parseInt(cookies);
    if (Cookiesvalue <= 50) {
      await this.validatePackPrice(test, '1998 6598 11999 24999', 'Advanced - 1998, Advanced Plus - 6598, Assist - 11999, Assist Plus - 24999');
    }
    if (Cookiesvalue > 50) {
      await this.validatePackPrice(test, '3498 6598 11999 24999', 'Advanced - 3499, Advanced Plus - 6598, Assist - 11999, Assist Plus - 24999');
    }
  }

  /* ################# Validate Residential More Than 1.5 Cr recommended pack###### */
  async validateGreaterThan1CrRecommended(test) {
    await this.MsiteHome.selectPriceForPurchaseThePack('> 1.5 Cr');
    await this.MsiteHome.clickOnCurrentViewPlanButton();
    await this.util.verifyText(await this.MsiteHome.checkAssistPlusRecommended(), 'true', 'validate assist plus is appearing recommended or not for More Than 1.5 Cr', test);
    await this.util.verifyText(await this.MsiteHome.checkAdvancePlusRecommended(), 'true', 'validate advance plus is appearing recommended or not for More Than 1.5 Cr', test);
  }

  /* ######################### Login From Hamberger BOS Mobile ############### */
  async loginFromHambergerBOS(test, dataMap) {
    let isLoggedInUser = false;
    await this.MsiteHome.clickOnHamburger();
    await this.MsiteHome.clickOnLoginRegister();
    await this.page.waitForTimeout(3000);
    const isLoginSection = await this.MsiteHome.isLoginSectionDisplay();
    if (isLoginSection) {
      await this.MsiteHome.clickLoginWithEmail();
      await this.MsiteHome.setUserName(dataMap.USERNAME);
      await this.MsiteHome.clickOnPayment();
      await this.MsiteHome.setPassword(dataMap.PASSWORD);
      isLoggedInUser = await this.MsiteHome.submitButton();
      await this.page.waitForTimeout(4000);
      const headerAfterLogin = await this.MsiteHome.getHEaderAfterLogin();
      if (!(headerAfterLogin.includes('Login/Register'))) {
        test.log(TestLogger.Status.PASS, 'Successfully logged IN');
        if (this.page.url().includes('sanity')) {
          test.info('Credentials:- ' + dataMap.USERNAME);
        }
        await this.page.goto('https://www.99acres.com/do/buyourservices');
        await this.page.waitForTimeout(6000);
      } else {
        test.log(TestLogger.Status.FAIL, 'login screen is not appearing from hamberger');
      }
    }
    return isLoggedInUser;
  }

  /* ########### login from BOS page ############ */
  async loginFromBOS(dataMap) {
    await this.MsiteHome.setUserName(dataMap.USERNAME);
    await this.MsiteHome.clickOnLoginNextButton();
    await this.MsiteHome.setPassword(dataMap.PASSWORD);
    await this.MsiteHome.submitButton();
  }

  /* ################## Login With Mobile #################### */
  async loginWithMobile(test, dataMap) {
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      test.log(TestLogger.Status.PASS, 'Login Layer is displaying');
      test.log(TestLogger.Status.PASS, 'Mobile :- ' + dataMap.MOBILE);
      console.log('##########' + dataMap.MOBILE);
      await this.login.setMobileForLogin(dataMap.MOBILE);
      await this.login.clickOnContinueButtonBOS();
      const currentUrl = this.page.url();
      if (!currentUrl.includes('99acres.com')) {
        await this.getOTPFromMobileVendorDetails(dataMap, test);
        await this.login.setOtp(dataMap.MOBILE_OTP);
        await this.login.clickOnVerifyButton();
      } else {
        test.log(TestLogger.Status.PASS, 'Environment Execution :- ' + 'This Is Live Environment We Can Not Vefiry OTP');
      }
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /*#################### Fetch OTP From Database ##########################################################*/
  async getOTPFromMobileVendorDetails(dataMap, test) {
    let mobileVendorDetailsData = '';
    const mobileNo = dataMap.MOBILE;
    const mobileNoWithCountryCode = '91-' + mobileNo;
    try {
      const mobileVendorDetailsQuery = 'SELECT * FROM sms_email.MOBILE_VENDOR_DETAILS WHERE MOBILE=\'' + mobileNoWithCountryCode + '\'';
      mobileVendorDetailsData = await this.operation.getSelectQuery(mobileVendorDetailsQuery, BOSmsiteRevamp.USERNAME, BOSmsiteRevamp.PASSWORD, BOSmsiteRevamp.PORTNO, BOSmsiteRevamp.PORTTESTDB);
    } catch (e) {
      test.log(TestLogger.Status.INFO, 'Exception in mobile vendors details ' + e);
    }
    if (mobileVendorDetailsData === '') {
      test.log(TestLogger.Status.INFO, 'OTP not coming');
    } else {
      console.log(mobileVendorDetailsData);
    }
    return mobileVendorDetailsData;
  }

  /* ################## Registration #################### */
  async registration(dataMap, test) {
    await this.login.clickOnRegistrationButton();
    const name = await this.util.randomName(7);
    const email = await this.util.randomEmail(8, 5);
    const password = await this.util.randomName(7);
    let mobileNum = String(await this.util.randomMobile()).replace('+91-', '');
    dataMap.MOBILE = mobileNum;
    await this.login.setName(name);
    await this.login.setEmail(email);
    await this.MsiteHome.setPassword(password);
    await this.login.setMobile(mobileNum);
    await this.login.clickOnRegisterButton();
    await this.page.waitForTimeout(2000);
    const currentUrl = this.page.url();
    if (!currentUrl.includes('99acres.com')) {
      await this.getOTPFromMobileVendorDetails(dataMap, test);
      await this.login.setOtp(dataMap.MOBILE_OTP);
      await this.login.clickOnVerifyButton();
      const thankYouLayer = await this.login.getThankYouLayerMessage();
      await this.util.verifyText(thankYouLayer, 'Please choose accurately. If ' + 'in future you wish to change this, it can only be done via the my profile ' + 'section on 99acres.', 'Thank You Layer Text :- ', test);
    } else {
      test.log(TestLogger.Status.PASS, 'Environment Execution :- ' + 'This Is Live Environment We Can Not Vefiry OTP');
    }
  }

  /* ##################### Owner Profile Conversion  ##############################*/
  async ownerProfileConversionAfterRegistration(dataMap, test) {
    const header = await this.login.getProfilePageHeader();
    await this.util.verifyText(header, '', 'Profile Page Header :- ', test);
    await this.login.selectUser('Owner');
    await this.login.selectCityFromDropDown(dataMap.Noida);
    const mobile = await this.login.getMobileText();
    test.log(TestLogger.Status.INFO, 'Mobile No :- ' + mobile);
    await this.login.clickOnSubmitBtn();
  }

  /* ##################### Dealer And Builder Profile Conversion  ##############################*/
  async dealerBuilderProfileConversion(dataMap, test) {
    const header = await this.login.getProfilePageHeader();
    await this.util.verifyText(header, '', 'Profile Page Header :- ', test);
    if (dataMap.TEST_CASE_NAME && dataMap.TEST_CASE_NAME.toLowerCase() === 'dealer') {
      await this.login.selectUser('Dealer');
    } else {
      await this.login.selectUser('Bilder');
    }
    await this.login.selectCityFromDropDown(dataMap.CITY);
    const mobile = await this.login.getMobileText();
    test.log(TestLogger.Status.INFO, 'Mobile No :- ' + mobile);
    await this.login.typeRandomCompanyName();
    await this.login.typeRandomCompanyAddress();
    await this.login.typeRandomCompanyAddress2();
    await this.login.typeRandomCompanyURL();
    await this.login.typeRandomCompanyProfile();
    await this.login.clickOnSubmitBtn();
  }

  /* ##################### Multiple Z type  ##############################*/
  async LoginViaUsernamePasswordForMultipleZ(dataMap, test) {
    await this.login.setMobileForLogin(dataMap.MOBILE);
    await this.login.clickOnContinueButtonBOS();
    await this.page.waitForTimeout(2000);
    const multipleZtypeCurtainHeader = await this.login.getMultipleEmailHeader();
    const subHeader = await this.login.getMultipleEmailSubHeader();
    await this.util.verifyText(multipleZtypeCurtainHeader, 'Multiple Email Ids linked', 'Multiple Z type Email Id Page Header :- ', test);
    await this.util.verifyText(subHeader, 'Multiple Email Ids linked', 'Multiple Z type Email Id Page Sub Header :- ', test);
    await this.login.setemailTextBoxOnMultipleEmail(dataMap.USERNAME);
    await this.login.setpPasswordTextBoxForMultipleEmail('PASSWORD');
    await this.login.multipleEmailSubmitButton();
  }

  /* ##################### Missed call login  ##############################*/
  async loginViaMissedCall(dataMap, test) {
    await this.login.setMobileForLogin(dataMap.MOBILE);
    await this.login.clickOnContinueButtonBOS();
    await this.page.waitForTimeout(2000);
    await this.login.clickOnMissedCallButton();
    const missedCallHeader = await this.login.getMissedCallLayerCurtainHeader();
    const mobileNumber = await this.login.getMobileNumberOnMissedCallLayer();
    await this.util.verifyText(missedCallHeader, 'Login via missed call', 'Login Missed Call Layer header :- ', test);
    test.log(TestLogger.Status.PASS, 'Mobile Number :- ' + mobileNumber);
    await this.login.clickOnCancelButtonOnMissedCallLayer();
    const textAfterGoBack = await this.login.getTextAfterGoBackButton();
    await this.util.verifyText(textAfterGoBack, 'Enter OTP', 'Text After Click on Go Back Button :- ', test);
  }

  /* ##################### Reset Password Layer  ##############################*/
  async resetPasswordLayer(dataMap, test) {
    await this.MsiteHome.setUserName(dataMap.USERNAME);
    await this.login.clickOnContinueButtonBOS();
    await this.login.clickOnResetPasswordButton();
    const resetPasswordHeader = await this.login.getResetPasswordLayerHeader();
    const resetPasswordSubHeader = await this.login.getResetPasswordLayerSubHeader();
    await this.util.verifyText(resetPasswordHeader, 'Forgot Password', 'Forget Password Page Header :- ', test);
    await this.util.verifyText(resetPasswordSubHeader, 'Enter your Email ID or Username to create a new password', 'Forget Password Page Sub Header :- ', test);
    await this.login.setsubmitEmail(dataMap.RESET_PASSWORD_EMAIL);
    await this.login.clickOnSubmitEmailButton();
    const textAfterSendEamil = await this.login.getSubmitSuccessfullText();
    test.log(TestLogger.Status.INFO, 'Text After Reset Password :- ' + textAfterSendEamil);
  }

  async validateServer() {
    const url = this.page.url();
    if (url.includes('sanity')) {
      return true;
    } else {
      return false;
    }
  }
}

module.exports = BOSmsiteRevamp;

