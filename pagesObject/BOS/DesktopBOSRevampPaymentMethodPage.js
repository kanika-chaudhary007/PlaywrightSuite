// Page Object: DesktopBOSRevampPaymentMethodPage
// Converted from: src/main/java/com/bos/pageObjectRepository/DesktopBOSRevampPaymentMethodPage.java

const CommonUtils = require('../../utils/commonUtils');

class DesktopBOSRevampPaymentMethodPage {
  constructor(page) {
    this.page = page;
    this.utils = new CommonUtils(page);
  }

  async isPaymentMethodPage() {
    let isPage = false;
    const isPresent = await this.utils.waitForElement('(//div[@id = \'bos_desk_confirmAndPayHeader\']//div)[2]', 2);
    if (isPresent) {
      isPage = await this.utils.isDisplayed('(//div[@id = \'bos_desk_confirmAndPayHeader\']//div)[2]');
    }
    return isPage;
  }

  async getPaymentMethodPageHeader() {
    return await this.utils.getText('(//div[@id = \'bos_desk_confirmAndPayHeader\']//div)[2]');
  }

  async getPaymentMethodPageSubHeader() {
    return await this.utils.getText('(//div[@class = \'paymentOptions__paymentOptionWrap\']//div)[1]');
  }

  async getAllPaymentOption() {
    const data = [];
    const allOptionsLocator = this.page.locator('//div[@id= \'bos_desk_optionWrap\']//label');
    const count = await allOptionsLocator.count();
    for (let i = 0; i < count; i++) {
      const element = allOptionsLocator.nth(i);
      data.push(await this.utils.getText(element));
    }
    return data.toString().replace('[', '').replace(']', '').trim();
  }

  async selectPaymentOptions(paymentOption) {
    let isPaymentOption = false;
    const selectPaymentOptionLocator = this.page.locator('//div[@id= \'bos_desk_optionWrap\']//label');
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
    return await this.utils.getText('(//div[@id= \'bos_desk_confirmAndPay_paymentDetails\']//div)[1]');
  }

  async getSubTotal() {
    return await this.utils.getText('(//div[@id= \'bos_desk_confirmAndPay_paymentDetails\']//span)[2]');
  }

  async getGst() {
    return await this.utils.getText('#ENTER_GST_NO');
  }

  async getPlanPurchasedPrice() {
    return await this.utils.getText('(//div[@id= \'bos_desk_confirmAndPay_paymentDetails\']//span)[9]');
  }

  async getTotalPrice() {
    return await this.utils.getText('(//div[@id= \'bos_desk_confirmAndPay_paymentDetails\']//span)[6]');
  }

  async clickCard() {
    const cardsOptionLocator = this.page.locator('.boxedPaymentOptions>ul>section>li>span:nth-child(2)');
    const count = await cardsOptionLocator.count();
    for (let i = 0; i < count; i++) {
      const element = cardsOptionLocator.nth(i);
      const text = await element.textContent();
      if (text && text.includes('Credit/Debit')) {
        await this.utils.click(element);
        break;
      }
    }
  }

  async clickOnProceedToPayment() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('//button[@data-label= \'BOS_MAKE_PAYMENT_CTA\']', 2);
    if (isPresent) {
      isClicked = await this.utils.javaScriptClick('//button[@data-label= \'BOS_MAKE_PAYMENT_CTA\']');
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
    const isPresent = await this.utils.waitForElement('#submitBtn', 2);
    if (isPresent) {
      await this.utils.javaScriptClick('#submitBtn');
      await this.Thread2Sleep();
    }
    await this.utils.click('#proceed-button');
  }

  async checkPayuPage() {
    if (await this.utils.isDisplayed('#cardNumber')) {
      return 'payu page is appearing';
    } else {
      return 'payu page is not appearing';
    }
  }

  async validateServer() {
    console.log('validateServer is started');
    const url = await this.page.url();
    if (url.includes('sanity')) {
      return true;
    } else {
      return false;
    }
  }

  async isPayuPage() {
    return await this.utils.isDisplayed('#paymentAmount, .boxedPaymentOptions');
  }

  /* ########### razorpay methods ################## */

