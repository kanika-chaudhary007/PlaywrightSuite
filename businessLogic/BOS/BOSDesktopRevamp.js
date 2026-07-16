// Business Logic: BOSDesktopRevamp
// Converted from: src/main/java/com/bos/businessLogic/BOSDesktopRevamp.java

const path = require('path');
const DesktopBOSRevampHomepage = require('../../pagesObject/BOS/DesktopBOSRevampHomepage');
const DesktopBOSRevampPaymentMethodPage = require('../../pagesObject/BOS/DesktopBOSRevampPaymentMethodPage');
const DesktopBOSRevampCartPage = require('../../pagesObject/BOS/DesktopBOSRevampCartPage');
const DesktopBOSRevampLoginPage = require('../../pagesObject/BOS/DesktopBOSRevampLoginPage');
const DesktopMy99PMakePaymentsLandingPage = require('../../pagesObject/BOS/DesktopMy99PMakePaymentsLandingPage');
const DbOperations = require('./DbOperations');
const CommonUtils = require('../../utils/commonUtils');
const TestLogger = require('../../utils/testLogger');
const configLoader = require('../../utils/configLoader');

class BOSDesktopRevamp {
  constructor(page) {
    this.page = page;
    this.util = new CommonUtils(page);
    this.desktopHome = new DesktopBOSRevampHomepage(page);
    this.method = new DesktopBOSRevampPaymentMethodPage(page);
    this.cart = new DesktopBOSRevampCartPage(page);
    this.login = new DesktopBOSRevampLoginPage(page);
    this.my99Page = new DesktopMy99PMakePaymentsLandingPage(page);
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
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.compareOwnerPlanOnBOSHomepage(dataMap, test);
    await this.faq(dataMap, test);
  }

