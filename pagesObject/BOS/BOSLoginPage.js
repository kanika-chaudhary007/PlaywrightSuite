// Page Object: BOSLoginPage
// Converted from: src/main/java/com/bos/pageObjectRepository/BOSLoginPage.java

const CommonUtils = require('../../utils/commonUtils');

class BOSLoginPage {
  constructor(page) {
    this.page = page;
    this.utils = new CommonUtils(page);
  }

  // New login screen
  get phoneInput() {
    return this.page.locator('input[id=\'PHONE_INPUT\']');
  }

  get continueButton() {
    return this.page.locator('div[data-testid=\'null_TEXT\']');
  }

  get verifyButton() {
    return this.page.locator('div[data-testid=\'BOS_OTP_SCREEN_BTN1\']');
  }

  // Elements for login
  get hamberger() {
    return this.page.locator('.hmenu__op1>i, div[data-testid=\'HAM_ICON\'], #header_wrap>i');
  }

  get profileSection() {
    return this.page.locator('div[data-testid=\'HAM_PROFILE\']>div:nth-child(2)>div');
  }

  get editProfile() {
    return this.page.locator('//div[contains(text(), \'Edit Your Profile\')]');
  }

  get deleteIcon() {
    return this.page.locator('img[src*=\'delete\']');
  }

  get confirmDelete() {
    return this.page.locator('//div[contains(text(), \'Yes\')]');
  }

  get bosViaHomepage() {
    return this.page.locator('//*[contains(text(),\'Explore our Services\')]');
  }

  get bosHambergerMsiteOption() {
    return this.page.locator('div[data-testid=\'HAM_OWNER_PLANS\']');
  }

  get loginInHamberger() {
    return this.page.locator('#hamburgerSlideMenu>div:nth-child(1), #hamburgerMenu>div:nth-child(1)');
  }

  get userlogo() {
    return this.page.locator('.hmenu__point.list_header_semiBold.Ng800');
  }

  get logout() {
    return this.page.locator('li[data-label=\'LOGOUT\']>a');
  }

  get isLoginSection() {
    return this.page.locator('.pageComponent.phoneLogin__container , div[data-testid=\'LOGIN_WITH_PHONE\']');
  }

  get registrationScreen() {
    return this.page.locator('div[data-label=\'REGISTER\'], div[data-testid=\'REGISTER_SCREEN\']');
  }

  get buyerLayer() {
    return this.page.locator('div[data-label=\'CITY_USERCLASS\']');
  }

  get registerName() {
    return this.page.locator('[name="name"]');
  }

  get registerEmail() {
    return this.page.locator('[name="email"]');
  }

  get registerCity() {
    return this.page.locator('#searchBar');
  }

  get chooseCity() {
    return this.page.locator('//*[contains(text(),\'Choose your city ...\')]');
  }

  get enterCity() {
    return this.page.locator('input[placeholder=\'Enter city name\']');
  }

  get cityList() {
    return this.page.locator('.selectBox__selectList.selectBox__show>div>.selectBox__twoCol');
  }

  get msiteCityList() {
    return this.page.locator('//div[input]/following-sibling::div[1]/div/div');
  }

  get userTabs() {
    return this.page.locator('.aob__realEstateContainer>div>div, div[data-testid=\'REGISTER_SCREEN\']>div:nth-of-type(9)>div:nth-of-type(2)>div');
  }

  get buyerLayerContinue() {
    return this.page.locator('.cityAndUserSelection__submitBtn');
  }

  get checkbox() {
    return this.page.locator('div[data-testid=\'checkbox_false\'], div[aria-label=\'checkbox\']');
  }

  get buyerLayerMsiteSubmit() {
    return this.page.locator('div[data-testid=\'primary-button\']>div');
  }

  get createAccount() {
    return this.page.locator('(//*[contains(text(),\'Create Account\')])[2] | //*[contains(text(),\'Continue\')]');
  }

  get getText() {
    return this.page.locator('.d_getSupport__getSupportText');
  }

  get emailLogin() {
    return this.page.locator('.phoneLogin__continueWithAnother , div[data-testid=\'CONTINUE_WITH_EMAIL\']>div>span');
  }

  get usernameForLogin() {
    return this.page.locator('input[name=\'email/userName\'] , #EMAIL_INPUT');
  }

  get paswwordForLogin() {
    return this.page.locator('[name="password"]');
  }

  get newSubmitButton() {
    return this.page.locator('.password__submitBtn>button , div[data-testid=\'PASSWORD_LOGIN_TEXT\']');
  }

