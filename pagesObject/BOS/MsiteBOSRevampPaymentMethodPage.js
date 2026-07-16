// Page Object: MsiteBOSRevampPaymentMethodPage
// Converted from: src/main/java/com/bos/pageObjectRepository/MsiteBOSRevampPaymentMethodPage.java

const CommonUtils = require('../../utils/commonUtils');

class MsiteBOSRevampPaymentMethodPage {
  constructor(page) {
    this.page = page;
    this.utils = new CommonUtils(page);
  }

  async isPaymentMethodPage() {
    let isPage = false;
    const isPresent = await this.utils.waitForElement('#', 2);
    if (isPresent) {
      isPage = await this.utils.isDisplayed('#');
    }
    return isPage;
  }

  async getPaymentMethodPageHeader() {
    return await this.utils.getText('#');
  }

  async getPaymentMethodPageSubHeader() {
    return await this.utils.getText('#');
  }

  async getAllPaymentOption() {
    const data = [];
    const allOptionsLocator = this.page.locator('#');
    const count = await allOptionsLocator.count();
    for (let i = 0; i < count; i++) {
      const element = allOptionsLocator.nth(i);
      data.push(await this.utils.getText(element));
    }
    return data.toString().replace('[', '').replace(']', '').trim();
  }

  async selectPaymentOptions(paymentOption) {
    let isPaymentOption = false;
    const selectPaymentOptionLocator = this.page.locator('#');
    const count = await selectPaymentOptionLocator.count();
    for (let i = 0; i < count; i++) {
      const ptions = selectPaymentOptionLocator.nth(i);
      await this.utils.waitForElement(ptions, 4);
      const option = await this.utils.getText(ptions);
      if (option.includes(paymentOption)) {
        isPaymentOption = await this.utils.click(ptions);
        break;
      }
    }
    return isPaymentOption;
  }

  async getOrderSummury() {
    return await this.utils.getText('#');
  }

  async getSubTotal() {
    return await this.utils.getText('#');
  }

  async getGst() {
    return await this.utils.getText('#');
  }

  async getPlanPurchasedPrice() {
    return await this.utils.getText('#');
  }

  async getTotalPrice() {
    return await this.utils.getText('#');
  }

