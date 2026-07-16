// pagesObject/ListingTupleValidationPage.js
const { expect } = require('@playwright/test');
const { CommonActions } = require('../../utils/CommonActions.js');

class ListingTupleValidation {
  constructor(page) {
    this.page = page;
    this.common = new CommonActions(page);

    this.my99BrokerBanner = page.locator("//*[@data-label='MY99_BROKER_BANNER']");
    this.mainDiv = page.locator("//*[@class='pageComponent component__listingTupple ']").first();
    this.firstListingTitle = this.mainDiv.locator("//*[@class='component__cGrey']");
    this.firstListingPrice = this.mainDiv.locator('(//*[@class="component__listingInfo component__pricingPadding"]/div)[1]');
    this.firstListingArea = this.mainDiv.locator("(//*[@class='component__listingInfo component__pricingPadding']/div)[2]");
    this.firstListingStatus = this.mainDiv.locator("(//*[@class='component__boostChild component__wd_51']/div)[1]");
    this.firstListingPostedOn = this.mainDiv.locator("(//*[@class='component__boostChild component__wd_51']/div)[2]");
    this.firstListingExpiryOn = this.mainDiv.locator("//*[@class='component__sub_wrap']").filter({ hasText: "Expiry On:" });
    this.propertyScore = this.mainDiv.locator("//*[@class='index__infoDiv']");
    this.SummaryDetailView = this.mainDiv.locator("//*[@class='component__boostChild component__wd_55 component__mtop_15']");
    this.listingPrice = this.mainDiv.locator("//*[@class='component__sub_wrap']").filter({ hasText: "Listing Price" });
    this.deleteActionIcon = this.mainDiv.locator("(//a[@data-label='DELETE_LISTING_LAYER'])[1]");
    this.deleteReasonLayerHeading = this.mainDiv.locator("(//h1[contains(text(),'Delete')])[1]");
    this.deleteReasonSubHeading = this.mainDiv.locator("(//p[@class='component__subHeading'])[1]");
    this.deleteReasonOne = this.mainDiv.locator("(//label[normalize-space()='Buyer found from 99acres'])[1]");
    this.deleteReasonTwo = this.mainDiv.locator("(//label[normalize-space()='Buyer found from other website'])[1]");
    this.deleteReasonThree = this.mainDiv.locator("(//label[normalize-space()='Buyer found from walk in'])[1]");
    this.deleteReasonFour = this.mainDiv.locator("(//label[normalize-space()='Buyer found from existing network'])[1]");
    this.deleteReasonFive = this.mainDiv.locator("(//label[normalize-space()='Other reason for deleting listing'])[1]");
    this.deleteActionCta = this.mainDiv.locator("(//span[@data-label='SUBMIT'])[1]");
    this.deleteCancelCta= this.mainDiv.locator("(//span[@data-label='CANCEL'(//a[@data-label='DELETE_LISTI])[1]");
    this.deleteActionThankyouLayer = this.mainDiv.locator("(//div[@class='component__overFlowClass'])[1]");
    this.deleteSucessMsz = this.mainDiv.locator("(//h5[normalize-space()='Listing has been deleted'])[1]");
    this.deleteListingId = this.mainDiv.locator("(//p[@class='component__txt_aling_center component__lh_24 component__fs_14 component__c999 component__mg_25'])[1]");
    this.deleteContinueCta= this.mainDiv.locator("(//span[@class='component__bluebutton'])[1]");
    this.deleteActionThankyouLayer = this.mainDiv.locator("(//div[@class='component__overFlowClass'])[1]");


  
  
  
  
  }

  async verifyFirstListing() {
    await this.common.expectVisible(this.my99BrokerBanner, 'My99 Broker Banner');
    const visible = await this.my99BrokerBanner.isVisible();
    console.log('My99BrokerBanner:', visible);

    await this.common.expectVisible(this.firstListingTitle, 'Listing Title');
    await this.common.expectVisible(this.firstListingPrice, 'Listing Price');
    await this.common.expectVisible(this.firstListingArea, 'Listing Area');
    await this.common.expectVisible(this.firstListingStatus, 'Listing Status');
    await this.common.expectVisible(this.firstListingPostedOn, 'Posted On');
    await this.common.expectVisible(this.firstListingExpiryOn, 'Expiry On');
    await this.common.expectVisible(this.propertyScore, 'Property Score');
    await this.common.expectVisible(this.SummaryDetailView, 'Summary Detail View');
    await this.common.expectVisible(this.listingPrice, 'Listing Price Section');

    const title = await this.common.getText(this.firstListingTitle, 'Title');
    const price = await this.common.getText(this.firstListingPrice, 'Price');
    const area = await this.common.getText(this.firstListingArea, 'Area');
    const status = await this.common.getText(this.firstListingStatus, 'Status');
    const postedOn = await this.common.getText(this.firstListingPostedOn, 'Posted On');
    const expiryOn = await this.common.getText(this.firstListingExpiryOn, 'Expiry On');
    const propertyScore = await this.common.getText(this.propertyScore, 'Property Score');
    const summaryDetailView = await this.common.getText(this.SummaryDetailView, 'Summary Detail View');
    const listingPrice = await this.common.getText(this.listingPrice, 'Listing Price');

    console.log({
      title,
      price,
      area,
      status,
      postedOn,
      expiryOn,
      propertyScore,
      summaryDetailView,
      listingPrice
    });
  }
}

module.exports = ListingTupleValidation;