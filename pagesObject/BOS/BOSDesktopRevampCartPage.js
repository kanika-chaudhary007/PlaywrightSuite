// Page Object: BOSDesktopRevampCartPage
// Converted from: src/main/java/com/bos/pageObjectRepository/BOSDesktopRevampCartPage.java

const CommonUtils = require('../../utils/commonUtils');

class BOSDesktopRevampCartPage {
  constructor(page) {
    this.page = page;
    this.utils = new CommonUtils(page);
  }

  // Locators
  get cartpageHeader() {
    return this.page.locator('#cartContainerHeader>div');
  }

  get completeCart() {
    return this.page.locator('#propertyTupleCartContainer');
  }

  get cartPage() {
    return this.page.locator('#FilledCartContainer');
  }

  get planSectionHeader() {
    return this.page.locator('#CART_PRODUCTS>#CartProductsHeading');
  }

  get gstLinkinCart() {
    return this.page.locator('#tile2LeftText>span');
  }

  get gstCard() {
    return this.page.locator('div[data-label=\'GST_LAYER\']');
  }

  get selectedPlan() {
    return this.page.locator('.d_cart_plansCarousel__carouselCard.d_cart_plansCarousel__carouselCardSelected.pageComponent');
  }

  get plansCards() {
    return this.page.locator('//div[@id=\'CART_PRODUCTS\']//div[@compattr=\'recomm_CART_PRODUCTSFilm\']/div/div');
  }

  get monthsOnCart() {
    return this.page.locator('.d_cart_plansCarousel__nextContainer>div');
  }

  get cartPlanRightArrow() {
    return this.page.locator('//i[@class=\'iconS_bosD_24 icon_newLeftArrow carouselbos__rightArrow \']');
  }

  get stillConfused() {
    return this.page.locator('.d_cart_plansCarousel__newText');
  }

  get cartPlanBackArrow() {
    return this.page.locator('//div[@class=\'carouselbos__whiteBg carouselbos__arrowContainerBox carouselbos__left d_cart_plansCarousel__customIconStyle\']');
  }

  get paymentSummaryHead() {
    return this.page.locator('.d_cart_paymentSummary__heading');
  }

  get oldPackName() {
    return this.page.locator('#paymentSummaryTile1');
  }

  get buyBtnLaunchLayer() {
    return this.page.locator('//button[@data-label=\'BUY_BOC_PACK_FROM_PRICING_LAYER\']');
  }

  get oldTotal() {
    return this.page.locator('#paymentSummaryTile3');
  }

  get cartMsgWithProp() {
    return this.page.locator('#propertyTextPropertyPosted');
  }

  get cartMsgboss() {
    return this.page.locator('#propertyTextBOC');
  }

  get cartMsgWithoutProp() {
    return this.page.locator('#defaultTextBOS');
  }

  get infoIconOnCartWithProp() {
    return this.page.locator('.iconS_bosD_16.icon_infoIconYellow.d_cart_propertyTuple__infoIconProperty ');
  }

  get infoIconOnCartWithoutProp() {
    return this.page.locator('.iconS_bosD_16.icon_infoIconYellow.d_cart_propertyTuple__infoIcon ');
  }

  get assistBtn() {
    return this.page.locator('.d_cart_plansCarousel__newText.d_cart_plansCarousel__underLineStyle');
  }

  get proceedBtn() {
    return this.page.locator('//*[contains(text(),\'Proceed To Purchase\')]');
  }

  get cardsinCart() {
    return this.page.locator('//div[@compattr=\'recomm_CART_PRODUCTSWrap\']');
  }

  get cartCross() {
    return this.page.locator('#cartContainerCross');
  }

  get cartTestimonials() {
    return this.page.locator('#testimonialsContainer');
  }

  get cartTestimonialHeading() {
    return this.page.locator('#testimonialsHeading');
  }

  get cartTestimonialContent() {
    return this.page.locator('//div[@id=\'testimonialsContainer\']//div[@class=\'d_cart_testimonials__cardConatainer\']/div');
  }

  get gst() {
    return this.page.locator('#paymentSummaryTile2');
  }

  // New Desktop cart Elements
  get newTotalPrice() {
    return this.page.locator('#PAYMENT_FOOTER>div:nth-child(2)>div>div');
  }

  get paymentSummarytext() {
    return this.page.locator('#SHOW_PAYMENT_SUMMARY:nth-child(2)>div');
  }

  get closePaymentSummary() {
    return this.page.locator('.summary__crossIcon_owner>i');
  }

  get paymentDetailData() {
    return this.page.locator('#PAYMENT_DETAILS');
  }