  /*
   * 2. #################### Owner HomePage Validation withLogin
   * ######################
   */
  async ownerHomeValidationWithLogin(dataMap, test) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.compareOwnerPlanOnBOSHomepage(dataMap, test);
    await this.advancePackTupleForLogin(dataMap, test);
    await this.loginFromBOS(test, dataMap);
    // await this.faq(dataMap, test);
  }

  /* 3. ####### Select Owner Preference and Packs Tuple Validation ######### */
  async selectPreferenceAndPacksTupleValidation(dataMap, test) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.compareOwnerPlanOnBOSHomepage(dataMap, test);
    await this.advancePackTuple(dataMap, test);
  }

  /* 4. #################### Purchase Owner Advance Pack ###################### */
  async purcahseAdvancePack(dataMap, test) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTuple(dataMap, test);
    // await this.desktopHome.clickOnBuyAdvancePackOption();
    await this.cartPage(dataMap, test);
    await this.paymentMethodPage(dataMap, test);
    if (await this.validateServer()) {
      await this.payuPayment(dataMap, test);
      await this.thankyouPageValidation(dataMap, test);
    }
  }

  /* 5. #################### Purchase Owner Advance Plus Pack ################# */
  async purcahseAdvancePlusPack(dataMap, test) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePlusPackTuple(dataMap, test);
    // await this.desktopHome.clickOnBuyAdvancePlusPackOption();
    await this.cartPage(dataMap, test);
    await this.paymentMethodPage(dataMap, test);
    if (await this.validateServer()) {
      await this.payuPayment(dataMap, test);
      await this.thankyouPageValidation(dataMap, test);
    }
  }

  /*
   * 6. #################### Purchase Owner Assist Pack ########################
   */
  async purcahseAssistPack(dataMap, test) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.assistPackTuple(dataMap, test);
    // await this.desktopHome.clickOnBuyAssistPackOption();
    await this.cartPage(dataMap, test);
    await this.paymentMethodPage(dataMap, test);
    if (await this.validateServer()) {
      await this.payuPayment(dataMap, test);
      await this.thankyouPageValidation(dataMap, test);
    }
  }

  /*
   * 7. #################### Purchase Owner Assist Plus Pack ####################
   */
  async purcahseAssistPlusPack(dataMap, test) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.assistPlusPackTuple(dataMap, test);
    // await this.desktopHome.clickOnBuyAssistPlusPackOption();
    await this.cartPage(dataMap, test);
    await this.paymentMethodPage(dataMap, test);
    if (await this.validateServer()) {
      await this.payuPayment(dataMap, test);
      await this.thankyouPageValidation(dataMap, test);
    }
  }

  /* 8. #################### Dealer Homapage Validations #################### */
  async dealerHomePageValidation(dataMap, test) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndCityForDealer(dataMap, test);
    await this.dealerOtherServices(dataMap, test);
  }

  /* 9. #################### Request Information Form #################### */
  async requestInformationFormValidation(dataMap, test) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndCityForDealer(dataMap, test);
    await this.desktopHome.clickOnPremiumKnowMore();
    const isFormButtonClicked = await this.desktopHome.clickOnRequestInfoLink();
    if (isFormButtonClicked) {
      await this.requestInformationForm(dataMap, test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Request Information Form Link is Not Coming on Desktop BOS Homepage');
    }
  }

  /* 10. ################## Login With Username #################### */
  async emailLogin(test, dataMap) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTupleForLogin(dataMap, test);
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.loginFromBOS(test, dataMap);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /* 11. ################## Login With Mobile Number OTP #################### */
  async loginWithMobileNumber(test, dataMap) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTupleForLogin(dataMap, test);
    // await this.cart.clickOnProceedToPayment();
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.loginWithMobile(test, dataMap);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /* 12. ################## Owner Profile Conversion #################### */
  async ownerRegistrationAndProfileConversion(test, dataMap) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTupleForLogin(dataMap, test);
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.registration(dataMap, test);
      // await this.ownerProfileConversionAfterRegistration(dataMap, test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /* 13. ################## Dealer Profile Conversion #################### */
  async dealerRegistrationAndProfileConversion(test, dataMap) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTupleForLogin(dataMap, test);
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
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTupleForLogin(dataMap, test);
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
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTupleForLogin(dataMap, test);
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.loginViaMissedCall(dataMap, test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /*
   * 16. ################## Reset Password Layer Validation ####################
   */
  async resetPasswordLayerValidation(test, dataMap) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTupleForLogin(dataMap, test);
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
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTupleForLogin(dataMap, test);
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
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndPrice(dataMap, test);
    await this.advancePackTupleForLogin(dataMap, test);
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.loginFromBOS(test, dataMap);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }

    // await this.cart.clickOncartIcon();
    // await this.emptyCart(dataMap, test);
  }

  /* 18. ################## Hamburger Login Validation #################### */
  async hamburgerLoginValidation(test, dataMap) {
    await this.desktopHome.clickOnHamburger();
    await this.desktopHome.clickOnHamburgerLoginRegister();
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      await this.loginFromBOS(test, dataMap);
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /* #################### Advance Pack Tuple ############################## */
  async bosHomePageValidation(dataMap, test) {
    const isPageHeader = await this.desktopHome.isPageHeader();
    if (isPageHeader) {
      const subHeader = await this.desktopHome.getBosPageMainSubHeader();
      await this.util.verifyText(subHeader, 'REACH MORE BUYERS OR TENANTSGet upto 10X moreresponses on your postingsReach upto 91% more usersSocial media marketingRelationship manager', 'Verifying main heading of BOS page:- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'BOS Desktop Homepage is not displaying');
    }
    const isPlanForm = await this.desktopHome.isPlanForm();
    if (isPlanForm) {
      const planFormHeading = await this.desktopHome.getPlanFormHeading();
      await this.util.verifyText(planFormHeading, 'View best plans for your needs', 'verifying form heading', test);
      const users = await this.desktopHome.getUsers();
      await this.util.verifyText(users, 'Owner, Dealer, Builder', 'Verifying user class options', test);
      const preference = await this.desktopHome.getPreference();
      await this.util.verifyText(preference, 'Sell, Rent/Lease, Paying Guest (PG)', 'Verifying Preferences on Plan Form', test);
      const allPriceRange = await this.desktopHome.getAllPriceRange();
      await this.util.verifyText(allPriceRange, '< 25 Lacs, 25 - 50 Lacs, 50 - 75 Lacs, 75 Lacs - 1.5 Cr, > 1.5 Cr', 'Verifying Preferences on Plan Form', test);
      const allResCom = await this.desktopHome.getAllRESCOM();
      await this.util.verifyText(allResCom, 'Residential Property, Commercial Property', 'Verifying Residential/Commercial Options', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'BOS Plan Form is not displaying on homepage');
    }
  }

  /* ######################### Select Preference ############################ */
  async selectPreferenceAndPrice(dataMap, test) {
    const isPriceRangeSection = await this.desktopHome.isPreferenceSection();
    if (isPriceRangeSection) {
      await this.desktopHome.selectUser(dataMap.USER_TYPE);
      await this.desktopHome.selectPreferenceSellRentPg(dataMap.PREFERENCE);
      await this.desktopHome.selectResCom(dataMap.RES_COM);
      await this.desktopHome.selectPriceForPurchaseThePack(dataMap.PRICE_RANGE);
      await this.desktopHome.clickOnCurrentViewPlanButton();
      const allPlans = await this.desktopHome.getAllPlans();
      const selfHeader = await this.desktopHome.getSelfServiceHeader();
      const siteBack = await this.desktopHome.getSitBackAssistPlanHeader();
      await this.util.verifyText(allPlans, dataMap.ALL_PLANS, 'All Plans :- ', test);
      await this.util.verifyText(selfHeader, 'Self service plans to improve buyer responses', 'Selfservice Header :- ', test);

      await this.util.verifyText(siteBack, 'Sit back and relax with assisted plans', 'Site Back assist Header :- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Preference and Price Range Section is not displaying');
    }
  }

  /* ######################### Select Preference ############################ */
  async selectPreferenceAndCityForDealer(dataMap, test) {
    const isPriceRangeSection = await this.desktopHome.isPreferenceSection();
    if (isPriceRangeSection) {
      const allUser = (await this.desktopHome.getUsers()).replace(/,/g, '').replace(/ /g, '');
      await this.util.verifyText(allUser, 'OwnerDealerBuilder', 'All Users From Homepage :- ', test);
      await this.desktopHome.selectUser(dataMap.USER_TYPE);
      const allPreference = (await this.desktopHome.getPreference()).replace(/,/g, '').replace(/ /g, '');

      await this.util.verifyText(allPreference, 'SellRent/LeasePayingGuest(PG)', 'All Preference From BOS Homepage :- ', test);
      await this.desktopHome.selectPreferenceSellRentPg(dataMap.PREFERENCE);
      const allResCom = await this.desktopHome.getAllRESCOM();
      await this.util.verifyText(allResCom, 'Residential Property, Commercial Property', 'All RES_COM :- ', test);
      await this.desktopHome.selectResCom(dataMap.RES_COM);
      await this.desktopHome.setCity(dataMap.CITY);
      await this.desktopHome.selectCitySuggestor(dataMap.CITY);
      await this.desktopHome.clickOnCurrentViewPlanButton();
    } else {
      test.log(TestLogger.Status.FAIL, 'Preference and Price Range Section is not displaying');
    }
    return '';
  }

  /* #################### Advance Pack Tuple ############################## */
  async advancePackTuple(dataMap, test) {
    const isAdvanceTuple = await this.desktopHome.isAdvancePackTuple();
    if (isAdvanceTuple) {
      await this.advancePackTupleValidation(dataMap, test);
      await this.desktopHome.clickOnBuyAdvancePackOption();
      await this.loginFromBOS(test, dataMap);
      await this.Thread2Sleep();
      // await this.desktopHome.clickOnBuyAdvancePackOption();

      await this.Thread5Sleep();
    } else {
      test.log(TestLogger.Status.FAIL, 'Advance Pack Tuple is not displaying');
    }
  }

  /*
   * #################### Advance Pack Tuple For Mobile Login
   * ##############################
   */
  async advancePackTupleForLogin(dataMap, test) {
    const isAdvanceTuple = await this.desktopHome.isAdvancePackTuple();
    if (isAdvanceTuple) {
      await this.advancePackTupleValidation(dataMap, test);
      await this.desktopHome.clickOnBuyAdvancePackOption();
      await this.Thread2Sleep();
    } else {
      test.log(TestLogger.Status.FAIL, 'Advance Pack Tuple is not displaying');
    }
    return '';
  }

  /* #################### Advance Pack Tuple Validation ########### */
  async advancePackTupleValidation(dataMap, test) {
    const advanceTupleHeader = await this.desktopHome.getAdvanceTupleHeader();
    await this.util.verifyText(advanceTupleHeader, 'Advanced', 'Advance Pack Tuple Header :- ', test);
    const advancePackDefaultHeader = await this.desktopHome.getAdvancePackDefaultHeader();
    await this.util.verifyText(advancePackDefaultHeader, 'Starter must-have plan for your listing', 'Advance Pack Defalt Header :- ', test);
    const advancePackValidity = await this.desktopHome.getAdvancePackValidity(dataMap.MONTHS, dataMap.PREFERENCE);
    await this.util.verifyText(advancePackValidity, dataMap.MONTHS, 'Advance Pack Validity :- ', test);
    const advancePackActualPrice = await this.desktopHome.getAdvancePackActualPrice();
    await this.util.verifyText(advancePackActualPrice, dataMap.LANDINGPAGE_PRICE, 'verifying price on BOS landing page cart', test);
    const advancePackMorebenifitOption = await this.desktopHome.getAdvancePackMorebenifitOption();
    await this.util.verifyText(advancePackMorebenifitOption, '+ 2 more benefits', 'Verifying more benefits text of Advance Pack :- ', test);
    const advancePackBenifitList = await this.desktopHome.getAdvancePackBenifitList();
    await this.util.verifyText(advancePackBenifitList, dataMap.BENEFITS, 'Advance Pack All Benifits :- ', test);
  }

  /* #################### Advance Plus Pack Tuple ###################### */
  async advancePlusPackTuple(dataMap, test) {
    const isAdvanceTuple = await this.desktopHome.isAdvancePackPlusTuple();
    if (isAdvanceTuple) {
      await this.advancePlusPackTupleValidation(dataMap, test);
      await this.desktopHome.clickOnBuyAdvancePlusPackOption();
      await this.loginFromBOS(test, dataMap);
      await this.Thread2Sleep();
      // await this.desktopHome.clickOnBuyAdvancePlusPackOption();
    } else {
      test.log(TestLogger.Status.FAIL, 'Advance Plus Pack Tuple is not displaying');
    }
    return '';
  }

  /* #################### Advance Plus Pack Tuple Validation ########### */
  async advancePlusPackTupleValidation(dataMap, test) {
    const header = await this.desktopHome.getAdvancePlusTupleHeader();
    const defaultHeader = await this.desktopHome.getAdvancePlusPackDefaultHeader();
    const validity = await this.desktopHome.getAdvancePlusPackValidity();
    const benifit = await this.desktopHome.getAdvancePlusPackMorebenifitOption();
    await this.desktopHome.clickAdvancePlusPackMorebenifitOption();
    // const actualPrice = await this.desktopHome.getAdvancePlusPackActualPrice();
    const benifits = await this.desktopHome.getAdvancePlusPackBenifitList();
    await this.util.verifyText(header, 'Advanced Plus', 'Advance Plus Pack Tuple Header :- ', test);
    await this.util.verifyText(defaultHeader, 'Reach buyers - both inside & outside 99Acres', 'Advance Plus Pack Defalt Header :- ', test);
    await this.util.verifyText(validity, '4 Months', 'Advance Plus Pack Validity :- ', test);
    await this.util.verifyText(benifit, '+ 2 more benefits', 'Advance Plus Pack Benifit :- ', test);
    // await this.util.verifyText(actualPrice, '₹48/day approx. daily cost ', 'Advance Plus Pack Actual Price :- ', test);
    await this.util.verifyText(benifits, 'Upto 8X more responses', 'Advance Plus Pack All Benifits :- ', test);
    return '';
  }

  /* #################### Assist Pack Tuple ###################### */
  async assistPackTuple(dataMap, test) {
    const isAdvanceTuple = await this.desktopHome.isAssistPackTuple();
    if (isAdvanceTuple) {
      console.log('assistPackTuple method entry');
      await this.assistPackTupleValidation(dataMap, test);
      await this.desktopHome.clickOnBuyAssistPackOption();
      await this.loginFromBOS(test, dataMap);
      await this.Thread2Sleep();
      // await this.desktopHome.clickOnBuyAssistPackOption();
      console.log('assistPackTuple method Exit');
    } else {
      test.log(TestLogger.Status.FAIL, 'Assist Pack Tuple is not displaying');
    }
    return '';
  }

  /* #################### Assist Pack Tuple Validation ########### */
  async assistPackTupleValidation(dataMap, test) {
    const header = await this.desktopHome.getAssistTupleHeader();
    const defaultHeader = await this.desktopHome.getAssistPackDefaultHeader();
    const validity = await this.desktopHome.getAssistPackValidity();
    const benifit = await this.desktopHome.getAssistPackMorebenifitOption();
    await this.desktopHome.clickAssistPackMorebenifitOption();
    // const actualPrice = await this.desktopHome.getAssistPackActualPrice();
    const benifits = await this.desktopHome.getAssistPackBenifitList();
    await this.util.verifyText(header, 'Assist', 'Assist Pack Tuple Header :- ', test);
    await this.util.verifyText(defaultHeader, 'The hassle-free plan. You get assistance', 'Assist Pack Defalt Header :- ', test);
    await this.util.verifyText(validity, '3 Months', 'Assist Pack Validity :- ', test);
    await this.util.verifyText(benifit, '+ 2 more benefits', 'Assist Pack Benifit :- ', test);
    // await this.util.verifyText(actualPrice, '₹11,999 incl. GST ₹132/day approx. daily cost', 'Assist Pack Actual Price :- ', test);
    await this.util.verifyText(benifits, 'Upto 6X more responses, Get relationship manager assistance, Premium listing, Photo and Video shoot, Upto 10X more responses, Reach 15000+ buyers on Google & Facebook, Get relationship manager assistance', 'Assist Pack All Benifits :- ', test);
    return '';
  }

  /* #################### Assist Plus Pack Tuple ###################### */
  async assistPlusPackTuple(dataMap, test) {
    const isAdvanceTuple = await this.desktopHome.isAssistPlusPackTuple();
    if (isAdvanceTuple) {
      await this.assistPlusPackTupleValidation(dataMap, test);
      await this.desktopHome.clickOnBuyAssistPlusPackOption();
      await this.loginFromBOS(test, dataMap);
      await this.Thread2Sleep();
      // await this.desktopHome.clickOnBuyAssistPlusPackOption();
    } else {
      test.log(TestLogger.Status.FAIL, 'Assist Plus Pack Tuple is not displaying');
    }
    return '';
  }

  /* #################### Assist Pack Tuple Validation ########### */
  async assistPlusPackTupleValidation(dataMap, test) {
    const header = await this.desktopHome.getAssistPlusTupleHeader();
    const defaultHeader = await this.desktopHome.getAssistPlusPackDefaultHeader();
    const validity = await this.desktopHome.getAssistPlusPackValidity();
    const benifit = await this.desktopHome.getAssistPlusPackMorebenifitOption();
    await this.desktopHome.clickAssistPlusPackMorebenifitOption();
    // const actualPrice = await this.desktopHome.getAssistPlusPackActualPrice();
    const benifits = await this.desktopHome.getAssistPlusPackBenifitList();
    await this.util.verifyText(header, 'Assist Plus', 'Assist Plus Pack Tuple Header :- ', test);
    await this.util.verifyText(defaultHeader, 'The best of all worlds. You get everything', 'Assist Plus Pack Defalt Header :- ', test);
    await this.util.verifyText(validity, '3 Months', 'Assist Plus Pack Validity :- ', test);
    await this.util.verifyText(benifit, '+ 2 more benefits', 'Assist Plus Pack Benifit :- ', test);
    // await this.util.verifyText(actualPrice.trim(), '₹17,998 incl. GST ₹198/day approx. daily cost'.trim(), 'Assist Plus Pack Actual Price :- ', test);
    await this.util.verifyText(benifits, 'Upto 6X more responses, Get relationship manager assistance, Premium listing, Photo and Video shoot, Upto 10X more responses, Reach 15000+ buyers on Google & Facebook, Get relationship manager assistance', 'Assist Plus Pack All Benifits :- ', test);
    return '';
  }

  /* #################### compare the plans ###################### */
  async compareOwnerPlanOnBOSHomepage(dataMap, test) {
    const isComparePlanSection = await this.desktopHome.isComparePlanSection();
    if (isComparePlanSection) {
      const comparePlanHeader = await this.desktopHome.getComparePlanHeader();
      await this.util.verifyText(comparePlanHeader, 'Compare the plans and benefits', 'Compare Plan Section Header :- ', test);
      await this.util.verifyText(comparePlanHeader, 'Compare the plans and benefits', 'Self Service Header In Compare Plan Secrion :- ', test);
      await this.util.verifyText(comparePlanHeader, 'Compare the plans and benefits', 'Assist Plan Header In Compare Plan Secrion :- ', test);
      const allPlansHeader = await this.desktopHome.getAllPlansHeader();
      await this.util.verifyText(allPlansHeader.trim(), 'Free, Advanced, Advanced Plus, Assist, Assist Plus, Visible to 14% buyers, Visible to 59% buyers, Visible to 73% buyers, Visible to 85% buyers, Visible to 97% buyers, up to 4X, up to 7X, up to 6X, up to 8X, 7500+ impressions, 15000+ impressions'.trim(), 'All Plan Header :- ', test);
      const allPlanBenifit = await this.desktopHome.getAllPlanBenifit();
      await this.util.verifyText(allPlanBenifit, 'Plan Benefits, Be more visible to Buyers, Increase in Buyer Responses, Relationship manager assistance in selling, Reach Buyers on Facebook and Google platforms, Premium listing, standout with large Photos & Slideshow, Free Verification & Photoshoot of your property*, Plan duration, Plan Cost', 'All Benifits Header :- ', test);
      const allPlanDuration = await this.desktopHome.getAllPlanDuration();
      await this.util.verifyText(allPlanDuration.trim(), 'Plan duration4 Months4 months12 months6 months3 months4 months3 months4 months'.trim(), 'All Duration in compare plan :- ', test);
      const allBuyNowButtons = await this.desktopHome.getAllBuyNowButtons();
      await this.util.verifyText(allBuyNowButtons, 'Buy, Buy, Buy, Buy, Buy, Buy, Buy', 'All Buy Button :- ', test);
      // await this.util.verifyText(desktopHome.getStillConfusedTextWhatsapp(), "Still confused? Talk to our Expert via WhatsApp, send a "hi" to +91 8826821122".trim(), "Verifying Still confused text below compare card :-", test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Owner Compare Plan Section is not displaying');
    }

    const whyUpgradeSection = await this.desktopHome.whyUpgradeSection();
    if (whyUpgradeSection) {
      const whyUpgradeMyPostingheader = await this.desktopHome.getWhyUpgradeMyPostingheader();
      await this.util.verifyText(whyUpgradeMyPostingheader, 'WHY UPGRADE MY POSTING?Benefits of upgrading your postingon 99acres', 'Benefit Section Header :- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Why Upgrade Posting Section is not Displaying');
    }
    const rentAggSection = await this.desktopHome.RentAggSection();
    if (rentAggSection) {
      const rentAggWidgetHeader = await this.desktopHome.getRentAggWidgetHeader();
      await this.util.verifyText(rentAggWidgetHeader, 'Other Services for Ownerswith our curated plans for you', 'Rent Agreement Widget Header :-', test);
      const rentAggBannerTxt = await this.desktopHome.getRentAggBannerTxt();
      await this.util.verifyText(rentAggBannerTxt.trim(), 'NEWNow You can create your RentAgreement Online100% Reliable | Delivered to your doorstepKnow More'.trim(), 'Rent Agreement Banner Text :-', test);
      // Handle window switching in Playwright
      const pagePromise = this.page.context().waitForEvent('page');
      await this.desktopHome.clickOnRentAggKnowMoreButton();
      const newPage = await pagePromise;
      const rentAggPageResult = await this.desktopHome.rentAggPage();
      await this.util.verifyText(rentAggPageResult, 'displayed', 'Verifying rent agreement page is getting opened or not after clicking on banner:- ', test);
      await newPage.close();
    } else {
      test.log(TestLogger.Status.FAIL, 'Rent Agreement Section is not Displaying');
    }
    const testimonialSection = await this.desktopHome.testimonialSection();
    if (testimonialSection) {
      const testimonialSubheader = await this.desktopHome.getTestimonialSubheader();
      await this.util.verifyText(testimonialSubheader, 'What our happy customers are saying about our services Hear from our satisfied owners who had used our services', 'Why You Happy Text :- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Testimonial Section is not Displaying');
    }
  }

  /* #################### FAQ ###################### */
  async faq(dataMap, test) {
    const isFAQ = await this.desktopHome.isFAQ();
    if (isFAQ) {
      const header = await this.desktopHome.getfaqHeader();
      const subheader = await this.desktopHome.getfaqSubHeader();
      const browsePlans = await this.desktopHome.getBrowseOwnerPlansButton();
      const NoteText = await this.desktopHome.getNoteTextBeforeDisclaimerText();
      const disclaimer = await this.desktopHome.getDisclaimerText();
      await this.util.verifyText(subheader, 'Make a well informed decision', 'FAQ  SubHeader :- ', test);
      await this.util.verifyText(header, 'Frequently Asked Questions', 'FAQ Header :- ', test);

      // await this.util.verifyText(browsePlans, "Browse Owner Plans", "FAQ browse Plan :-", test);
      await this.util.verifyText(NoteText, 'Note : Subscription duration is different from live duration of listing, please refer the subscription details for live duration', 'Note Text in FAQ :- ', test);
      await this.util.verifyText(disclaimer, 'Disclaimer: The search ranking and increase in responses are based on historical data from upgraded plans and not an indication of assured benefits of upgrading', 'FAQ Disclaimer :- ', test);
      const paymentfooter = await this.util.isDisplayed('//div[@class="paymentFooter__paymentLogoContainer"]');
      const pf = String(paymentfooter);
      await this.util.verifyText(pf, 'true', 'Paymentfooter', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'FAQ Section is not displaying');
    }
  }

  /* #################### Dealer Other Services ###################### */
  async dealerOtherServices(dataMap, test) {
    const isDealerOtherService = await this.desktopHome.isDealerServiceWidget();
    if (isDealerOtherService) {
      const header = await this.desktopHome.getDealerOtherServiceHeader();
      const subheader = await this.desktopHome.getDealerOtherServiceSubHeader();
      const premiumHeader = await this.desktopHome.getPremiumPlanHeader();
      const premiumDefaultText = await this.desktopHome.getPremiumPlanDefaultText();
      const premiumViewMore = await this.desktopHome.getPremiumKnowMore();
      await this.desktopHome.clickOnPremiumKnowMore();
      await this.desktopHome.clickOnDIFKnowMoreCrossButton();
      const difHeader = await this.desktopHome.getDIFPlanHeader();
      const difDefaultText = await this.desktopHome.getDIFPlanDefaultText();
      const difViewMore = await this.desktopHome.getDIFKnowMore();
      await this.desktopHome.clickOnDIFKnowMore();
      await this.desktopHome.clickOnDIFKnowMoreCrossButton();
      const onlinePropertyHeader = await this.desktopHome.getOnlinePropertyPlanHeader();
      const onlinePropertyDefaultText = await this.desktopHome.getOnlinePropertyPlanDefaultText();
      const onlinePropertyViewMore = await this.desktopHome.getOnlinePropertyKnowMore();
      await this.desktopHome.clickOnOnlinePropertyKnowMore();
      await this.desktopHome.clickOnDIFKnowMoreCrossButton();
      const npHeader = await this.desktopHome.getNPPlanHeader();
      const npmDefaultText = await this.desktopHome.getNPPlanDefaultText();
      const npViewMore = await this.desktopHome.getNPKnowMore();
      await this.desktopHome.clickOnNPKnowMore();
      await this.desktopHome.clickOnDIFKnowMoreCrossButton();
      await this.util.verifyText(header, 'Other Services for Dealers', 'Dealer Other Service Header :-', test);
      await this.util.verifyText(subheader, 'with our curated plans for you', 'Dealer Other Service SubHeader :-', test);
      await this.util.verifyText(premiumHeader, 'Top Dealer', 'Dealer Premium Other Service Header :- ', test);
      // await this.util.verifyText(premiumDefaultText, "Standout in your locality with a 'Top dealer' badge", "Dealer Premium Other Service Default Text :- ", test);
      // await this.util.verifyText(premiumViewMore, "#", "Dealer Premium Other Service View More :- ", test);
      await this.util.verifyText(difHeader, 'New Project', 'Dealer DIF Other Service Header :- ', test);
      await this.util.verifyText(difDefaultText, 'Entry level product for getting new booking buyer leads for the primary clients', 'Dealer DIF Other Service Default Text :- ', test);
      await this.util.verifyText(difViewMore, 'Know More', 'Dealer DIF Other Service View More Text :- ', test);
      await this.util.verifyText(onlinePropertyHeader, 'Featured Project', 'Dealer Online Property Other Service Header :- ', test);
      await this.util.verifyText(onlinePropertyDefaultText, 'Recommended product for getting new booking buyer leads for the primary clients', 'Dealer Online Property Other Service Default Text :- ', test);
      // await this.util.verifyText(onlinePropertyViewMore, "#", "Dealer Online Property Other Service View More Text :- ",test);
      await this.util.verifyText(npHeader, 'Project Gallery', 'Dealer NP Other Service Header :- ', test);
      await this.util.verifyText(npmDefaultText, 'Premium product for getting new booking buyer leads for the primary clients', 'Dealer NP Other Service Default Text :- ', test);
      // await this.util.verifyText(npViewMore, "#", "Dealer NP Other Service Default More :- ", test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Dealer Other Service Widget is not displaying');
    }
    return '';
  }

  //############################ Dealer Sachet Pack validation ################--> Rajat Gupta
  async SachetPackPlanValidation(dataMap, test) {
    const isSachetPackSectionAvailable = await this.desktopHome.isDealerSachetWidget();
    if (isSachetPackSectionAvailable) {
      const dealerPlansText = await this.desktopHome.isDealerPlansTextWidget();
      await this.util.verifyText(dealerPlansText, 'DEALER PLANS', 'Dealer Plan Text', test);
      const DealerPlanbackgroundWidget = this.util.assertEquals(dealerPlansText, 'DEALER PLANS');
      if (DealerPlanbackgroundWidget) {
        const dealerPlanHeader = await this.desktopHome.DealerPlanHeader();
        await this.util.verifyText(dealerPlanHeader, 'Pick a plan to sell properties faster', 'Validating Dealer Plan Header', test);
        const delaerimagePresent = await this.desktopHome.isDelaerimagePresent();
        await this.util.verifyText(delaerimagePresent, 'true', 'Image on Dealer plan Widget', test);
      } else {
        test.log(TestLogger.Status.FAIL, 'Dealer Plan background Widget is nt displaying correclty');
      }

      // await this.page.waitForTimeout(4000);
      const isSachetPackPlanpresent = await this.desktopHome.isSachetPackPlanpresent();
      if (isSachetPackPlanpresent) {
        // const PlanBenifitInfoText = await this.desktopHome.SachetPlanInfoIconTextValidation();
        const packHeaderImagepresnet = await this.desktopHome.PackHeaderImagepresnet();
        await this.util.verifyText(packHeaderImagepresnet, 'true', 'Sachet Heade Image is present or Not -:', test);
        const sachetPackName = await this.desktopHome.isSachetPackName();
        await this.util.verifyText(sachetPackName, 'Sachet Pack', 'Dealer Pack Name -:', test);
        const sachetPackSubHeader = await this.desktopHome.isSachetPackSubHeader();
        await this.util.verifyText(sachetPackSubHeader, 'Get platinum pack for posting multiple properties and sell faster', 'SubHeader of Dealer pack plan', test);
        const sachetPlanBenifitspresnet = await this.desktopHome.SachetPlanBenifitspresnet();
        await this.util.verifyText(sachetPlanBenifitspresnet, dataMap.BENEFITS, 'Sachet Plan Benifit', test);
      } else {
        test.log(TestLogger.Status.FAIL, 'Sachet Pack Section is not avilable');
      }
    }
  }

  /* #################### Request Information Form ###################### */
  async requestInformationForm(dataMap, test) {
    const isRequestInfoForm = await this.desktopHome.isRequestInformationForm();
    if (isRequestInfoForm) {
      const subHeader = await this.desktopHome.getRequestInformationSubHeader();
      await this.util.verifyText(subHeader, 'Get a callback', 'Request Information Form SubHeader :- ', test);
      await this.desktopHome.setName('Test Request');
      await this.desktopHome.setEmail('testemail@99acres.com');
      await this.desktopHome.clickOnCityDropdown();
      await this.desktopHome.selectCity('Noida');
      await this.desktopHome.clickOnClassDropdown();
      await this.desktopHome.selectClass('Owner');
      await this.desktopHome.setMobile('1122228818');
      // await this.desktopHome.setQury("Test Query");
      await this.desktopHome.clickOnSendRequstButton();
    } else {
      test.log(TestLogger.Status.FAIL, 'Request Information Form is not displaying');
    }
    return '';
  }

  /* #################### Cart Page ###################### */
  async cartPage(dataMap, test) {
    const isCartPage = await this.cart.isMyCartHeader();
    if (isCartPage) {
      const expiryText = await this.cart.getExpiryText();
      const myCartHeader = await this.cart.getMyCartHeader();
      await this.util.verifyText(myCartHeader, 'My Cart', 'Cart Page Header :- ', test);
      const cartitemname = await this.cart.getCartitemname();
      await this.util.verifyText(cartitemname, dataMap.PACK_TYPE, 'Cart Page Header :- ', test);
      const priceRangeText = await this.cart.getPriceRangeText();
      await this.util.verifyText(priceRangeText, dataMap.CART_PRICE, 'Cart Page Price :- ', test);
      const yourCartHeader = await this.cart.getYourCartHeader();
      await this.util.verifyText(yourCartHeader, 'YOUR CART', 'Your Cart Header :- ', test);
      const orderSummuryHeader = await this.cart.getOrderSummuryHeader();
      await this.util.verifyText(orderSummuryHeader, 'ORDER SUMMARY', 'Order Sammury Text :- ', test);
      const subTotal = await this.cart.getSubTotal();
      await this.util.verifyText(subTotal, dataMap.SUBTOTAL, 'Verifying Subtotal on Cart Page :- ', test);
      const productPrice = await this.cart.getProductPrice();
      await this.util.verifyText(productPrice, dataMap.TOTAL, 'Verifying Total Amount on Cart Page :- ', test);
      const gst = await this.cart.getGst();
      await this.util.verifyText(gst, dataMap.GST, 'Verifying GST Amount on Cart Page :- ', test);
      const packPriceRageMessage = await this.cart.getPackPriceRageMessage();
      await this.util.verifyText(packPriceRageMessage, dataMap.CART_MSG, 'Verifying Message on Cart Page :- ', test);
      const totalPrice = await this.cart.getTotalPrice();
      await this.util.verifyText(totalPrice, dataMap.PAYABLE_AMOUNT, 'Verifying total payable amount on cart page :- ', test);
      test.log(TestLogger.Status.PASS, `Expiry Text :-${expiryText}`);
      await this.cart.clickOnProceedToPayment();
      await this.Thread2Sleep();
    } else {
      test.log(TestLogger.Status.FAIL, 'Cart Page Form is not displaying');
    }
    return '';
  }

  /* #################### Empty Cart Page ################# */
  async emptyCart(dataMap, test) {
    const isEmptyCart = await this.cart.isEmptyCart();
    if (isEmptyCart) {
      const header = await this.cart.getEmptyCartHeader();
      const subHeader = await this.cart.getEmptyCartSubHeader();
      await this.util.verifyText(header, '#', 'Empty Cart Page Header :- ', test);
      await this.util.verifyText(subHeader, '#', 'Empty Cart Page SubHeader :- ', test);
      await this.cart.clickOnBrowsePlanButton();
      await this.cart.clickOnLoginInButton();
    } else {
      test.log(TestLogger.Status.FAIL, 'Empty Cart is not displaying');
    }
    return '';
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
      test.log(TestLogger.Status.PASS, `GST State :- ${gstState}`);
      await this.cart.clickOnAddGstDetailsButton();
    } else {
      test.log(TestLogger.Status.FAIL, 'GST Form is not displaying');
    }
    return '';
  }

  /* #################### Empty Cart Page ################# */
  async paymentMethodPage(dataMap, test) {
    const isPaymentMethod = await this.method.isPaymentMethodPage();
    if (isPaymentMethod) {
      console.log('paymentMethodPage method is started');
      const header = await this.method.getPaymentMethodPageHeader();
      const subHeader = await this.method.getPaymentMethodPageSubHeader();
      const allMethod = await this.method.getAllPaymentOption();
      await this.method.selectPaymentOptions('Credit Card');
      const orderSammuryText = await this.method.getOrderSummury();
      await this.util.verifyText(header, 'Review and Make Payment', 'Payment Method Page Header :- ', test);
      await this.util.verifyText(subHeader, 'Payment Methods', 'Payment Method Page SubHeader :- ', test);
      await this.util.verifyText(allMethod, 'Credit Card, EMI, Net Banking, Wallet/QR, Debit Card, UPI', 'Payment Method Page Header :- ', test);
      await this.util.verifyText(orderSammuryText, 'ORDER SUMMARY', 'Order Sammury Text :- ', test);
      await this.method.clickOnProceedToPayment();
      const checkPayuPage = await this.method.checkPayuPage();
      await this.util.verifyText(checkPayuPage, 'payu page is appearing', 'Validating payu page is opening or not:-', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Payment Method Page is not displaying');
    }
  }

  /* #################### Fill Payu Details ######### */
  async payuPayment(dataMap, test) {
    console.log('payuPayment is started');
    await this.method.clickOnProceedToPayment();
    await this.method.fillCardNo('5123 4567 8901 2346');
    await this.method.fillExpiry('0525');
    await this.method.fillCvv('123');
    await this.method.fillName('Infoedge India Ltd');
    await this.method.clickOnProceedButton();
    await this.method.fillOTP('123456');
    await this.method.clickOnPayButton();
    console.log('payuPayment is Ended');
  }

  /* ###### Subscription Thankyou Page After Successful payment ############ */
  async thankyouPageValidation(dataMap, test) {
    const isPage = await this.method.isThankyouPage();
    if (isPage) {
      console.log('thankyouPageValidation Method is started');
      const header = await this.method.getthankyouPageHeader();
      const defaultText = await this.method.getDefaultText();
      const packName = await this.method.getPacksNameInTuple();
      const validity = await this.method.getPacksValidity();
      // const propertyDetails = await this.method.getApplicablePropertyDetails();
      const orderDetailsText = await this.method.getOrderDetailsText();
      await this.util.verifyText(header, '#', 'Thankyou Page Header :- ', test);
      await this.util.verifyText(defaultText, '#', 'Thankyou Page Default Text :- ', test);
      await this.util.verifyText(packName, '#', 'Pack Name :- ', test);
      await this.util.verifyText(validity, '#', 'Validity Of Pack :- ', test);
      // await this.util.verifyText(propertyDetails, "#", "Property Details Text :- ", test);
      await this.util.verifyText(orderDetailsText, '#', 'Order Details Text :- ', test);
      await this.method.clickOnViewYourPlansButton();
      await this.method.clickOnGoHomePageButtons();
      console.log('thankyouPageValidation is ended');
    } else {
      test.log(TestLogger.Status.FAIL, 'Desktop BOS Thankyou Page is not displaying');
    }
    return '';
  }

  /* ################# Validate Pack Price  ############ */
  async validatePackPrice(test, data, pack) {
    await this.Thread2Sleep();
    const txt = data;
    const price = await this.desktopHome.validatePack();
    // const price2 = price.replace(/ incl. GST/g, "");
    const price2 = price.replace(/\/day approx. daily cost/g, '');
    const text = price2.replace(/₹/g, '').replace(/,/g, '').trim();
    if (text === txt) {
      test.log(TestLogger.Status.PASS, pack);
    } else {
      test.log(TestLogger.Status.FAIL, `Pack price on live -->${text}`);
      test.log(TestLogger.Status.FAIL, `Expected pack price -->${txt}`);
    }
    await this.Thread2Sleep();
    await this.util.scrollBy(0.00, -150.00);
  }

  /* ################# Validate Pack Price ############ */
  async validatePackPricewithperdaycost(test, data, pack) {
    await this.Thread2Sleep();
    const txt = data;
    const price = await this.desktopHome.validatePackforpice();
    const price2 = price.replace(/ incl. GST/g, '');
    // const price2 = price.replace(/\/day approx. daily cost/g, "");
    const text1 = price2.replace(/₹/g, '').replace(/,/g, '').trim();
    const text = text1.replace(/\n/g, ' ');
    if (text === txt) {
      test.log(TestLogger.Status.PASS, pack);
    } else {
      test.log(TestLogger.Status.FAIL, `Pack price on live -->${text}`);
      test.log(TestLogger.Status.FAIL, `Expected pack price -->${txt}`);
    }
    await this.Thread2Sleep();
    await this.util.scrollBy(0.00, -150.00);
  }

  /* ################# Validate Residential Pack Price ############ */
  async validateResidentialSale(test, dataMap) {
    // await this.loginFromBOS(test, dataMap);
    await this.desktopHome.selectUser('Owner');
    await this.desktopHome.selectPreferenceSellRentPg('Sell');
    await this.desktopHome.selectResCom('Residential Property');
    await this.validateLessThan25Lac(test);
    await this.validate25LacTo50Lac(test);
    await this.validate50LacTo75Lac(test);
    await this.validate75LacTo1Cr(test);
    await this.validateGreaterThan1Cr(test);
  }

  /* ################# Validate Residential Rental/PG Pack Price ############ */
  async validateResidentialRentPG(test, dataMap) {
    // await this.loginFromBOS(test, dataMap);
    await this.desktopHome.selectUser('Owner');
    await this.desktopHome.selectPreferenceSellRentPg('Rent/Lease');
    await this.desktopHome.selectResCom('Residential Property');
    await this.validateLessThan5K(test);
    await this.validate5To15K(test);
    await this.validate15to25K(test);
    await this.validate25Kto40K(test);
    await this.vaidateGreaterThan40K(test);
  }

  /* ################# Validate Residential Rental/PG Pack Price ############ */
  async validateResidentialPG(test, dataMap) {
    // await this.loginFromBOS(test, dataMap);
    await this.desktopHome.selectUser('Owner');
    await this.desktopHome.selectPreferenceSellRentPg('Paying Guest (PG)');
    await this.desktopHome.selectResCom('Residential Property');
    await this.validateLessThan5K(test);
    await this.validate5To15K(test);
    await this.validate15to25K(test);
    await this.validate25Kto40K(test);
    await this.vaidateGreaterThan40K(test);
  }

  /* ################# Validate Commercial Sale Pack Price ############ */
  async validateCommercialSale(test, dataMap) {
    // await this.loginFromBOS(test, dataMap);
    await this.desktopHome.selectUser('Owner');
    await this.desktopHome.selectPreferenceSellRentPg('Sell');
    await this.desktopHome.selectResCom('Commercial Property');
    await this.validateCommLessThan25Lac(test);
    await this.validateComm25Lacto50Lac(test);
    await this.validateComm50Lacto75Lac(test);
    await this.validateComm75Lacto1Cr(test);
    await this.validaeCommGreaterThan1Cr(test);
  }

  /* ################# Validate Commercial Lease Pack Price ############ */
  async validateCommercialLease(test, dataMap) {
    // await this.loginFromBOS(test, dataMap);
    await this.desktopHome.selectUser('Owner');
    await this.desktopHome.selectPreferenceSellRentPg('Lease');
    await this.desktopHome.selectResCom('Commercial Property');
    await this.validateLessThan15K(test);
    await this.validateLEase15KTo25K(test);
    await this.validate25Kto50K(test);
    await this.validate50Kto75K(test);
    await this.validateGreaterThan75K(test);
  }

  /* ################# Commercial Lease Pack Price ############ */
  async validateLessThan15K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price < 15K');
    await this.desktopHome.selectPriceForPurchaseThePack('< 15000');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "999 7498 10499 13598","Advanced - 999, Advanced Plus - 7498, Assist - 10499, Assist Plus - 13598 ");
    await this.validatePackPricewithperdaycost(test, '999 33/day approx. daily cost 7498 41/day approx. daily cost 10499 115/day approx. daily cost 13598 149/day approx. daily cost', 'Advanced - 999 (33/day approx. daily cost), Advanced Plus - 7498 (41/day approx. daily cost), Assist - 10499 (115/day approx. daily cost), Assist Plus - 13598 (149/day approx. daily cost)');
  }

  async validateLEase15KTo25K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 15K-25K');
    await this.desktopHome.selectPriceForPurchaseThePack('15000 - 25000');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "3798 7498 10499 13598",	"Advanced - 3798, Advanced Plus - 7498, Assist - 10499, Assist Plus - 13598");
    await this.validatePackPricewithperdaycost(test, '3798 31/day approx. daily cost 7498 41/day approx. daily cost 10499 115/day approx. daily cost 13598 149/day approx. daily cost', 'Advanced - 3798 (31/day approx. daily cost), Advanced Plus - 7498 (41/day approx. daily cost), Assist - 10499 (115/day approx. daily cost), Assist Plus - 13598 (149/day approx. daily cost)');
  }

  async validate25Kto50K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 25K - 50 K');
    await this.desktopHome.selectPriceForPurchaseThePack('25000 - 50000');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "4499 8499 11899 15599",	"Advanced - 4499, Advanced Plus - 8499, Assist - 11899, Assist Plus - 15599");
    await this.validatePackPricewithperdaycost(test, '4499 37/day approx. daily cost 8499 46/day approx. daily cost 11899 131/day approx. daily cost 15599 171/day approx. daily cost', 'Advanced - 4499 (37/day approx. daily cost), Advanced Plus - 8499 (46/day approx. daily cost), Assist - 11899 (131/day approx. daily cost), Assist Plus - 15599 (171/day approx. daily cost)');
  }

  async validate50Kto75K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 50K -75K');
    await this.desktopHome.selectPriceForPurchaseThePack('50000 - 75000');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "5999 11499 13998 17999","Advanced - 5999, Advanced Plus - 11499, Assist - 13998, Assist Plus - 17999");
    await this.validatePackPricewithperdaycost(test, '5999 49/day approx. daily cost 11499 63/day approx. daily cost 13998 154/day approx. daily cost 17999 198/day approx. daily cost', 'Advanced - 5999 (49/day approx. daily cost), Advanced Plus - 11499 (63/day approx. daily cost), Assist - 13998 (154/day approx. daily cost), Assist Plus - 17999 (198/day approx. daily cost)');
  }

  async validateGreaterThan75K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price >75K');
    await this.desktopHome.selectPriceForPurchaseThePack('> 75000');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "5999 11499 13998 20999",	"Advanced - 5999, Advanced Plus - 11499, Assist - 13998, Assist Plus - 20999");
    await this.validatePackPricewithperdaycost(test, '5999 49/day approx. daily cost 11499 63/day approx. daily cost 13998 154/day approx. daily cost 20999 172/day approx. daily cost', 'Advanced - 5999 (49/day approx. daily cost), Advanced Plus - 11499 (63/day approx. daily cost), Assist - 13998 (154/day approx. daily cost), Assist Plus - 20999 (172/day approx. daily cost)');
  }

  /* ################# Commercial Sale Pack Price ############ */
  async validateCommLessThan25Lac(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price <25Lac');
    await this.desktopHome.selectPriceForPurchaseThePack('< 25 Lacs');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "2999 8799 12399 14999",	"Advanced - 2999, Advanced Plus - 8799, Assist - 12399, Assist Plus - 14999");
    await this.validatePackPricewithperdaycost(test, '2999 25/day approx. daily cost 8799 48/day approx. daily cost 12399 136/day approx. daily cost 14999 165/day approx. daily cost', 'Advanced - 2999 (25/day approx. daily cost), Advanced Plus - 8799 (48/day approx. daily cost), Assist - 12399 (136/day approx. daily cost), Assist Plus - 14999 (165/day approx. daily cost)');
  }

  async validateComm25Lacto50Lac(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 25Lac -50Lac');
    await this.desktopHome.selectPriceForPurchaseThePack('25 - 50 Lacs');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "4499 8799 12399 14999",		"Advanced - 4499, Advanced Plus - 8799, Assist - 12399, Assist Plus - 14999");
    await this.validatePackPricewithperdaycost(test, '4499 37/day approx. daily cost 8799 48/day approx. daily cost 12399 136/day approx. daily cost 14999 165/day approx. daily cost', 'Advanced - 4499 (37/day approx. daily cost), Advanced Plus - 8799 (48/day approx. daily cost), Assist - 12399 (136/day approx. daily cost), Assist Plus - 14999 (165/day approx. daily cost)');
  }

  async validateComm50Lacto75Lac(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 50Lac-75Lac');
    await this.desktopHome.selectPriceForPurchaseThePack('50 - 75 Lacs');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "5199 9999 13998 16999",	"Advanced - 5199, Advanced Plus - 9999, Assist - 13998, Assist Plus - 16999");
    await this.validatePackPricewithperdaycost(test, '5199 43/day approx. daily cost 9999 55/day approx. daily cost 13998 154/day approx. daily cost 16999 187/day approx. daily cost', 'Advanced - 5199 (43/day approx. daily cost), Advanced Plus - 9999 (55/day approx. daily cost), Assist - 13998 (154/day approx. daily cost), Assist Plus - 16999 (187/day approx. daily cost)');
  }

  async validateComm75Lacto1Cr(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 75Lac - 1Cr');
    await this.desktopHome.selectPriceForPurchaseThePack('75 Lacs - 1 Cr');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "5199 9999 13998 16999",	"Advanced - 5199, Advanced Plus - 9999, Assist - 13998, Assist Plus - 16999");
    await this.validatePackPricewithperdaycost(test, '5199 43/day approx. daily cost 9999 55/day approx. daily cost 13998 154/day approx. daily cost 16999 187/day approx. daily cost', 'Advanced - 5199 (43/day approx. daily cost), Advanced Plus - 9999 (55/day approx. daily cost), Assist - 13998 (154/day approx. daily cost), Assist Plus - 16999 (187/day approx. daily cost)');
  }

  async validaeCommGreaterThan1Cr(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price > 1Cr');
    await this.desktopHome.selectPriceForPurchaseThePack('> 1 Cr');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "6998 13499 16498 28499",	"Advanced - 6998, Advanced Plus - 13499, Assist - 16498, Assist Plus - 28499");
    await this.validatePackPricewithperdaycost(test, '6998 57/day approx. daily cost 13499 74/day approx. daily cost 16498 181/day approx. daily cost 28499 156/day approx. daily cost', 'Advanced - 6998 (57/day approx. daily cost), Advanced Plus - 13499 (74/day approx. daily cost), Assist - 16498 (181/day approx. daily cost), Assist Plus - 28499 (156/day approx. daily cost)');
  }

  /* ################# Residential Rent/PG Pack Price ############ */
  async validateLessThan5K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price < 5K');
    await this.desktopHome.selectPriceForPurchaseThePack('< 5000');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "499 798 6499", "Advanced - 499, Advanced Plus - 798, Assist - 6499");
    await this.validatePackPricewithperdaycost(test, '499 17/day approx. daily cost 798 13/day approx. daily cost 6499 144/day approx. daily cost', 'Advanced - 499 (17/day approx. daily cost), Advanced Plus - 798 (13/day approx. daily cost), Assist - 6499 (144/day approx. daily cost)');
  }

  async validate5To15K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 5K-15K');
    await this.desktopHome.selectPriceForPurchaseThePack('5000 - 15000');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "698 1099 6499",	"Advanced - 698, Advanced Plus - 1099, Assist - 6499");
    await this.validatePackPricewithperdaycost(test, '698 23/day approx. daily cost 1099 18/day approx. daily cost 6499 144/day approx. daily cost', 'Advanced - 698 (23/day approx. daily cost), Advanced Plus - 1099 (18/day approx. daily cost), Assist - 6499 (144/day approx. daily cost)');
  }

  async validate15to25K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 15K -25K');
    await this.desktopHome.selectPriceForPurchaseThePack('15000 - 25000');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "899 1399 6499",	"Advanced - 899, Advanced Plus - 1399, Assist - 6499");
    await this.validatePackPricewithperdaycost(test, '899 30/day approx. daily cost 1399 23/day approx. daily cost 6499 144/day approx. daily cost', 'Advanced - 899 (30/day approx. daily cost), Advanced Plus - 1399 (23/day approx. daily cost), Assist - 6499 (144/day approx. daily cost)');
  }

  async validate25Kto40K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 25K - 40K');
    await this.desktopHome.selectPriceForPurchaseThePack('25000 - 40000');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "999 1598 6499","Advanced - 999, Advanced Plus - 1598, Assist - 6499");
    await this.validatePackPricewithperdaycost(test, '999 33/day approx. daily cost 1598 26/day approx. daily cost 6499 144/day approx. daily cost', 'Advanced - 999 (33/day approx. daily cost), Advanced Plus - 1598 (26/day approx. daily cost), Assist - 6499 (144/day approx. daily cost)');
  }

  async vaidateGreaterThan40K(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price > 40K');
    await this.desktopHome.selectPriceForPurchaseThePack('> 40000');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    // await this.validatePackPricewithperdaycost(test, "1299 1998 6499 11999",	"Advanced - 1299, Advanced Plus - 1998, Assist - 6499, Assist Plus - 11999");
    await this.validatePackPricewithperdaycost(test, '1299 43/day approx. daily cost 1998 33/day approx. daily cost 6499 144/day approx. daily cost 11999 197/day approx. daily cost', 'Advanced - 1299 (43/day approx. daily cost), Advanced Plus - 1998 (33/day approx. daily cost), Assist - 6499 (144/day approx. daily cost), Assist Plus - 11999 (197/day approx. daily cost)');
  }

  /* ################# Residential Sale Pack Price ############ */
  /* ################# Validate Residential >25 Lac Pack Price ############ */
  async validateLessThan25Lac(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price < 25 Lac');
    await this.desktopHome.selectPriceForPurchaseThePack('< 25 Lacs');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    await this.validatePackPricewithperdaycost(test, '999 8/day approx. daily cost 5898 48/day approx. daily cost 11999 132/day approx. daily cost 17998 198/day approx. daily cost', 'Advanced - 999 (8/day approx. daily cost), Advanced Plus - 5898 (48/day approx. daily cost), Assist - 11999 (132/day approx. daily cost), Assist Plus - 17998 (198/day approx. daily cost)');
  }

  /* ################# Validate Residential 25 to 50 Lac Pack Price ###### */
  async validate25LacTo50Lac(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 25 Lac - 50 Lac');
    await this.desktopHome.selectPriceForPurchaseThePack('25 - 50 Lacs');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    await this.validatePackPricewithperdaycost(test, '2999 25/day approx. daily cost 5898 48/day approx. daily cost 11999 132/day approx. daily cost 17998 198/day approx. daily cost', 'Advanced - 2999 (25/day approx. daily cost), Advanced Plus - 5898 (48/day approx. daily cost), Assist - 11999 (132/day approx. daily cost), Assist Plus - 17998 (198/day approx. daily cost)');
  }

  /* ################# Validate Residential 50 to 75 Lac Pack Price ####### */
  async validate50LacTo75Lac(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 50 Lac - 75 Lac');
    await this.desktopHome.selectPriceForPurchaseThePack('50 - 75 Lacs');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    await this.validatePackPricewithperdaycost(test, '3498 29/day approx. daily cost 6598 54/day approx. daily cost 11999 132/day approx. daily cost 17998 198/day approx. daily cost', 'Advanced - 3498 (29/day approx. daily cost), Advanced Plus - 6598 (54/day approx. daily cost), Assist - 11999 (132/day approx. daily cost), Assist Plus - 17998 (198/day approx. daily cost)');
  }

  /* ################# Validate Residential 75 Lac to 1.5 Cr Pack Price ###### */
  async validate75LacTo1Cr(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price 75 Lac - 1.5Cr');
    await this.desktopHome.selectPriceForPurchaseThePack('75 Lacs - 1.5 Cr');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    await this.validatePackPricewithperdaycost(test, '3498 29/day approx. daily cost 6598 54/day approx. daily cost 11999 132/day approx. daily cost 17998 198/day approx. daily cost', 'Advanced - 3498 (29/day approx. daily cost), Advanced Plus - 6598 (54/day approx. daily cost), Assist - 11999 (132/day approx. daily cost), Assist Plus - 17998 (198/day approx. daily cost)');
  }

  /* ################# Validate Residential More Than 1.5 Cr Pack Price ###### */
  async validateGreaterThan1Cr(test) {
    test.log(TestLogger.Status.INFO, 'Price of all packs when Price >1.5 Cr');
    await this.desktopHome.selectPriceForPurchaseThePack('> 1.5 Cr');
    await this.desktopHome.clickOnCurrentViewPlanButton();
    await this.validatePackPricewithperdaycost(test, '3498 29/day approx. daily cost 6598 54/day approx. daily cost 11999 132/day approx. daily cost 24999 137/day approx. daily cost', 'Advanced - 3498 (29/day approx. daily cost), Advanced Plus - 6598 (54/day approx. daily cost), Assist - 11999 (132/day approx. daily cost), Assist Plus - 24999 (137/day approx. daily cost)');
  }

  /* ######################### Login From BOS Desktop ############### */
  async loginFromBOS(test, dataMap) {
    let isLoggedInUser = false;
    const loginHeader = await this.desktopHome.getLoginSectionHeader();
    test.log(TestLogger.Status.PASS, `Login Section Header :- ${loginHeader}`);
    const isLoginSection = await this.desktopHome.isLoginSectionDisplay();
    const isMobileSection = await this.desktopHome.isMobileTextBox();
    const isOldLoginSectionDisplay = await this.desktopHome.isLoginLayerSectionDisplay();
    if (isLoginSection && isMobileSection && isOldLoginSectionDisplay) {
      await this.desktopHome.setUserName(dataMap.USERNAME);
      await this.desktopHome.clickOnLoginNextButton();
      await this.desktopHome.setPassword(dataMap.PASSWORD);
      await this.Thread1Sleep();
      isLoggedInUser = await this.desktopHome.submitButton();
      await this.Thread6Sleep();
      // const headerAfterLogin = await this.desktopHome.getHEaderAfterLogin();
      const url = await this.util.getCurrentUrl();
      if (url.includes('cart')) {
        test.log(TestLogger.Status.PASS, 'Successfully logged IN');
      } else if (url.includes('buyourservices')) {
        test.log(TestLogger.Status.PASS, 'Successfully logged IN');
      } else {
        test.log(TestLogger.Status.FAIL, 'Some Error at the time of login');
      }
    }
    return isLoggedInUser;
  }

  // To capture BOS desktop screenshots
  async bosDesktopScreenShotCapture() {
    await this.util.navigateTo('https://www.figma.com/proto/BfigRy3OnvdYXrrUzQZhIV/Co-Working-Wireframes?node-id=328%3A564&scaling=min-zoom');
    try {
      const imagesPath = BOSDesktopRevamp.BOS_EXPECTED_IMAGES_PATH;
      await this.takeSnapShot(this.page, imagesPath + 'Header.png');
      await this.takeSnapShot(this.page, imagesPath + 'SeatingOptionsAndPlan.png');
      await this.takeSnapShot(this.page, imagesPath + 'OperationalHours.png');
      await this.takeSnapShot(this.page, imagesPath + 'TakeTour.png');
      await this.takeSnapShot(this.page, imagesPath + 'Facilities.png');
      await this.takeSnapShot(this.page, imagesPath + 'AboutThisCoworking.png');
      await this.takeSnapShot(this.page, imagesPath + 'GetAcustomQuote.png');
      await this.takeSnapShot(this.page, imagesPath + 'About.png');
    } catch (e) {
      console.error(e);
    }
  }

  // To take screenshot
  async takeSnapShot(page, fileWithPath) {
    const screenshot = await page.screenshot({ path: fileWithPath, fullPage: true });
    return screenshot;
  }

  /* ################## Login With Mobile #################### */
  async loginWithMobile(test, dataMap) {
    const isLoginLayer = await this.login.isLoginLayerDisplaying();
    if (isLoginLayer) {
      test.log(TestLogger.Status.PASS, 'Login Layer is displaying');
      test.log(TestLogger.Status.PASS, `Mobile :- ${dataMap.MOBILE}`);
      console.log(`##########${dataMap.MOBILE}`);
      await this.login.setMobileForLogin(dataMap.MOBILE);
      await this.login.clickOnContinueButtonBOS();
      const currentUrl = await this.util.getCurrentUrl();
      if (!currentUrl.includes('99acres.com')) {
        await this.getOTPFromMobileVendorDetails(dataMap, test);
        await this.login.setOtp(dataMap.MOBILE_OTP);
        await this.login.clickOnVerifyButton();
      } else {
        test.log(TestLogger.Status.PASS, 'Environment Execution :- This Is Live Environment We Can Not Vefiry OTP');
      }
    } else {
      test.log(TestLogger.Status.FAIL, 'Login Layer is not getting display');
    }
  }

  /*
   * #################### Fetch OTP From Database
   * ##########################################################
   */
  async getOTPFromMobileVendorDetails(dataMap, test) {
    let mobileVendorDetailsData = '';
    const mobileNo = dataMap.MOBILE;
    const mobileNoWithCountryCode = `91-${mobileNo}`;
    try {
      const mobileVendorDetailsQuery = `SELECT * FROM sms_email.MOBILE_VENDOR_DETAILS WHERE MOBILE='${mobileNoWithCountryCode}'`;
      mobileVendorDetailsData = await this.operation.getSelectQuery(mobileVendorDetailsQuery, BOSDesktopRevamp.USERNAME, BOSDesktopRevamp.PASSWORD, BOSDesktopRevamp.PORTNO, BOSDesktopRevamp.PORTTESTDB);
    } catch (e) {
      test.log(TestLogger.Status.INFO, `Exception in mobile vendors details ${e}`);
    }
    if (!mobileVendorDetailsData || mobileVendorDetailsData === '') {
      test.log(TestLogger.Status.INFO, 'OTP not coming');
    } else {
      console.log(mobileVendorDetailsData);
    }
    return mobileVendorDetailsData;
  }

  /* ################## Registration #################### */
  async registration(dataMap, test) {
    await this.login.clickOnRegistrationButton();
    const name = this.util.randomName(7);
    const email = this.util.randomEmail(8, 5);
    const password = 'P@ssw0rd';
    const mobileNum = String(this.util.randomMobile()).replace('+91-', '');
    dataMap.MOBILE = mobileNum;
    await this.login.setName(name);
    await this.login.setEmail(email);
    await this.desktopHome.setPassword(password);
    await this.login.setMobile(mobileNum);
    await this.login.clickOnRegisterButton();
    await this.Thread2Sleep();
    const currentUrl = await this.util.getCurrentUrl();
    if (!currentUrl.includes('99acres.com')) {
      await this.getOTPFromMobileVendorDetails(dataMap, test);
      await this.login.setOtp(dataMap.MOBILE_OTP);
      await this.login.clickOnVerifyButton();
      const thankYouLayer = await this.login.getThankYouLayerMessage();
      await this.util.verifyText(thankYouLayer, 'Please choose accurately. If in future you wish to change this, it can only be done via the my profile section on 99acres.', 'Thank You Layer Text :- ', test);
    } else {
      test.log(TestLogger.Status.PASS, 'Environment Execution :- This Is Live Environment We Can Not Vefiry OTP');
    }
  }

  /*
   * ##################### Owner Profile Conversion ##############################
   */
  async ownerProfileConversionAfterRegistration(dataMap, test) {
    const header = await this.login.getProfilePageHeader();
    // await this.util.verifyText(header, "", "Profile Page Header :- ", test);
    await this.login.selectUser('Owner');
    await this.login.selectCityFromDropDown(dataMap.Noida);
    const mobile = await this.login.getMobileText();
    test.log(TestLogger.Status.INFO, `Mobile No :- ${mobile}`);
    await this.login.clickOnSubmitBtn();
  }

  /*
   * ##################### Dealer And Builder Profile Conversion
   * ##############################
   */
  async dealerBuilderProfileConversion(dataMap, test) {
    const header = await this.login.getProfilePageHeader();
    await this.util.verifyText(header, '', 'Profile Page Header :- ', test);
    if (dataMap.TEST_CASE_NAME && dataMap.TEST_CASE_NAME.toLowerCase() === 'dealer') {
      await this.login.selectUser('Dealer');
    } else {
      await this.login.selectUser('Builder');
    }
    await this.login.selectCityFromDropDown(dataMap.CITY);
    const mobile = await this.login.getMobileText();
    test.log(TestLogger.Status.INFO, `Mobile No :- ${mobile}`);
    await this.login.typeRandomCompanyName();
    await this.login.typeRandomCompanyAddress();
    await this.login.typeRandomCompanyAddress2();
    await this.login.typeRandomCompanyURL();
    await this.login.typeRandomCompanyProfile();
    await this.login.clickOnSubmitBtn();
  }

  /* ##################### Multiple Z type ############################## */
  async LoginViaUsernamePasswordForMultipleZ(dataMap, test) {
    await this.login.setMobileForLogin(dataMap.MOBILE);
    await this.login.clickOnContinueButtonBOS();
    await this.Thread2Sleep();
    const multipleZtypeCurtainHeader = await this.login.getMultipleEmailHeader();
    const subHeader = await this.login.getMultipleEmailSubHeader();
    await this.util.verifyText(multipleZtypeCurtainHeader, 'Multiple Email Ids linked', 'Multiple Z type Email Id Page Header :- ', test);
    await this.util.verifyText(subHeader, 'Multiple users found linked to the same mobile number', 'Multiple Z type Email Id Page Sub Header :- ', test);
    await this.login.setemailTextBoxOnMultipleEmail(dataMap.USERNAME);
    await this.login.setpPasswordTextBoxForMultipleEmail('PASSWORD');
    await this.login.multipleEmailSubmitButton();
  }

  /* ##################### Missed call login ############################## */
  async loginViaMissedCall(dataMap, test) {
    await this.login.setMobileForLogin(dataMap.MOBILE);
    await this.login.clickOnContinueButtonBOS();
    await this.Thread2Sleep();
    await this.login.clickOnMissedCallButton();
    const missedCallHeader = await this.login.getMissedCallLayerCurtainHeader();
    const mobileNumber = await this.login.getMobileNumberOnMissedCallLayer();
    await this.util.verifyText(missedCallHeader, 'Login via missed call', 'Login Missed Call Layer header :- ', test);
    test.log(TestLogger.Status.PASS, `Mobile Number :- ${mobileNumber}`);
    await this.login.clickOnCancelButtonOnMissedCallLayer();
    const textAfterGoBack = await this.login.getTextAfterGoBackButton();
    await this.util.verifyText(textAfterGoBack, 'Enter OTP', 'Text After Click on Go Back Button :- ', test);
  }

  /* ##################### Reset Password Layer ############################## */
  async resetPasswordLayer(dataMap, test) {
    await this.desktopHome.setUserName(dataMap.USERNAME);
    await this.login.clickOnContinueButtonBOS();
    await this.login.clickOnResetPasswordButton();
    const resetPasswordHeader = await this.login.getResetPasswordLayerHeader();
    const resetPasswordSubHeader = await this.login.getResetPasswordLayerSubHeader();
    await this.util.verifyText(resetPasswordHeader, 'Forgot Password', 'Forget Password Page Header :- ', test);
    await this.util.verifyText(resetPasswordSubHeader, 'Enter your Email ID or Username to create a new password', 'Forget Password Page Sub Header :- ', test);
    await this.login.setsubmitEmail(dataMap.RESET_PASSWORD_EMAIL);
    await this.login.clickOnSubmitEmailButton();
    const textAfterSendEamil = await this.login.getSubmitSuccessfullText();
    test.log(TestLogger.Status.INFO, `Text After Reset Password :- ${textAfterSendEamil}`);
  }

  /* ############# Wait ####################### */
  async Thread1Sleep() {
    await this.page.waitForTimeout(1000);
  }

  async Thread2Sleep() {
    await this.page.waitForTimeout(2000);
  }

  async Thread5Sleep() {
    await this.page.waitForTimeout(5000);
  }

  async Thread6Sleep() {
    await this.page.waitForTimeout(6000);
  }

  async validateServer() {
    console.log('validateServer is started');
    const url = await this.util.getCurrentUrl();
    if (url.includes('sanity')) {
      return true;
    } else {
      return false;
    }
  }

  async CashandChequeValidation(dataMap, test) {
    try {
      await this.bosHomePageValidation(dataMap, test);
      await this.selectPreferenceAndPrice(dataMap, test);
      await this.assistPackTuple(dataMap, test);
      await this.cartPage(dataMap, test);
      await this.PaymentMethodfromCashandCheque(dataMap, test);
      const OrderID = await this.thankyoulayerfromcashandcheque(dataMap, test);
      console.log(`Order id is = ${OrderID}`);
      await this.my99Page.my99OrderIDvalidation(dataMap, test, OrderID);
      test.log(TestLogger.Status.PASS, "Passed, 'Cash and Cheque payment validation in My99 page is Working Correctly'");
    } catch (exception) {
      test.log(TestLogger.Status.FAIL, `An error occured due to ${exception}`);
    }
  }

  //##### Validation of Thank you layer when we choose Cash and Cheque Payment method #########---> Rajat Gupta ###
  async thankyoulayerfromcashandcheque(dataMap, test) {
    const isPage = await this.method.isThankyouPage();
    let OrderidusingURL = null;
    if (isPage) {
      console.log('thankyouPageValidation Method is started');
      const GreenTick = await this.method.getGreenTick();
      const header = await this.method.getthankyouPageHeader();
      const defaultText = await this.method.getDefaultText();
      const Paymentmethodname = await this.method.getPaymentmethodname();
      const PaymentAddress = await this.method.getPaymentAddress();
      // const packCount = await this.method.getPacksCount();
      // const OrderID = await this.method.getOrderIDfromCashandCheque();
      // const PurchaseDate = await this.method.getPurchaseDateText();
      const packName = await this.method.getPacksNameInThankyouLayer();
      // const propertyDetails = await this.method.getApplicablePropertyDetails();
      const orderDetailsText = await this.method.getOrderDetailsText();
      // const MailSupportBox = await this.method.getMailSupportBox();
      // const postproperty = await this.method.getPostpropertyBox();
      await this.util.verifyText(GreenTick, 'true', 'Thankyou layer Green Tick', test);
      await this.util.verifyText(header, 'Subscription Request received', 'Thankyou Page Header :- ', test);
      await this.util.verifyText(defaultText, 'We will activate the plan within 1 working day of receiving your draft/PO/cheque payment', 'Thankyou Page Default Text :- ', test);
      await this.util.verifyText(Paymentmethodname, 'Cheque/PO/Draft Details', 'Thankyou page Payment method', test);
      await this.util.verifyText(PaymentAddress, '99acres, Info Edge (India) Ltd., B-8, Sector 132, Noida, UP, India - 201304', 'PaymentAddress', test);
      await this.util.verifyText(orderDetailsText, 'View Order Details', 'View Order Details Header', test);
      // await this.method.clickonViewOrderdetailsArroebutton();

      // await this.page.locator('.iconS_Common_24.icon_blueDownArrow').click();
      /*
       * const Icon = this.page.locator("//i[@class='iconS_Common_24 icon_blueDownArrow']");
       * // await this.util.moveToElement(Icon);
       * const iconpresneceornot = await this.util.isDisplayed(Icon);
       * const Icondisplay = String(iconpresneceornot);
       * console.log("Icon is display or not = " + Icondisplay);
       * const isPresent = await this.util.waitForElement(Icon, 2);
       * await this.util.click(Icon);
       */
      await this.util.verifyText(packName, packName, 'Pack Name :- ', test);
      const pageurl = await this.util.getCurrentUrl();
      OrderidusingURL = await this.method.getOrderIDusingURL();
      // pageurl.substring(65, 78);
      // await this.util.verifyText(OrderID, OrderidusingURL, "OrderID Number", test);
      // await this.util.verifyText(PurchaseDate, "Purchase Date", "Purchase Date Text in Order Details :- ", test);

      // await this.util.verifyText(MailSupportBox, "true", "Mail Support Block :- ", test);
      // await this.util.verifyText(postproperty, "true", "Post Property Block :- ", test);
      // await this.util.verifyText(propertyDetails, "#", "Property Details Text :- ", test);
      // test.log(TestLogger.Status.PASS, "Pack Count :- " + packCount);
      test.log(TestLogger.Status.PASS, 'Desktop BOS Thankyou Page is displaying correctly');
      console.log('thankyouPageValidation is ended');
    } else {
      test.log(TestLogger.Status.FAIL, 'Desktop BOS Thankyou Page is not displaying');
    }
    return OrderidusingURL;
  }

  // ########################### Validation of Cash and Cheque Payment method page #############--> Rajat Gupta <-- #######
  async PaymentMethodfromCashandCheque(dataMap, test) {
    const isPaymentMethod = await this.method.isPaymentMethodPage();
    if (isPaymentMethod) {
      console.log('paymentMethodPage method is started');
      const header = await this.method.getPaymentMethodPageHeader();
      const subHeader = await this.method.getPaymentMethodPageSubHeader();
      const allMethod = await this.method.getAllPaymentOption();
      await this.method.selectPaymentOptions('Cash and Cheque');
      const orderSammuryText = await this.method.getOrderSummury();
      await this.util.verifyText(header, 'Review and Make Payment', 'Payment Method Page Header :- ', test);
      await this.util.verifyText(subHeader, 'Payment Methods', 'Payment Method Page SubHeader :- ', test);
      await this.util.verifyText(allMethod, 'Credit Card, EMI, Net Banking, Cash and Cheque, Wallet/QR, Debit Card, UPI', 'Payment Method Page Header :- ', test);
      await this.util.verifyText(orderSammuryText, 'ORDER SUMMARY', 'Order Sammury Text :- ', test);
      await this.method.clickOnProceedToPayment();
      try {
        await this.page.waitForTimeout(5000);
      } catch (e) {
        console.error(e);
      }
      console.log('paymentMethodPage method is ended');
    } else {
      test.log(TestLogger.Status.FAIL, 'Payment Method Page is not displaying');
    }
    return '';
  }

  //############ Dealer Sachet Pack validation ##################
  async dealerSachetPackValidation(dataMap, test) {
    await this.bosHomePageValidation(dataMap, test);
    await this.selectPreferenceAndCityForDealer(dataMap, test);
    // await this.dealerOtherServices(dataMap, test);
    await this.SachetPackPlanValidation(dataMap, test);
    await this.desktopHome.selectSachetListing(dataMap.MONTHS);
    const dealerPackPrice = await this.desktopHome.getDealerPackPrice();
    await this.util.verifyText(dealerPackPrice, dataMap.LANDINGPAGE_PRICE, 'Verifying price and discount on dealer landing page', test);
    await this.desktopHome.clickOnBuySachetPackPlan();
    await this.page.waitForTimeout(3000);
    await this.loginFromBOS(test, dataMap);
    await this.cartPage(dataMap, test);
    await this.paymentMethodPage(dataMap, test);
    if (await this.validateServer()) {
      await this.payuPayment(dataMap, test);
      await this.thankyouPageValidation(dataMap, test);
    }
    // await this.PaymentMethodfromCashandCheque(dataMap, test);
    // const OrderID = await this.thankyoulayerfromcashandcheque(dataMap, test);
    // console.log("Order id is = " + OrderID);
    // await this.my99Page.my99OrderIDvalidation(dataMap, test, OrderID);
  }
}

module.exports = BOSDesktopRevamp;

