// Business Logic: BOSMsiteRevampBusiness
// Converted from: src/main/java/com/bos/businessLogic/BOSMsiteRevampBusiness.java

const path = require('path');
const fs = require('fs');
const BOSMsiteRevampPage = require('../../pagesObject/BOS/BOSMsiteRevampPage');
const MsiteBOSRevampPaymentMethodPage = require('../../pagesObject/BOS/MsiteBOSRevampPaymentMethodPage');
const BOSLoginBusiness = require('./BOSLoginBusiness');
const CommonUtils = require('../../utils/commonUtils');
const TestLogger = require('../../utils/testLogger');

class BOSMsiteRevampBusiness {
  constructor(page, utils) {
    this.page = page;
    this.utils = utils;
    this.util = new CommonUtils(page);
    this.bosMsitePage = new BOSMsiteRevampPage(page, utils);
    this.method = new MsiteBOSRevampPaymentMethodPage(page, utils);
    this.bosLoginBusiness = new BOSLoginBusiness(page, utils);
  }

  static propChanged = false;

  /* below method is used to validated BOS homepage after logging in */
  async bosHomepageValidation(dataMap, test, URL) {
    if (dataMap.TEST_CASE_NAME && dataMap.TEST_CASE_NAME.includes('NonLoggedIn')) {
      await this.page.goto(URL + '/do/buyourservices');
      await this.headerValidation(test);
      await this.page.waitForTimeout(3000);
      await this.userTypeValidation(dataMap, test);
      await this.yellowStriponBosLandingPage(dataMap, test);
      await this.getPreferenceFromAddYourPropertyDetails(dataMap, test);
      if (dataMap.RES_COM && dataMap.RES_COM !== '') {
        await this.bosMsitePage.clickonAddpropertydetails();
        await this.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
      }
      await this.ownerPlansValidation(dataMap, test);
      await this.validateWhyUpgradeSection(dataMap, test);
      await this.validateTestimonials(dataMap, test);
      await this.verifyText(await this.bosMsitePage.getDisclaimerText(), dataMap.DISCLAIMER, 'Disclaimer Text :- ', test);
      await this.verifyText(await this.bosMsitePage.getPaymentFooter(), '100% safe and secure payments using', 'Validate payment footer is appearing or not :- ', test);
    }
    if (!dataMap.TEST_CASE_NAME || !dataMap.TEST_CASE_NAME.includes('NonLoggedIn')) {
      await this.bosMsitePage.clickHambeger();
      await this.page.waitForTimeout(4000);
      await this.bosMsitePage.clickHambergerBOS(dataMap.USER_TYPE);
      await this.bosMsitePage.clickonAddpropertydetails();
      await this.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
      await this.bosMsitePage.clickAdvancedPlusBuy();
      await this.bosLoginBusiness.oldLoginMsite(dataMap, test);
      await this.page.waitForTimeout(5000);
      await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via BOS page just after logging in');
      await this.bosMsitePage.clickProceedBtn();
      await this.verifyText(await this.method.checkPayuPage(), 'payu page is appearing', 'verifying payu page is appearing or not', test);
      await this.method.clickPayuBack();
      await this.headerValidation(test);
      await this.yellowStriponBosLandingPage(dataMap, test);
      if (dataMap.PROPERTY && dataMap.PROPERTY.toLowerCase() === 'two') {
        await this.validatePropDropdown(dataMap, test);
      }
      if (dataMap.PROPERTY && dataMap.PROPERTY.toLowerCase() === 'zero') {
        await this.getPreferenceFromAddYourPropertyDetails(dataMap, test);
        await this.bosMsitePage.clickonAddpropertydetails();
        await this.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
      }
      await this.ownerPlansValidation(dataMap, test);
      await this.validateWhyUpgradeSection(dataMap, test);
      await this.validateTestimonials(dataMap, test);
    }
  }

  /*
   * ##### below method is used to validate BOS flows via ppf thankyou page
   * ###########
   */
  async bosValidationViaPPFThankyouPage(dataMap, test) {
    await this.loginViaHambergeronBOS(dataMap, test);
    await this.page.reload();
    await this.page.goto(dataMap.PPF_URL);
    await this.validateBOSWidgets(dataMap, test);
  }

  /* ######## below method is used to validate upgrade flow of user ###### */
  async upgradeFlowFromHomepage(dataMap, test) {
    await this.bosMsitePage.clickHambeger();
    await this.loginViaHambergeronBOS(dataMap, test);
    await this.page.reload();
  }

  /* ################### login via hamberger ############### */
  async loginViaHambergeronBOS(dataMap, test) {
    await this.bosMsitePage.clickBOSHamberger();
    await this.page.waitForTimeout(3000);
    await this.bosMsitePage.clickLogin();
    if (!dataMap.USERNAME || dataMap.USERNAME === '') {
      await this.bosMsitePage.setMobile(dataMap.MOBILE);
      await this.page.waitForTimeout(2000);
      await this.bosMsitePage.continueBtn();
      await this.bosMsitePage.setOTP();
    } else {
      await this.bosMsitePage.clickCtnEmail();
      await this.bosMsitePage.setUserName(dataMap.USERNAME);
      await this.page.waitForTimeout(2000);
      await this.bosMsitePage.continueBtn();
      await this.bosMsitePage.setPassword(dataMap.PASSWORD);
      await this.bosMsitePage.submitButtonHamberger();
    }
    await this.page.waitForTimeout(4000);
    const url = this.page.url();
    if (url.includes('sanity')) {
      test.log(TestLogger.Status.INFO, 'Credentials:-' + dataMap.USERNAME);
    }
  }

  /*
   * #####below method is used to login via profile in case of subdealer #######
   */
  async loginViaProfile(dataMap, test) {
    await this.bosMsitePage.clickProfile();
    await this.bosMsitePage.clickProfileLogin();
    await this.bosLoginBusiness.oldLoginMsite(dataMap, test);
  }