  get totalStyle() {
    return this.page.locator('#paymentSummaryTile3>span:nth-of-type(2)');
  }

  get totalText() {
    return this.page.locator('#PAYMENT_FOOTER>div:nth-child(2)>div:nth-child(1)>div:nth-child(2)');
  }

  get packNameStyle() {
    return this.page.locator('#paymentSummaryTile1>span:nth-of-type(1)');
  }

  get gstStyle() {
    return this.page.locator('#paymentSummaryTile2>span:nth-of-type(1)');
  }

  get paymentSummaryDuration() {
    return this.page.locator('#SHOW_PAYMENT_SUMMARY:nth-child(1)>div:nth-child(1) , #PAYMENT_SUMMARY>div>div:nth-child(1)>div:nth-child(1)');
  }

  get paymentSummaryPrice() {
    return this.page.locator('#SHOW_PAYMENT_SUMMARY:nth-child(1)>div:nth-child(2)>div>div:nth-child(1)');
  }

  // Methods
  async getCartPageHeader() {
    const text = await this.utils.getText('#cartContainerHeader>div');
    const style = await this.getTextStyle('#cartContainerHeader>div');
    return text + style;
  }

  async getCartData() {
    return await this.utils.getText('#propertyTupleCartContainer');
  }

  async isCartPage() {
    return await this.utils.isDisplayed('#FilledCartContainer');
  }

  async selectMonthonCart(month) {
    const months = await this.monthsOnCart.all();
    for (const element of months) {
      const text = await element.textContent();
      if (text && text.includes(month)) {
        await element.click();
        break;
      }

      const rightArrow = await this.page.locator('//i[@class=\'iconS_bosD_24 icon_newLeftArrow carouselbos__rightArrow \']').count();
      if (rightArrow > 0) {
        await this.utils.click('//i[@class=\'iconS_bosD_24 icon_newLeftArrow carouselbos__rightArrow \']');
      }
    }

    const backArrows = await this.page.locator('//div[@class=\'carouselbos__whiteBg carouselbos__arrowContainerBox carouselbos__left d_cart_plansCarousel__customIconStyle\']').all();
    for (let i = 0; i < backArrows.length; i++) {
      await this.utils.click('//div[@class=\'carouselbos__whiteBg carouselbos__arrowContainerBox carouselbos__left d_cart_plansCarousel__customIconStyle\']');
    }
  }

  async getPlanSectionHeader() {
    const text = await this.utils.getText('#CART_PRODUCTS>#CartProductsHeading');
    const style = await this.getTextStyle('#CART_PRODUCTS>#CartProductsHeading');
    return text + style;
  }

  async clickGST() {
    await this.utils.click('#tile2LeftText>span');
  }

  async isGST() {
    return await this.utils.isDisplayed('div[data-label=\'GST_LAYER\']');
  }

  async getGSTData() {
    const text = await this.utils.getText('div[data-label=\'GST_LAYER\']');
    return text.replace(/\n/g, '');
  }

  async getSelectedPlanContent() {
    do {
      const isDisplayed = await this.utils.isDisplayed('.d_cart_plansCarousel__carouselCard.d_cart_plansCarousel__carouselCardSelected.pageComponent');
      if (isDisplayed) {
        break;
      } else {
        await this.utils.click('//i[@class=\'iconS_bosD_24 icon_newLeftArrow carouselbos__rightArrow \']');
      }
    } while (await this.utils.isDisplayed('.d_cart_plansCarousel__carouselCard.d_cart_plansCarousel__carouselCardSelected.pageComponent'));

    await this.page.waitForTimeout(3000);
    const text = await this.utils.getText('.d_cart_plansCarousel__carouselCard.d_cart_plansCarousel__carouselCardSelected.pageComponent');
    return text
      .replace(/\n/g, ' ')
      .replace(/([a-zA-Z])(₹)/g, '$1 $2')
      .replace(/(GST)(₹)/g, '$1 $2')
      .replace(/(%)([0-9A-Z])/g, '$1 $2') // Add space after % when followed by numbers/text
      .replace(/\s+/g, ' ')
      .trim();
  }

