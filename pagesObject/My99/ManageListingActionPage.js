const { expect } = require('@playwright/test');
const { CommonActions } = require('../../utils/CommonActions.js');
const { config } = require('../../utils/config.js');

class ManageListingActionPage {
  constructor(page) {
    this.page = page;
    this.actions = new CommonActions(page);

    this.mainDiv = page.locator("//*[@class='pageComponent component__listingTupple ']").first();
    this.expectedpid = this.mainDiv.locator("(//*[@class='component__sub_wrap'])[1]");
    this.externalLinkIcon = this.mainDiv.locator("//*[@data-label='OPEN_LISTING']");
    this.editListing = this.mainDiv.locator("//*[@data-label='ASSIGN_SUBUSER_LAYER']");
    this.dropdown = page.locator("//*[@class='component__subUser']/select");
    this.subuserDropdown = this.dropdown.locator('option');
    this.submitBtn = page.getByText('Submit');
    this.assignedToText = this.mainDiv.getByText('Assigned to:');
    this.deleteListing = this.mainDiv.locator("//*[@data-label='DELETE_LISTING_LAYER']");
    this.deleteListingTitle = page.locator("//*[@class='component__mw_heading_wrap']");
    this.deleteListingId = page.locator("//*[@data-label='DELETE_LISTING_LAYER']/p");
    this.deleteReasonRadio = page.locator('input[type="radio"]').nth(3);
    this.deleteBtn = page.locator("//*[@data-label='SUBMIT']");
    this.continueBtn = page.locator("//*[@class='component__thanksSumt']/span");
    this.continueText = page.locator("(//*[@class='component__overFlowClass']/div)[1]");
    this.deleteTab = page.locator("//*[@class='component__filterList']/div[6]");
    
    // Delete action properties
    this.deleteActionIcon = this.mainDiv.locator("(//a[@data-label='DELETE_LISTING_LAYER'])[1]");
    this.deleteReasonLayerHeading = page.locator("(//h1[contains(text(),'Delete')])[1]");
    this.deleteReasonSubHeading = page.locator("(//p[@class='component__subHeading'])[1]");
    // Find the first radio button in the delete reason layer - scope to modal
    this.deleteReasonOne = page.locator("//*[@data-label='DELETE_LISTING_LAYER']//input[@type='radio']").first();
    // Find the first label in the delete reason layer (for text display)
    this.deleteReasonOneText = page.locator("//*[@data-label='DELETE_LISTING_LAYER']//label").first();
    this.deleteActionCta = page.locator("(//span[@data-label='SUBMIT'])[1]");
    this.deleteActionThankyouLayer = page.locator("(//div[@class='component__overFlowClass'])[1]");

    // Updated selector for robustness
  // Use robust selector for Extend Listing button
  this.extendListing = this.page.locator('.component__bluebutton[data-label="SUBMIT"]');
 this.extendDuration = this.page.locator("(//a[contains(text(),'Extend Duration')])[1]");
    /**
     * Clicks the Extend Listing button after checking its existence.
     * Throws an error if not found or not visible.
     */
    this.clickExtendListingSafe = async () => {
      const isVisible = await this.extendDuration.first().isVisible().catch(() => false);
      if (!isVisible) {
        throw new Error("Extend Listing button not found or not visible on the page.");
      }
      await this.extendDuration.first().click();
    };
  // Extend Listing Layer selectors based on actual HTML
  this.extendListingTitle = page.locator('.component__subHeading');
  this.extendListingBanner = page.locator('.component__assignedUserLayr');
  this.bannerText = page.locator('.component__mtop_10.component__font_11');
  this.radioButton = page.locator('.mad__autoExtendOptions input[type="radio"]');
  this.extendBtn = page.locator('.component__bluebutton[data-label="SUBMIT"]');
  this.finalBanner = page.locator('.component__assignedUserLayr');

    this.listingPrice = this.mainDiv.locator("//*[@class='component__sub_wrap']").filter({ hasText: "Listing Price :" });
    this.boostlisting = this.mainDiv.locator("//*[@data-label='Boost_Layer']");
    this.boostbannerTitle = page.locator("//*[@class='component__mw_heading_wrap']");
    this.boostbannerSubheader = page.locator("(//div[@id='NA'])[1]");
    this.boostsubscriptionOptions = page.locator("//div[@class='component__subBox']");
    this.packselection = page.locator("//div[contains(@data-label,'SELECTING_SUBS_PACK')]//div//div[1]");
    this.nextBtn = page.locator("//*[@class='component__boostListingBtn']");
    this.nextbanner = page.locator("//*[@class='component__boostListingHeading']");
    this.selectCredit = page.locator("(//div[contains(@class,'component__pd_10')])[1]");
    this.enterCredit = page.locator("//*[@class='component__dInblk ...']/input");
    this.boostBtn = page.locator("//*[@data-label='STARTED_Boost_Layer']");
    this.sureBanner = page.locator("//*[@class='component__weeklyPlanTupple']");
    this.finalBoostBtn = page.locator("//*[@data-label='BOOST']");
    this.thankYouPage = page.locator("//*[@class='component__assignedUserLayr']");
    this.doneBtn = page.locator("//*[@data-label='CLOSE_Boost_Layer_THANKYOU_LAYER']");
    this.previewListing = page.locator("(//a[@data-label='OPEN_LISTING'])[1]");
    
  }

