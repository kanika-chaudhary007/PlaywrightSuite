// Business Logic: OwnerBOSBL
// Converted from: src/main/java/com/bos/businessLogic/OwnerBOSBL.java

const BOSMsiteRevampPage = require('../../pagesObject/BOS/BOSMsiteRevampPage');
const MsiteBOSRevampPaymentMethodPage = require('../../pagesObject/BOS/MsiteBOSRevampPaymentMethodPage');
const BOSLoginBusiness = require('./BOSLoginBusiness');
const BOSMsiteRevampBusiness = require('./BOSMsiteRevampBusiness');
const BOSLoginPage = require('../../pagesObject/BOS/BOSLoginPage');
const CommonUtils = require('../../utils/commonUtils');
const TestLogger = require('../../utils/testLogger');
const { TIMEOUT } = require('node:dns');

class OwnerBOSBL {
  constructor(page, utils) {
    this.page = page;
    this.utils = utils;
    this.util = new CommonUtils(page);
    this.bosMsitePage = new BOSMsiteRevampPage(page, utils);
    this.method = new MsiteBOSRevampPaymentMethodPage(page, utils);
    this.bosLoginBusiness = new BOSLoginBusiness(page, utils);
    this.bosBL = new BOSMsiteRevampBusiness(page, utils);
    this.bosLoginPage = new BOSLoginPage(page, utils);
  }