  async getPlansContent() {
    const data = [];
    const plans = await this.plansCards.all();
    for (const element of plans) {
      await this.page.waitForTimeout(3000);
      const text = await element.textContent();
      data.push(text || '');

      const rightArrow = await this.page.locator('//i[@class=\'iconS_bosD_24 icon_newLeftArrow carouselbos__rightArrow \']').count();
      if (rightArrow > 0) {
        await this.utils.click('//i[@class=\'iconS_bosD_24 icon_newLeftArrow carouselbos__rightArrow \']');
      }
    }
    let result = data.toString().replace(/\n/g, ' ').replace('[', '').replace(']', '');
    // Add spaces before ₹ when it follows text/numbers
    result = result.replace(/([a-zA-Z0-9])(₹)/g, '$1 $2');
    // Add space after % when followed by numbers/text
    result = result.replace(/(%)([0-9A-Z])/g, '$1 $2');
    // Add space after comma when followed by text (but not already spaced)
    result = result.replace(/(,)([A-Z])/g, '$1 $2');
    // Normalize multiple spaces to single space
    result = result.replace(/\s+/g, ' ').trim();
    return result;
  }

  async getStillConfused() {
    return await this.utils.getText('.d_cart_plansCarousel__newText');
  }

  async getPaymentSummaryHead() {
    const text = await this.utils.getText('.d_cart_paymentSummary__heading');
    const style = await this.getTextStyle('.d_cart_paymentSummary__heading');
    return text + style;
  }

  async getPackName() {
    const text = await this.utils.getText('#paymentSummaryTile1');
    const style = await this.getTextStyle('#paymentSummaryTile1>span:nth-of-type(1)');
    let result = text.replace(/\n/g, ', ');
    // Add space before ₹ when it follows text/numbers
    result = result.replace(/([a-zA-Z0-9])(₹)/g, '$1, $2');
    // Normalize multiple spaces to single space
    result = result.replace(/\s+/g, ' ').trim();
    return result + style;
  }