  async isRazorpay() {
    try {
      // Wait for Razorpay overlay to appear
      await this.page.waitForTimeout(3000);
      
      // Try to locate Razorpay using the contact overlay container
      const razorpayContainer = this.page.locator('[data-testid="contact-overlay-container"]');
      const isContainerVisible = await razorpayContainer.isVisible({ timeout: 10000 }).catch(() => false);
      
      if (isContainerVisible) {
        // Verify it's Razorpay by checking for contact number input
        const contactInput = razorpayContainer.locator('[data-testid="contactNumber"]');
        const isContactInputVisible = await contactInput.isVisible({ timeout: 5000 }).catch(() => false);
        
        if (isContactInputVisible) {
          return 'Razorpay page is appearing';
        }
      }
      
      // Fallback: Try iframe approach (for older Razorpay implementations)
      try {
        const frameLocator = this.page.frameLocator('.razorpay-checkout-frame');
        const razorpayPageLocator = frameLocator.locator('#contact-submit');
        const isFrameVisible = await razorpayPageLocator.isVisible({ timeout: 5000 }).catch(() => false);
        
        if (isFrameVisible) {
          return 'Razorpay page is appearing';
        }
      } catch (frameError) {
        // Iframe not found, continue
      }
      
      return 'Razorpay page is not appearing';
    } catch (e) {
      return 'catch block Razorpay page is not appearing due to ' + e.message;
    }
  }

  async exitRazorpay() {
    try {
      const razorpayCloseLocator = this.page.locator('button[data-testid=\'checkout-close\'], div[data-testid=\'contact-overlay-container\']>button>span');
      const count = await razorpayCloseLocator.count().catch(() => 0);
      for (let i = 0; i < count; i++) {
        const close = razorpayCloseLocator.nth(i);
        try {
          if (await close.isVisible() && await close.isEnabled()) {
            await close.click();
            break;
          }
        } catch (e) {
          // log or ignore
        }
      }
    } catch (e) {
      // Razorpay might not be open - continue
    }
    // Wait for confirmation dialog and click if it appears
    const confirmBtn = this.page.locator('button[data-testid=\'confirm-positive\']');
    const isVisible = await confirmBtn.isVisible({ timeout: 5000 }).catch(() => false);
    if (isVisible) {
      await confirmBtn.click({ timeout: 10000 }).catch(() => {});
    }
  }

  async razorpayPayment(upiID) {
    await this.utils.click('.methods-block.svelte-1rkr885>div>button>div>div:nth-of-type(1)');
    await this.utils.click('#new-vpa-field-upi');
    const upiFieldLocator = this.page.locator('#vpa-upi');
    await upiFieldLocator.fill(upiID);
    await this.utils.click('#redesign-v15-cta');
    await this.page.waitForTimeout(4000);
    let url = await this.page.url();
    url = url.replace('https', 'http');
    url = url.replace('sanity8', 'sanity15');
    await this.page.goto(url);
  }

  /* ###################### Subscription Thankyou Page After Successful payment ####################### */

  async isThankyouPage() {
    let isPage = false;
    const isPresent = await this.utils.waitForElement('//div[@class=\'transSuccess__headerWrap\']/span', 10);
    if (isPresent) {
      isPage = await this.utils.isDisplayed('//div[@class=\'transSuccess__headerWrap\']/span');
    }
    return isPage;
  }

  async getGreenTick() {
    const GT = await this.utils.isDisplayed('//i[@class="iconS_Common_24 icon_greenTickBg"]');
    return GT.toString();
  }

  async getOrderIDusingURL() {
    const pageurl = await this.page.url();
    return pageurl.substring(65, 78);
  }

  async getthankyouPageHeader() {
    return await this.utils.getText('//div[@class=\'transSuccess__headerWrap\']/span');
  }

  async getDefaultText() {
    return await this.utils.getText('//div[@class=\'undefined body_large spacer20\']');
  }

  async getPaymentmethodname() {
    return await this.utils.getText('//div[@class="section_header_semiBold"]');
  }

  async getPaymentAddress() {
    let str = await this.utils.getText('(//div[@class="body_med"])[2]');
    const str1 = str.replace(/[\r\n]+/g, ' ');
    console.log(str1);
    return str1;
  }

  async getPacksNameInTuple() {
    return (await this.utils.getText('.transSuccess__planInfoWrap')).replace('\n', ',');
  }

  async getPacksValidity() {
    return await this.utils.getText('//span[@class=\'caption_strong_medium_semi bold\']');
  }