  get loggedInHomepage() {
    return this.page.locator('.pageComponent.abox__activityBox');
  }

  get bosPageMainHeader() {
    return this.page.locator('//section[@class=\'component__headWidthSet component__sideMenu\']');
  }

  get emailContinue() {
    return this.page.locator('.emailUserNameLogin__submitBtn>button , div[data-testid=\'undefined_TEXT\']');
  }

  get mobileContinue() {
    return this.page.locator('.phoneLogin__submitBtn>button , div[data-testid=\'null_TEXT\']');
  }

  get mobileField() {
    return this.page.locator('input[title=\'Phone Number\']');
  }

  get phoneNumberInput() {
    return this.page.locator('#PHONE_INPUT');
  }

  get OTPOne() {
    return this.page.locator('#otp1 , input[data-testid=\'OTP_SCREEN_OTP1\']');
  }

  get OTPTwo() {
    return this.page.locator('#otp2 , input[data-testid=\'OTP_SCREEN_OTP2\']');
  }

  get OTPThree() {
    return this.page.locator('#otp3 , input[data-testid=\'OTP_SCREEN_OTP3\']');
  }

  get OTPFour() {
    return this.page.locator('#otp4 , input[data-testid=\'OTP_SCREEN_OTP4\']');
  }

  get otpSubmitButton() {
    return this.page.locator('.otpDesktop__submitBtn>button , div[data-testid=\'OTP_SCREEN_CONTINUE\']');
  }

  // Msite elements
  get msiteLoginLayer() {
    return this.page.locator('div[aria-label=\'LOGIN_WITH_PHONE\']');
  }

  get msiteOldUsername() {
    return this.page.locator('[name="username"]');
  }

  get msiteOldMobile() {
    return this.page.locator('[name="number"]');
  }

  get msiteOldOTP() {
    return this.page.locator('[name="otp"]');
  }

  get oldCtnMsite() {
    return this.page.locator('#loginSubmit');
  }

  get msiteOldPassword() {
    return this.page.locator('[name="password"]');
  }

  get homepageRegistrationScreen() {
    return this.page.locator('div[data-label=\'REGISTER\']');
  }

  get realEstate() {
    return this.page.locator('.realEstateAgent__realEstateContainer>span:nth-child(2)');
  }

  // Methods
  async clickHamberger() {
    await this.page.locator('i.iconS_Common_24.icon_menuIcon.hmenu__explicitSpriteSize:visible').click();
  }

  async clickProfile() {
    await this.page.waitForTimeout(6000);
    const elements = await this.deleteIcon.all();
    for (const element of elements) {
      await element.click();
    }
    await this.utils.click('//div[contains(text(), \'Yes\')]');
  }

  async clickHambergerBOS() {
    // Locator for "Explore our Services" link in hamburger menu
    const element = this.page.locator('a[data-label="LINK"].pageComponent.Ng800').filter({ hasText: 'Explore our Services' }).first();
    await element.isVisible({ timeout: 10000 }).catch(() => false);
    await element.click();
  }

  async clickMsiteHambergerBOS() {
    await this.utils.moveToElement('div[data-testid=\'HAM_OWNER_PLANS\']');
    await this.utils.click('div[data-testid=\'HAM_OWNER_PLANS\']');
  }

  async clickLogin() {
    await this.utils.click('#hamburgerSlideMenu>div:nth-child(1), #hamburgerMenu>div:nth-child(1)');
    await this.page.waitForTimeout(2000);
  }

  async clickLogout() {
    await this.utils.click('.hmenu__op1>i, div[data-testid=\'HAM_ICON\'], #header_wrap>i');
    await this.utils.click('.hmenu__point.list_header_semiBold.Ng800');
    await this.utils.javaScriptClick('li[data-label=\'LOGOUT\']>a');
  }

  async isLoginSectionDisplay() {
    // Check if page is still open before proceeding
    if (this.page.isClosed()) {
      return false;
    }

    try {
      // Use selector for phone login container
      const selector = ".pageComponent.phoneLogin__container , div[data-testid='LOGIN_WITH_PHONE']";
      const element = this.page.locator(selector).first();
      return await element.isVisible({ timeout: 10000 }).catch(() => false);
    } catch (e) {
      // If page is closed, return false gracefully
      if (this.page.isClosed()) {
        return false;
      }
      return false;
    }
  }

