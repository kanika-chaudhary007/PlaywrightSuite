const { expect } = require('@playwright/test');
const { CommonActions } = require('../../utils/CommonActions.js');
const { config } = require('../../utils/config.js');
const { WaitUtils } = require('../../utils/waitUtils.js');

class SubscriptionStatusPage {
    constructor(page) {
        this.page = page;
        this.actions = new CommonActions(page);
        this.waitUtils = new WaitUtils(page);
        this.subscriptionStatusIcon = page.locator("//*[@data-label='SUBSCRIPTION_STATUS']");
        this.subscriptionRow = page.locator("//*[@class='subscriptionStatus__tbody']/tr[1]");
    }

    async clickSubscriptionStatusIcon() {
        try {
            // Check if page is still open
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot click subscription status icon');
                return;
            }

            // Wait for the icon to be visible before clicking (from config)
            await this.subscriptionStatusIcon.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
            await this.subscriptionStatusIcon.click();
            
            // Wait for page to load (from config)
            await this.waitUtils.waitForPageStable();
            console.log('Successfully clicked Subscription Status icon');
        } catch (e) {
            console.log('Error clicking subscriptionStatusIcon: ' + e.message);
            try {
                await this.page.keyboard.press('Escape');
            } catch (_) {}
            try {
                await this.subscriptionStatusIcon.click({ force: true });
                console.log('Successfully clicked Subscription Status icon using force');
            } catch (forceErr) {
                console.log('Force click also failed: ' + forceErr.message);
                throw e;
            }
        }
    }

    async transactionData() {
        try {
            // Check if page is still open
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot get transaction data');
                return;
            }

            // Wait for the subscription row to be visible (from config)
            await this.subscriptionRow.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
            const textContent = await this.subscriptionRow.innerText();
            console.log('Extracted Text from Form:\n');
            console.log(textContent);
        } catch (e) {
            console.log('Error getting transactionData: ' + e.message);
            // Don't throw - just log the error
        }
    }
}

module.exports = { SubscriptionStatusPage };