  /* ############ Landing Page Header Validation ############ */
  async headerValidation(test) {
    test.info('<font size = 5 color=blue> <b> <i>' + 'Validating Header of BOS landing page' + '</i></b></font>');
    const Header = await this.bosMsitePage.isHeaderPresent();
    if (Header) {
      await this.verifyText(await this.bosMsitePage.isGetSupportText(), 'Get Support::"Open Sans", 14px, 600, #FFFFFF', 'Get Support Text on Header:-', test);
      await this.verifyText(await this.bosMsitePage.isCartIconPresent(), 'true::Height-24,Width-24', 'Verifying cart Icon on BOS landing page', test);
      await this.verifyText(await this.bosMsitePage.isBosHamburgerPresent(), 'true::Height-24,Width-24', 'Verifying hamberger icon on BOS landing page', test);
      await this.verifyText(await this.bosMsitePage.NNacresIcon(), 'true::Height-22,Width-22', 'Verifying 99acres Icon on BOS landing page:- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'BOS Header is Not Appearing');
    }
  }

  /* ############ Yellow Strap Property details section Validation ############ */
  async yellowStriponBosLandingPage(dataMap, test) {
    test.info('<font size = 5 color=blue> <b> <i>' + 'Validating Property Details on BOS landing page' + '</i></b></font>');
    const YelloStrap = await this.bosMsitePage.isyellowStrapPresent(dataMap.PROPERTY);
    if (YelloStrap) {
      if (dataMap.TEST_CASE_NAME && dataMap.TEST_CASE_NAME.includes('NonLoggedIn')) {
        await this.verifyText(await this.bosMsitePage.stripInfoIcon(), 'true::Height-16,Width-16', 'Verify image is present or not in strip below the main header:- ', test);
      }
      if (dataMap.DROPDOWN && dataMap.DROPDOWN.toLowerCase() === 'yes') {
        await this.verifyText(await this.bosMsitePage.stripDropdown(), 'true::Height-16,Width-16', 'Verify dropdown is present or not in strip below the main header', test);
      }
      await this.verifyText(await this.bosMsitePage.stripDefaultMsg(dataMap.PROPERTY), dataMap.DEFAULT_MSG, 'Verify default Message on Strip', test);
      await this.verifyText(await this.bosMsitePage.stripClickableMsg(dataMap.PROPERTY), dataMap.CLICKABLE_MSG, 'Verify clickable message on Strip', test);
    }
  }

  /* ############# validtaing property dropdown in loggedIn case ######## */
  async validatePropDropdown(dataMap, test) {
    if (await this.bosMsitePage.checkDropDown()) {
      await this.bosMsitePage.clickStrapDropdown();
      if (await this.bosMsitePage.checkPropSection()) {
        await this.verifyText(await this.bosMsitePage.getPropDropdwonSize(), '::Height-336,Width-336', 'Validate Prop Images in dropdown', test);
        await this.verifyText(await this.bosMsitePage.getDropdownHeader(), 'Choose listing to view plans::"Open Sans", 20px, 700, #000000', 'Verifying multiple properties bottom sheet Header', test);
        await this.verifyText(await this.bosMsitePage.getPropMainLabel(), dataMap.MAIN_LABEL, 'Validate Prop Main Label Text', test);
        await this.verifyText(await this.bosMsitePage.getPropSubLabel(), dataMap.SUB_LABEL, 'Validate Prop Sub Label Text', test);
        await this.verifyText(await this.bosMsitePage.getPropImage(), 'true::Height-48,Width-48, true::Height-48,Width-48', 'Validate Prop Image Size in dropdown', test);
        await this.verifyText(await this.bosMsitePage.getPropDropdownBtnText(), 'View plans for this listing::"Open Sans", 16px, 400, #000000', 'Validate Button text on property dropdown', test);
      } else {
        test.log(TestLogger.Status.FAIL, 'property section is not appearing on BOS landing page after clicking dropdown Icon');
      }
    } else {
      test.log(TestLogger.Status.FAIL, 'dropdown is not appearing on BOS landing page for user who is having multiple properties');
    }
  }

  /* ######################### Select Preference ############################ */
  async selectPreferenceFromAddYourPropertyDetails(dataMap, test) {
    const isPriceRangeSection = await this.bosMsitePage.isPreferenceSection();
    if (isPriceRangeSection) {
      if (dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'owner') {
        await this.bosMsitePage.selectPreferenceSellRentPg(dataMap.PREFERENCE);
        await this.bosMsitePage.selectResCom(dataMap.RES_COM);
      } else if (dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'dealer') {
        await this.bosMsitePage.selectResCom(dataMap.RES_COM);
        await this.bosMsitePage.selectPreferenceSellRentPg(dataMap.PREFERENCE);
      }
      if (dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'owner') {
        await this.bosMsitePage.selectPriceForPurchaseThePack(dataMap.PRICE_RANGE);
      }
      await this.bosMsitePage.clickOnViewPlanButton();
      await this.verifyText(await this.bosMsitePage.clickableCriteria(), dataMap.CHANGED_MSG, 'Verifying changed text after Selecting Criteria :- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Property Details Dropdown is NOT displaying');
    }
  }

  /* ##### below method is used to select element from dropdown ######## */
  async getPreferenceFromAddYourPropertyDetails(dataMap, test) {
    await this.bosMsitePage.clickonAddpropertydetails();
    const isPriceRangeSection = await this.bosMsitePage.isPreferenceSection();
    if (isPriceRangeSection) {
      await this.verifyText((await this.bosMsitePage.getHeadingsofAddPropDetails()).trim(), dataMap.HEADINGS, 'Verifying Preference Heading :- ', test);
      if ((dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'owner') || (dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'dealer')) {
        await this.verifyText((await this.bosMsitePage.getPreferenceOptions()).trim(), 'Sell, Rent/Lease, Paying Guest (PG)', 'Verifying Preference Options :- ', test);
      }
      await this.verifyText((await this.bosMsitePage.getAllRESCOM()).trim(), 'Residential, Commercial', 'Property Type  :- ', test);
      if (dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'owner') {
        await this.verifyText((await this.bosMsitePage.getAllPriceRange()).trim(), '< 25 Lacs, 25 - 50 Lacs, 50 - 75 Lacs, 75 Lacs - 1.5 Cr, > 1.5 Cr', 'Property Price :- ', test);
      }
      await this.verifyText((await this.bosMsitePage.GetViewPlanbuttonText()).trim(), 'View Final Prices', 'View Plans Button on property details dropdown :- ', test);
      await this.page.reload();
    } else {
      test.log(TestLogger.Status.FAIL, 'Preference and Price Range Section is not displaying');
    }
  }

  /* ############ Owner/Builder/Dealer Validation ############ */
  async userTypeValidation(dataMap, test) {
    const userType = await this.bosMsitePage.userTypeSection();
    if (userType) {
      const allUserType = await this.bosMsitePage.getUserType();
      await this.verifyText(allUserType, 'Owner Plans, Dealer Plans, Builder Plans', 'All User Type', test);
      const userIcon = String(await this.bosMsitePage.UserTypeIcons());
      await this.verifyText(userIcon, 'true::Height-20,Width-20, true::Height-20,Width-20, true::Height-20,Width-20', 'Owner Dealer Builder User type is present or not', test);
      const ownerBydefault = String(await this.bosMsitePage.ownerByDefaultTag());
      await this.verifyText(ownerBydefault, 'true', 'By Default Owner is Selcted or not in loggedout state :- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'By Default Owner and User type are not visible Correctly');
    }
  }

  /* ############ Owner plans Section Validation ############ */
  async ownerPlansValidation(dataMap, test) {
    const ownerPlansSection = await this.bosMsitePage.ownerPlansSectionisPresent();
    if (ownerPlansSection) {
      const Self_ServicePlans = await this.bosMsitePage.selfServicePlansSectionisPresent();
      if (Self_ServicePlans) {
        await this.verifyText(await this.bosMsitePage.getSelfServiceHeader(), 'Self-Service Plans', 'Self_Service_Header is present or not :- ', test);
        const advancedandPluspackHeader = await this.bosMsitePage.getAdvancedandPluspackHeader();
        await this.verifyText(advancedandPluspackHeader, dataMap.SELF_SERVICE, 'Advaned and Advaned plus pack is present or not :-', test);
      }
      const assistedPlans = await this.bosMsitePage.assistedPlansSectionisPresent();
      if (assistedPlans) {
        const assisted_Header = await this.bosMsitePage.getassistedHeader();
        await this.verifyText(assisted_Header, 'Assist Plans', 'Validate Assisted Plans Header is present or not :-', test);
        const assistandPluspackHeader = await this.bosMsitePage.getassistandPluspackHeader();
        await this.verifyText(assistandPluspackHeader, dataMap.ASSIST_PLANS, 'Assist and Assist plus pack is present or not :-', test);
      }
    } else {
      test.log(TestLogger.Status.FAIL, 'Owner Plans are NOT APPEARING');
    }
  }

  /*
   * ###### below method is used to validate upgrade section on BOS landing page
   * ##########
   */
  async validateWhyUpgradeSection(dataMap, test) {
    test.info('<font size = 5 color=blue> <b> <i>' + 'Validating Why Upgrade on BOS landing page' + '</i></b></font>');
    if (await this.bosMsitePage.whyUpgradeSection()) {
      await this.verifyText(await this.bosMsitePage.getWhyUpgradeMyPostingheader(), 'Why Upgrade Your Listing?', 'Benefit Section Header :- ', test);
      await this.verifyText(await this.bosMsitePage.getBenefitCardText(), dataMap.UPGARDE_LIST, 'Verifying list of upgrade section:- ', test);
      await this.verifyText(await this.bosMsitePage.getViewOWnerText(), 'View all plans', 'Verifying View Owner text under upgrade Section', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Why Upgrade Posting Section is not Displaying');
    }
  }

  /*
   * #### below method is used to validate testimonial section on BOS landing page
   * #####
   */
  async validateTestimonials(dataMap, test) {
    test.info('<font size = 5 color=blue> <b> <i>' + 'Validating Testimonials on BOS landing page' + '</i></b></font>');
    if (await this.bosMsitePage.testimonialSection()) {
      await this.verifyText(await this.bosMsitePage.getTestimonialHeader(), dataMap.TESTIMONIAL_HEAD, 'Testimonial Section Header Text :- ', test);
      const currenturl = this.page.url();
      await this.bosMsitePage.clickTestimonialCard();
      await this.verifyText(await this.bosMsitePage.verifyTestimonialPage(), 'Testimonial page is getting open', 'Verifying testimonial Page is getting open after clicking on testimonial card', test);
      await this.page.goto(currenturl);
      await this.page.waitForTimeout(3000);
      if (dataMap.TEST_CASE_NAME && dataMap.TEST_CASE_NAME.includes('builderNonLoggedIn')) {
        await this.bosMsitePage.selectUser('Builder');
      }
      await this.verifyText(await this.bosMsitePage.getViewAllTestiTxt(dataMap.USER_TYPE), 'View all testimonials', 'Verify View all testimonial text below testimonials section:- ', test);
      await this.bosMsitePage.clickViewAllTestiTxt();
      await this.verifyText(await this.bosMsitePage.verifyTestimonialPage(), 'Testimonial page is getting open', 'Verifying testimonial Page is getting open after clicking view all testimonial text', test);
      await this.page.goto(currenturl);
    } else {
      test.log(TestLogger.Status.FAIL, 'Testimonial Section is not Displaying');
    }
  }

  /* ######################### dealer sachet pack validation ################# */
  async dealerSachetPackValidation(dataMap, test) {
    if (!dataMap.TEST_CASE_NAME || !dataMap.TEST_CASE_NAME.includes('NonLoggedIn')) {
      await this.bosMsitePage.clickHambeger();
      await this.bosMsitePage.clickHambergerBOS(dataMap.USER_TYPE);
      await this.loginViaHambergeronBOS(dataMap, test);
      await this.validateInfoCallBtn('yes', test, dataMap);
    } else if (dataMap.TEST_CASE_NAME && dataMap.TEST_CASE_NAME.includes('NonLoggedIn')) {
      await this.bosMsitePage.clickHambeger();
      await this.page.waitForTimeout(4000);
      await this.bosMsitePage.clickHambergerBOS(dataMap.USER_TYPE);
      await this.page.waitForTimeout(5000);
      await this.validateInfoCallBtn('no', test, dataMap);
    }
    await this.headerValidation(test);
    await this.yellowStriponBosLandingPage(dataMap, test);
    await this.sachetPackPlanValidation(dataMap, test);
    const url = this.page.url();
    await this.validateBOSSBanner(test);
    await this.page.goto(url);
    await this.verifyText(await this.bosMsitePage.additionalServices(), 'Additional services are appearing on dealer page', 'Validating Additional Services for Dealer', test);
    await this.validateWhyUpgradeSection(dataMap, test);
    await this.validateTestimonials(dataMap, test);
    await this.verifyText(await this.bosMsitePage.getDisclaimerText(), dataMap.DISCLAIMER, 'Disclaimer Text :- ', test);
    await this.verifyText(await this.bosMsitePage.getPaymentFooter(), '100% safe and secure payments using', 'Validate payment footer is appearing or not :- ', test);
    await this.page.waitForTimeout(3000);
  }

  /* ####### below method is used to validate dealer packs ########### */
  async sachetPackPlanValidation(dataMap, test) {
    test.info('<font size = 5 color=blue> <b> <i>' + 'Validating Dealer Packs on BOS landing page' + '</i></b></font>');
    const isSachetPackSectionAvailable = await this.bosMsitePage.isDealerSachetWidget();
    if (isSachetPackSectionAvailable) {
      await this.verifyText(await this.bosMsitePage.isDealerPlansTextWidget(), 'Dealer Plans', 'Dealer Plan Text:- ', test);
      await this.verifyText(await this.bosMsitePage.getDealerPackPrice(), dataMap.LANDINGPAGE_PRICE, 'Verifying price and discount on dealer landing page', test);
      await this.verifyText(await this.bosMsitePage.PackHeaderImagepresnet(), 'true', 'Sachet Heade Image is present or Not -:', test);
      await this.verifyText(await this.bosMsitePage.isSachetPackName(), 'SACHET PACK', 'Dealer Pack Name -:', test);
      await this.verifyText(await this.bosMsitePage.isSachetPackSubHeader(), 'Get Premium pack for posting multiple properties and sell faster', 'SubHeader of Dealer pack plan', test);
      await this.verifyText(await this.bosMsitePage.sachetPlanBenifitspresnet(), dataMap.BENEFITS.trim(), 'Sachet Plan Benefits', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Sachet Pack Section is not avilable');
    }
  }

  /* ### below method is used to validate get more infocall btn############ */
  async validateInfoCallBtn(loggedInState, test, dataMap) {
    test.info('<font size = 5 color=blue> <b> <i>' + 'Validating Reuqest call back layer on BOS landing page' + '</i></b></font>');
    await this.verifyText(await this.bosMsitePage.getinfoBtnTxt(), 'Get more info over a call', 'Validating info btn text:- ', test);
    await this.bosMsitePage.clickInfoBtn();
    await this.verifyText(await this.bosMsitePage.getReqCallbackHeading(), 'Want us to call you back?', 'Validating Request callback form heading:- ', test);
    await this.verifyText(await this.bosMsitePage.getReqCallbackSubheading(), 'Get a callback from our customer service team', 'Validating Request callback form Subheading:- ', test);
    if (loggedInState.toLowerCase() === 'yes') {
      await this.verifyText(await this.bosMsitePage.getReqCallbackName(), dataMap.NAME, 'Validating prefilled name in loggedin state', test);
      await this.verifyText(await this.bosMsitePage.getReqCallbackMobile(), dataMap.MOBILE, 'Validating prefilled mobile in loggedin state', test);
      await this.verifyText(await this.bosMsitePage.getReqCallbackEmail(), dataMap.EMAIL, 'Validating prefilled email in loggedin state', test);
    } else if (loggedInState.toLowerCase() === 'no') {
      await this.bosMsitePage.setReqCallbackName('nnacreskiosk');
      await this.bosMsitePage.setReqCallbackMobile('6512314545');
      await this.bosMsitePage.setReqCallbackEmail('nnacreskiosk@gmail.com');
    }
    await this.verifyText(await this.bosMsitePage.getReqCallbackBtn(), 'Request a callback', 'Validating Request callback Button:- ', test);
    await this.verifyText((await this.bosMsitePage.validateSuccessScreen()).trim(), 'We shall get in touch  with you soon!  You can also call us for assisstance at  1800 41 99099  (IND Toll - Free).  Continue browsing plans', 'Validating otp success screen is appearing or not:- ', test);
  }

  /* ####### below method is used to validate BOSS banner on BOS page ######### */
  async validateBOSSBanner(test) {
    test.info('<font size = 5 color=blue> <b> <i>' + 'Validating BOSS banner on BOS landing page' + '</i></b></font>');
    if (await this.bosMsitePage.isBOSSbanner()) {
      await this.verifyText(await this.bosMsitePage.getBOSSHeading(), 'New plans to contact owners', 'Validating BOSS banner heading on BOS dealer page', test);
      await this.verifyText(await this.bosMsitePage.validatingBOSSPage(), 'BOSS page is getting open', 'Checking Redirection to BOSS via Banner on BOS', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'BOSS banner is not appearing on BOS dealer page');
    }
  }

  /* #####below method is used to check wrong user login validation########### */
  async wrongUserValidation(dataMap, test) {
    if (dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'owner') {
      await this.bosMsitePage.clickonAddpropertydetails();
      await this.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
      await this.bosMsitePage.clickAdvancedPlusBuy();
      await this.bosLoginBusiness.oldLoginMsite(dataMap, test);
      if (await this.bosMsitePage.iswrongUserLayerAppearing()) {
        await this.verifyText(await this.bosMsitePage.getWrongLayerMsg(), 'You cannot purchase an Owner plan using a Dealer account!', 'Verifying Main message on wrong User Layer:-', test);
        await this.verifyText(await this.bosMsitePage.getWrongLayerBtnText(), 'Browse Dealer Plans', 'Verifying Button Text on wrong User Layer:-', test);
        await this.verifyText(await this.bosMsitePage.checkWrongLayerSubMsg(), 'You can still continue to purchase Dealer plan using this account.', 'Verifying Subtext on wrong User Layer:-', test);
        await this.verifyText(await this.bosMsitePage.wrongLayerFunctionality(dataMap.USER_TYPE), 'user is redirected to BOS dealer page', 'Verifying Button Functionlaity on wrong User Layer:-', test);
      } else {
        const screenshotPath = await this.Capturescreen();
        await test.attach(screenshotPath, { path: screenshotPath });
        test.log(TestLogger.Status.FAIL, 'wrong user layer is not appearing after logging in with DEALER while purchasing OWNER pack');
      }
    } else {
      await this.bosMsitePage.selectUser(dataMap.USER_TYPE);
      await this.bosMsitePage.clickonAddpropertydetails();
      await this.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
      await this.bosMsitePage.clickOnBuySachetPackPlan();
      await this.bosLoginBusiness.oldLoginMsite(dataMap, test);
      await this.page.waitForTimeout(3000);
      if (await this.bosMsitePage.iswrongUserLayerAppearing()) {
        await this.verifyText(await this.bosMsitePage.getWrongLayerMsg(), 'You cannot purchase a Dealer plan using an Owner account!', 'Verifying Message on wrong User Layer:-', test);
        await this.verifyText(await this.bosMsitePage.getWrongLayerBtnText(), 'Browse Owner Plans', 'Verifying Button Text on wrong User Layer:-', test);
        await this.verifyText(await this.bosMsitePage.checkWrongLayerSubMsg(), 'You can still continue to purchase Owner plan using this account.', 'Verifying Cross Icon on wrong User Layer:-', test);
        await this.verifyText(await this.bosMsitePage.wrongLayerFunctionality(dataMap.USER_TYPE), 'user is redirected to BOS OWNER page', 'Verifying Button Functionlaity on wrong User Layer:-', test);
      } else {
        const screenshotPath = await this.Capturescreen();
        await test.attach(screenshotPath, { path: screenshotPath });
        test.log(TestLogger.Status.FAIL, 'wrong user layer is not appearing after logging in with OWNER while purchasing DELAER pack');
      }
    }
  }

  /*
   * #### below method is used to validate BOSS launch layer after logging
   * in#########
   */
  async bossLaunchLayer(dataMap, test, URL) {
    if (dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'subdealer') {
      await this.loginViaProfile(dataMap, test);
    } else {
      await this.loginViaHambergeronBOS(dataMap, test);
    }
    await this.page.waitForTimeout(4000);
    if (await this.bosMsitePage.isLaunchLayer()) {
      await this.verifyText(await this.bosMsitePage.launchLayerHead(), 'You do not have access to owner contacts!', 'Validating heading of BOSS Launch Layer', test);
      await this.verifyText(await this.bosMsitePage.launchLayerSubHead(), 'You need an active plan to continue viewing owner contact details.', 'Validating Subheading of BOSS Launch Layer', test);
      await this.verifyText(await this.bosMsitePage.defaultText(), '4000+ dealers across India have grown their business with BOSS plans', 'Validating default bottom text of BOSS Launch Layer', test);
      await this.verifyText(await this.bosMsitePage.viewAllLink(), 'View all plans', 'Validating View All link on BOSS Launch Layer', test);
      await this.verifyText(await this.bosMsitePage.closeBtn(), 'Do not want a BOSS plan now!', 'Validating Close Button on BOSS Launch Layer', test);
      await this.verifyText(await this.validateCloseBtnFun(dataMap, URL, test), 'Do not want a BOSS plan now!', 'Validating Close Button on BOSS Launch Layer', test);
      if (await this.bosMsitePage.isBOSSpacks()) {
        await this.verifyText(await this.bosMsitePage.getPacksData(), dataMap.LANDINGPAGE_VALIDITY, 'Validating Plans on BOSS launch layer', test);
        await this.verifyText(await this.bosMsitePage.clickBuyBtnonLaunchLayer(), 'BOSS 10 Plan Options', 'Validating cart page is getting open after Cliking buy button on Launch layer', test);
      } else {
        test.log(TestLogger.Status.FAIL, 'Packs are not appearing on BOSS launch layer');
      }
    } else {
      test.log(TestLogger.Status.FAIL, 'BOSS launch layer is not appearing after logging in');
    }
  }

  async validateCloseBtnFun(dataMap, url, test) {
    await this.page.context().clearCookies();
    await this.page.reload();
    await this.page.goto(url);
    await this.loginViaHambergeronBOS(dataMap, test);
    if (await this.bosMsitePage.isLaunchLayer()) {
      // Layer is present
    } else {
      test.log(TestLogger.Status.FAIL, 'BOSS launch layer is not appearing after logging in');
    }
    return '';
  }

  async subDealerLoginFlow(dataMap, test, URL) {
    if (dataMap.HEADINGS && dataMap.HEADINGS.toLowerCase() === 'boss') {
      await this.page.goto(URL + '/plans/boss');
      await this.bosMsitePage.clickBOSSBtn();
      await this.bosLoginBusiness.oldLoginMsite(dataMap, test);
    } else if (dataMap.HEADINGS && dataMap.HEADINGS.toLowerCase() === 'bos') {
      await this.page.goto(URL + '/do/buyourservices');
      await this.bosMsitePage.selectUser(dataMap.USER_TYPE);
      await this.bosMsitePage.clickonAddpropertydetails();
      await this.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
      await this.bosMsitePage.clickOnBuySachetPackPlan();
      await this.bosLoginBusiness.oldLoginMsite(dataMap, test);
    }
    await this.page.waitForTimeout(3000);
    await this.verifyText(await this.bosMsitePage.getSubdealerMsg(), 'You cannot purchase this pack. Try logging in with master account to purchase this pack.', 'Validating subdealer message while purchasing BOSS/BOS pack', test);
  }

  /* ####### below method is used to validate boss landing page ####### */
  async validatingBossLandingPage(dataMap, test) {
    await this.verifyText(await this.bosMsitePage.getbossHeading(), dataMap.DEFAULT_MSG, 'Validating Heading of BOSS packs', test);
    await this.verifyText(await this.bosMsitePage.getbossPacks(), dataMap.LANDINGPAGE_VALIDITY, 'Validating packs on BOSS page', test);
    await this.verifyText(await this.bosMsitePage.getbossBenefits(), dataMap.BENEFITS, 'Validating benefits on BOSS page', test);
    await this.verifyText(await this.bosMsitePage.getBOSSFaq(), dataMap.PACK_DESCRIPTION, 'Validating BOSS FAQ', test);
  }

  /* ###### below method is used to purchase boss pack ########### */
  async purchasebossPack(dataMap, test, url) {
    await this.page.goto(url + '/do/buyourservices');
    await this.loginViaHambergeronBOS(dataMap, test);
    await this.page.waitForTimeout(3000);
    await this.page.reload();
    await this.page.waitForTimeout(3000);
    await this.bosMsitePage.clickBOSHamberger();
    await this.page.waitForTimeout(4000);
    await this.bosMsitePage.clickHambergerBOSS();
    await this.bosMsitePage.selectbossPack(dataMap.MONTHS);
    await this.verifyText(await this.bosMsitePage.getBuyBtn(), dataMap.ALL_BUY_BUTTONS, 'Verifying buy button text after selecting pack', test);
    await this.bosMsitePage.clickBOSSBtn();
    await this.page.waitForTimeout(8000);
    if (dataMap.TEST_CASE_NAME && dataMap.TEST_CASE_NAME.includes('BOSS')) {
      await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via BOSS page');
    }
    const isSanity = await this.validateServer();
    await this.bosMsitePage.clickProceedBtn();
    await this.verifyText(await this.method.checkPayuPage(), 'payu page is appearing', 'verifying payu page is appearing or not', test);
  }

  /* ### below method is used to validate manage payment flow ######### */
  async managePaymentFlow(dataMap, test, url) {
    await this.page.goto(url + '/do/buyourservices');
    await this.loginViaHambergeronBOS(dataMap, test);
    await this.page.goto(url + '/my99acres/make_pending_payment');
    await this.page.reload();
    await this.bosMsitePage.clickMakePayment();
    await this.verifyText(await this.method.checkPayuPage(), 'payu page is appearing', 'verifying payu page is appearing or not', test);
  }

  /* #### below method is used to validate cart page##### */
  async validatecartPage(dataMap, test, propChanged, page) {
    if (await this.bosMsitePage.isCartPage()) {
      await this.page.waitForTimeout(3000);
      if (dataMap.MONTHS && dataMap.MONTHS !== '') {
        await this.bosMsitePage.selectCartPack(dataMap.MONTHS);
      }
      if (propChanged) {
        await this.verifyText(await this.bosMsitePage.cartPageData(), dataMap.CART_PRICE, 'Validating cart page data after property is changed via dropdown', test);
      } else {
        await this.verifyText(await this.bosMsitePage.cartPageData(), dataMap.SELECTED_CONTENT, 'Validating cart page data' + page, test);
      }
    } else {
      test.log(TestLogger.Status.FAIL, 'Cart page is not appearing');
    }
  }

  /* ###### Subscription Thankyou Page After Successful payment ############ */
  async thankyouPageValidation(dataMap, test, orderID) {
    const isPage = await this.method.isThankyouPage();
    if (isPage) {
      await this.verifyText(await this.method.getthankyouPageHeader(), 'Plan Purchased!', 'Thankyou Page Header :- ', test);
      await this.verifyText(await this.method.getPacksNameInTuple(), dataMap.CART_MSG, 'Pack Name :- ', test);
      await this.verifyText(await this.method.getPacksValidity(), dataMap.VALIDITY, 'Validity Of Pack :- ', test);
      await this.verifyText(await this.method.getOrderDetailsText(), dataMap.WHATSAPP_TEXT, 'Order Details Text :- ', test);
      await this.verifyText(await this.method.clickOnGoHomePageButtons(), 'Go to Homepage', 'Varify go to homepage button on success page :- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Mobile BOS Thankyou Page is not displaying');
    }
  }

  /* #################### Fill Payu Details ######### */
  async payuPayment(dataMap, test) {
    const orderId = (await this.method.getOrderID()).split(':');
    await this.method.clickCard();
    await this.method.fillCardNo('5123 4567 8901 2346');
    await this.method.fillExpiry('0924');
    await this.method.fillCvv('123');
    await this.method.fillName('Infoedge India Ltd');
    await this.method.clickOnProceedButton();
    await this.method.clickContinuWithoutSaving();
    await this.method.fillOTP('123456');
    await this.method.clickOnPayButton();
    return orderId[1];
  }

  /* ### below method is used to validate sanity server ######## */
  async validateServer() {
    const url = this.page.url();
    if (url.includes('sanity')) {
      return true;
    } else {
      return false;
    }
  }

  /* ####### below method is used to validate builder BOS page ###### */
  async builderPageValidation(dataMap, test, url) {
    if (dataMap.TEST_CASE_NAME && dataMap.TEST_CASE_NAME.includes('NonLoggedIn')) {
      await this.page.goto(url + '/do/buyourservices');
      await this.bosMsitePage.selectUser(dataMap.USER_TYPE);
      await this.headerValidation(test);
      await this.yellowStriponBosLandingPage(dataMap, test);
      await this.getPreferenceFromAddYourPropertyDetails(dataMap, test);
      await this.bosMsitePage.selectUser(dataMap.USER_TYPE);
    } else {
      await this.page.goto(url + '/do/buyourservices');
      await this.loginViaHambergeronBOS(dataMap, test);
      await this.yellowStriponBosLandingPage(dataMap, test);
    }
    await this.bosMsitePage.clickonAddpropertydetails();
    await this.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
    await this.verifyText(await this.bosMsitePage.additionalServices(), 'Additional services are appearing on dealer page', 'Validating Additional Services for Builders', test);
    await this.verifyText(await this.bosMsitePage.additionalServicesHeading(), 'Additional Services for Builders', 'Validating Additional Services Heading for Builders', test);
    await this.validateTestimonials(dataMap, test);
    await this.verifyText(await this.bosMsitePage.getDisclaimerText(), dataMap.DISCLAIMER, 'Disclaimer Text :- ', test);
    await this.verifyText(await this.bosMsitePage.getPaymentFooter(), '100% safe and secure payments using', 'Validate payment footer is appearing or not :- ', test);
  }

  /*
   * ########below method id used to validate BOS widget on ppf thankyou page ####
   */
  async validateBOSWidgets(dataMap, test) {
    // Implementation placeholder
  }

  /* #################### Purchase Owner Advance Plus Pack ################# */
  async purcahseAdvancePlusPack(dataMap, test) {
    if (dataMap.PROPERTY && dataMap.PROPERTY.toLowerCase() === 'zero') {
      BOSMsiteRevampBusiness.propChanged = false;
      await this.bosMsitePage.clickHambeger();
      await this.page.waitForTimeout(4000);
      await this.bosMsitePage.clickHambergerBOS(dataMap.USER_TYPE);
      await this.page.waitForTimeout(4000);
      await this.bosMsitePage.clickAdvancedPlusBuy();
      await this.bosMsitePage.clickonAddpropertydetails();
      await this.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
      await this.advancePlusPackTuple(dataMap, test, BOSMsiteRevampBusiness.propChanged);
      await this.bosLoginBusiness.oldLoginMsite(dataMap, test);
      await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via BOS page');
    } else {
      await this.loginViaHambergeronBOS(dataMap, test);
      await this.page.reload();
      await this.bosMsitePage.clickHambeger();
      await this.page.waitForTimeout(4000);
      await this.bosMsitePage.clickHambergerBOS(dataMap.USER_TYPE);
      await this.page.waitForTimeout(4000);
      await this.advancePlusPackTuple(dataMap, test, BOSMsiteRevampBusiness.propChanged);
      await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via BOS Page');
      const url = this.page.url();
      await this.bosMsitePage.clickProceedBtn();
      await this.verifyText(await this.method.checkPayuPage(), 'payu page is appearing', 'verifying payu page is appearing or not', test);
      await this.page.goto(url);
      await this.bosMsitePage.changeProperty();
      BOSMsiteRevampBusiness.propChanged = true;
      await this.page.waitForTimeout(3000);
      await this.advancePlusPackTuple(dataMap, test, BOSMsiteRevampBusiness.propChanged);
      await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via BOS Page');
    }
    await this.bosMsitePage.clickProceedBtn();
    await this.verifyText(await this.method.checkPayuPage(), 'payu page is appearing', 'verifying payu page is appearing or not', test);
  }

  /* #################### Advance Plus Pack Tuple ###################### */
  async advancePlusPackTuple(dataMap, test, propChanged) {
    if (await this.bosMsitePage.isAdvancePlus()) {
      if (propChanged) {
        await this.verifyText(await this.bosMsitePage.advancedPlusMainContent(), dataMap.CHANGED_MSG, 'Validating Advanced Plus Landing Page Content After Changing Property', test);
        await this.verifyText(await this.bosMsitePage.advancedPlusPrice(), dataMap.MAIN_LABEL, 'Validating Advanced Plus Landing Page Price After Changing Property', test);
        await this.verifyText(await this.bosMsitePage.advancedPlusBenefits(dataMap.PRICE_RANGE), dataMap.SUB_LABEL, 'Validating Advanced Plus Benefits After Changing Property', test);
      } else {
        await this.verifyText(await this.bosMsitePage.advancedPlusMainContent(), dataMap.PACK_DESCRIPTION, 'Validating Advanced Plus Landing Page Content', test);
        await this.verifyText(await this.bosMsitePage.advancedPlusPrice(), dataMap.LANDINGPAGE_VALIDITY, 'Validating Advanced Plus Landing Page Price', test);
        await this.verifyText(await this.bosMsitePage.advancedPlusBenefits(dataMap.PRICE_RANGE), dataMap.BENEFITS, 'Validating Advanced Plus Benefits', test);
      }
      await this.bosMsitePage.clickAdvancedPlusBuy();
    } else {
      test.fail('Advance Plus pack is not appearing');
    }
  }

  /* #### below method is used to validate assist pack purchase validation ### */
  async purchaseAssistPack(dataMap, test) {
    await this.loginViaHambergeronBOS(dataMap, test);
    await this.page.reload();
    await this.bosMsitePage.clickHambeger();
    await this.page.waitForTimeout(4000);
    await this.bosMsitePage.clickHambergerBOS(dataMap.USER_TYPE);
    await this.page.waitForTimeout(4000);
    await this.assistPackTuple(dataMap, test);
    await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via BOS Page');
    const url = this.page.url();
    await this.bosMsitePage.clickProceedBtn();
    await this.verifyText(await this.method.checkPayuPage(), 'payu page is appearing', 'verifying payu page is appearing or not', test);
    await this.page.goto(url);
    await this.bosMsitePage.changeProperty();
    BOSMsiteRevampBusiness.propChanged = true;
    await this.page.waitForTimeout(3000);
    await this.advancePlusPackTuple(dataMap, test, BOSMsiteRevampBusiness.propChanged);
    await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via BOS Page');
    await this.bosMsitePage.clickProceedBtn();
    await this.verifyText(await this.method.checkPayuPage(), 'payu page is appearing', 'verifying payu page is appearing or not', test);
  }

  async assistPackTuple(dataMap, test) {
    if (await this.bosMsitePage.isAssist()) {
      await this.util.verifyText(await this.bosMsitePage.assistMainContent(), dataMap.CHANGED_MSG, 'Validating Advanced Plus Landing Page Content After Changing Property', test);
      await this.util.verifyText(await this.bosMsitePage.assistPrice(), dataMap.MAIN_LABEL, 'Validating Advanced Plus Landing Page Price After Changing Property', test);
      await this.util.verifyText(await this.bosMsitePage.advancedPlusBenefits(dataMap.PRICE_RANGE), dataMap.SUB_LABEL, 'Validating Advanced Plus Benefits After Changing Property', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Assist pack is not appearing on BOS page');
    }
  }

  /*
   * ######## below method is used to validate flow for user who is having boss
   * pack already #########
   */
  async userHavingBOSSPack(dataMap, test, url) {
    if (dataMap.TEST_CASE_NAME && dataMap.TEST_CASE_NAME.includes('ViaBOSS')) {
      await this.bosMsitePage.clickHambeger();
      await this.page.waitForTimeout(4000);
      await this.bosMsitePage.clickHambergerBOSS();
      await this.bosMsitePage.selectbossPack(dataMap.PLAN_DURATION);
      await this.bosMsitePage.clickBOSSBtn();
      await this.bosLoginBusiness.oldLoginMsite(dataMap, test);
      await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via BOSS page');
      await this.bosMsitePage.clickProceedBtn();
      await this.verifyText(await this.method.checkPayuPage(), 'payu page is not appearing', 'verifying payu page is appearing or not', test);
      const screenshotPath = await this.Capturescreen();
      await test.attach(screenshotPath, { path: screenshotPath });
      await this.checkFromBOSCartIcon(dataMap, url, test);
      await this.checkFromBOSSCartIcon(dataMap, url, test);
      await this.checkFromHambergerCartIcon(dataMap, url, test);
    } else {
      await this.bosMsitePage.clickHambeger();
      await this.bosMsitePage.clickHambergerBOS(dataMap.USER_TYPE);
      await this.loginViaHambergeronBOS(dataMap, test);
      await this.page.waitForTimeout(3000);
      await this.bosMsitePage.clickBOSHamberger();
      await this.page.waitForTimeout(4000);
      await this.bosMsitePage.clickHambergerBOSS();
      await this.bosMsitePage.clickBOSSBtn();
      await this.verifyText(await this.method.checkPayuPage(), 'payu page is not appearing', 'Verifying payu page is appearing or not', test);
      const screenshotPath = await this.Capturescreen();
      await test.attach(screenshotPath, { path: screenshotPath });
    }
  }

  /* ##### below method is used to validate ecomm banner on BOS page#### */
  async validateEcommBanner(test) {
    test.info('<font size = 5 color=blue> <b> <i>' + 'Validating Expert Banner on BOS landing page' + '</i></b></font>');
    if (await this.bosMsitePage.isEcommbanner()) {
      await this.verifyText(await this.bosMsitePage.getEcommHeading(), 'Stand out with Expert Packs', 'Validating Expert banner heading on BOS dealer page', test);
      await this.verifyText(await this.bosMsitePage.validatingEcommPage(), 'Homepage is getting open', 'Checking Redirection to Expert page via Banner on BOS', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Ecomm banner is not appearing on BOS dealer page');
    }
  }

  /* ####### below method is used to validate cart data via BOS ####### */
  async checkFromBOSCartIcon(dataMap, url, test) {
    test.info('<font size = 5 color=blue> <b> <i>' + 'Validating Cart via BOS page' + '</i></b></font>');
    await this.page.goto(url + '/do/buyourservices');
    await this.page.waitForTimeout(2000);
    await this.bosMsitePage.clickBOSCartIcon();
    await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via BOS page CARTICON');
    await this.bosMsitePage.clickProceedBtn();
    await this.verifyText(await this.method.checkPayuPage(), 'payu page is not appearing', 'verifying payu page is appearing when BOSS pack is purchased from BOS page cart Icon', test);
    await this.page.goto(url + '/do/buyourservices');
    await this.bosMsitePage.clickBOSHamberger();
    await this.bosMsitePage.clickHambergerCartIcon();
    await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via Hanberge CARTICON on BOS page');
    await this.verifyText(await this.method.checkPayuPage(), 'payu page is not appearing', 'verifying payu page is appearing when BOSS pack is purchased from Hamberger page cart Icon via BOS page', test);
  }

  /* ####### below method is used to validate cart data via BOSS cart Icon ####### */
  async checkFromBOSSCartIcon(dataMap, url, test) {
    test.info('<font size = 5 color=blue> <b> <i>' + 'Validating Cart via BOSS Page' + '</i></b></font>');
    await this.page.goto(url + '/plans/boss');
    await this.page.waitForTimeout(2000);
    await this.bosMsitePage.clickBOSSCartIcon();
    await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via BOS page CARTICON');
    await this.bosMsitePage.clickProceedBtn();
    await this.verifyText(await this.method.checkPayuPage(), 'payu page is not appearing', 'Verifying payu page is appearing when BOSS pack is purchased from BOSS page cart Icon', test);
    await this.page.goto(url + '/plans/boss');
    await this.bosMsitePage.clickBOSSHamberger();
    await this.bosMsitePage.clickHambergerCartIcon();
    await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via Hamberger CARTICON on BOSS page');
    await this.bosMsitePage.clickProceedBtn();
    await this.verifyText(await this.method.checkPayuPage(), 'payu page is not appearing', 'Verifying payu page is appearing when BOSS pack is purchased from Hamberger page cart Icon via BOS page', test);
  }

  /* ####### below method is used to validate cart data via Hamberger cart Icon ####### */
  async checkFromHambergerCartIcon(dataMap, url, test) {
    test.info('<font size = 5 color=blue> <b> <i>' + 'Validating cart via Homepage Hamberger Cart Icon' + '</i></b></font>');
    await this.page.goto(url);
    await this.page.waitForTimeout(2000);
    await this.bosMsitePage.clickHambeger();
    await this.bosMsitePage.clickHambergerCartIcon();
    await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via BOS page CARTICON');
    await this.bosMsitePage.clickProceedBtn();
    await this.verifyText(await this.method.checkPayuPage(), 'payu page is not appearing', 'verifying payu page is appearing when BOSS pack is purchased from Hamberger page cart Icon', test);
  }

  /* ####### below method is used to validate cart data via Expert cart icon ####### */
  async checkFromExpertCartIcon(dataMap, url, test) {
    await this.page.goto(url + '/dealer-plans/Expert-pack');
    await this.page.waitForTimeout(2000);
    await this.bosMsitePage.clickExpertCartIcon();
    await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via EXPERT page CARTICON');
    await this.bosMsitePage.clickProceedBtn();
    await this.verifyText(await this.method.checkPayuPage(), 'payu page is appearing', 'verifying payu page is appearing when BOSS pack is purchased from Expert page cart Icon', test);
  }

  async purchaseDealerPack(dataMap, test, url) {
    BOSMsiteRevampBusiness.propChanged = false;
    if (dataMap.PROPERTY && dataMap.PROPERTY.toLowerCase() === 'one') {
      await this.page.goto(url + '/do/buyourservices');
      await this.bosMsitePage.selectUser('Dealer');
      await this.bosMsitePage.clickonAddpropertydetails();
      await this.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
      await this.bosMsitePage.clickOnBuySachetPackPlan();
      await this.bosLoginBusiness.oldLoginMsite(dataMap, test);
      await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, 'Dealer BOS page');
      await this.bosMsitePage.clickProceedBtn();
      await this.verifyText(await this.method.checkRazorpay(this.page), 'Razorpay page is appearing', 'Verifying Razorpay page is appearing or not', test);
    }
  }

  /* below method is used to validate text */
  async verifyText(actual, expected, key, test) {
    try {
      if (actual !== expected) {
        throw new Error(`Expected: ${expected}, Actual: ${actual}`);
      }
      await this.logResult(test, key, actual, expected, 'PASS');
    } catch (e) {
      await this.logResult(test, key, actual, expected, 'FAIL');
      test.error(e);
    }
  }

  /*
   * below method is used to print in report that text validation is pass or not
   */
  async logResult(test, key, actual, expected, result) {
    if (result.toLowerCase() === 'pass') {
      test.log(TestLogger.Status.PASS, '<font size = 3 color="#3ADF00">' + key + '</font>' + ' Actual: ' + actual + ' || Expected: ' + expected);
    } else {
      test.log(TestLogger.Status.FAIL, '<font size = 3 color="#FE2E2E">' + key + '</font>' + ' Actual: ' + actual + ' || Expected: ' + expected);
      const screenshotPath = await this.Capturescreen();
      await test.attach(screenshotPath, { path: screenshotPath });
    }
  }

  /* below method is used to capture screenshot */
  async Capturescreen() {
    const timestamp = Date.now();
    const screenshotPath = path.join(process.cwd(), 'Images', 'BOS', `${timestamp}.png`);
    const dir = path.dirname(screenshotPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    await this.page.screenshot({ path: screenshotPath });
    return screenshotPath;
  }

  /* ##### below method is used to validate advance pack purchasing flow ###### */
  async purcahseAdvancePack(dataMap, test) {
    BOSMsiteRevampBusiness.propChanged = false;
    await this.bosMsitePage.clickHambeger();
    await this.page.waitForTimeout(4000);
    await this.bosMsitePage.clickHambergerBOS(dataMap.USER_TYPE);
    await this.page.waitForTimeout(4000);
    await this.bosMsitePage.clickAdvancedBuy();
    await this.bosMsitePage.clickonAddpropertydetails();
    await this.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
    await this.advancedPackTuple(dataMap, test);
    await this.bosMsitePage.clickAdvancedBuy();
    await this.bosLoginBusiness.oldLoginMsite(dataMap, test);
    await this.validatecartPage(dataMap, test, BOSMsiteRevampBusiness.propChanged, ' via BOS Page');
    await this.bosMsitePage.clickProceedBtn();
    await this.util.verifyText(await this.method.checkPayuPage(), 'payu page is appearing', 'verifying payu page is appearing or not', test);
  }

  /* ##### below pack is used to validate advance pack tuple ########## */
  async advancedPackTuple(dataMap, test) {
    if (await this.bosMsitePage.isAdvancePlus()) {
      await this.util.verifyText(await this.bosMsitePage.advancedMainContent(), dataMap.PACK_DESCRIPTION, 'Validating Advanced Plus Landing Page Content', test);
      await this.util.verifyText(await this.bosMsitePage.advancedPrice(), dataMap.LANDINGPAGE_VALIDITY, 'Validating Advanced Plus Landing Page Price', test);
      await this.util.verifyText(await this.bosMsitePage.advancedBenefits(), dataMap.BENEFITS, 'Validating Advanced Plus Benefits', test);
    } else {
      test.fail('Advanced pack is not appearing');
    }
  }

  /* ####validating all packs for all price Residential Price range#### */
  async validatingResidentailPriceRange(dataMap, test) {
    await this.bosMsitePage.clickonAddpropertydetails();
    await this.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
    await this.advancedPackTuple(dataMap, test);
    await this.assistPackTuple(dataMap, test);
    await this.advancePlusPackTuple(dataMap, test, BOSMsiteRevampBusiness.propChanged);
  }
}

module.exports = BOSMsiteRevampBusiness;

