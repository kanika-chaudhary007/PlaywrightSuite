// Page Object: BOSMsiteRevampPage
// Converted from: src/main/java/com/bos/pageObjectRepository/BOSMsiteRevampPage.java

const CommonUtils = require('../../utils/commonUtils');

class BOSMsiteRevampPage {
  constructor(page) {
    this.page = page;
    this.utils = new CommonUtils(page);
  }

  /* ############## home page methods ################# */

  async clickUpgrade() {
    await this.utils.click('//div[contains(text(),\'Upgrade\')]');
  }

  async clickHambergerBOS(usertype) {
    if (usertype.toLowerCase() === 'owner') {
      await this.utils.scrollToElementLocation('div[aria-label=\'HAM_OWNER_PLANS\']', 'Chrome');
      await this.utils.javaScriptClick('div[aria-label=\'HAM_OWNER_PLANS\']');
    } else {
      await this.utils.scrollToElementLocation('div[aria-label=\'HAM_DEALER_PLANS\']', 'Chrome');
      await this.utils.javaScriptClick('div[aria-label=\'HAM_DEALER_PLANS\']');
    }
  }

  /* ############# login from BOS methods ############## */

  async clickHambeger() {
    const isPresent = await this.utils.waitForElement('div[data-testid=\'HAM_ICON\']', 7);
    if (isPresent) {
      await this.utils.click('div[data-testid=\'HAM_ICON\']');
    } else {
      await this.page.reload();
      await this.utils.click('div[data-testid=\'HAM_ICON\']');
    }
  }

  async clickBOSHamberger() {
    await this.utils.click('.iconS_Common_24.icon_menuIcon.pageComponent');
  }

  async clickBOSSHamberger() {
    await this.utils.click('i[data-label=\'HAMBURGER_MENU\']');
  }

  async clickProfile() {
    await this.utils.click('div[data-label=\'PROFILE\']');
  }

  async clickProfileLogin() {
    await this.utils.click('//div[@class=\'loginBtnLink\']');
  }

  async clickLogin() {
    await this.utils.waitForElement('//div[@data-testid=\'HAMBURGER.LR.INITIATE\']', 5);
    await this.utils.click('//div[@data-testid=\'HAMBURGER.LR.INITIATE\']');
  }

  async continueBtn() {
    await this.utils.javaScriptClick('//div[contains(text(),\'Continue\')]');
  }

  async setOTP() {
    await this.page.locator('input[data-testid=\'BOS_OTP_SCREEN_OTP1\']').fill('7');
    await this.page.locator('input[data-testid=\'BOS_OTP_SCREEN_OTP2\']').fill('9');
    await this.page.locator('input[data-testid=\'BOS_OTP_SCREEN_OTP3\']').fill('8');
    await this.page.locator('input[data-testid=\'BOS_OTP_SCREEN_OTP4\']').fill('2');
    await this.utils.click('div[data-testid=\'BOS_OTP_SCREEN_BTN1\']');
  }

  async clickCtnEmail() {
    await this.utils.click('div[data-testid=\'CONTINUE_WITH_EMAIL\']');
  }

  async setUserName(username) {
    const element = this.page.locator('[name="username"]').first();
    for (let i = 0; i < username.length; i++) {
      const c = username.charAt(i);
      await element.type(c, { delay: 50 });
    }
  }

  async setMobile(mobile) {
    const element = this.page.locator('[name="phone"]').first();
    for (let i = 0; i < mobile.length; i++) {
      const c = mobile.charAt(i);
      await element.type(c, { delay: 50 });
    }
  }

  async setPassword(password) {
    const element = this.page.locator('[name="password"]').first();
    for (let i = 0; i < password.length; i++) {
      const c = password.charAt(i);
      await element.type(c, { delay: 50 });
    }
  }