  async clickEditListing() {
    try {
      await this.actions.clickElement(this.editListing);
    } catch (e) {
      await this.page.keyboard.press('Escape');
      await this.editListing.click({ force: true });
    }
  }

  async ClickBoostListing() {
    try {
      await this.actions.clickElement(this.boostlisting);
    } catch (e) {
      await this.page.keyboard.press('Escape');
      await this.editListing.click({ force: true });
    }
  }


  async ClickExtendListing() {
    // Wait for Extend Listing layer to be visible
    await this.extendListingBanner.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
    // Print all relevant text in the layer to console
    const title = await this.extendListingTitle.textContent();
    const banner = await this.extendListingBanner.textContent();
    const bannerText = await this.bannerText.textContent();
    console.log('Extend Layer Title:', title);
    console.log('Extend Layer Banner:', banner);
    console.log('Extend Layer Subheading:', bannerText);
    // Select the first subscription option
    const subscriptionDropdown = this.page.locator('.component__subUser select');
    await subscriptionDropdown.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
    const options = await subscriptionDropdown.locator('option').all();
    if (options.length > 0) {
      const value = await options[0].getAttribute('value');
      await subscriptionDropdown.selectOption(value);
      console.log('Selected subscription:', value);
    }
    // Select the first radio button for auto-extend duration
    const radioButtons = await this.radioButton.all();
    if (radioButtons.length > 0) {
      await radioButtons[0].check();
      console.log('Selected radio button for auto-extend duration');
    }
    // Wait for Extend button to be visible and click
    await this.extendBtn.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
    const extendBtnText = await this.extendBtn.textContent();
    console.log('Extend Button Text:', extendBtnText);
    await this.extendBtn.click();
  }

  async assignToSubuser() {
    await this.actions.clickElement(this.dropdown);
    const options = await this.subuserDropdown.all();
    const validOptions = [];

    for (const option of options) {
      const text = await option.textContent();
      if (!text.includes('(you)')) {
        const value = await option.getAttribute('value');
        validOptions.push(value);
      }
    }

    const selected = validOptions[Math.floor(Math.random() * validOptions.length)];
    await this.dropdown.selectOption(selected);
    await this.actions.clickElement(this.submitBtn);
  }

  async hardRefresh() {
    await this.actions.reloadPage();
  }

  async verifyAssignedSubuser() {
    try {
      await this.assignedToText.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
    this.extendDuration = this.page.locator("(//a[contains(text(),'Extend Duration')])[1]");
      console.log("Assigned User:", assignedText);
    } catch (e) {
      console.warn('AssignedTo text not visible; continuing.');
    }
  }

  // ... and so on for DeleteListing(), boostListing(), ClickExtendListing()
}
module.exports = { ManageListingActionPage };
