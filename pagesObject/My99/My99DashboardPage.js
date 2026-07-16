const { expect } = require("@playwright/test");
const { CommonActions } = require('../../utils/CommonActions.js');
const { config } = require('../../utils/config.js');

class My99DashboardPage {
  constructor(page) {
    this.page = page;
    this.actions = new CommonActions(page);

    this.my99Dropdown = page.locator("//*[@class='dashboard__selectWrapper']/select");
    this.listingIcon = page.locator("(//*[@class='dashboard__block false']//a)[1]");
    this.allResponses = page.locator("//*[@class='component__sortingOption']/li").first();
    this.allResponsesOptions = page.locator('//*[@class="component__head"]');
    this.dropdownIcon = this.allResponsesOptions.locator("//div[@data-label='EXPAND_MY99_RES_TUPPLE']");
    this.allRespondents = page.locator('//*[@class="component__sortingOption"]/li').last();
    this.allRespondentsOptions = page.locator('//*[@class="component__head"]');
    this.alert = page.getByText("Okay, got it");
  }

  async selectNinetyDays() {
    await this.actions.selectDropdownByValue(this.my99Dropdown, '90');
  }

  async goToListings() {
    await this.actions.waitAndClick(this.listingIcon);
  }

  async handleAlert() {
    try {
      // Wait for alert with timeout from config, and make it optional
      await this.alert.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
      await this.actions.waitAndClick(this.alert);
      console.log('Alert "Okay, got it" was clicked');
    } catch (e) {
      console.log('Alert "Okay, got it" not found or not visible, continuing...');
      // Don't throw - alert might not always appear
    }
  }

  async goToAllResponses() {
    await this.actions.waitAndClick(this.allResponses);
  }

  async openResponsesFirstUserDropdownAndVerify() {
    const userDetails = await this.actions.clickAndGetText(this.allResponsesOptions, this.dropdownIcon);
    expect(userDetails).not.toBeNull();
    expect(userDetails.length).toBeGreaterThan(0);
    console.log("Response user details:", userDetails);
    return userDetails;
  }

  async goToAllRespondents() {
    await this.actions.waitAndClick(this.allRespondents);
  }

  async openRespondentsFirstUserDropdownAndVerify() {
    const userDetails = await this.actions.clickAndGetText(this.allRespondentsOptions, this.dropdownIcon);
    expect(userDetails).not.toBeNull();
    expect(userDetails.length).toBeGreaterThan(0);
    console.log("Respondent user details:", userDetails);
    return userDetails;
  }
}

module.exports = { My99DashboardPage };