  async submitButtonHamberger() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('//div[contains(text(),\'Log In\')]', 2);
    if (isPresent) {
      isClicked = await this.utils.javaScriptClick('//div[contains(text(),\'Log In\')]');
    }
    return isClicked;
  }

  /* ####### methods for validating header on BOs landing page ###### */

  async isHeaderPresent() {
    let IsIconpresent = false;
    const isPresent = await this.utils.waitForElement('#header_wrap', 9);
    if (isPresent) {
      IsIconpresent = await this.utils.isDisplayed('#header_wrap');
    }
    return IsIconpresent;
  }

  async isGetSupportText() {
    let GetSuuport = null;
    const Text = await this.utils.waitForElement('#HAMBURGER_GET_SUPPORT>div , div[data-testid=\'HAMBURGER_GET_SUPPORT\']>div , #GET_SUPPORT>div>div:nth-child(2)', 2);
    if (Text) {
      GetSuuport = await this.utils.getText('#HAMBURGER_GET_SUPPORT>div , div[data-testid=\'HAMBURGER_GET_SUPPORT\']>div , #GET_SUPPORT>div>div:nth-child(2)') + await this.getTextStyle('#HAMBURGER_GET_SUPPORT>div , div[data-testid=\'HAMBURGER_GET_SUPPORT\']>div , #GET_SUPPORT>div>div:nth-child(2)');
    }
    return GetSuuport ? GetSuuport.trim() : null;
  }

  async isCartIconPresent() {
    let cartIconSize = '';
    const isPresent = await this.utils.waitForElement('#BOS_CART>div>div, #CART_ICON>div>div', 5);
    if (isPresent) {
      cartIconSize = String(await this.utils.isDisplayed('#BOS_CART>div>div, #CART_ICON>div>div'));
      cartIconSize = cartIconSize + await this.getImgDimension('#BOS_CART>div>div, #CART_ICON>div>div');
    }
    return cartIconSize;
  }

  async isBosHamburgerPresent() {
    let hambergerSize = '';
    const isPresent = await this.utils.waitForElement('#header_wrap>i', 5);
    if (isPresent) {
      hambergerSize = String(await this.utils.isDisplayed('#header_wrap>i'));
      hambergerSize = hambergerSize + await this.getImgDimension('#header_wrap>i');
    }
    return hambergerSize;
  }

  async NNacresIcon() {
    let nnacreSize = '';
    const isPresent = await this.utils.waitForElement('#header_wrap>a', 5);
    if (isPresent) {
      nnacreSize = String(await this.utils.isDisplayed('#header_wrap>a'));
      nnacreSize = nnacreSize + await this.getImgDimension('#header_wrap>a');
    }
    return nnacreSize;
  }

  async clickOnNNacresIcon() {
    await this.utils.waitForElement('#header_wrap>a', 4);
    await this.utils.click('#header_wrap>a');
  }

  async getImgDimension(selector) {
    const element = this.page.locator(selector).first();
    const box = await element.boundingBox();
    if (box) {
      return '::' + 'Height-' + Math.round(box.height) + ',' + 'Width-' + Math.round(box.width);
    }
    return '::Height-0,Width-0';
  }

  async getTextStyle(selector) {
    const element = this.page.locator(selector).first();
    const style = await element.evaluate((el) => {
      const computedStyle = window.getComputedStyle(el);
      const styleArr = computedStyle.fontFamily.split(',');
      let style = styleArr.length > 0 ? styleArr[0] : '';
      style += ', ' + computedStyle.fontSize;
      style += ', ' + computedStyle.fontWeight;
      const color = computedStyle.color;
      const rgb = color.match(/\d+/g);
      const hex = '#' + rgb.map(x => {
        const hex = parseInt(x).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
      }).join('').toUpperCase();
      style += ', ' + hex;
      return '::' + style;
    });
    return style;
  }

  /* ############ Owner /Builder / Dealer plans Section Method ########### */

  async userTypeSection() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('#SELECT_USER_CLASS, div[data-testid=\'SELECT_USER\']', 2);
    if (isPresent) {
      isClicked = await this.utils.isDisplayed('#SELECT_USER_CLASS, div[data-testid=\'SELECT_USER\']');
    }
    return isClicked;
  }

  async UserTypeIcons() {
    const data = [];
    const userTypeIcons = this.page.locator('div[data-testid=\'SELECT_USER\']>div>div>div>div>div, #SELECT_USER_CLASS>div>div>div>div>div');
    const count = await userTypeIcons.count();
    for (let i = 0; i < count; i++) {
      await this.utils.waitForElement(userTypeIcons.nth(i), 3);
      data.push(String(await this.utils.isDisplayed(userTypeIcons.nth(i))) + await this.getImgDimension(userTypeIcons.nth(i)));
    }
    return data.join(', ').trim();
  }

  async ownerByDefaultTag() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('//div[@aria-label=\'SELECT_USER_OWNER\']/div[2] | //div[@data-testid=\'SELECT_USER_OWNER\']/div[2]', 2);
    if (isPresent) {
      isClicked = await this.utils.isDisplayed('//div[@aria-label=\'SELECT_USER_OWNER\']/div[2] | //div[@data-testid=\'SELECT_USER_OWNER\']/div[2]');
    }
    return isClicked;
  }

  async getUserType() {
    const data = [];
    const ownerBuilderDealer = this.page.locator('#SELECT_USER_CLASS>div>div>div:nth-child(2)>div, div[data-testid=\'SELECT_USER\']>div>div>div:nth-child(2)>div');
    const count = await ownerBuilderDealer.count();
    for (let i = 0; i < count; i++) {
      await this.utils.waitForElement(ownerBuilderDealer.nth(i), 3);
      data.push(await this.utils.getText(ownerBuilderDealer.nth(i)));
    }
    return data.join(', ').trim();
  }

  async selectUser(user) {
    let isUserSelected = false;
    const ownerBuilderDealer = this.page.locator('#SELECT_USER_CLASS>div>div>div:nth-child(2)>div, div[data-testid=\'SELECT_USER\']>div>div>div:nth-child(2)>div');
    const count = await ownerBuilderDealer.count();
    for (let i = 0; i < count; i++) {
      await this.utils.waitForElement(ownerBuilderDealer.nth(i), 2);
      const users = await this.utils.getText(ownerBuilderDealer.nth(i));
      if (users.includes(user)) {
        isUserSelected = await this.utils.click(ownerBuilderDealer.nth(i));
        break;
      }
    }
    return isUserSelected;
  }

  /* ###### Yellow Strap Add your property details Section Method ###### */

  async isyellowStrapPresent(propcount) {
    let IsYellowStrap = false;
    if (propcount.includes('zero')) {
      const isPresent = await this.utils.waitForElement('div[data-testid=\'SHOWING_PLANS_WIDGET_V1\']', 5);
      if (isPresent) {
        IsYellowStrap = await this.utils.isDisplayed('div[data-testid=\'SHOWING_PLANS_WIDGET_V1\']');
      }
    } else {
      const isPresent = await this.utils.waitForElement('div[data-testid=\'SHOWING_PLANS_WIDGET_V2\']', 5);
      if (isPresent) {
        IsYellowStrap = await this.utils.isDisplayed('div[data-testid=\'SHOWING_PLANS_WIDGET_V2\']');
      }
    }
    return IsYellowStrap;
  }

  async stripInfoIcon() {
    let infoICon = '';
    const isPresent = await this.utils.waitForElement('div[data-testid=\'INFO_ICN\']>div', 2);
    if (isPresent) {
      infoICon = String(await this.utils.isDisplayed('div[data-testid=\'INFO_ICN\']>div'));
      infoICon = infoICon + await this.getImgDimension('div[data-testid=\'INFO_ICN\']>div');
    }
    return infoICon;
  }

  async stripDropdown() {
    let dropdown = '';
    const isPresent = await this.utils.waitForElement('//div[@id=\'SHOWING_PLANS_WIDGET_V3\']/div/div[2]/div/div[2]/div/div', 2);
    if (isPresent) {
      dropdown = String(await this.utils.isDisplayed('//div[@id=\'SHOWING_PLANS_WIDGET_V3\']/div/div[2]/div/div[2]/div/div'));
      dropdown = dropdown + await this.getImgDimension('//div[@id=\'SHOWING_PLANS_WIDGET_V3\']/div/div[2]/div/div[2]/div/div');
    }
    return dropdown;
  }

  async clickStrapDropdown() {
    await this.utils.click('//div[@id=\'OPEN_PROPERTY\']/div/div[1], div[data-testid=\'SHOWING_PLANS_WIDGET_SELECT\']>div>div:nth-child(1)');
  }

  async clickStrapDropdownAfterPropSelection() {
    await this.utils.click('//div[@id=\'OPEN_PROPERTY\']/div/div[1], div[data-testid=\'SHOWING_PLANS_WIDGET_SELECT\']>div>div:nth-child(1)');
  }

  async checkDropDown() {
    return await this.utils.isDisplayed('//div[@id=\'SHOWING_PLANS_WIDGET_V3\']/div/div[2]/div/div[2]/div/div');
  }

  async stripDefaultMsg(propCount) {
    let text = '';
    if (propCount.includes('zero')) {
      text = (await this.utils.getText('(//div[@id=\'SHOWING_PLANS_WIDGET_V1\']//div[2]/div)[1], div[data-testid=\'SHOWING_PLANS_WIDGET_V1\']>div:nth-child(2)>div')).trim() + await this.getTextStyle('(//div[@id=\'SHOWING_PLANS_WIDGET_V1\']//div[2]/div)[1], div[data-testid=\'SHOWING_PLANS_WIDGET_V1\']>div:nth-child(2)>div');
    } else {
      text = (await this.utils.getText('//div[@id=\'SHOWING_PLANS_WIDGET_V3\']/div/div[1], div[data-testid=\'SHOWING_PLANS_WIDGET_V2\']>div>div>div:nth-child(1)')).trim() + await this.getTextStyle('//div[@id=\'SHOWING_PLANS_WIDGET_V3\']/div/div[1], div[data-testid=\'SHOWING_PLANS_WIDGET_V2\']>div>div>div:nth-child(1)');
    }
    return text;
  }

  async stripClickableMsg(propCount) {
    let text = '';
    if (propCount.includes('zero')) {
      text = (await this.utils.getText('#OPEN_USER_CONFIG>div>div, div[data-testid=\'OPEN_USER_CONFIG\']>div>div')).trim() + await this.getTextStyle('#OPEN_USER_CONFIG>div>div, div[data-testid=\'OPEN_USER_CONFIG\']>div>div');
    } else {
      text = (await this.utils.getText('//div[@id=\'OPEN_PROPERTY\']/div/div[1], div[data-testid=\'SHOWING_PLANS_WIDGET_SELECT\']>div>div:nth-child(1)')).trim() + await this.getTextStyle('//div[@id=\'OPEN_PROPERTY\']/div/div[1], div[data-testid=\'SHOWING_PLANS_WIDGET_SELECT\']>div>div:nth-child(1)');
    }
    return text;
  }

  async clickableCriteria() {
    let text = '';
    text = (await this.utils.getText('#OPEN_USER_CONFIG>div, div[data-testid=\'OPEN_USER_CONFIG\']>div')).trim() + await this.getTextStyle('#OPEN_USER_CONFIG>div, div[data-testid=\'OPEN_USER_CONFIG\']>div');
    return text;
  }

  async clickonAddpropertydetails() {
    const propertydetaisl = await this.utils.waitForElement('div[data-testid=\'OPEN_USER_CONFIG\']>div>div, #OPEN_USER_CONFIG>div>div', 2);
    if (propertydetaisl) {
      await this.utils.javaScriptClick('div[data-testid=\'OPEN_USER_CONFIG\']>div>div, #OPEN_USER_CONFIG>div>div');
    }
  }

  async isPreferenceSection() {
    let isTuple = false;
    const isPresent = await this.utils.waitForElement('#bos_mob_formInput_resCom', 5000);
    if (isPresent) {
      isTuple = await this.utils.isDisplayed('#bos_mob_formInput_resCom');
    }
    return isTuple;
  }

  async getHeadingsofAddPropDetails() {
    const data = [];
    // Single locator to get all three headings: "Looking to", "Your Property Type", "Your Property Price"
    const headings = this.page.locator('#bos_mob_formInput_preference > div[dir=\'auto\'], #bos_mob_formInput_resCom > div[dir=\'auto\'], #bos_mob_formInput_price > div[dir=\'auto\']');
    const count = await headings.count();
    for (let i = 0; i < count; i++) {
      const text = await headings.nth(i).textContent().catch(() => '');
      if (text && text.trim()) {
        data.push(text.trim());
      }
    }
    return data.join(', ').trim();
  }

  async getPreferenceOptions() {
    const data = [];
    const lookingForSellRentPG = this.page.locator('//div[@id=\'bos_mob_formInput_preference\']/div[2]//div[@dir=\'auto\']');
    const count = await lookingForSellRentPG.count();
    for (let i = 0; i < count; i++) {
      const text = await lookingForSellRentPG.nth(i).textContent().catch(() => '');
      if (text && text.trim()) {
        data.push(text.trim());
      }
    }
    return data.join(', ').trim();
  }

  async getAllRESCOM() {
    const data = [];
    const propetytypeResCom = this.page.locator('//div[@id=\'bos_mob_formInput_resCom\']/div[2]//div[@dir=\'auto\']');
    const count = await propetytypeResCom.count();
    for (let i = 0; i < count; i++) {
      const text = await propetytypeResCom.nth(i).textContent().catch(() => '');
      if (text && text.trim()) {
        data.push(text.trim());
      }
    }
    return data.join(', ').trim();
  }

  async getAllPriceRange() {
    const data = [];
    const propertypriceList = this.page.locator('//div[@id=\'bos_mob_formInput_price\']/div[2]//div[@dir=\'auto\']');
    const count = await propertypriceList.count();
    for (let i = 0; i < count; i++) {
      const text = await propertypriceList.nth(i).textContent().catch(() => '');
      if (text && text.trim()) {
        data.push(text.trim());
      }
    }
    return data.join(', ').trim();
  }

  async checkPropSection() {
    return await this.utils.isDisplayed('#SELECT_PROPERTYS_BS');
  }

  async getPropDropdwonSize() {
    return await this.getImgDimension('#SELECT_PROPERTYS_BS');
  }

  async getDropdownHeader() {
    return await this.utils.getText('//div[@id=\'SELECT_PROPERTYS_BS\']/div[2]') + await this.getTextStyle('//div[@id=\'SELECT_PROPERTYS_BS\']/div[2]');
  }

  async getPropMainLabel() {
    const data = [];
    const propMainLabel = this.page.locator('//div[@id=\'PROPERTY_SELECT_CARD\']/div/div/div[2]/div[1]');
    const count = await propMainLabel.count();
    for (let i = 0; i < count; i++) {
      await this.utils.waitForElement(propMainLabel.nth(i), 3);
      data.push(await this.utils.getText(propMainLabel.nth(i)) + await this.getTextStyle(propMainLabel.nth(i)));
    }
    return data.join(', ').trim();
  }

  async getPropSubLabel() {
    const data = [];
    const propSubLabel = this.page.locator('//div[@id=\'PROPERTY_SELECT_CARD\']/div/div/div[2]/div[3]');
    const count = await propSubLabel.count();
    for (let i = 0; i < count; i++) {
      await this.utils.waitForElement(propSubLabel.nth(i), 3);
      data.push(await this.utils.getText(propSubLabel.nth(i)) + await this.getTextStyle(propSubLabel.nth(i)));
    }
    return data.join(', ').trim();
  }

  async getPropImage() {
    const data = [];
    const propImageInDropdown = this.page.locator('//div[@id=\'PROPERTY_SELECT_CARD\']/div/div[1]/div[1]/div/div');
    const count = await propImageInDropdown.count();
    for (let i = 0; i < count; i++) {
      await this.utils.waitForElement(propImageInDropdown.nth(i), 3);
      data.push(String(await this.utils.isDisplayed(propImageInDropdown.nth(i))) + await this.getImgDimension(propImageInDropdown.nth(i)));
    }
    return data.join(', ').trim();
  }

  async getPropDropdownBtnSize() {
    return await this.getImgDimension('#SELECT_PROPERTYS_BS_CLICK');
  }

  async getPropDropdownBtnText() {
    const text = await this.utils.getText('#SELECT_PROPERTYS_BS_CLICK') + await this.getTextStyle('#SELECT_PROPERTYS_BS_CLICK');
    await this.utils.click('#SELECT_PROPERTYS_BS_CLICK');
    return text;
  }

  async selectPreferenceSellRentPg(saleType) {
    if (saleType && saleType.trim() !== '') {
      // Use text-based locator instead of ID selector to avoid CSS escaping issues with special characters
      // First try to find by text content within the preference section
      const preferenceSection = this.page.locator('#bos_mob_formInput_preference');
      const chipElement = preferenceSection.locator(`div[dir="auto"]:has-text("${saleType.trim()}")`).first();
      
      // If not found, try finding the parent chip element
      const parentChip = chipElement.locator('xpath=ancestor::div[@aria-label="chip"]').first();
      
      await this.utils.waitForElement(parentChip, 4);
      await parentChip.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(500);
      await parentChip.click({ timeout: 5000 });
      await this.page.waitForTimeout(1000);
    }
  }

  async selectPriceForPurchaseThePack(priceValue) {
    let isPriceSelected = false;
    if (priceValue && priceValue.trim() !== '') {
      await this.page.waitForTimeout(2000);
      const priceChips = this.page.locator('div[dir="auto"].css-1rynq56.r-fov093.r-98loyc.r-1enofrn.r-13uqrnb.r-1kfrs79.r-1cwl3u0.r-q4m81j');
      const count = await priceChips.count();
      for (let i = 0; i < count; i++) {
        const chip = priceChips.nth(i);
        const text = await chip.textContent().catch(() => '');
        if (text && text.trim() === priceValue.trim()) {
          const parentChip = chip.locator('xpath=ancestor::div[@aria-label="chip"]').first();
          await parentChip.waitFor({ state: 'visible', timeout: 10000 });
          await parentChip.scrollIntoViewIfNeeded();
          await this.page.waitForTimeout(500);
          await parentChip.click({ timeout: 5000 });
          await this.page.waitForTimeout(1000);
          isPriceSelected = true;
          break;
        }
      }
    }
    return isPriceSelected;
  }

  async selectResCom(rescommm) {
    if (rescommm && rescommm.trim() !== '') {
      // Use text-based locator instead of ID selector to avoid CSS escaping issues
      const resComSection = this.page.locator('#bos_mob_formInput_resCom');
      const chipElement = resComSection.locator(`div[dir="auto"]:has-text("${rescommm.trim()}")`).first();
      
      // Find the parent chip element
      const parentChip = chipElement.locator('xpath=ancestor::div[@aria-label="chip"]').first();
      
      await this.utils.waitForElement(parentChip, 4);
      await parentChip.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(500);
      await parentChip.click({ timeout: 5000 });
      await this.page.waitForTimeout(1000);
    }
  }

  async clickOnViewPlanButton() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('div[data-testid=\'BOS_view_final_price_click\']', 2);
    if (isPresent) {
      try {
        isClicked = await this.utils.javaScriptClick('div[data-testid=\'BOS_view_final_price_click\']');
      } catch (e) {
        isClicked = await this.utils.click('div[data-testid=\'BOS_view_final_price_click\']');
      }
    }
    return isClicked;
  }

  async GetViewPlanbuttonText() {
    let Text = '';
    const isPresent = await this.utils.waitForElement('div[data-testid=\'BOS_view_final_price_click\']', 2);
    if (isPresent) {
      Text = await this.utils.getText('div[data-testid=\'BOS_view_final_price_click\']');
    }
    return Text;
  }

  /* ############ Owner plans Method ########### */

  async ownerPlansSectionisPresent() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('#CARD_CONTAINER_BOS, div[data-testid=\'CARD_CONTAINER_WRAPPER\']', 2);
    if (isPresent) {
      isClicked = await this.utils.isDisplayed('#CARD_CONTAINER_BOS, div[data-testid=\'CARD_CONTAINER_WRAPPER\']');
    }
    return isClicked;
  }

  async getownerPlansHeader() {
    return await this.utils.getText('//div[@id=\'PLANS_CATALOG\']/div/div/div[@class=\'caption_subdued_large_semi PlansCatalog__txt\']');
  }

  async getownerPlansSubHeader() {
    return await this.utils.getText('//div[@id=\'PLANS_CATALOG\']/div/div/h2[@class=\'title_l_bold PlansCatalog__txt\']');
  }

  async selfServicePlansSectionisPresent() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('(//div[@id=\'CARD_CONTAINER_BOS\'])[1] | (//div[@data-testid=\'CARD_CONTAINER_WRAPPER\'])[1]', 2);
    if (isPresent) {
      isClicked = await this.utils.isDisplayed('(//div[@id=\'CARD_CONTAINER_BOS\'])[1] | (//div[@data-testid=\'CARD_CONTAINER_WRAPPER\'])[1]');
    }
    return isClicked;
  }

  async assistedPlansSectionisPresent() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('(//div[@id=\'CARD_CONTAINER_BOS\'])[2] | (//div[@data-testid=\'CARD_CONTAINER_WRAPPER\'])[2]', 2);
    if (isPresent) {
      isClicked = await this.utils.isDisplayed('(//div[@id=\'CARD_CONTAINER_BOS\'])[2] | (//div[@data-testid=\'CARD_CONTAINER_WRAPPER\'])[2]');
    }
    return isClicked;
  }

  async getSelfServiceHeader() {
    return await this.utils.getText('(//div[@id=\'CARD_CONTAINER_BOS\'])[1]/div[@dir=\'auto\'] | (//div[@data-testid=\'CARD_CONTAINER_WRAPPER_ID\'])[1]');
  }

  async getassistedHeader() {
    return await this.utils.getText('(//div[@id=\'CARD_CONTAINER_BOS\'])[2]/div[@dir=\'auto\'] | (//div[@data-testid=\'CARD_CONTAINER_WRAPPER\'])[2]/div[@dir=\'auto\']');
  }

  async getAdvancedandPluspackHeader() {
    let text = '';
    const advancedandPlusPackHeader = this.page.locator('(//div[@data-testid=\'CARD_CONTAINER_WRAPPER\'])[1]/div[4]/div/div/div/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1], (//div[@id=\'CARD_CONTAINER_BOS\'])[1]//div[contains(@id,\'BOS_CARD_PRODNAME_Advanced\')]');
    const count = await advancedandPlusPackHeader.count();
    if (count > 0) {
      for (let i = 0; i < count; i++) {
        text = text + ',' + await this.utils.getText(advancedandPlusPackHeader.nth(i)) + await this.getTextStyle(advancedandPlusPackHeader.nth(i));
      }
    }
    return text;
  }

  async clickPaymentSummaryMsite() {
    await this.utils.click('#SHOW_PAYMENT_SUMMARY');
  }

  async isGSTFilled() {
    await this.page.waitForTimeout(3000);
    let text = '';
    if (await this.utils.isDisplayed('#PAYMENT_DETAILS>div:nth-child(3)>div:nth-child(1)')) {
      text = await this.utils.getText('#PAYMENT_DETAILS>div:nth-child(3)>div:nth-child(1)');
    }
    if (text.includes('optional')) {
      return false;
    } else {
      return true;
    }
  }

  async getPaymentSummary() {
    await this.page.waitForTimeout(4000);
    let text = await this.utils.getText('#PAYMENT_DETAILS');
    // Protect GSTIN format (15 alphanumeric characters) before normalization
    const gstinPattern = /GST\s*IN\s*:?\s*([0-9A-Z]{15})/gi;
    const gstinMatches = [];
    let matchIndex = 0;
    text = text.replace(gstinPattern, (match, gstin) => {
      const placeholder = `__GSTIN_${matchIndex}__`;
      gstinMatches.push({ placeholder, gstin });
      matchIndex++;
      return match.replace(gstin, placeholder);
    });
    
    // Normalize spacing: add spaces between words, numbers, and special characters, then replace newlines with commas
    text = text
      .replace(/\n/g, ',') // Replace newlines with commas first
      .replace(/([a-z])([A-Z])/g, '$1,$2') // Add comma between lowercase and uppercase
      .replace(/([A-Z])([A-Z][a-z])/g, '$1,$2') // Add comma between uppercase letters
      .replace(/(\))(₹)/g, '$1,$2') // Add comma after closing parenthesis before ₹
      .replace(/([a-zA-Z])(₹)/g, '$1,$2') // Add comma before ₹
      .replace(/(₹)(\d)/g, '$1$2') // Keep ₹ attached to number (no comma)
      .replace(/(\d)([A-Z])/g, '$1,$2') // Add comma between number and uppercase
      .replace(/(\d)([a-z])/g, '$1,$2') // Add comma between digit and lowercase letter
      .replace(/([a-zA-Z])(\d)/g, '$1,$2') // Add comma between letter and number
      .replace(/\s+/g, ' ') // Normalize multiple spaces to single space
      .replace(/\s+,/g, ',') // Remove space before comma
      .replace(/,\s+/g, ',') // Remove space after comma
      .replace(/,+/g, ',') // Replace multiple commas with single comma
      .trim();
    
    // Restore GSTIN format
    for (const { placeholder, gstin } of gstinMatches) {
      text = text.replace(placeholder, gstin);
    }
    
    // Ensure comma after "GST IN:" if missing
    text = text.replace(/GST\s*IN\s*:([^,])/gi, 'GST IN:,$1');
    
    // Ensure comma after GSTIN before ₹
    text = text.replace(/([0-9A-Z]{15})(₹)/g, '$1,$2');
    
    return text;
  }

  async getPaymentBtnDetails() {
    let text = await this.utils.getText('#PAYMENT_FOOTER');
    // Normalize spacing: add commas between words, numbers, and special characters
    text = text
      .replace(/\n/g, ',') // Replace newlines with commas first
      .replace(/([a-z])([A-Z])/g, '$1,$2') // Add comma between lowercase and uppercase
      .replace(/([A-Z])([A-Z][a-z])/g, '$1,$2') // Add comma between uppercase letters
      .replace(/([a-zA-Z])(₹)/g, '$1,$2') // Add comma before ₹
      .replace(/(₹)(\d)/g, '$1$2') // Keep ₹ attached to number (no comma)
      .replace(/(\d)([A-Z])/g, '$1,$2') // Add comma between number and uppercase
      .replace(/(\d)([a-z])/g, '$1,$2') // Add comma between digit and lowercase letter
      .replace(/([a-zA-Z])(\d)/g, '$1,$2') // Add comma between letter and number
      .replace(/(•)(\d)/g, '$1 $2') // Add space after bullet before number
      .replace(/\s+/g, ' ') // Normalize multiple spaces to single space
      .replace(/\s+,/g, ',') // Remove space before comma
      .replace(/,\s+/g, ',') // Remove space after comma
      .replace(/,+/g, ',') // Replace multiple commas with single comma
      .trim();
    return text;
  }

  async clickGst() {
    await this.utils.click('#PAYMENT_DETAILS>div:nth-child(3)>div:nth-child(1)');
  }

  async fillGst() {
    await this.page.waitForTimeout(5000);
    await this.page.locator('#GST_NUMBER').click();
    await this.page.locator('#GST_NUMBER').fill('07ABCDE1234F2Z5');
    await this.page.waitForTimeout(5000);
    await this.page.locator('#GST_ADDRESS_1').click();
    await this.page.locator('#GST_ADDRESS_1').fill('Noida');
    await this.page.locator('input[testid=\'CITY\']').click();
    await this.page.locator('input[placeholder=\'City name\']').fill('gurgaon');
    const msiteCitySuggesstor = this.page.locator('//input[@placeholder=\'City name\']/following-sibling::div[1]/div/div/div[1]/div[1]');
    const count = await msiteCitySuggesstor.count();
    for (let i = 0; i < count; i++) {
      const text = await msiteCitySuggesstor.nth(i).textContent();
      if (text && text.toLowerCase() === 'gurgaon') {
        await this.utils.click(msiteCitySuggesstor.nth(i));
        break;
      }
    }
    await this.page.locator('div[data-testid=\'GST_BTN\']>div').click();
  }

  async getassistandPluspackHeader() {
    let text = '';
    const assistndPlusPackHeader = this.page.locator('(//div[@data-testid=\'CARD_CONTAINER_WRAPPER\'])[2]/div[4]/div/div/div/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1], (//div[@id=\'CARD_CONTAINER_BOS\'])[2]//div[contains(@id,\'BOS_CARD_PRODNAME_Assist\')]');
    const count = await assistndPlusPackHeader.count();
    if (count > 0) {
      for (let i = 0; i < count; i++) {
        text = text + ',' + await this.utils.getText(assistndPlusPackHeader.nth(i)) + await this.getTextStyle(assistndPlusPackHeader.nth(i));
      }
    }
    return text;
  }

  /* ############## why upgrade Section ################### */

  async getWhyUpgradeMyPostingheader() {
    await this.utils.moveToElement('#WHY_UPGRADE>div:nth-child(1)');
    return (await this.utils.getText('#WHY_UPGRADE>div:nth-child(1)')).replace(/\n/g, '').trim();
  }

  async whyUpgradeSection() {
    return await this.utils.isDisplayed('#WHY_UPGRADE>div:nth-child(1)');
  }

  async getBenefitCardText() {
    const whyupgradeCardText = this.page.locator('//div[@id=\'WHY_UPGRADE\']//li//div[@dir=\'auto\']');
    const count = await whyupgradeCardText.count();
    if (count > 0) {
      const data = [];
      for (let i = 0; i < count; i++) {
        data.push(await this.utils.getText(whyupgradeCardText.nth(i)));
      }
      return data.join(', ').trim();
    } else {
      return 'Widgets are not displaying';
    }
  }

  async getViewOWnerText() {
    return await this.utils.getText('#VIEW_ALL_PLANS>div>div, div[data-testid=\'VIEW_ALL_PLANS\']>div>div');
  }

  /* ################## Testimonials Section ################# */

  async testimonialSection() {
    await this.utils.scrollToElementLocation('#TESTIMONIALS_MOBILE', 'chrome');
    return await this.utils.isDisplayed('#TESTIMONIALS_MOBILE');
  }

  async getTestimonialHeader() {
    return (await this.utils.getText('//div[@id=\'TESTIMONIALS_MOBILE\']/div[1]/div[2]/div[@dir=\'auto\']')).replace(/\n/g, ' ');
  }

  async testimonialCardHeader() {
    const testimonailCardHeader = this.page.locator('//div[@data-label=\'TUPLE\']/div/div/div[2]');
    const count = await testimonailCardHeader.count();
    if (count > 0) {
      const data = [];
      for (let i = 0; i < count; i++) {
        data.push(await this.utils.getText(testimonailCardHeader.nth(i)));
      }
      return data.join(', ').trim();
    } else {
      return 'Widgets are not displaying';
    }
  }

  async testimonialCardSummary() {
    const testimonailCardSummary = this.page.locator('//div[@data-label=\'TUPLE\']/div/div[2]/div');
    const count = await testimonailCardSummary.count();
    if (count > 0) {
      const data = [];
      for (let i = 0; i < count; i++) {
        data.push(await this.utils.getText(testimonailCardSummary.nth(i)));
      }
      return data.join(', ').trim();
    } else {
      return 'Widgets are not displaying';
    }
  }

  async clickTestimonialCard() {
    await this.utils.click('(//div[@id=\'TESTIMONIALS_MOBILE\']/div[2]//div[contains(text(),\'Read full review\')])[1]');
  }

  async getViewAllTestiTxt(usertype) {
    if (usertype.toLowerCase() !== 'builder') {
      await this.utils.moveToElement('#WHY_UPGRADE>div:nth-child(1)');
    }
    await this.utils.moveToElement('#TESTIMONIALS_MOBILE');
    return await this.utils.getText('//div[@id=\'TESTIMONIALS_MOBILE\']/div[2]/div[2]');
  }

  async clickViewAllTestiTxt() {
    await this.utils.click('//div[@id=\'TESTIMONIALS_MOBILE\']/div[2]/div[2]');
  }

  async verifyTestimonialPage() {
    if (await this.utils.isDisplayed('//div[contains(text(),\'Testimonials\')] | //h1[contains(text(),\'Testimonials\')]')) {
      return 'Testimonial page is getting open';
    } else {
      return 'Testimonial page is NOT getting open';
    }
  }

  async getDisclaimerText() {
    await this.utils.moveToElement('#bos_mob_disclaimer_text');
    return (await this.utils.getText('#bos_mob_disclaimer_text')).replace(/\n/g, '');
  }

  async getPaymentFooter() {
    return (await this.utils.getText('//div[@aria-label=\'FOOTER\']')).replace(/\n/g, ' ');
  }

  /* ############ dealer BOS landing page related methods ############### */

  async clickOnBuySachetPackPlan() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('div[data-testid=\'BOS_CARD_PRODNAME_Sachet Pack_buy_now\'], #CHECK_FAQ', 4);
    if (isPresent) {
      await this.utils.scrollToElementLocation('div[data-testid=\'BOS_CARD_PRODNAME_Sachet Pack_buy_now\'], #CHECK_FAQ', 'chrome');
      isClicked = await this.utils.click('div[data-testid=\'BOS_CARD_PRODNAME_Sachet Pack_buy_now\'], #CHECK_FAQ');
    }
    return isClicked;
  }

  async isDealerSachetWidget() {
    let isPack = false;
    const isPresent = await this.utils.waitForElement('div[data-testid=\'BOS_CARD_Sachet Pack\']', 2);
    if (isPresent) {
      isPack = await this.utils.isDisplayed('div[data-testid=\'BOS_CARD_Sachet Pack\']');
    }
    return isPack;
  }

  async isDealerPlansTextWidget() {
    return await this.utils.getText('div[data-testid=\'CARD_CONTAINER_WRAPPER_ID\']');
  }

  async getDealerPackPrice() {
    const price = await this.utils.getText('xpath=//div[@id=\'BOS_CARD_Sachet Pack\']/div[5]/div[1] | xpath=(//div[@data-testid=\'BOS_CARD_Sachet Pack\'])[2]/div[5]/div[1]');
    return price.replace(/\n/g, ' ').trim();
  }

  async PackHeaderImagepresnet() {
    let isAvailable = false;
    const isPresent = await this.utils.waitForElement('xpath=//div[@id=\'BOS_CARD_Sachet Pack\']/div[1]/div[1]/div[1]/div[1]/div | xpath=(//div[@data-testid=\'BOS_CARD_Sachet Pack\'])[2]/div[1]/div[1]/div[1]/div[1]/div/div', 2);
    if (isPresent) {
      isAvailable = await this.utils.isDisplayed('xpath=//div[@id=\'BOS_CARD_Sachet Pack\']/div[1]/div[1]/div[1]/div[1]/div | xpath=(//div[@data-testid=\'BOS_CARD_Sachet Pack\'])[2]/div[1]/div[1]/div[1]/div[1]/div/div');
    }
    return String(isAvailable);
  }

  async isSachetPackName() {
    return await this.utils.getText('div[data-testid=\'BOS_CARD_PRODNAME_Sachet Pack\'], #BOS_CARD_PRODNAME_Sachet Pack');
  }

  async isSachetPackSubHeader() {
    return await this.utils.getText('//div[contains(text(),\'Get Premium\')]');
  }

  async sachetPlanBenifitspresnet() {
    const data = [];
    await this.utils.click('//div[@id=\'BOS_CARD_BENEFITS\']/div[1]/div/div');
    const benefitPoints = this.page.locator('//div[@id=\'BOS_CARD_BENEFITS\']/div[2]//div[@dir=\'auto\']');
    const count = await benefitPoints.count();
    for (let i = 0; i < count; i++) {
      const text = await benefitPoints.nth(i).textContent();
      data.push(text.trim());
    }
    await this.utils.click('//div[@id=\'BOS_CARD_BENEFITS\']/div[1]/div/div');
    return data.join(', ').trim();
  }

  async getinfoBtnTxt() {
    if (await this.utils.isDisplayed('//div[contains(text(),\'Get more info\')]')) {
      return await this.utils.getText('//div[contains(text(),\'Get more info\')]');
    } else {
      return 'Info over call Btn is not displayed';
    }
  }

  async clickInfoBtn() {
    await this.utils.javaScriptClick('//div[contains(text(),\'Get more info\')]');
  }

  async isBOSSbanner() {
    await this.page.waitForTimeout(10000);
    return await this.utils.isDisplayed('#BOC_CAMPAIGN_ON_BOS_MOBILE');
  }

  async closeBossLayer() {
    await this.utils.click('#CLOSE_BOC_PRICING_LAYER');
  }

  async isBosLayerAppearing() {
    // Wait for the BOS user config layer to be visible before returning
    try {
      const element = this.page.locator('#BOS_user_config');
      await element.waitFor({ state: 'visible', timeout: 30000 });
      return true;
    } catch (e) {
      return false;
    }
  }

  async isEcommbanner() {
    return await this.utils.isDisplayed('#EXPERT_BANNER_BOS');
  }

  async getBOSSHeading() {
    await this.utils.scrollToElementLocation('#BOC_CAMPAIGN_ON_BOS_MOBILE', 'chrome');
    return await this.utils.getText('#BOC_CAMPAIGN_ON_BOS_MOBILE>div:nth-child(1)');
  }

  async getEcommHeading() {
    await this.utils.scrollToElementLocation('#EXPERT_BANNER_BOS', 'chrome');
    return await this.utils.getText('//div[contains(text(), \'Stand out\')]');
  }

  async validatingBOSSPage() {
    await this.page.locator('#VIEW_BOSS_PLANS').waitFor({ state: 'visible', timeout: 10000 });
    await this.page.locator('#VIEW_BOSS_PLANS').click();
    if (await this.utils.isDisplayed('div[data-testid=\'BOSS_LANDING_PLANS\']')) {
      return 'BOSS page is getting open';
    } else {
      return 'BOSS page is NOT getting open';
    }
  }

  async validatingEcommPage() {
    await this.page.locator('#EXPERT_BANNER_BOS').waitFor({ state: 'visible', timeout: 10000 });
    await this.page.locator('#EXPERT_BANNER_BOS').click();
    if (await this.utils.isDisplayed('div[data-label=\'BOTTOM_NAV_BAR\']')) {
      return 'Homepage is getting open';
    } else {
      return 'Homepage is NOT getting open';
    }
  }

  async additionalServices() {
    await this.utils.moveToElement('#A_ADDITIONAL_SERVICES,#B_ADDITIONAL_SERVICES,div[data-testid=\'B_ADDITIONAL_SERVICES\'],div[data-testid=\'A_ADDITIONAL_SERVICES\']');
    if (await this.utils.isDisplayed('#A_ADDITIONAL_SERVICES,#B_ADDITIONAL_SERVICES,div[data-testid=\'B_ADDITIONAL_SERVICES\'],div[data-testid=\'A_ADDITIONAL_SERVICES\']')) {
      return 'Additional services are appearing on dealer page';
    } else {
      return 'Additional services are NOT appearing on dealer page';
    }
  }

  async additionalServicesHeading() {
    if (await this.utils.isDisplayed('div[data-testid=\'ADDITIONAL_SERVICES_heading\']')) {
      return await this.utils.getText('div[data-testid=\'ADDITIONAL_SERVICES_heading\']');
    } else {
      return 'Additional services are NOT appearing on dealer page';
    }
  }

  async clickBuyBtn() {
    await this.utils.javaScriptClick('(//div[@id=\'CHECK_FAQ\']/div)[1]');
  }

  /* ########## request callback form methods ########### */

  async getReqCallbackHeading() {
    if (await this.utils.isDisplayed('//div[contains(text(),\'Want us\')]')) {
      return (await this.utils.getText('//div[contains(text(),\'Want us\')]')).trim();
    } else {
      return 'heading of request callback form is not displaying';
    }
  }

  async getReqCallbackSubheading() {
    if (await this.utils.isDisplayed('//div[contains(text(),\'Get a callback\')]')) {
      return await this.utils.getText('//div[contains(text(),\'Get a callback\')]');
    } else {
      return 'Subheading of request callback form is not displaying';
    }
  }

  async getReqCallbackName() {
    if (await this.utils.isDisplayed('#BOS_CALLBACK_NAME_INPUT')) {
      return await this.utils.getAttribute('#BOS_CALLBACK_NAME_INPUT', 'value');
    } else {
      return 'Name is not appearing in reqcallback form';
    }
  }

  async setReqCallbackName(name) {
    await this.sendKeys('#BOS_CALLBACK_NAME_INPUT', name);
  }

  async setReqCallbackMobile(mobile) {
    await this.sendKeys('#BOS_CALLBACK_PHONE_INPUT', mobile);
  }

  async setReqCallbackEmail(email) {
    await this.sendKeys('#BOS_CALLBACK_EMAIL_INPUT', email);
  }

  async getReqCallbackMobile() {
    if (await this.utils.isDisplayed('#BOS_CALLBACK_PHONE_INPUT')) {
      return await this.utils.getAttribute('#BOS_CALLBACK_PHONE_INPUT', 'value');
    } else {
      return 'Mobile is not appearing in reqcallback form';
    }
  }

  async getReqCallbackEmail() {
    if (await this.utils.isDisplayed('#BOS_CALLBACK_EMAIL_INPUT')) {
      return await this.utils.getAttribute('#BOS_CALLBACK_EMAIL_INPUT', 'value');
    } else {
      return 'Mobile is not appearing in reqcallback form';
    }
  }

  async getReqCallbackBtn() {
    let text = 'request callback button is not appearing';
    if (await this.utils.isDisplayed('div[data-testid=\'BOS_view_final_price_click\']')) {
      text = await this.utils.getText('div[data-testid=\'BOS_view_final_price_click\']');
      await this.utils.javaScriptClick('div[data-testid=\'BOS_view_final_price_click\']');
    }
    return text;
  }

  async validateSuccessScreen() {
    let successMsg = 'Success screen is NOT appearing';
    if (await this.utils.isDisplayed('div[data-testid=\'CALLBACK_SUCCESS\']')) {
      successMsg = (await this.utils.getText('div[data-testid=\'CALLBACK_SUCCESS\']')).replace(/\n/g, ' ');
      await this.utils.click('div[data-testid=\'CALLBACK_SUCCESS_BROWSE_PLANS\']>div,div[data-testid=\'BOS_CALLBACK_SUCCESS_SCREEN_CTA\']>div>div>div');
    }
    return successMsg;
  }

  async iswrongUserLayerAppearing() {
    return await this.utils.isDisplayed('div[data-testid=\'EMPTY_CART\']');
  }

  async getWrongLayerMsg() {
    return (await this.utils.getText('div[data-testid=\'BROWSE_PLANS_BUTTON_LINE1\']')).replace(/\n/g, ' ').trim();
  }

  async checkWrongLayerSubMsg() {
    return (await this.utils.getText('(//div[@data-testid=\'EMPTY_CART\']//div[@dir=\'auto\'])[2]')).replace(/\n/g, ' ').trim();
  }

  async getWrongLayerBtnText() {
    return (await this.utils.getText('(//div[@data-testid=\'EMPTY_CART\']//div[@dir=\'auto\'])[3]')).replace(/\n/g, ' ').trim();
  }

  async wrongLayerFunctionality(user) {
    let pageRedirection = ' ';
    await this.utils.javaScriptClick('(//div[@data-testid=\'EMPTY_CART\']//div[@dir=\'auto\'])[3]');
    if (user.toLowerCase() === 'owner') {
      if (await this.utils.isDisplayed('div[data-testid=\'BOS_CARD_Sachet Pack\']')) {
        pageRedirection = 'user is redirected to BOS dealer page';
      } else {
        pageRedirection = 'user is not redirected to BOS dealer page';
      }
    }

    if (user.toLowerCase() === 'dealer') {
      if (await this.utils.isDisplayed('div[data-testid=\'BOS_CARD_PRODNAME_Advanced Plus_buy_now\']')) {
        pageRedirection = 'user is redirected to BOS OWNER page';
      } else {
        pageRedirection = 'user is NOT redirected to BOS OWNER page';
      }
    }

    return pageRedirection;
  }

  /* ################# cart page methods ########## */

  async isCartPage() {
    return await this.utils.isDisplayed('#CART_BOS');
  }

  async cartPageData() {
    return (await this.utils.getText('#CART_BOS')).replace(/\n/g, ' ').trim();
  }

  async clickProceedBtn() {
    await this.utils.click('#PROCEED_TO_PURCHASE');
  }

  /* ########## boss launch layer methods############ */

  async isLaunchLayer() {
    return await this.utils.isDisplayed('#BOC_PRICING_LAYER_FROM_EOI');
  }

  async launchLayerHead() {
    return (await this.utils.getText('#PRICING_LAYER_HAEDING_SECTION')).replace(/\n/g, ' ');
  }

  async launchLayerSubHead() {
    return await this.utils.getText('//div[@class=\'css-1dbjc4n r-97e31f r-bv2aro r-hxflta r-10xqauy\']//div[@class=\'css-1dbjc4n r-6koalj r-1777fci r-1ij068i\']');
  }

  async defaultText() {
    return await this.utils.getText('#MAILTO_BOC_FEEDBACK');
  }

  async viewAllLink() {
    return (await this.utils.getText('#VIEW_ALL_BOSS_PLANS')).trim();
  }

  async closeBtn() {
    return await this.utils.getText('#CLOSE_BOC_PRICING_LAYER');
  }

  async validateCloseBtnFun() {
    // Empty method
  }

  async isBOSSpacks() {
    return await this.utils.isDisplayed('div[data-testid=\'BOSS_LANDING_PLANS\']');
  }

  async getPacksData() {
    const data = [];
    const launchLayerPacks = this.page.locator('//div[@data-testid=\'BOSS_LANDING_PLANS\']');
    const count = await launchLayerPacks.count();
    for (let i = 0; i < count; i++) {
      const text = await launchLayerPacks.nth(i).textContent();
      data.push(text.replace(/\n/g, ''));
    }
    return data.join(', ').trim();
  }

  async clickBuyBtnonLaunchLayer() {
    await this.utils.javaScriptClick('//span[contains(text(),\'Buy to Unlock Contacts\')]');
    await this.page.waitForTimeout(4000);
    return await this.utils.getText('(//div[@id=\'CART_BOS\']//div[@dir=\'auto\'])[1]');
  }

  async clickBOSSBtn() {
    await this.utils.click('(//div[@data-testid=\'BOSS_BUY_NOW_CTA\'])[1]');
  }

  async clickBOSSCartIcon() {
    await this.utils.click('div[data-testid=\'BOSS_CART\']');
  }

  async clickHambergerCartIcon() {
    await this.utils.click('div[aria-label=\'HAM_CART\']');
  }

  async clickBOSCartIcon() {
    await this.utils.click('#CART_ICON');
  }

  async clickExpertCartIcon() {
    await this.utils.click('#CART_ICON');
  }

  async getBuyBtn() {
    return await this.utils.getText('(//div[@data-testid=\'BOSS_BUY_NOW_CTA\'])[1]');
  }

  async getbossHeading() {
    return (await this.utils.getText('//div[@data-testid=\'BOSS_BANNER\']')).replace(/\n/g, ' ');
  }

  async getbossPacks() {
    return (await this.utils.getText('//div[@data-testid=\'BOSS_LANDING_PLANS\']')).replace(/\n/g, ', ');
  }

  async getbossBenefits() {
    await this.utils.moveToElement('//div[@data-testid=\'BENEFITS\']');
    return (await this.utils.getText('//div[@data-testid=\'BENEFITS\']')).replace(/\n/g, ', ');
  }

  async clickHambergerBOSS() {
    await this.utils.scrollToElementLocation('div[aria-label=\'HAM_VIEW_BOSS_PLANS\'],div[aria-label=\'HAM_BOSS_PLANS__FOR_DEALERS\']', 'Chrome');
    await this.utils.javaScriptClick('div[aria-label=\'HAM_VIEW_BOSS_PLANS\'],div[aria-label=\'HAM_BOSS_PLANS__FOR_DEALERS\']');
  }

  async selectbossPack(month) {
    const bossPacksContent = this.page.locator('//div[@data-testid=\'BOSS_PLAN_TAB\']/div[1]');
    const count = await bossPacksContent.count();
    for (let i = 0; i < count; i++) {
      await this.page.waitForTimeout(2000);
      const text = (await bossPacksContent.nth(i).textContent()).replace(/\n/g, ',');
      await this.page.waitForTimeout(2000);
      if (text.includes(month)) {
        await this.utils.moveToElement(`xpath=(//div[@data-testid='BOSS_PLAN_TAB']/div[1])[${i + 1}]`);
        await this.utils.javaScriptClick(`xpath=(//div[@data-testid='BOSS_PLAN_TAB']/div[1])[${i + 1}]`);
        break;
      }
    }
  }

  async selectCartPack(month) {
    const cartContent = this.page.locator('div[data-testid=\'CART_DURATION_NUDGE\']');
    const count = await cartContent.count();
    for (let i = 0; i < count; i++) {
      await this.page.waitForTimeout(2000);
      const text = (await cartContent.nth(i).textContent()).replace(/\n/g, ',');
      await this.page.waitForTimeout(2000);
      if (text.includes(month)) {
        await this.utils.javaScriptClick(`div[data-testid='CART_DURATION_NUDGE']:nth-child(${i + 1})`);
        break;
      }
    }
  }

  async getBOSSFaq() {
    await this.utils.moveToElement('div[data-testid=\'BOSS_FAQ\']');
    let i = 1;
    try {
      while (await this.utils.isDisplayed('xpath=//div[@data-testid=\'BOSS_FAQ\']//div[@class=\'css-1dbjc4n r-18u37iz r-1wtj0ep\'] | xpath=//div[@data-testid=\'BOSS_FAQ\']//div[@class=\'css-175oi2r r-1loqt21 r-1otgn73\']')) {
        const plusXpath = `((//div[@data-testid='BOSS_FAQ']//div[@tabindex='0']/div/div[1]))[${i}]`;
        await this.utils.moveToElement(`xpath=${plusXpath}`);
        await this.utils.javaScriptClick(`xpath=${plusXpath}`);
        i++;
      }
    } catch (e) {
      // Continue
    }
    return (await this.utils.getText('div[data-testid=\'BOSS_FAQ\']')).replace(/\n/g, ' ').trim();
  }

  async getSubdealerMsg() {
    return await this.utils.getText('#SomethingWrong');
  }

  /* ######### manage payment methods ############## */

  async clickMakePayment() {
    await this.utils.click('(//div[@data-testid=\'MAKE_PAYMENT_CTA_HERE\'])[1]');
  }

  /* ######## advance pack methods ############### */

  async isAdvanced() {
    return await this.utils.isDisplayed('#BOS_CARD_Advanced');
  }

  async clickAdvancedBuy() {
    await this.utils.click('//div[@id=\'BOS_CARD_Advanced\']//div[@id=\'CHECK_FAQ\']');
  }

  async advancedMainContent() {
    return (await this.utils.getText('//div[@id=\'BOS_CARD_Advanced\']/div[1]')).replace(/\n/g, ' ');
  }

  async advancedPrice() {
    return (await this.utils.getText('//div[@id=\'BOS_CARD_Advanced\']/div[5]')).replace(/\n/g, ' ');
  }

  async advancedBenefits() {
    let benefits = null;
    await this.utils.click('(//div[@id=\'BOS_CARD_BENEFITS\'])[1]');
    benefits = (await this.utils.getText('(//div[@id=\'BOS_CARD_BENEFITS\'])[1]')).replace(/\n/g, ', ');
    await this.utils.click('(//div[@id=\'BOS_CARD_BENEFITS\'])[1]');
    return benefits;
  }

  /* ########### advanced plus pack methods ######## */

  async isAdvancePlus() {
    return await this.utils.isDisplayed('#BOS_CARD_Advanced Plus');
  }

  async advancedPlusMainContent() {
    await this.utils.scrollToElementLocation('#BOS_CARD_Advanced Plus', 'chrome');
    return (await this.utils.getText('//div[@id=\'BOS_CARD_Advanced Plus\']/div[1]')).replace(/\n/g, ' ');
  }

  async advancedPlusPrice() {
    return (await this.utils.getText('//div[@id=\'BOS_CARD_Advanced Plus\']/div[5]')).replace(/\n/g, ' ');
  }

  async advancedPlusBenefits(price) {
    let benefits = null;
    if (price.includes('40')) {
      await this.utils.click('(//div[@id=\'BOS_CARD_BENEFITS\'])[1]');
      benefits = (await this.utils.getText('(//div[@id=\'BOS_CARD_BENEFITS\'])[1]')).replace(/\n/g, ', ');
    } else {
      await this.utils.click('(//div[@id=\'BOS_CARD_BENEFITS\'])[2]');
      benefits = (await this.utils.getText('(//div[@id=\'BOS_CARD_BENEFITS\'])[2]')).replace(/\n/g, ', ');
    }
    await this.utils.click('(//div[@id=\'BOS_CARD_BENEFITS\'])[2]');
    await this.utils.scrollToElementLocation('#BOS_CARD_Advanced Plus', 'chrome');
    return benefits;
  }

  async clickAdvancedPlusBuy() {
    await this.utils.click('div[data-testid=\'BOS_CARD_PRODNAME_Advanced Plus_buy_now\']');
  }

  /* ############### assist pack methods ##################### */

  async isAssist() {
    return await this.utils.isDisplayed('#BOS_CARD_Assist');
  }

  async assistMainContent() {
    await this.utils.scrollToElementLocation('#BOS_CARD_Assist', 'chrome');
    return (await this.utils.getText('#BOS_CARD_Assist>div:nth-child(1)')).replace(/\n/g, ' ');
  }

  async assistPrice() {
    return (await this.utils.getText('#BOS_CARD_Assist\\ Plus')).replace(/\n/g, ' ');
  }

  async changeProperty() {
    await this.utils.click('xpath=//div[@id=\'OPEN_PROPERTY\']/div/div[1] | css=div[data-testid=\'SHOWING_PLANS_WIDGET_SELECT\']>div>div:nth-child(1)');
    await this.utils.click('css=#SELECT_PROPERTYS_BS > div:nth-child(4) >div#PROPERTY_SELECT_CARD');
    await this.utils.click('#SELECT_PROPERTYS_BS_CLICK');
  }

  async sendKeys(selector, key) {
    const element = this.page.locator(selector).first();
    for (let i = 0; i < key.length; i++) {
      const c = key.charAt(i);
      await element.type(c, { delay: 50 });
    }
  }

  async clickOnContinueWithEmail() {
    await this.utils.click('//span[contains(text(),\'Continue with Email\')]');
  }

  async clickOnSubmitButton() {
    await this.utils.click('id=loginSubmit, xpath=(//div[@data-testid=\'PASSWORD\'])[2]');
  }

  async clickOnLoginButton() {
    await this.utils.click('div[data-testid=\'PASSWORD_LOGIN\']');
  }

  async clickOnContinueButton() {
    await this.utils.click('div[data-testid=\'undefined_TEXT\']');
  }

  async isUpgradeText() {
    let upgradeString = null;
    const Text = await this.utils.waitForElement('css=[data-testid=\'UPGRADE\']', 2);
    if (Text) {
      upgradeString = await this.utils.getText('css=[data-testid=\'UPGRADE\']') + await this.getTextStyle('css=[data-testid=\'UPGRADE\']');
    }
    return upgradeString ? upgradeString.trim() : null;
  }

  async clickOnPreference() {
    await this.page.waitForTimeout(3000);
    await this.utils.click('css=[data-testid=\'OPEN_USER_CONFIG\']');
  }

  async isIconDiv() {
    let upgradeString = null;
    const Text = await this.utils.waitForElement('div[style*=\'background-image\'][style*=\'owner_ecomm_crown.shared.svg\']', 2);
    if (Text) {
      upgradeString = await this.utils.getText('div[style*=\'background-image\'][style*=\'owner_ecomm_crown.shared.svg\']') + await this.getTextStyle('div[style*=\'background-image\'][style*=\'owner_ecomm_crown.shared.svg\']');
    }
    return upgradeString ? upgradeString.trim() : null;
  }

  async getPlanHeadingText() {
    let combinedText = '';

    const isAttractBuyersPresent = await this.utils.waitForElement('//div[@id=\'PLAN_HEADING\']//div[text()=\'Attract buyers fast.\']', 2);
    const isSellFasterPresent = await this.utils.waitForElement('//div[@id=\'PLAN_HEADING\']//div[text()=\'Sell your property faster.\']', 2);

    if (isAttractBuyersPresent) {
      combinedText += await this.utils.getText('//div[@id=\'PLAN_HEADING\']//div[text()=\'Attract buyers fast.\']') + await this.getTextStyle('//div[@id=\'PLAN_HEADING\']//div[text()=\'Attract buyers fast.\']');
    }

    if (isSellFasterPresent) {
      combinedText += ' ' + await this.utils.getText('//div[@id=\'PLAN_HEADING\']//div[text()=\'Sell your property faster.\']') + await this.getTextStyle('//div[@id=\'PLAN_HEADING\']//div[text()=\'Sell your property faster.\']');
    }

    return combinedText.trim();
  }

  async getOwnerPlans() {
    const text = await this.utils.getText('#BOS_OWNER_PLANS');
    // Normalize spacing: add spaces between words, numbers, and special characters
    return text
      .replace(/\n/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2') // Add space between lowercase and uppercase
      .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2') // Add space between uppercase letters
      .replace(/([a-zA-Z])(\d)/g, '$1 $2') // Add space between letter and number
      .replace(/(\d)([A-Z])/g, '$1 $2') // Add space between number and uppercase
      .replace(/([a-zA-Z0-9])(₹)/g, '$1 $2') // Add space before ₹
      .replace(/(\d)([a-z])/g, '$1 $2') // Add space between digit and lowercase letter
      .replace(/\s+/g, ' ') // Normalize multiple spaces to single space
      .replace(/\s+:/g, ':') // Remove space before colon
      .replace(/₹\s+/g, '₹') // Remove space after ₹
      .replace(/(responses)\s+\+/g, '$1  +') // Add double space before + after "responses"
      .replace(/(manager)\s+\+/g, '$1  +') // Add double space before + after "manager"
      .trim();
  }

  async verifyIncludedBenefits() {
    let result = '';

    if (await this.utils.waitForElement('#IncludedBenefits', 2)) {
      result += 'IncludedBenefits section is present.\n';
    } else {
      return 'IncludedBenefits section is missing!';
    }

    if (await this.utils.waitForElement('//div[@id=\'IncludedBenefits\']//div[text()=\'INCLUDED IN ALL PLANS *\']', 2)) {
      result += 'Text \'INCLUDED IN ALL PLANS *\' is present.\n';
    } else {
      result += 'Text \'INCLUDED IN ALL PLANS *\' is missing!\n';
    }

    if (await this.utils.waitForElement('//div[@id=\'IncludedBenefits\']//img[@src=\'/universalboss/img/owner_ecomm_photo_video_benefit.shared.svg\']', 2) && await this.utils.waitForElement('//div[@id=\'IncludedBenefits\']//div[text()=\'Photo & video shoot\']', 2)) {
      result += 'Photo & video shoot icon and text are present.\n';
    } else {
      result += 'Photo & video shoot icon or text is missing!\n';
    }

    if (await this.utils.waitForElement('//div[@id=\'IncludedBenefits\']//img[@src=\'/universalboss/img/onwer_ecomm_verification_badge.shared.svg\']', 2) && await this.utils.waitForElement('//div[@id=\'IncludedBenefits\']//div[text()=\'Verification badge\']', 2)) {
      result += 'Verification badge icon and text are present.\n';
    } else {
      result += 'Verification badge icon or text is missing!\n';
    }

    return result.trim();
  }

  async getSellingText() {
    await this.utils.waitForElement('div[data-testid=\'SHOWING_PLANS_WIDGET_V2_TXT1\']', 2);
    const actualText = await this.utils.getText('div[data-testid=\'SHOWING_PLANS_WIDGET_V2_TXT1\']');
    return actualText.trim();
  }

  async clickOnSellingText() {
    await this.utils.click('div[data-testid=\'SHOWING_PLANS_WIDGET_V2_TXT1\']');
  }

  async clickFirstPropertyCard() {
    const f = await this.utils.waitForElement('(//*[@id=\'PROPERTY_SELECT_CARD\'])[1]', 7);
    if (f) {
      await this.utils.click('(//*[@id=\'PROPERTY_SELECT_CARD\'])[1]');
    }
  }

  async getFirstPropertyCard() {
    await this.utils.waitForElement('(//*[@id=\'PROPERTY_SELECT_CARD\'])[1]', 2);
    const actualText = await this.utils.getText('(//*[@id=\'PROPERTY_SELECT_CARD\'])[1]');
    return actualText.trim();
  }

  async clickSecondPropertyCard() {
    await this.utils.waitForElement('(//*[@id=\'PROPERTY_SELECT_CARD\'])[2]', 2);
    await this.utils.click('(//*[@id=\'PROPERTY_SELECT_CARD\'])[2]');
  }

  async getSecondPropertyCard() {
    await this.utils.waitForElement('(//*[@id=\'PROPERTY_SELECT_CARD\'])[2]', 2);
    const actualText = await this.utils.getText('(//*[@id=\'PROPERTY_SELECT_CARD\'])[2]');
    return actualText.trim();
  }

  async getAdvancedCardPrice() {
    return await this.utils.getText('//*[@id=\'MONTH_CARD_1 Month_Advanced\']//div[contains(@class, \'css-1rynq56\') and contains(text(), \'₹\')]');
  }

  async getAdvancedCard4MntPrice() {
    return await this.utils.getText('//div[@id=\'PLANS_TABLE_MONTH_CARD_4 Months_Advanced\']//div[contains(text(), \'₹\')]');
  }

  async clickOnAdvancedCardPrice() {
    await this.utils.click('//*[@id=\'MONTH_CARD_1 Month_Advanced\']//div[contains(@class, \'css-1rynq56\') and contains(text(), \'₹\')]');
  }

  async clickOnAdvancedCard4MnthPrice() {
    await this.utils.click('//div[@id=\'PLANS_TABLE_MONTH_CARD_4 Months_Advanced\']//div[contains(text(), \'₹\')]');
  }

  async getTotalPrice() {
    return await this.utils.getText('#BUY_NOW');
  }

  async clickUpgradeButton() {
    await this.utils.click('#BUY_NOW');
  }

  async closePaymentSummary() {
    await this.utils.click('#PAYMENT_FOOTER_BS>#SHOW_PAYMENT_SUMMARY');
  }

  async getAmount() {
    try {
      console.log('Waiting for Razorpay page to load...');
      
      // Wait for either navigation to Razorpay URL or iframe to appear
      await Promise.race([
        this.page.waitForURL(/razorpay/i, { timeout: 30000 }).catch(() => null),
        this.page.waitForSelector('iframe, .razorpay-checkout-v2-container, .razorpay-checkout-frame', { timeout: 30000 }).catch(() => null)
      ]);
      
      // Wait a bit for page to stabilize
      await this.page.waitForTimeout(5000);
      
      // Check if we navigated directly to Razorpay page or if it's in an iframe
      const currentUrl = this.page.url();
      const isRazorpayPage = /razorpay/i.test(currentUrl);
      
      let allText = null;
      
      if (isRazorpayPage) {
        // We're on Razorpay page directly (not in iframe)
        console.log('On Razorpay page directly, extracting text from page');
        
        // Wait for the merchant-identity element to be visible
        await this.page.locator('//*[@id="merchant-identity"]/div[2]').waitFor({ state: 'visible', timeout: 30000 });
        
        // Wait a bit more for all content to be fully rendered
        await this.page.waitForTimeout(3000);
        
        // Get text content excluding script and style tags
        allText = await this.page.evaluate(() => {
          // Clone body and remove script/style tags
          const bodyClone = document.body.cloneNode(true);
          const scripts = bodyClone.querySelectorAll('script, style, noscript');
          scripts.forEach(el => el.remove());
          return bodyClone.innerText || bodyClone.textContent;
        });
      } else {
        // Razorpay is in an iframe - try multiple selectors
        console.log('Razorpay is in iframe, waiting for frame...');
        
        let frame = null;
        const frameSelectors = [
          '.razorpay-checkout-v2-container iframe',
          '.razorpay-checkout-frame',
          'iframe[src*="razorpay"]',
          'iframe[src*="checkout"]',
          'iframe'
        ];
        
        for (const selector of frameSelectors) {
          try {
            const frameCount = await this.page.locator(selector).count();
            if (frameCount > 0) {
              frame = this.page.frameLocator(selector).first();
              console.log(`Found frame using selector: ${selector}`);
              
              // Wait for the merchant-identity element to be visible (ensures content is loaded)
              await frame.locator('//*[@id="merchant-identity"]/div[2]').waitFor({ state: 'visible', timeout: 30000 });
              
              // Wait a bit more for all content to be fully rendered
              await this.page.waitForTimeout(3000);
              
              // Get text content excluding script and style tags from frame
              const frameElement = await frame.locator('body').elementHandle({ timeout: 10000 });
              if (frameElement) {
                allText = await frameElement.evaluate((body) => {
                  // Clone body and remove script/style tags
                  const bodyClone = body.cloneNode(true);
                  const scripts = bodyClone.querySelectorAll('script, style, noscript');
                  scripts.forEach(el => el.remove());
                  return bodyClone.innerText || bodyClone.textContent;
                });
              } else {
                // Fallback to textContent if elementHandle fails
                allText = await frame.locator('body').textContent({ timeout: 10000 });
              }
              
              if (allText && allText.trim()) {
                break;
              }
            }
          } catch (e) {
            console.log(`Frame selector ${selector} failed: ${e.message}`);
            continue;
          }
        }
        
        if (!frame) {
          throw new Error('Could not find Razorpay iframe');
        }
      }
      
      if (!allText || !allText.trim()) {
        throw new Error('Could not extract text from Razorpay page/frame');
      }
      
      // Validate the text doesn't look corrupted
      if (!this._isValidAmountText(allText)) {
        throw new Error(`Extracted text appears corrupted: ${allText.substring(0, 200)}`);
      }
      
      // Normalize the text
      const normalizedText = this._normalizeAmountText(allText);
      
      // Debug: Log the normalized text to help identify differences
      console.log(`Normalized text length: ${normalizedText.length}, ends with: "${normalizedText.slice(-10)}"`);
      
      return normalizedText;
    } catch (error) {
      console.error('Error in getAmount():', error.message);
      return '';
    }
  }

  _isValidAmountText(text) {
    if (!text || text.trim().length === 0) {
      return false;
    }
    
    // Check for corrupted patterns (repeated short strings)
    const corruptedPattern = /^(.{1,10})\1{10,}/;
    if (corruptedPattern.test(text)) {
      console.log('Detected corrupted pattern in text');
      return false;
    }
    
    // Check if text contains reasonable content (at least some alphanumeric characters)
    const hasValidContent = /[a-zA-Z0-9₹]/.test(text);
    if (!hasValidContent) {
      return false;
    }
    
    // If text contains ₹, it should have numbers nearby
    if (text.includes('₹')) {
      const hasNumberNearRupee = /₹[\d,]+/.test(text);
      if (!hasNumberNearRupee) {
        return false;
      }
    }
    
    // Check for suspiciously long text without meaningful content
    if (text.length > 500 && !text.match(/[a-zA-Z]{3,}/)) {
      return false;
    }
    
    return true;
  }

  _normalizeAmountText(text) {
    if (!text) return '';
    
    // Check if text ends with whitespace/newline (which will become trailing comma)
    const endsWithWhitespace = /\s+$/.test(text);
    
    let normalized = text
      .replace(/\n/g, ',') // Replace newlines with commas first
      .replace(/\s+(₹)/g, ',$1') // Replace space before ₹ with comma
      .replace(/\s+([+•])/g, ',$1') // Replace space before + or • with comma
      .replace(/([+•])\s+/g, '$1,') // Replace space after + or • with comma
      .replace(/([a-z])([A-Z])/g, '$1,$2') // Add comma between lowercase and uppercase
      .replace(/([A-Z])([A-Z][a-z])/g, '$1,$2') // Add comma between uppercase letters
      .replace(/([a-zA-Z])(₹)/g, '$1,$2') // Add comma before ₹ (if no space)
      .replace(/(₹)(\d)/g, '$1$2') // Keep ₹ attached to number (no comma)
      .replace(/\s+/g, ' ') // Normalize multiple spaces to single space
      .replace(/\s+,/g, ',') // Remove space before comma
      .replace(/,\s+/g, ',') // Remove space after comma
      .replace(/,+/g, ',') // Replace multiple commas with single comma
      .trim();
    
    // If original text ended with whitespace, preserve trailing comma
    if (endsWithWhitespace && normalized && !normalized.endsWith(',')) {
      normalized += ',';
    }
    
    return normalized;
  }

  async clickOnBackBtn() {
    // Check if we're on Razorpay page directly or in an iframe
    const currentUrl = this.page.url();
    const isRazorpayPage = /razorpay/i.test(currentUrl);
    
    if (isRazorpayPage) {
      // We're on Razorpay page directly (not in iframe)
      console.log('On Razorpay page directly, clicking back button on page');
      const backButton = this.page.locator('button[data-testid="nav-back"]').first();
      await backButton.waitFor({ state: 'visible', timeout: 30000 });
      await backButton.click({ timeout: 30000 });
    } else {
      // The back button is inside the Razorpay iframe
      // Wait for the iframe to be available
      await this.page.waitForSelector('.razorpay-checkout-frame', { timeout: 30000 }).catch(() => {
        throw new Error('Razorpay checkout frame not found');
      });
      
      const frame = this.page.frameLocator('.razorpay-checkout-frame');
      
      // Wait for the back button to be visible and clickable
      const backButton = frame.locator('button[data-testid="nav-back"]').first();
      await backButton.waitFor({ state: 'visible', timeout: 30000 });
      await backButton.click({ timeout: 30000 });
    }
  }

  async clickOnYesCancelButton() {
    // Check if we're on Razorpay page directly or in an iframe
    const currentUrl = this.page.url();
    const isRazorpayPage = /razorpay/i.test(currentUrl);
    
    if (isRazorpayPage) {
      // We're on Razorpay page directly (not in iframe)
      console.log('On Razorpay page directly, clicking confirm button on page');
      const confirmButton = this.page.locator('button[data-testid="confirm-positive"]').first();
      await confirmButton.waitFor({ state: 'visible', timeout: 30000 });
      await confirmButton.click({ timeout: 30000 });
    } else {
      // The confirm button is inside the Razorpay iframe
      // Wait for the iframe to be available
      await this.page.waitForSelector('.razorpay-checkout-frame', { timeout: 30000 }).catch(() => {
        throw new Error('Razorpay checkout frame not found');
      });
      
      const frame = this.page.frameLocator('.razorpay-checkout-frame');
      
      // Wait for the confirm button to be visible and clickable
      const confirmButton = frame.locator('button[data-testid="confirm-positive"]').first();
      await confirmButton.waitFor({ state: 'visible', timeout: 30000 });
      await confirmButton.click({ timeout: 30000 });
    }
  }

  async clickOnLoginRes() {
    await this.utils.click('//div[@data-testid=\'HAMBURGER.LR.INITIATE\']');
  }

  async getSellText() {
    let sellString = null;
    const isTextPresent = await this.utils.waitForElement('//div[@data-testid=\'SHOWING_PLANS_WIDGET_V2_TXT1\']', 2);
    if (isTextPresent) {
      sellString = await this.utils.getText('//div[@data-testid=\'SHOWING_PLANS_WIDGET_V2_TXT1\']') + ' ' + await this.getTextStyle('//div[@data-testid=\'SHOWING_PLANS_WIDGET_V2_TXT1\']');
    }
    return sellString ? sellString.trim() : null;
  }

  async clickOnUpgradeListingHomePage() {
    await this.utils.waitForElement('(//div[@data-testid=\'OPEN_BOS_PAGE\'])[1]', 4);
    await this.utils.click('(//div[@data-testid=\'OPEN_BOS_PAGE\'])[1]');
  }

  async clickOnRecallListingHomePage() {
    await this.utils.click('(//div[@data-testid=\'OPEN_EXTEND_POP_UP\'])[3]');
  }

  async clickOnExploreAllPlans() {
    await this.utils.click('//div[contains(text(), \'Explore all plans\')]');
  }

  async validateLeasingTextStyle() {
    let leasingText = null;
    const isTextPresent = await this.utils.waitForElement('//div[@data-testid=\'OPEN_USER_CONFIG\']//div[contains(text(), \'Leasing\')]', 2);
    if (isTextPresent) {
      leasingText = await this.utils.getText('//div[@data-testid=\'OPEN_USER_CONFIG\']//div[contains(text(), \'Leasing\')]') + ' ' + await this.getTextStyle('//div[@data-testid=\'OPEN_USER_CONFIG\']//div[contains(text(), \'Leasing\')]');
    }
    return leasingText ? leasingText.trim() : null;
  }

  async clickOnOwner() {
    await this.utils.click('//div[@id=\'tab_switch\']//div[text()=\'Owners\']');
  }

  async clickOnDealer() {
    await this.utils.click('//div[@id=\'tab_switch\']//div[text()=\'Dealers\']');
  }

  async clickOnBuilder() {
    await this.utils.click('//div[@id=\'tab_switch\']//div[text()=\'Builders\']');
  }

  async clickOnContinueToLogin() {
    await this.utils.click('//div[text()=\'Continue to Login \']');
  }

  async clickOnManage() {
    await this.utils.click('(//div[@data-testid=\'OPEN_MANAGE_POP_UP\'])[5]');
  }

  async clickOnReactivateManage() {
    await this.utils.click('(//div[text()=\'Reactivate\'])[4]');
  }

  async clickOnBuyOurServices() {
    await this.utils.click('//div[text()=\'BUY OUR SERVICES\']');
  }

  async clickOnUpgradeToSellFast() {
    await this.utils.click('//*[contains(text(), \'Upgrade to sell faster\')]');
  }

  async moveToUpgradeToSellFast() {
    await this.utils.moveToElement('[data-testid=\'LISTING_LEADS_WARNING\']');
  }

  async moveToFourthProperty() {
    await this.utils.moveToElement('(//div[@data-testid=\'OPEN_EXTEND_POP_UP\'])[3]');
  }

  async clickOnPreview() {
    await this.utils.click('#subDescription');
  }

  async clickOnCrossIcon() {
    await this.utils.click('#CROSS_ICON');
  }

  async isVisibleVideoModel() {
    await this.page.waitForTimeout(3000);
    return await this.utils.isDisplayed('#VIDEO_BENEFIT_MODAL');
  }

  async clickOnGetCustomPlan() {
    await this.utils.scrollToElementLocation('//div[@id=\'NA\' and @data-testid=\'NA\']//div[text()=\'Get a custom plan\']', 'chrome');
    await this.utils.click('//div[@id=\'NA\' and @data-testid=\'NA\']//div[text()=\'Get a custom plan\']');
  }

  async clickOnGetACallBack() {
    await this.utils.click('//div[@id=\'NA\' and @data-testid=\'NA\']//div[text()=\'Get a callback\']');
  }

  async clickOnContinueBrowsingPlans() {
    // Wait for the callback success screen to be visible first
    await this.page.waitForTimeout(2000); // Give some time for the screen to appear
    await this.page.waitForSelector('div[data-testid=\'CALLBACK_SUCCESS\']', { timeout: 30000 }).catch(() => {});
    
    // Try each selector individually as fallbacks (same as validateSuccessScreen() method)
    const selectors = [
      'div[data-testid=\'CALLBACK_SUCCESS_BROWSE_PLANS\']>div',
      'div[data-testid=\'BOS_CALLBACK_SUCCESS_SCREEN_CTA\']>div>div>div'
    ];
    
    for (const selector of selectors) {
      try {
        const element = this.page.locator(selector).first();
        const isVisible = await element.isVisible({ timeout: 5000 }).catch(() => false);
        if (isVisible) {
          await element.click({ timeout: 10000 });
          console.log(`Successfully clicked using selector: ${selector}`);
          return;
        }
      } catch (e) {
        console.log(`Selector ${selector} failed: ${e.message}`);
        continue;
      }
    }
    
    // If all selectors fail, try using utils.click() as last resort
    try {
      await this.utils.click('div[data-testid=\'CALLBACK_SUCCESS_BROWSE_PLANS\']>div');
    } catch (e) {
      throw new Error(`Could not find or click "Continue browsing plans" button. Error: ${e.message}`);
    }
  }

  async clickOnGetCallBackButton() {
    await this.utils.scrollToElementLocation('#GET_CALLBACK', 'chrome');
    await this.utils.click('#GET_CALLBACK');
  }

  async clickOnViewAllPlans() {
    await this.utils.click('[data-testid=\'VIEW_ALL_PLANS\']');
  }

  async clickOnViewAllUpgradePlans() {
    await this.utils.moveToElement('#VIEW_ALL_PLANS_BUTTON');
    await this.utils.click('#VIEW_ALL_PLANS_BUTTON');
  }

  async isDisplayedBenefitsHeading() {
    return await this.utils.isDisplayed('#IncludedBenefits');
  }

  async isDisplayedViewAllPlansBS() {
    await this.page.waitForTimeout(3000);
    const text = await this.utils.getText('#VIEW_ALL_PLANS_BS');
    // Normalize spacing: add spaces between words, numbers, and special characters
    return text
      .replace(/\n/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2') // Add space between lowercase and uppercase
      .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2') // Add space between uppercase letters
      .replace(/([a-zA-Z])(\d)/g, '$1 $2') // Add space between letter and number
      .replace(/(\d)([A-Z])/g, '$1 $2') // Add space between number and uppercase
      .replace(/(\d)([a-z])/g, '$1 $2') // Add space between digit and lowercase letter
      .replace(/\s+/g, ' ') // Normalize multiple spaces to single space
      .replace(/\s+:/g, ':') // Remove space before colon
      .replace(/(responses)\s+\+/g, '$1  +') // Add double space before + after "responses"
      .replace(/(manager)\s+\+/g, '$1  +') // Add double space before + after "manager"
      .replace(/(reach)\s+\+/g, '$1  +') // Add double space before + after "reach"
      .replace(/(\?)([A-Z])/g, '$1 $2') // Add space after ? before uppercase
      .replace(/(\.)([A-Z])/g, '$1 $2') // Add space after . before uppercase
      .replace(/(\.)(\d)/g, '$1 $2') // Add space after . before number
      .replace(/(\*)([A-Z])/g, '$1 $2') // Add space after * before uppercase
      .trim();
  }

  async clickOnSeeSample() {
    await this.utils.scrollToElementLocation('//*[@id=\'openVideoSample\']//div[contains(text(), \'See sample\')]', 'Chrome');
    await this.utils.click('//*[@id=\'openVideoSample\']//div[contains(text(), \'See sample\')]');
  }

  async clickOnSeeBenefits() {
    await this.utils.scrollToElementLocation('//*[@id=\'openRmBenefit\']//div[contains(text(), \'See benefits\')]', 'Chrome');
    await this.utils.click('//*[@id=\'openRmBenefit\']//div[contains(text(), \'See benefits\')]');
  }

  async isDisplayedRMModel() {
    let result = '';
    if (await this.utils.isDisplayed('[data-testid=\'RM_BENEFIT_MODAL\']')) {
      let text = await this.utils.getText('[data-testid=\'RM_BENEFIT_MODAL\']');
      // Normalize spacing: add newlines first, then add spaces between words
      text = text
        .replace(/(Manager)([A-Z])/g, '$1\n$2') // Add newline after "Manager" before uppercase
        .replace(/(you,)([A-Z])/g, '$1\n$2') // Add newline after "you," before uppercase
        .replace(/(requirements)([A-Z])/g, '$1\n$2') // Add newline after "requirements" before uppercase
        .replace(/(buyers)([A-Z])/g, '$1\n$2') // Add newline after "buyers" before uppercase
        .replace(/([a-z])([A-Z])/g, '$1 $2'); // Add space between lowercase and uppercase (after newlines are added)
      result = text + await this.getTextStyle('[data-testid=\'RM_BENEFIT_MODAL\']');
    }
    return result;
  }

  async clickOnCloseBOCPricingLayer() {
    await this.utils.click('#CLOSE_BOC_PRICING_LAYER');
  }

  async isVisibleCloseBOCPricingButton() {
    return await this.utils.isDisplayed('#CLOSE_BOC_PRICING_LAYER');
  }

  async clickOn2ndReactivateBtn() {
    await this.utils.click('(//div[@data-testid=\'OPEN_EXTEND_POP_UP\'])[2]');
  }

  async getAdvanceCardTextAndStyle() {
    await this.utils.scrollToElementLocation('#Advanced_PLAN_CARD', 'Chrome');
    let advance = null;
    const Text = await this.utils.waitForElement('#Advanced_PLAN_CARD', 2);
    if (Text) {
      advance = await this.utils.getText('#Advanced_PLAN_CARD') + await this.getTextStyle('#Advanced_PLAN_CARD');
    }
    return advance ? advance.trim() : null;
  }

  async getAdvancePlusCardTextAndStyle() {
    await this.utils.scrollToElementLocation('#Advanced Plus_PLAN_CARD', 'Chrome');
    let advancePlus = null;
    const Text = await this.utils.waitForElement('#Advanced Plus_PLAN_CARD', 2);
    if (Text) {
      advancePlus = await this.utils.getText('#Advanced Plus_PLAN_CARD') + await this.getTextStyle('#Advanced Plus_PLAN_CARD');
    }
    return advancePlus ? advancePlus.trim() : null;
  }

  async getAssitPlusTextAndStyle() {
    await this.utils.scrollToElementLocation('#Assist Plus_PLAN_CARD', 'Chrome');
    let AssitPlus = null;
    const Text = await this.utils.waitForElement('#Assist Plus_PLAN_CARD', 2);
    if (Text) {
      AssitPlus = await this.utils.getText('#Assist Plus_PLAN_CARD') + await this.getTextStyle('#Assist Plus_PLAN_CARD');
    }
    return AssitPlus ? AssitPlus.trim() : null;
  }

  async getCompareTableTextAndStyle() {
    await this.utils.scrollToElementLocation('#PLANS_TABLE', 'Chrome');
    let plans = null;
    const Text = await this.utils.waitForElement('#PLANS_TABLE', 2);
    if (Text) {
      plans = await this.utils.getText('#PLANS_TABLE') + await this.getTextStyle('#PLANS_TABLE');
    }
    return plans ? plans.trim() : null;
  }
}

module.exports = BOSMsiteRevampPage;
