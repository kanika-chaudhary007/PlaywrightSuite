// Business Logic: BOSDesktopNewRevampBusiness
// Converted from: src/main/java/com/bos/businessLogic/BOSDesktopNewRevampBusiness.java

const path = require('path');
const BOSDesktopRevampBusiness = require('./BOSDesktopRevampBusiness');
const BOSLoginPage = require('../../pagesObject/BOS/BOSLoginPage');
const BOSDesktopRevampHomepage = require('../../pagesObject/BOS/BOSDesktopRevampHomepage');
const BOSLoginBusiness = require('./BOSLoginBusiness');
const BOSDesktopRevampCartPage = require('../../pagesObject/BOS/BOSDesktopRevampCartPage');
const DesktopBOSRevampPaymentMethodPage = require('../../pagesObject/BOS/DesktopBOSRevampPaymentMethodPage');
const PropadminPage = require('../../pagesObject/BOS/PropadminPage');
const CommonUtils = require('../../utils/commonUtils');
const TestLogger = require('../../utils/testLogger');

class BOSDesktopNewRevampBusiness {
  constructor(page) {
    this.page = page;
    this.util = new CommonUtils(page);
    this.desktopOldBusiness = new BOSDesktopRevampBusiness(page);
    this.bosLoginPage = new BOSLoginPage(page);
    this.desktopHome = new BOSDesktopRevampHomepage(page);
    this.bosLoginBusiness = new BOSLoginBusiness(page);
    this.cartPage = new BOSDesktopRevampCartPage(page);
    this.method = new DesktopBOSRevampPaymentMethodPage(page);
    this.adminPage = new PropadminPage(page);
  }

  static BOS_EXPECTED_IMAGES_PATH = path.join(process.cwd(), '/Images/BOS/Expected/');