  async waitForLoginSection(timeout = 10000) {
    // Wait for login section to be visible before proceeding
    const loginSelector = ".pageComponent.phoneLogin__container , div[data-testid='LOGIN_WITH_PHONE']";
    try {
      await this.page.locator(loginSelector).first().waitFor({ state: 'visible', timeout });
    } catch (e) {
      // If login section doesn't appear, continue anyway and let calling method handle the error
    }
  }

  async isRegisterDisplayed() {
    return await this.utils.isDisplayed('div[data-label=\'REGISTER\'], div[data-testid=\'REGISTER_SCREEN\']');
  }

  async waitUntilRegisterDisplayed(maxWaitTime = 10000, checkInterval = 500) {
    const startTime = Date.now();
    while (Date.now() - startTime < maxWaitTime) {
      const isRegisterVisible = await this.isRegisterDisplayed();
      if (isRegisterVisible) {
        return true;
      }
      await this.page.waitForTimeout(checkInterval);
    }
    return false;
  }

  async doRegistration(name, email, userType) {
    await this.enterName(name);
    await this.page.waitForTimeout(3000);
    await this.enterEmail(email);
    await this.page.waitForTimeout(3000);
    await this.enterCity();
    await this.page.waitForTimeout(3000);
    await this.selectUserType(userType);
    await this.page.waitForTimeout(3000);
    await this.clickCheckbox();
    await this.page.waitForTimeout(3000);
    await this.clickCreateAccount();
  }

  async clickCreateAccount() {
    await this.utils.click('(//*[contains(text(),\'Create Account\')])[2] | //*[contains(text(),\'Continue\')]');
  }

  async clickMsiteContinueButton() {
    const continueButton = this.page.locator('div[data-testid="undefined_TEXT"]').filter({ hasText: 'Continue' });
    await continueButton.waitFor({ state: 'visible', timeout: 10000 });
    await continueButton.click();
  }

  async isBuyerLayerDisplayed() {
    let value = false;
    try {
      const element = this.page.locator('div[data-label=\'CITY_USERCLASS\']');
      value = await element.isVisible({ timeout: 5000 }).catch(() => false);
    } catch (e) {
      value = false;
    }
    return value;
  }

  async isSessionExpiredError() {
    let value = false;
    try {
      const element = this.page.locator('.input_label_error');
      value = await element.isVisible({ timeout: 5000 }).catch(() => false);
    } catch (e) {
      value = false;
    }
    return value;
  }

  async otpGenerationLimitExceeded() {
    let value = false;
    try {
      const element = this.page.locator('text=OTP generation limit exceeded, please try again after some time.');
      value = await element.isVisible({ timeout: 5000 }).catch(() => false);
    } catch (e) {
      value = false;
    }
    return value;
  }

  async isBuyerLayerMsite() {
    let value = false;
    const elements = await this.page.locator('//*[contains(text(),\'Please choose accurately.\')]').all();
    if (elements.length > 0) {
      value = true;
    }
    return value;
  }

  async enterName(name) {
    await this.utils.clear('[name="name"]');
    await this.utils.click('[name="name"]');
    await this.registerName.fill(name);
  }

  async enterEmail(email) {
    await this.utils.clear('[name="email"]');
    await this.utils.click('[name="email"]');
    await this.registerEmail.fill(email);
  }

  async isEmailVisible(email) {
    const elements = await this.page.locator('[name="email"]').all();
    if (elements.length > 0) {
      await this.enterEmail(email);
    }
  }

  async isCityVisible() {
    let var_ = false;
    const elements = await this.page.locator('#searchBar').all();
    if (elements.length > 0) {
      var_ = true;
    }
    return var_;
  }

  async enterCity() {
    // Click to focus on the input field
    await this.registerCity.click();
    await this.page.waitForTimeout(300);
    // Type text character by character to trigger dropdown (simulates real user input)
    await this.registerCity.pressSequentially('gurgaon', { delay: 100 });
    // Wait for dropdown to appear after typing
    await this.page.waitForTimeout(1000);
    // Wait for city list to be visible
    await this.cityList.first().waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    // Select from dropdown list
    const elements = await this.cityList.all();
    for (const element of elements) {
      const text = await element.textContent();
      if (text && text.toLowerCase().includes('gurgaon')) {
        await element.click();
        break;
      }
    }
  }

  async enterCityMsite() {
    await this.utils.click('//*[contains(text(),\'Choose your city ...\')]');
    const cityInput = this.page.locator('input[placeholder=\'Enter city name\']');
    await cityInput.waitFor({ state: 'visible', timeout: 5000 });
    await cityInput.fill('gurgaon');
    await this.page.waitForTimeout(1000);
    const elements = await this.msiteCityList.all();
    for (const element of elements) {
      const text = await element.textContent();
      if (text && text.toLowerCase() === 'gurgaon') {
        await element.click();
        break;
      }
    }
  }