  async getGST() {
    const text = await this.utils.getText('#paymentSummaryTile2');
    const style = await this.getTextStyle('#paymentSummaryTile2>span:nth-of-type(1)');
    let result = text.replace(/\n/g, ', ');
    // Add space before ₹ when it follows text/numbers
    result = result.replace(/([a-zA-Z0-9)])(₹)/g, '$1, $2');
    // Normalize multiple spaces to single space
    result = result.replace(/\s+/g, ' ').trim();
    return result + style;
  }

  async getTotalAmount() {
    const text = await this.utils.getText('#paymentSummaryTile3');
    const style = await this.getTextStyle('#paymentSummaryTile3>span:nth-of-type(2)');
    let result = text.replace(/\n/g, ', ');
    // Add space before ₹ when it follows text/numbers
    result = result.replace(/([a-zA-Z0-9])(₹)/g, '$1, $2');
    // Normalize multiple spaces to single space
    result = result.replace(/\s+/g, ' ').trim();
    return result + style;
  }

  async getCartInfoIcon(propCount) {
    let infoICon = '';
    if (propCount && (propCount.toLowerCase() === 'zero' || propCount.toLowerCase() === 'boss')) {
      const isPresent = await this.utils.waitForElement('.iconS_bosD_16.icon_infoIconYellow.d_cart_propertyTuple__infoIcon ', 2);
      if (isPresent) {
        const isDisplayed = await this.utils.isDisplayed('.iconS_bosD_16.icon_infoIconYellow.d_cart_propertyTuple__infoIcon ');
        infoICon = isDisplayed.toString();
        infoICon = infoICon + await this.getImgDimension('.iconS_bosD_16.icon_infoIconYellow.d_cart_propertyTuple__infoIcon ');
      }
    } else if (propCount && (propCount.toLowerCase() === 'one' || propCount.toLowerCase() === 'two' || propCount.toLowerCase() === 'ecomm')) {
      const isPresent = await this.utils.waitForElement('.iconS_bosD_16.icon_infoIconYellow.d_cart_propertyTuple__infoIconProperty ', 2);
      if (isPresent) {
        const isDisplayed = await this.utils.isDisplayed('.iconS_bosD_16.icon_infoIconYellow.d_cart_propertyTuple__infoIconProperty ');
        infoICon = isDisplayed.toString();
        infoICon = infoICon + await this.getImgDimension('.iconS_bosD_16.icon_infoIconYellow.d_cart_propertyTuple__infoIconProperty ');
      }
    }
    return infoICon;
  }

  async getCartMsg(propCount) {
    let text = 'null';
    if (propCount && propCount.toLowerCase() === 'zero') {
      const msgText = await this.utils.getText('#defaultTextBOS');
      const style = await this.getTextStyle('#defaultTextBOS');
      let result = msgText.replace(/\n/g, ' ');
      // Add space between numbers and uppercase letters
      result = result.replace(/(\d)([A-Z])/g, '$1 $2');
      // Normalize multiple spaces to single space
      result = result.replace(/\s+/g, ' ').trim();
      text = result + style;
    } else if (propCount && propCount.toLowerCase() === 'boss') {
      const msgText = await this.utils.getText('#propertyTextBOC');
      const style = await this.getTextStyle('#propertyTextBOC');
      let result = msgText.replace(/\n/g, ' ');
      // Add space between numbers and uppercase letters
      result = result.replace(/(\d)([A-Z])/g, '$1 $2');
      // Normalize multiple spaces to single space
      result = result.replace(/\s+/g, ' ').trim();
      text = result + style;
    } else if (propCount && (propCount.toLowerCase() === 'one' || propCount.toLowerCase() === 'two' || propCount.toLowerCase() === 'ecomm')) {
      const msgText = await this.utils.getText('#propertyTextPropertyPosted');
      const style = await this.getTextStyle('#propertyTextPropertyPosted');
      let result = msgText.replace(/\n/g, ' ');
      // Add space between numbers and uppercase letters
      result = result.replace(/(\d)([A-Z])/g, '$1 $2');
      // Normalize multiple spaces to single space
      result = result.replace(/\s+/g, ' ').trim();
      text = result + style;
    }
    return text;
  }

  async getAssistBtn() {
    const text = await this.utils.getText('.d_cart_plansCarousel__newText.d_cart_plansCarousel__underLineStyle');
    const style = await this.getTextStyle('.d_cart_plansCarousel__newText.d_cart_plansCarousel__underLineStyle');
    return text.replace(/\n/g, ', ') + style;
  }

  async checkAssistBtn() {
    return await this.utils.isDisplayed('span.d_cart_plansCarousel__newText.d_cart_plansCarousel__underLineStyle:has-text("Get assistance")');
  }

  async clickAssistBtn() {
    await this.utils.click('span.d_cart_plansCarousel__newText.d_cart_plansCarousel__underLineStyle:has-text("Get assistance")');
  }

  async proceedBtn() {
    const text = await this.utils.getText('//*[contains(text(),\'Proceed To Purchase\')]');
    const style = await this.getTextStyle('//*[contains(text(),\'Proceed To Purchase\')]');
    return text + style;
  }

  async checkCards() {
    await this.page.waitForTimeout(5000);
    return await this.utils.isDisplayed('//div[@compattr=\'recomm_CART_PRODUCTSWrap\']');
  }

  async clickCartCross() {
    await this.utils.click('#cartContainerCross');
  }

  async clickProceedBtn(test) {
    await this.page.waitForTimeout(2000);
    const proceedButton = this.page.getByText('Proceed To Purchase', { exact: true });
    const isVisible = await proceedButton.isVisible({ timeout: 5000 }).catch(() => false);
    if (isVisible) {
      // Close "Get Assistance" banner if it's visible (it blocks the proceed button)
      // Use the specific close button locator: <i id="AssistLayerClose" class="iconS_Common_20 icon_close">
      const closeButton = this.page.locator('#AssistLayerClose');
      try {
        const isCloseButtonVisible = await closeButton.isVisible({ timeout: 2000 }).catch(() => false);
        if (isCloseButtonVisible) {
          await closeButton.click({ timeout: 2000 });
          await this.page.waitForTimeout(1000);
        }
      } catch (e) {
        // Close button might not exist or already closed, continue
      }
      
      // Wait for overlay to disappear before clicking (overlay intercepts pointer events)
      const overlay = this.page.locator('#overlay.component__overlayModel.component__blackOverlay');
      try {
        // Check if overlay exists and is visible
        const overlayVisible = await overlay.isVisible({ timeout: 2000 }).catch(() => false);
        if (overlayVisible) {
          // Wait for overlay to be hidden - check periodically instead of using waitFor
          const maxWaitTime = 15000;
          const checkInterval = 500;
          const startTime = Date.now();
          while (Date.now() - startTime < maxWaitTime) {
            const stillVisible = await overlay.isVisible({ timeout: 500 }).catch(() => false);
            if (!stillVisible) {
              break; // Overlay is hidden, exit loop
            }
            await this.page.waitForTimeout(checkInterval);
          }
        }
      } catch (e) {
        // Overlay might not exist or already hidden, continue
      }
      
      // Additional wait to ensure overlay/banner is gone
      await this.page.waitForTimeout(1000);
      
      // Click the button using common utils
      await this.utils.click(proceedButton);
    } else {
      if (test) {
        test.fail('proceed button is not appearing on cart page');
      }
    }
  }

  async isTestimonial() {
    const isDisplayed = await this.utils.isDisplayed('#testimonialsContainer');
    if (isDisplayed) {
      return 'Testimonials are appearing on cart page';
    } else {
      return 'Testimonials are not appearing on cart page';
    }
  }

  async getTestimonialHead() {
    await this.utils.moveToElement('#testimonialsContainer');
    return await this.utils.getText('#testimonialsHeading');
  }

  async getTestimonialContent() {
    const data = [];
    await this.utils.moveToElement('#testimonialsContainer');
    const testimonials = await this.cartTestimonialContent.all();
    for (const element of testimonials) {
      await this.page.waitForTimeout(3000);
      const text = await element.textContent();
      data.push((text || '').replace(/\n/g, ' '));
    }
    return data.toString().replace('[', '').replace(']', '').trim();
  }

  async clickBuyBtnonLaunchLayer() {
    await this.utils.click('//button[@data-label=\'BUY_BOC_PACK_FROM_PRICING_LAYER\']');
    await this.page.waitForTimeout(4000);
    return await this.utils.getText('#cartContainerHeader>div');
  }

  // New desktop cart methods
  async getTotalText() {
    const text = await this.utils.getText('#PAYMENT_FOOTER>div:nth-child(2)>div:nth-child(1)>div:nth-child(2)');
    const style = await this.getTextStyle('#PAYMENT_FOOTER>div:nth-child(2)>div:nth-child(1)>div:nth-child(2)');
    return text.replace(/\n/g, ', ') + style;
  }

  async getNewTotalAmount() {
    return await this.utils.getText('#PAYMENT_FOOTER>div:nth-child(2)>div>div');
  }

  async clickPaymentSummaryText() {
    await this.utils.click('#SHOW_PAYMENT_SUMMARY:nth-child(2)>div');
  }

  async closePaymentSummary() {
    await this.utils.click('.summary__crossIcon_owner>i');
  }

  async getPaymentDetailsData() {
    const text = await this.utils.getText('#PAYMENT_DETAILS');
    return text
      .replace(/\n/g, ', ')
      .replace(/([a-z])([A-Z])/g, '$1, $2')
      .replace(/([A-Z])([A-Z][a-z])/g, '$1, $2')
      .replace(/([a-zA-Z])(₹)/g, '$1, $2')
      .replace(/(₹[\d,]+)([A-Z])/g, '$1, $2')
      .replace(/(GST)(\s)/g, '$1, $2')
      .replace(/(\))(₹)/g, '$1, $2')
      .replace(/(GSTIN)(\s)/g, '$1 , ');
  }

  async getPaymentSummaryDuration() {
    const text = await this.utils.getText('#SHOW_PAYMENT_SUMMARY:nth-child(1)>div:nth-child(1) , #PAYMENT_SUMMARY>div>div:nth-child(1)>div:nth-child(1)');
    const style = await this.getTextStyle('#SHOW_PAYMENT_SUMMARY:nth-child(1)>div:nth-child(1) , #PAYMENT_SUMMARY>div>div:nth-child(1)>div:nth-child(1)');
    return text + style;
  }

  async getPaymentSummaryPrice() {
    const text = await this.utils.getText('#SHOW_PAYMENT_SUMMARY:nth-child(1)>div:nth-child(2)>div>div:nth-child(1)');
    const style = await this.getTextStyle('#SHOW_PAYMENT_SUMMARY:nth-child(1)>div:nth-child(2)>div>div:nth-child(1)');
    return text.replace(/\n/g, ',') + style;
  }

  async getImgDimension(selector) {
    const element = this.page.locator(selector).first();
    const box = await element.boundingBox();
    if (box) {
      return `::Height-${Math.round(box.height)},Width-${Math.round(box.width)}`;
    }
    return '::Height-0,Width-0';
  }

  async getTextStyle(selector) {
    const element = this.page.locator(selector).first();
    const fontFamily = await element.evaluate(el => {
      const style = window.getComputedStyle(el);
      const fontFamily = style.fontFamily;
      const styleArr = fontFamily.split(',');
      return styleArr[0].trim();
    });
    const fontSize = await element.evaluate(el => window.getComputedStyle(el).fontSize);
    const fontWeight = await element.evaluate(el => window.getComputedStyle(el).fontWeight);
    const color = await element.evaluate(el => {
      const rgb = window.getComputedStyle(el).color;
      const match = rgb.match(/\d+/g);
      if (match && match.length === 3) {
        const r = parseInt(match[0]).toString(16).padStart(2, '0');
        const g = parseInt(match[1]).toString(16).padStart(2, '0');
        const b = parseInt(match[2]).toString(16).padStart(2, '0');
        return `#${r}${g}${b}`.toUpperCase();
      }
      return '#000000';
    });
    return `::${fontFamily}, ${fontSize}, ${fontWeight}, ${color}`;
  }
}

module.exports = BOSDesktopRevampCartPage;