  async getPacksNameInThankyouLayer() {
    return await this.utils.getText('.transSuccess__planInfoWrap');
  }

  async payuPayment(dataMap, test) {
    console.log('payuPayment is started');
    const orderId = (await this.getOrderID()).split(':');
    await this.clickCard();
    await this.fillCardNo('5123 4567 8901 2346');
    await this.fillExpiry('0524');
    await this.fillCvv('123');
    await this.fillName('Infoedge India Ltd');
    await this.clickOnProceedButton();
    await this.clickContinuWithoutSaving();
    await this.fillOTP('123456');
    await this.clickOnPayButton();
    console.log('payuPayment is Ended');
    return orderId[1];
  }

  async getOrderID() {
    return await this.utils.getText('//div[@class=\'invoice-detail \']/p');
  }

  async checkPayupage() {
    return await this.utils.isDisplayed('.boxedPaymentOptions>ul>section>li>span:nth-child(2)');
  }

  async validatePayuPage() {
    await this.page.waitForTimeout(5000);
    const payuPage = await this.utils.isDisplayed('#paymentAmount, .boxedPaymentOptions');
    if (payuPage) {
      return 'Payu page is appearing';
    } else {
      return 'Payu page is NOT appearing';
    }
  }

  async payuBack() {
    await this.utils.click('.back>img, .back>small');
    await this.utils.click('.cancel-modal-btns>button:nth-child(1)');
  }

  async validateErrorMsg() {
    return (await this.utils.getText('.d_managePayment__mainContainer')).replace('\n', ' ');
  }

  async getPurchaseDateText() {
    return await this.utils.getText('//div[@class="offlineTransaction__orderDets"]/div[2]/span[1]');
  }

  async getApplicablePropertyDetails() {
    return await this.utils.getText('#');
  }

  async getOrderDetailsText() {
    return await this.utils.getText('//span[@class=\'section_header_semiBold\']');
  }

  async checkPostPropWidget() {
    if (await this.utils.isDisplayed('//div[@class=\'postPropertyCard__wrapper\']')) {
      return 'Post property widget is appearing';
    } else {
      return 'Post property widget is NOT appearing';
    }
  }

  async checkGetSupportWidget() {
    if (await this.utils.isDisplayed('#bos_desk_supportBox')) {
      return 'Get Support widget is appearing';
    } else {
      return 'Get Support widget is NOT appearing';
    }
  }

  async getPostPropButton() {
    return await this.utils.getText('(//button[@data-label=\'BOS_POST_PROPERY_CARD_CTA\']/span)[1]');
  }

  async getHomepageButtons() {
    return await this.utils.getText('//button[@data-label=\'BOS_GOTO_HOMEPAGE_CTA\']/span');
  }

  async clickonViewOrderdetailsArroebutton() {
    let isClicked = false;
    try {
      await this.scrolldownto450();
      await this.utils.moveToElement('//*[@id="bos_desk_offlineTrans"]/div/div[4]/div[4]/div/i');
      const isPresent = await this.utils.waitForElement('//*[@id="bos_desk_offlineTrans"]/div/div[4]/div[4]/div/i', 2);
      if (isPresent) {
        isClicked = await this.utils.mouseOverClick('//*[@id="bos_desk_offlineTrans"]/div/div[4]/div[4]/div/i');
      }
    } catch (exception) {
      console.error(exception);
    }
    return isClicked;
  }

  async scrolldownto450() {
    await this.page.evaluate(() => window.scrollBy(0, 450));
  }

  async clickOnViewYourPlansButton() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('//button[@data-label= \'BOS_MAKE_PAYMENT_CTA\']', 2);
    if (isPresent) {
      isClicked = await this.utils.javaScriptClick('//button[@data-label= \'BOS_MAKE_PAYMENT_CTA\']');
    }
    return isClicked;
  }

  async clickOnGoHomePageButtons() {
    let isClicked = false;
    const isPresent = await this.utils.waitForElement('//div[@class="offlineTransaction__fullWidBtn"]/button/span', 2);
    if (isPresent) {
      isClicked = await this.utils.javaScriptClick('//div[@class="offlineTransaction__fullWidBtn"]/button/span');
    }
    return isClicked;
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
    await this.page.waitForTimeout(5000);
  }
}

module.exports = DesktopBOSRevampPaymentMethodPage;