  async isUsertypeVisible(usertype) {
    const elements = await this.page.locator('.aob__realEstateContainer').all();
    if (elements.length > 0) {
      await this.selectUserType(usertype);
    }
  }

  async selectUserType(userType) {
    if (userType && userType.trim() !== '') {
      const elements = await this.userTabs.all();
      for (const element of elements) {
        const text = await element.textContent();
        if (text && text.toLowerCase() === userType.toLowerCase()) {
          await element.click();
          break;
        }
      }
    }
  }

  async clickBuyerLayerContinue() {
    await this.utils.click('.cityAndUserSelection__submitBtn');
  }

  async clickCheckbox() {
    await this.utils.click('div[data-testid=\'checkbox_false\'], div[aria-label=\'checkbox\']');
  }

  async clickBuyerLayerSubmitMsite() {
    await this.utils.click('div[data-testid=\'primary-button\']>div');
  }

  async checkDealer() {
    return await this.utils.isDisplayed('#dealer_plans');
  }

  async checkOwner() {
    return await this.utils.isDisplayed('#PLANS_CATALOG');
  }

  async checkOwnerMSite() {
    return await this.utils.isDisplayed('#BOS_user_config');
  }

  async checkRegistration(user_type) {
    await this.page.waitForTimeout(6000);
    let msg = 'Registration is NOT Done';
    if (user_type && user_type.toLowerCase() === 'owner') {
      const element = this.page.locator('#PLANS_CATALOG');
      const isVisible = await element.isVisible({ timeout: 5000 }).catch(() => false);
      if (isVisible) {
        msg = 'Registration is Done';
      }
    } else if (user_type && user_type.toLowerCase() === 'broker') {
      const element = this.page.locator('#dealer_plans');
      const isVisible = await element.isVisible({ timeout: 5000 }).catch(() => false);
      if (isVisible) {
        msg = 'Registration is Done';
      }
    }
    return msg;
  }

  async clickEmailLogin() {
    await this.utils.click('.phoneLogin__continueWithAnother , div[data-testid=\'CONTINUE_WITH_EMAIL\']>div>span');
  }

  async setUserName(username) {
    const element = this.page.getByTitle('Email Id/Username');
    await element.click();
    await element.pressSequentially(String(username), { delay: 50 });
  }

  async setPassword(password) {
    const element = this.page.locator('[name="password"]');
    await element.click();
    await element.pressSequentially(String(password), { delay: 50 });
  }

  async clickNewSubmit() {
    await this.page.waitForTimeout(1000);
    await this.utils.click('.password__submitBtn>button , div[data-testid=\'PASSWORD_LOGIN_TEXT\']');
  }

  async checkLoggedIn(user) {
    let isClicked = false;
    isClicked = await this.utils.isDisplayed('.pageComponent.abox__activityBox');
    return isClicked;
  }

  async clickEmailContinue() {
    const button = this.page.getByRole('button', { name: 'Continue' });
    await button.isVisible({ timeout: 2000 }).catch(() => false);
    // Use utils.click() which accepts locator objects
    await this.utils.click(button);
  }

  async clickMobileContinue() {
    // Wait for the button to be visible and enabled
    const continueButton = this.mobileContinue.first();
    await continueButton.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    await continueButton.waitFor({ state: 'attached', timeout: 5000 }).catch(() => {});
    // Wait a bit for button to become enabled after mobile number is entered
    await this.page.waitForTimeout(1000);
    // Try to click, with fallback to force click if needed
    try {
      await continueButton.click({ timeout: 10000 });
    } catch (e) {
      // If regular click fails, try force click
      await continueButton.click({ force: true, timeout: 10000 });
    }
  }

  async checkLoginLayerViaMobile(mobile) {
    await this.setMobile(mobile);
    await this.clickMobileContinue();
    await this.page.waitForTimeout(3000);
    const isVisible = await this.utils.isDisplayed('.list_header_semiBold.Ng800.otpDesktop__marginTop40');
    if (isVisible) {
      return 'OTP screen is appearing';
    } else {
      return 'OTP screen is NOT appearing';
    }
  }

  async checkLoginLayerViaEmail(username) {
    await this.clickEmailLogin();
    await this.setUserName(username);
    await this.clickEmailContinue();
    await this.page.waitForTimeout(3000);
    const element = this.page.locator('div[data-label=\'PASSWORD_SCREEN\']');
    const isVisible = await element.isVisible({ timeout: 5000 }).catch(() => false);
    if (isVisible) {
      return 'password layer is appearing';
    } else {
      return 'password layer is NOT appearing';
    }
  }

