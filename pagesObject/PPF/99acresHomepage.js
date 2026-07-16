const { CommonActions } = require('../../utils/CommonActions.js');
const { config } = require('../../utils/config.js');
const { WaitUtils } = require('../../utils/waitUtils.js');

class NinetyNineAcresHomepage {
  constructor(page) {
    this.page = page;
    this.actions = new CommonActions(page);
    this.waitUtils = new WaitUtils(page);

    // Element locator
    this.postPropertyCTA = page.locator('div.style__postContainerTab:visible');
  }

  /**
   * Check if the element is displayed
   * Retries every 500ms for a maximum of 5000ms
   * @returns {Promise<boolean>} True if element is visible, false otherwise
   */
  async isDisplayedPostPropertyCTA() {
    return await this.actions.isVisibleWithRetry(this.postPropertyCTA, 'Post Property CTA');
  }

  /**
   * Click on the element
   */
  async clickPostPropertyCTA() {
    await this.actions.clickElement(this.postPropertyCTA);
  }
}

module.exports = NinetyNineAcresHomepage;

