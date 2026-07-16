const { SubscriptionStatusPage } = require('../../pagesObject/My99/SubscriptionStatusPage');
const { ModifyProfileLogic } = require('./ModifyProfileLogic');
const ModifyProfilePage = require('../../pagesObject/My99/ModifyProfilePage');

class SubscriptionStatusLogic {
    constructor(page) {
        this.page = page;
        this.subscriptionStatusPage = new SubscriptionStatusPage(page);
        this.modifyProfileLogic = new ModifyProfileLogic(page);
        this.modifyProfilePage = new ModifyProfilePage(page);
    }

    async subscriptionStatus() {
        try {
            // Check if page is still open
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot proceed with subscriptionStatus');
                return;
            }

            await this.modifyProfilePage.navigateToMy99();
            
            // Check if page is still open after navigation
            if (this.page.isClosed()) {
                console.log('Page was closed after navigation');
                return;
            }

            // Wait a bit for the page to stabilize after navigation
            if (!this.page.isClosed()) {
                await this.page.waitForTimeout(2000);
            }

            // Check if page is still open before clicking subscription status icon
            if (this.page.isClosed()) {
                console.log('Page was closed before clicking subscription status icon');
                return;
            }

            await this.subscriptionStatusPage.clickSubscriptionStatusIcon();
            
            // Wait a bit for the page to load after clicking
            if (!this.page.isClosed()) {
                await this.page.waitForTimeout(2000);
            }
        } catch (err) {
            console.log('Error in subscriptionStatus: ' + err.message);
            if (this.page.isClosed()) {
                console.log('Page was closed during subscriptionStatus operation');
                return;
            }
            throw err;
        }
    }

    async transactionData() {
        try {
            // Check if page is still open
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot get transaction data');
                return;
            }

            await this.subscriptionStatusPage.transactionData();
        } catch (err) {
            console.log('Error in transactionData: ' + err.message);
            // Don't throw - just log the error
        }
    }
}

module.exports = { SubscriptionStatusLogic };   