  async setMobile(mobile) {
    await this.utils.typeText('input[title=\'Phone Number\']', mobile);
  }

  async setMobileProfile(mobile) {
    await this.utils.typeText('#PHONE_INPUT', mobile);
  }

  async enterOTP(OTP) {
    const arr = OTP.split('');
    await this.utils.typeText('#otp1 , input[data-testid=\'OTP_SCREEN_OTP1\']', arr[0] || '');
    await this.utils.typeText('#otp2 , input[data-testid=\'OTP_SCREEN_OTP2\']', arr[1] || '');
    await this.utils.typeText('#otp3 , input[data-testid=\'OTP_SCREEN_OTP3\']', arr[2] || '');
    await this.utils.typeText('#otp4 , input[data-testid=\'OTP_SCREEN_OTP4\']', arr[3] || '');
  }

  async clickOtpSubmit() {
    await this.utils.click('.otpDesktop__submitBtn>button , div[data-testid=\'OTP_SCREEN_CONTINUE\']');
  }

  async validateClick(click) {
    await this.utils.click(click);
  }

  // Msite Methods
  async msiteLoginLayerDisplayed() {
    return await this.utils.isDisplayed('div[aria-label=\'LOGIN_WITH_PHONE\']');
  }

  async setMsiteUsernameOld(username) {
    for (let i = 0; i < username.length; i++) {
      const c = username.charAt(i);
      const s = c.toString();
      await this.msiteOldUsername.fill(s);
    }
  }

  async setMsiteMobileOld(mobile) {
    await this.msiteOldUsername.fill('1');
    for (let i = 0; i < mobile.length; i++) {
      const c = mobile.charAt(i);
      const s = c.toString();
      await this.msiteOldMobile.fill(s);
    }
  }

  async setMsiteOtpOld(otp) {
    for (let i = 0; i < otp.length; i++) {
      const c = otp.charAt(i);
      const s = c.toString();
      await this.msiteOldOTP.fill(s);
    }
  }

  async clickMsiteContinueOld() {
    await this.utils.click('#loginSubmit');
  }

  async setMsitePasswordOld(password) {
    for (let i = 0; i < password.length; i++) {
      const c = password.charAt(i);
      const s = c.toString();
      await this.msiteOldPassword.fill(s);
    }
  }

  async isHomepageRegistrationAppearing() {
    return await this.homepageRegistrationScreen.isVisible({ timeout: 5000 }).catch(() => false);
  }

  async setRealEstate() {
    await this.utils.click('.realEstateAgent__realEstateContainer>span:nth-child(2)');
  }

  async getImgDimension(selector) {
    const element = this.page.locator(selector).first();
    const box = await element.boundingBox();
    return `::Height-${box.height},Width-${box.width}`;
  }

  async getTextStyle(selector) {
    const element = this.page.locator(selector).first();
    const style = await element.evaluate((el) => {
      const computedStyle = window.getComputedStyle(el);
      const fontFamily = computedStyle.getPropertyValue('font-family');
      const fontSize = computedStyle.getPropertyValue('font-size');
      const fontWeight = computedStyle.getPropertyValue('font-weight');
      const color = computedStyle.getPropertyValue('color');

      const rgbToHex = (rgb) => {
        const hex = (x) => ('0' + parseInt(x).toString(16)).slice(-2);
        const parts = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
        if (!parts) return '#000000';
        return '#' + hex(parts[1]) + hex(parts[2]) + hex(parts[3]);
      };

      return {
        fontFamily,
        fontSize,
        fontWeight,
        color: rgbToHex(color).toUpperCase(),
      };
    });
    return `::${style.fontFamily}, ${style.fontSize}, ${style.fontWeight}, ${style.color}`;
  }

  async enterPhoneNumber(phoneNumber) {
    await this.utils.waitForElement('input[id=\'PHONE_INPUT\']', 2);
    await this.phoneInput.clear();
    await this.phoneInput.fill(phoneNumber);
  }

  async clickContinueButton() {
    await this.utils.waitForElement('div[data-testid=\'null_TEXT\']', 2);
    await this.continueButton.click();
  }

  async clickVerifyButton() {
    await this.utils.waitForElement('div[data-testid=\'BOS_OTP_SCREEN_BTN1\']', 2);
    await this.verifyButton.click();
  }
}

module.exports = BOSLoginPage;