  static propChanged = false;
  static currentTimeStamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 16);

  async ownerPageWithZeroProp(test, dataMap) {
    await this.bosMsitePage.clickHambeger();
    await this.bosMsitePage.clickHambergerBOS('Owner');
    await this.bosLoginPage.waitForLoginSection(10000);
    await this.bosLoginBusiness.seamlessLogin(test, dataMap);
    await this.verifyPreference(dataMap, test);
    await this.selectPreference(dataMap, test);
    await this.pageHeaderValidation(test);
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.isUpgradeText(), 'UPGRADE::"Open Sans", 12px, 700, #0D1E40', 'Upgrade text is verified', test);
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.isIconDiv(), '::"Open Sans", 16px, 400, #000000', 'Crown icon is visible', test);
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.getPlanHeadingText(), dataMap.OWNER_SUBHEADER, 'Plan heading text is verified', test);
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.getOwnerPlans(), dataMap.SERVICE_PACKS, 'Validating Owner Plans for <25Lacs Price', test);
    await this.validatePreviewBtn(dataMap, test);
    await this.validateGetCustomPlan(dataMap, test);
    await this.validateGetCallBackMap(dataMap, test);
    await this.validateViewAllUpgradePlans(dataMap, test);
    await this.validateSeeSample(dataMap, test);
    await this.validateSeeBenefits(dataMap, test);
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.getDisclaimerText(), dataMap.DISCLAIMER, 'Validating Disclaimer Text', test);
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.getPaymentFooter(), '100% safe and secure payments using', 'Validating Payment Footer', test);
    await this.bosMsitePage.clickPaymentSummaryMsite();
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.getPaymentSummary(), dataMap.PAYMENT_SUMMARY, 'Validating Payment Summary', test);
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.getPaymentBtnDetails(), dataMap.ALL_BUY_BUTTONS, 'Validating Payment Details', test);
    await this.bosMsitePage.closePaymentSummary();
    await this.bosMsitePage.clickUpgradeButton();
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.getAmount(), dataMap.AMOUNT, 'Price appearing on Payu', test);
    await this.BackFromPayU();
    await this.page.waitForTimeout(10000);
    // driver.switchTo().defaultContent() - not needed in Playwright as we're already in default context
    await this.bosMsitePage.clickPaymentSummaryMsite();
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.getPaymentSummary(), dataMap.PAYMENT_SUMMARY, 'Validating Payment Summary after coming back from Payu', test);
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.getPaymentBtnDetails(), dataMap.ALL_BUY_BUTTONS, 'Validating Payment Details after coming back from Payu', test);
  }

  async ownerPageWithTwoProp(test, dataMap) {
    await this.bosMsitePage.clickHambeger();
    await this.bosMsitePage.clickHambergerBOS('Owner');
    await this.bosLoginBusiness.seamlessLogin(test, dataMap);
    await this.bosMsitePage.clickOnSellingText();
    await this.bosBL.verifyText(await this.bosMsitePage.getFirstPropertyCard(), '1 BHK Flat/Apartment in Vasundhara Ramkrishna Bhawan\nLokhra, Guwahati · ₹6700', '1st card on property selection layer is verified', test);
    await this.bosBL.verifyText(await this.bosMsitePage.getSecondPropertyCard(), '1 BHK Flat/Apartment in Babylon Apartment\nLokhra, Guwahati · ₹26.78 Lac', '2nd card on property selection layer is verified', test);

    await this.bosMsitePage.clickFirstPropertyCard();
    await this.bosBL.verifyText(await this.bosMsitePage.getSellText(), 'Rent 1 BHK in Vasundhara Ramkrishna Bhawan, Lokhra @ ₹6,700 ::"Open Sans", 12px, 400, #041533', 'Showing plans for property is correct', test);
    await this.bosBL.verifyText(await this.bosMsitePage.getAdvancedCardPrice(), '₹879', 'Prices showing according to property ', test);
    await this.bosMsitePage.clickOnAdvancedCardPrice();
    await this.bosBL.verifyText(await this.bosMsitePage.getTotalPrice(), '₹879\nTOTAL\nUpgrade', 'Selected pack price is visible on Upgrade button ', test);
    await this.bosMsitePage.clickUpgradeButton();
    await this.bosBL.verifyText(await this.bosMsitePage.getAmount(), '879', 'Correct price is coming on Pay u', test);
    await this.BackFromPayU();
    await this.bosMsitePage.clickOnSellingText();
    await this.bosMsitePage.clickSecondPropertyCard();
    await this.bosBL.verifyText(await this.bosMsitePage.getSellText(), 'Sell 1 BHK in Babylon Apartment, Lokhra @ ₹26.8 Lac ::"Open Sans", 12px, 400, #041533', 'Showing plans for property is correct', test);
    test.pass('User switched property from property selection screen');
    await this.bosBL.verifyText(await this.bosMsitePage.getAdvancedCardPrice(), '₹1,680', 'Prices showing according to property ', test);
    await this.bosMsitePage.clickOnAdvancedCardPrice();
    await this.bosBL.verifyText(await this.bosMsitePage.getTotalPrice(), '₹1,680\nTOTAL\nUpgrade', 'Selected pack price is visible on Upgrade button ', test);
    await this.bosBL.verifyText(await this.bosMsitePage.getAdvanceCardTextAndStyle(), dataMap.Adavnce_Card, 'Advance card text and style verified', test);
    await this.bosBL.verifyText(await this.bosMsitePage.getAdvancePlusCardTextAndStyle(), dataMap.Adavnce_Plus_Car, 'Advanced plus card text and style verified', test);
    await this.bosBL.verifyText(await this.bosMsitePage.getAssitPlusTextAndStyle(), dataMap.Assit_Plus_Card, 'Assit plus text and style is verified', test);
    await this.bosBL.verifyText(await this.bosMsitePage.getCompareTableTextAndStyle(), dataMap.Compare_Table, 'Compare table is text and style verified ', test);
  }

  async homePageUpgrade(test, dataMap) {
    await this.bosMsitePage.clickHambeger();
    await this.bosMsitePage.clickHambergerBOS('Owner');
    await this.bosLoginBusiness.seamlessLogin(test, dataMap);
    await this.page.waitForTimeout(4000);
    await this.bosMsitePage.clickOnNNacresIcon();
    await this.bosMsitePage.clickOnUpgradeListingHomePage();
    await this.bosBL.verifyText(await this.bosMsitePage.getSellText(), 'Rent 1 BHK in Vasundhara Ramkrishna Bhawan, Lokhra @ ₹6,700 ::"Open Sans", 12px, 400, #041533', 'Showing plans for property is correct', test);
    await this.bosBL.verifyText(await this.bosMsitePage.getAdvancedCardPrice(), '₹879', 'Prices showing according to property ', test);
    await this.bosMsitePage.clickOnAdvancedCardPrice();
    await this.bosBL.verifyText(await this.bosMsitePage.getTotalPrice(), '₹879\nTOTAL\nUpgrade', 'Selected pack price is visible on Upgrade button ', test);
    await this.bosMsitePage.clickUpgradeButton();
    await this.bosBL.verifyText(await this.bosMsitePage.getAmount(), '879', 'Correct price is coming on Pay u', test);
    await this.BackFromPayU();
  }

  async homePageRecall(test, dataMap) {
    await this.bosMsitePage.clickHambeger();
    await this.bosMsitePage.clickHambergerBOS('Owner');
    await this.bosLoginBusiness.seamlessLogin(test, dataMap);

    await this.page.waitForTimeout(4000);
    await this.bosMsitePage.clickOnNNacresIcon();

    await this.bosMsitePage.clickOnRecallListingHomePage();
    await this.bosMsitePage.clickOnExploreAllPlans();
    await this.bosBL.verifyText(await this.bosMsitePage.validateLeasingTextStyle(), 'Leasing - Commercial Property (50000 - 75... ::"Open Sans", 12px, 600, #0078DB', 'Correct msg is showing for recalled property from home page', test);
    await this.bosBL.verifyText(await this.bosMsitePage.getAdvancedCard4MntPrice(), '₹7,259', 'Prices showing according to property ', test);
    await this.bosBL.verifyText(await this.bosMsitePage.getTotalPrice(), '₹7,259\nTOTAL\nUpgrade', 'Selected pack price is visible on Upgrade button ', test);
    await this.bosMsitePage.clickUpgradeButton();
    await this.bosBL.verifyText(await this.bosMsitePage.getAmount(), '7259', 'Correct price is coming on Pay u', test);
    await this.BackFromPayU();
    await this.bosMsitePage.clickOnNNacresIcon();
    await this.bosMsitePage.clickOnManage();
    await this.bosMsitePage.clickOnReactivateManage();
    await this.bosMsitePage.clickOnBuyOurServices();
    await this.bosBL.verifyText(await this.bosMsitePage.getSellText(), 'Commercial property for Lease in Anupam Nagar @ ₹56,000 ::"Open Sans", 12px, 400, #041533', 'Showing plans for property is correct', test);
    await this.bosBL.verifyText(await this.bosMsitePage.getTotalPrice(), '₹7,259\nTOTAL\nUpgrade', 'Selected pack price is visible on Upgrade button ', test);
    await this.bosMsitePage.clickUpgradeButton();
    await this.bosBL.verifyText(await this.bosMsitePage.getAmount(), '7259', 'Correct price is coming on Pay u', test);
    await this.BackFromPayU();
    await this.bosMsitePage.clickOnNNacresIcon();
    await this.bosMsitePage.moveToFourthProperty();

    await this.bosMsitePage.clickOnUpgradeToSellFast();
    await this.bosBL.verifyText(await this.bosMsitePage.getSellText(), 'Commercial property for Lease in Anupam Nagar @ ₹56,000 ::"Open Sans", 12px, 400, #041533', 'Showing plans for property is correct', test);
    await this.bosBL.verifyText(await this.bosMsitePage.getTotalPrice(), '₹7,259\nTOTAL\nUpgrade', 'Selected pack price is visible on Upgrade button ', test);
    await this.bosMsitePage.clickUpgradeButton();
    await this.bosBL.verifyText(await this.bosMsitePage.getAmount(), '7259', 'Correct price is coming on Pay u', test);
  }

  async pageHeaderValidation(test) {
    test.info('<font size = 5 color=blue> <b> <i>' + 'Validating Header of BOS landing page' + '</i></b></font>');
    const Header = await this.bosMsitePage.isHeaderPresent();
    if (Header) {
      await this.util.verifyTextwithScreenshot(await this.bosMsitePage.isGetSupportText(), 'Get Support::"Open Sans", 14px, 700, #0078DB', 'Get Support Text on Header:-', test);

      await this.util.verifyTextwithScreenshot(await this.bosMsitePage.isBosHamburgerPresent(), 'true::Height-24,Width-24', 'Verifying hamberger icon on BOS landing page', test);
      await this.util.verifyTextwithScreenshot(await this.bosMsitePage.NNacresIcon(), 'true::Height-22,Width-85', 'Verifying 99acres Icon on BOS landing page:- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'BOS Header is Not Appearing');
    }
  }

  async dealerLogin(dataMap, test) {
    await this.bosMsitePage.clickHambeger();
    await this.bosMsitePage.clickHambergerBOS('Owner');
    if (await this.bosMsitePage.isVisibleCloseBOCPricingButton()) {
      await this.bosMsitePage.clickOnCloseBOCPricingLayer();
    }
    await this.bosLoginBusiness.seamlessLogin(test, dataMap);
    await this.bosBL.verifyText(await this.bosMsitePage.isDealerPlansTextWidget(), 'Dealer Plans', 'Dealer redirected to dealer page', test);
  }

  async builderLogin(dataMap, test) {
    await this.bosMsitePage.clickHambeger();
    await this.bosMsitePage.clickHambergerBOS('Owner');
    await this.emailPasswordLogin(dataMap);
    await this.bosBL.verifyText(await this.bosMsitePage.additionalServicesHeading(), 'Additional Services for Builders', 'Validating Additional Services Heading for Builders', test);
  }

  async checkTabsOnLoginLayer(dataMap, test) {
    await this.bosMsitePage.clickHambeger();
    await this.bosMsitePage.clickHambergerBOS('Owner');
    if (await this.bosLoginPage.msiteLoginLayerDisplayed()) {
      // bosMsitePage.clickOnOwner();
      await this.bosMsitePage.clickOnDealer();
      // test.pass("Owner tab click verified");
      await this.util.verifyTextwithScreenshot(await this.bosMsitePage.isDealerPlansTextWidget(), 'Dealer Plans', 'Dealer redirected to dealer page', test);
      await this.bosMsitePage.clickOnContinueToLogin();
      await this.bosMsitePage.clickOnBuilder();
      test.pass('Continue to Login button working fine on Dealer page');
      await this.bosBL.verifyText(await this.bosMsitePage.additionalServicesHeading(), 'Additional Services for Builders', 'Validating Additional Services Heading for Builders', test);
      await this.bosMsitePage.clickOnContinueToLogin();
      test.pass('Continue to Login button working fine on Builder page');
    } else {
      await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
      test.log(TestLogger.Status.FAIL, 'login layer is not appearing in Logged out Case');
    }
  }

  async verifyPreference(dataMap, test) {
    // bosMsitePage.clickOnPreference();
    const isPriceRangeSection = await this.bosMsitePage.isPreferenceSection();
    if (isPriceRangeSection) {
      await this.util.verifyTextwithScreenshot((await this.bosMsitePage.getHeadingsofAddPropDetails()).trim(), 'Looking to, Your Property Type, Your Property Price', 'Verifying Preference Heading :- ', test);
      await this.util.verifyTextwithScreenshot((await this.bosMsitePage.getPreferenceOptions()).trim(), 'Sell, Rent/Lease, Paying Guest (PG)', 'Verifying Preference Options :- ', test);
      await this.util.verifyTextwithScreenshot((await this.bosMsitePage.getAllRESCOM()).trim(), 'Residential, Commercial', 'Property Type  :- ', test);
      if (dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'owner') {
        await this.util.verifyTextwithScreenshot((await this.bosMsitePage.getAllPriceRange()).trim(), dataMap.DEFAULT_MSG, 'Property Price :- ', test);
      }
      await this.util.verifyTextwithScreenshot((await this.bosMsitePage.GetViewPlanbuttonText()).trim(), 'View Final Prices', 'View Plans Button on property details dropdown :- ', test);
    } else {
      test.log(TestLogger.Status.FAIL, 'Preference and Price Range Section is not displaying');
    }
  }

  async selectPreference(dataMap, test) {
    const isSellResidentialLessThan25Lacs = 
      dataMap.PREFERENCE && dataMap.PREFERENCE.toLowerCase() === 'sell' &&
      dataMap.RES_COM && dataMap.RES_COM.toLowerCase() === 'residential' &&
      dataMap.PRICE_RANGE && dataMap.PRICE_RANGE.trim() === '< 25 Lacs';
    if (!isSellResidentialLessThan25Lacs) {
      await this.bosMsitePage.selectPreferenceSellRentPg(dataMap.PREFERENCE);
      await this.bosMsitePage.selectResCom(dataMap.RES_COM);
      await this.bosMsitePage.selectPriceForPurchaseThePack(dataMap.PRICE_RANGE);
    }
    await this.bosMsitePage.clickOnViewPlanButton();
  }

  async BackFromPayU() {
    await this.bosMsitePage.clickOnBackBtn();
    await this.bosMsitePage.clickOnYesCancelButton();
  }

  async validatePreviewBtn(dataMap, test) {
    await this.bosMsitePage.clickOnPreview();
    await this.page.waitForTimeout(3000);
    await this.util.verifyTextwithScreenshot(String(await this.bosMsitePage.isVisibleVideoModel()), 'true', 'Video model is visible', test);
    await this.bosMsitePage.clickOnCrossIcon();
    test.pass('Preview Button and Video Model is verifid  ');
  }

  async validateGetCustomPlan(dataMap, test) {
    await this.page.waitForTimeout(3000);
    await this.bosMsitePage.clickOnGetCustomPlan();
    await this.bosMsitePage.clickOnGetACallBack();
    await this.bosMsitePage.clickOnContinueBrowsingPlans();
    test.pass('Get Custom Plan Verify and sheet is verified');
  }

  async validateGetCallBackMap(dataMap, test) {
    await this.page.waitForTimeout(3000);
    await this.bosMsitePage.clickOnGetCallBackButton();
    await this.bosMsitePage.clickOnContinueBrowsingPlans();
    test.pass('Get Call back button and sheet is verified  ');
  }

  async validateViewAllPlans(dataMap, test) {
    await this.page.waitForTimeout(3000);
    await this.bosMsitePage.clickOnViewAllPlans();
    const t = await this.bosMsitePage.isDisplayedBenefitsHeading();
  }

  async validateViewAllUpgradePlans(dataMap, test) {
    await this.page.waitForTimeout(3000);
    await this.bosMsitePage.clickOnViewAllUpgradePlans();
    await this.page.waitForTimeout(3000);
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.isDisplayedViewAllPlansBS(), dataMap.COMPARE_PLANS_HEADING, 'Veiw all upgrade plans sheet is verified', test);
    await this.bosMsitePage.clickOnCrossIcon();
    test.pass('View all upgrade plans buttons verified  ');
  }

  async validateSeeSample(dataMap, test) {
    await this.page.waitForTimeout(3000);
    await this.bosMsitePage.clickOnSeeSample();
    await this.util.verifyTextwithScreenshot(String(await this.bosMsitePage.isVisibleVideoModel()), 'true', 'Video model is visible', test);
    await this.bosMsitePage.clickOnCrossIcon();
    test.pass('See Sample Button and Video Model is verifid  ');
  }

  async validateSeeBenefits(dataMap, test) {
    await this.page.waitForTimeout(3000);
    await this.bosMsitePage.clickOnSeeBenefits();
    await this.page.waitForTimeout(3000);
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.isDisplayedRMModel(), 'Relationship Manager\nA relationship manager knows your locality the most. They help you,\nUnderstand your requirements\nFilter genuine buyers\nGive locality insights::"Open Sans", 16px, 400, #000000', 'RM model verified', test);
    await this.bosMsitePage.clickOnCrossIcon();
  }

  async emailPasswordLogin(dataMap) {
    await this.bosMsitePage.clickCtnEmail();
    await this.bosMsitePage.setUserName(dataMap.USERNAME);
    await this.bosMsitePage.clickOnContinueButton();
    await this.bosMsitePage.setPassword(dataMap.PASSWORD);
    await this.bosMsitePage.clickOnLoginButton();
  }

  async registerUser(dataMap, test) {
    await this.bosMsitePage.clickHambeger();
    await this.page.waitForTimeout(3000);
    await this.bosLoginPage.clickMsiteHambergerBOS();
    await this.bosLoginPage.waitForLoginSection(10000);
    await this.bosLoginBusiness.seamlessRegisterViaMobileonMsite(test, dataMap);
    if (dataMap.USER_TYPE && dataMap.USER_TYPE.toLowerCase() === 'broker') {
      await this.bosMsitePage.closeBossLayer();
      test.log(TestLogger.Status.PASS, 'Broker Registered Successfully');
    } else {
      await this.page.waitForTimeout(3000);
      await this.page.waitForLoadState('domcontentloaded');
      if (await this.bosMsitePage.isBosLayerAppearing()) {
        test.log(TestLogger.Status.PASS, 'Owner Registered successfully');
      } else {
        test.log(TestLogger.Status.FAIL, 'Owner NOT Registered successfully');
      }
      await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
    }
    await this.page.waitForTimeout(6000);
    if (!(await this.bosMsitePage.clickOnViewPlanButton())) {
      await this.bosMsitePage.clickOnViewPlanButton();
    }
    await this.bosMsitePage.clickPaymentSummaryMsite();
    try {
      if (!(await this.bosMsitePage.isGSTFilled())) {
        await this.bosMsitePage.clickGst();
        await this.bosMsitePage.fillGst();
        test.log(TestLogger.Status.INFO, 'GST is filled');
      }
    } catch (e) {
      test.log(TestLogger.Status.FAIL, e.message);
      await test.attach(await this.page.screenshot(), { name: 'screenshot', contentType: 'image/png' });
    }
  }

  async validatingPrices(dataMap, test) {
    await this.bosMsitePage.clickHambeger();
    await this.page.waitForTimeout(3000);
    await this.bosLoginPage.clickMsiteHambergerBOS();
    await this.bosLoginPage.waitForLoginSection(10000);
    await this.bosLoginBusiness.seamlessLogin(test, dataMap);
    if (!(await this.bosMsitePage.isPreferenceSection())) {
      await this.bosMsitePage.clickOnPreference();
    }
    await this.selectPreference(dataMap, test);
    await this.util.verifyTextwithScreenshot(await this.bosMsitePage.getOwnerPlans(), dataMap.SERVICE_PACKS, 'Validating Owner Plans for ' + dataMap.PREFERENCE + ',' + dataMap.RES_COM + ',' + dataMap.PRICE_RANGE, test);
  }

  async deleteUser(dataMap, test) {
    await this.bosMsitePage.clickHambeger();
    await this.page.waitForTimeout(3000);
    await this.bosLoginPage.clickMsiteHambergerBOS();
    await this.bosLoginPage.waitForLoginSection(10000);
    await this.bosLoginBusiness.seamlessLogin(test, dataMap);
    await this.page.goto('https://www.99acres.com/profile/editProfile');
    await this.bosLoginPage.clickProfile();
    await this.page.waitForURL('https://www.99acres.com/', { timeout: 15000 }).catch(async () => {
      await this.page.waitForTimeout(3000);
    });
    await this.page.waitForLoadState('networkidle');
    await this.util.verifyTextwithScreenshot(this.page.url(), 'https://www.99acres.com/', 'Verifying user is Deleted', test);
  }
}

module.exports = OwnerBOSBL;