  /* ##### below method validate bos landing page in log out case #### */
  async bosLandingPageValidation(dataMap, test) {
    await this.bosLoginPage.clickHamberger();
    await this.bosLoginPage.clickHambergerBOS();
    await this.util.waitForLoadState('networkidle', 15000);
    const isLoginSectionDisplay = await this.bosLoginPage.isLoginSectionDisplay();
    test.log(TestLogger.Status.INFO, `Login section displayed: ${isLoginSectionDisplay}`);
    if (isLoginSectionDisplay) {
      const mobileResult = await this.bosLoginPage.checkLoginLayerViaMobile('6565656565');
      await this.util.verifyTextwithScreenshot(mobileResult, 'OTP screen is appearing', 'Verifying login layer should appear after filling mobile number also', test);
      await this.page.reload({ waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => {
        this.page.goto(this.page.url(), { waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => {});
      });
      const emailResult = await this.bosLoginPage.checkLoginLayerViaEmail('batra.tushar@99acres.com');
      await this.util.verifyTextwithScreenshot(emailResult, 'password layer is appearing', 'Verifying login layer should appear after filling email Id also', test);
      await this.page.reload({ waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => {
        this.page.goto(this.page.url(), { waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => {});
      });
      const userTabs = await this.desktopHome.getLoginLayerUserTabs();
      await this.util.verifyTextwithScreenshot(userTabs, 'Owners,Dealers,Builders', 'Verifying User Tabs on login layer', test);
      const userNudge = await this.desktopHome.userNudge();
      await this.util.verifyTextwithScreenshot(userNudge, 'Are you a Dealer?,Continue without Login ', 'Verifying User Nudge on login layer', test);
      const dealerRedirect = await this.desktopHome.redirectToDealerTab();
      await this.util.verifyTextwithScreenshot(dealerRedirect, 'Dealer page is appearing', 'Validating Redirection to Dealer Page', test);
      await this.desktopHome.redirectToOwnerTab();
      const loginSection = String(await this.bosLoginPage.isLoginSectionDisplay());
      await this.util.verifyTextwithScreenshot(loginSection, 'true', 'Validating Redirection to Owner Page via Nudge', test);
    } else {
      await this.util.safeAttachScreenshot(test);
      test.log(TestLogger.Status.FAIL, 'login layer is not appearing in Logged out Case');
      throw new Error('login layer is not appearing in Logged out Case');
    }
  }

  async ownerPageWithZeroProp(test, dataMap) {
    let cookie = 0;
    await this.bosLoginPage.clickHamberger();
    await this.bosLoginPage.clickHambergerBOS();
    await this.util.waitForLoadState('networkidle', 15000);
    await this.bosLoginBusiness.seamlessLogin(test, dataMap);
    await this.desktopHome.clickonAddpropertydetails();
    await this.desktopOldBusiness.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
    if (dataMap.MONTHS && String(dataMap.MONTHS).trim() !== '') {
      await this.desktopHome.selectNewPacks(dataMap.MONTHS);
    }
    const ownerPlansSubHeader = await this.desktopHome.getownerPlansSubHeader();
    await this.util.verifyTextwithScreenshot(ownerPlansSubHeader, dataMap.OWNER_SUBHEADER, 'Verify Heading on Owner Page', test);
    const ownerPlans = await this.desktopHome.getOwnerPlans();
    await this.util.verifyText(ownerPlans, dataMap.SERVICE_PACKS, 'Verify Owner Plans on Owner Page', test);
    const benefitsSection = await this.desktopHome.getBenefitsSection();
    await this.util.verifyTextwithScreenshot(benefitsSection, dataMap.ASSIST_PACKS, 'Verify Benefits Section on Owner Page', test);
    const rmComp = await this.desktopHome.getRMComp();
    await this.util.verifyTextwithScreenshot(rmComp, dataMap.COMPARE_PLANS_HEADING, 'Verify Relationship Manager Section on Owner Page', test);
    await this.desktopOldBusiness.validateWhyUpgradeSection(dataMap, test);
    await this.desktopOldBusiness.otherServicesforOwners(dataMap, test);
    test.info('<font size = 5 color=blue> <b> <i>Verifying data on BOS landing Page Footer</i></b></font>');
    const paymentSummaryDuration = await this.cartPage.getPaymentSummaryDuration();
    await this.util.verifyTextwithScreenshot(paymentSummaryDuration, dataMap.SELECTED_CONTENT, 'Verify selected pack name and duration', test);
    const paymentSummaryPrice = await this.cartPage.getPaymentSummaryPrice();
    await this.util.verifyTextwithScreenshot(paymentSummaryPrice, dataMap.CART_PRICE, 'Verify selected pack price', test);
    await this.cartPage.clickPaymentSummaryText();
    const paymentDetailsData = await this.cartPage.getPaymentDetailsData();
    await this.util.verifyTextwithScreenshot(paymentDetailsData, dataMap.PLANS_CONTENT, 'Verify selected pack summary Data', test);
    await this.cartPage.closePaymentSummary();
    const totalText = await this.cartPage.getTotalText();
    await this.util.verifyTextwithScreenshot(totalText, 'Total::"Open Sans", 14px, 600, #8993A4', 'Verify Total text on BOS page', test);
    const newTotalAmount = await this.cartPage.getNewTotalAmount();
    await this.util.verifyTextwithScreenshot(newTotalAmount, dataMap.TOTAL, 'Verify Total Amount on BOS page', test);
    const cookies = await this.page.context().cookies();
    const cookieObj = cookies.find(c => c.name === '99_ab');
    if (cookieObj) {
      cookie = parseInt(cookieObj.value);
    }
    await this.desktopHome.clickNewBuyButton();
    await this.page.waitForTimeout(3000);
    test.info(`<font size = 5 color=blue> <b> <i>Cookie Value is ${cookie}</i></b></font>`);
    const razorpayResult = await this.method.isRazorpay();
    await this.util.verifyTextwithScreenshot(razorpayResult, 'Razorpay page is appearing', 'Validate RazorPay page is getting open', test);
    await this.method.exitRazorpay();
    // Note: In Playwright, we don't need to switch to defaultContent explicitly
    // The page object interactions are usually within the main frame unless explicitly switching to an iframe

    // if(cookie > 75 || (cookie > 25 && cookie <= 50)) {
    //   const razorpayResult = await this.method.isRazorpay();
    //   await this.util.verifyTextwithScreenshot(razorpayResult, 'Razorpay page is appearing', 'Validate RazorPay page is getting open', test);
    //   await this.method.exitRazorpay();
    // } else {
    //   const payuResult = await this.method.validatePayuPage();
    //   await this.util.verifyTextwithScreenshot(payuResult, 'Payu page is appearing', 'Validate Payu page is getting open', test);
    //   await this.method.payuBack();
    //   await this.page.waitForTimeout(5000);
    // }

    const paymentSummaryDurationAfter = await this.cartPage.getPaymentSummaryDuration();
    await this.util.verifyTextwithScreenshot(paymentSummaryDurationAfter, dataMap.SELECTED_CONTENT, 'Verify selected pack name and duration After coming back via Payment Gateway', test);
    const paymentSummaryPriceAfter = await this.cartPage.getPaymentSummaryPrice();
    await this.util.verifyTextwithScreenshot(paymentSummaryPriceAfter, dataMap.CART_PRICE, 'Verify selected pack price After coming back via Payment Gateway', test);
    const newTotalAmountAfter = await this.cartPage.getNewTotalAmount();
    await this.util.verifyTextwithScreenshot(newTotalAmountAfter, dataMap.TOTAL, 'Verify Total Amount on BOS page After coming back via Payment Gateway', test);
  }

  /*
   * // below method is used to validate res sell prices
   */
  async validatingPacksonBOSHomepage(dataMap, test, url) {
    await this.page.goto(`${url}/do/buyourservices`);
    await this.util.waitForLoadState('networkidle', 10000);
    await this.bosLoginBusiness.seamlessLogin(test, dataMap);
    await this.desktopHome.clickonAddpropertydetails();
    await this.desktopOldBusiness.selectPreferenceFromAddYourPropertyDetails(dataMap, test);
    const ownerPlans = await this.desktopHome.getOwnerPlans();
    await this.util.verifyTextwithScreenshot(ownerPlans, dataMap.OWNER_SUBHEADER, `Validating Packs Price for ${dataMap.RES_COM}_${dataMap.PREFERENCE}_${dataMap.PRICE_RANGE}`, test);
  }

  /* below user is used to delete user on My99 */
  async deleteUser(dataMap, test, url) {
    await this.page.goto(`${url}/do/buyourservices`);
    await this.util.waitForLoadState('networkidle', 10000);
    await this.bosLoginBusiness.seamlessLogin(test, dataMap);
    await this.page.goto(`${url}/my99acres/editProfile`);
    await this.util.waitForLoadState('networkidle', 10000);
    try {
      await this.desktopHome.clickDeleteUser();
      const currentUrl = await this.util.getCurrentUrl();
      await this.util.verifyTextwithScreenshot(currentUrl, 'https://www.99acres.com/', 'Validating user is Deleted', test);
    } catch (e) {
      await this.util.Capturescreen(test);
      test.log(TestLogger.Status.FAIL, e.message);
    }
  }

  /* below user is used to register user on BOS */
  async registerUser(dataMap, test, url, user_type) {
    await this.page.goto(`${url}/do/buyourservices`);
    await this.util.waitForLoadState('networkidle', 10000);
    await this.bosLoginBusiness.seamlessRegisterViaMobile(test, dataMap, user_type, url);
  }

  /* below user is used to register user on BOS */
  async registerBuyer(dataMap, test, url, user_type) {
    await this.bosLoginBusiness.seamlessRegisterViaMobile(test, dataMap, user_type, url);
  }

  async deleteViaPropadmin(dataMap, test, url) {
    await this.page.goto(url);
    await this.util.waitForLoadState('networkidle', 10000);
    await this.adminPage.enterPropdminUsername();
    test.log(TestLogger.Status.INFO, 'Username is entered for propadmin');
    await this.adminPage.enterPropadminPassword();
    test.log(TestLogger.Status.INFO, 'Password is entered for propadmin');
    await this.adminPage.clickPropadminLogin();
    test.log(TestLogger.Status.INFO, 'Login button is Clicked for propadmin');
    try {
      await this.adminPage.clickProfileLink();
      await this.adminPage.enterMobile(dataMap.MOBILE);
      test.log(TestLogger.Status.INFO, 'Mobile no. is entered on propadmin for deleting Users');
      const count = await this.adminPage.deleteUsers(dataMap.MOBILE);
      if (count === 0) {
        test.log(TestLogger.Status.INFO, 'Users were not there for entered mobile No.');
      } else {
        const deletionResult = await this.adminPage.verifyUserDeletion();
        await this.util.verifyTextwithScreenshot(deletionResult, 'USERS are Deleted', 'Verifying users are deleted from propadmin OR NOT', test);
      }
    } catch (e) {
      await this.util.Capturescreen(test);
      test.log(TestLogger.Status.FAIL, `Error occured due to ${e.message}`);
      throw new Error(`Test failed: ${e.message}`);
    }
  }
}

module.exports = BOSDesktopNewRevampBusiness;