  async clickOnProceedToPayment() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('#', 2);
    if (isPresent) {
      isClicked = await this.utils.javaScriptClick('#');
    }
    return isClicked;
  }

  /* ###################### Payment By Payu ####################### */

  async fillCardNo(card) {
    const isPresent = await this.utils.waitForElement('#cardNumber', 2);
    if (isPresent) {
      await this.utils.moveToElement('#cardNumber');
      await this.utils.typeText('#cardNumber', card);
    }
  }

  async getOrderID() {
    return await this.utils.getText('//div[@class=\'invoice-detail \']/p');
  }

  async clickCard() {
    const isPresent = await this.utils.waitForElement('//small[contains(text(),\'Pay using any credit or debit card\')]', 10);
    if (isPresent) {
      await this.utils.click('//small[contains(text(),\'Pay using any credit or debit card\')]');
    }
  }

  async fillExpiry(expiryCard) {
    const isPresent = await this.utils.waitForElement('#cardExpiry', 2);
    if (isPresent) {
      await this.utils.moveToElement('#cardExpiry');
      await this.utils.typeText('#cardExpiry', expiryCard);
    }
  }

  async fillCvv(cvvCard) {
    const isPresent = await this.utils.waitForElement('#cardCvv', 2);
    if (isPresent) {
      await this.utils.moveToElement('#cardCvv');
      await this.utils.typeText('#cardCvv', cvvCard);
    }
  }

  async fillName(nameCard) {
    const isPresent = await this.utils.waitForElement('#cardOwnerName', 2);
    if (isPresent) {
      await this.utils.moveToElement('#cardOwnerName');
      await this.utils.typeText('#cardOwnerName', nameCard);
    }
  }

  async fillOTP(OTPCard) {
    await this.Thread1Sleep();
    const isPresent = await this.utils.waitForElement('#password', 2);
    if (isPresent) {
      await this.utils.moveToElement('#password');
      await this.utils.typeText('#password', OTPCard);
    }
  }

  async clickOnProceedButton() {
    let isClicked = false;
    await this.Thread2Sleep();
    const isPresent = await this.utils.waitForElement('//button[@type=\'submit\']', 2);
    if (isPresent) {
      isClicked = await this.utils.javaScriptClick('//button[@type=\'submit\']');
      await this.Thread5Sleep();
    }
    return isClicked;
  }

  async clickContinuWithoutSaving() {
    await this.utils.click('(//button[@class=\'common-btn txt-btn\'])[3]');
  }

  async clickOnPayButton() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('#submitBtn', 2);
    if (isPresent) {
      isClicked = await this.utils.javaScriptClick('#submitBtn');
      await this.Thread2Sleep();
    }
    return isClicked;
  }

  /* ###################### Subscription Thankyou Page After Successful payment ####################### */

  async isThankyouPage() {
    let isPage = false;
    const isPresent = await this.utils.waitForElement('//div[contains(text(),\'Plan Purchased!\')]', 2);
    if (isPresent) {
      isPage = await this.utils.isDisplayed('//div[contains(text(),\'Plan Purchased!\')]');
    }
    return isPage;
  }

  async getthankyouPageHeader() {
    return await this.utils.getText('//div[contains(text(),\'Plan Purchased!\')]');
  }

  async getDefaultText() {
    return await this.utils.getText('#');
  }

  async getPacksCount() {
    let count = 1;
    const totalPurchasedPackTupleCountLocator = this.page.locator('#');
    const packsCount = await totalPurchasedPackTupleCountLocator.count();
    for (let i = 0; i < packsCount; i++) {
      const id = totalPurchasedPackTupleCountLocator.nth(i);
      console.log(id);
      count = count + 1;
    }
    return count;
  }

  async getPacksNameInTuple() {
    return (await this.utils.getText('#SUCCESS_SCREEN_TRANS_PRODNAME')).replace(/\n/g, '');
  }

  async getPacksValidity() {
    return (await this.utils.getText('#SUCCESS_SCREEN_TRANS_VALIDITY')).replace(/\n/g, '');
  }

  async getApplicablePropertyDetails() {
    return await this.utils.getText('#');
  }

  async getOrderDetailsText() {
    return (await this.utils.getText('#SUCCESS_SCREEN_BOS_AMOUNT')).replace(/\n/g, ',');
  }

  async clickOnViewYourPlansButton() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('#', 2);
    if (isPresent) {
      isClicked = await this.utils.javaScriptClick('#');
    }
    return isClicked;
  }

  async clickOnGoHomePageButtons() {
    let isClicked = '';
    const isPresent = await this.utils.waitForElement('#PROCEED_TO_PURCHASE_GO_TO_HP', 2);
    if (isPresent) {
      isClicked = await this.utils.getText('#PROCEED_TO_PURCHASE_GO_TO_HP');
    }
    return isClicked;
  }

  async checkPayuPage() {
    if (await this.utils.isDisplayed('#ccdcCardsForm, .all-payment-options-wrapper')) {
      return 'payu page is appearing';
    } else {
      return 'payu page is not appearing';
    }
  }

  async checkRazorpay() {
    const frames = await this.page.locator('iframe').count();
    console.log(frames);
    await this.page.waitForTimeout(7000);
    const frame = this.page.frameLocator('iframe').first();
    const formId = await frame.locator('form').getAttribute('id');
    console.log(formId);
    if (await this.utils.isDisplayed('#mobile-nav')) {
      return 'Razorpay page is appearing';
    } else {
      return 'Razorpay page is not appearing';
    }
  }

  async clickPayuBack() {
    await this.page.locator('.back').click();
    await this.page.locator('.cancel-modal-btns>.common-btn.txt-btn').click();
  }

  /* ###################### CallBack Widget ####################### */

  async getCallBackWidgetHeader() {
    return await this.utils.getText('#');
  }

  async getCallBackWidgetSubHeader() {
    return await this.utils.getText('#');
  }

  async getMailSupportButtonText() {
    return await this.utils.getText('#');
  }

  /*############# Wait #######################*/

  async Thread1Sleep() {
    await this.page.waitForTimeout(1000);
  }

  async Thread2Sleep() {
    await this.page.waitForTimeout(2000);
  }

  async Thread5Sleep() {
    await this.page.waitForTimeout(2000);
  }
}

module.exports = MsiteBOSRevampPaymentMethodPage;
