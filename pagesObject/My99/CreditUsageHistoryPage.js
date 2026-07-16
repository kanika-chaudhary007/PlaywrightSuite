const { test, expect } = require("@playwright/test");
const { config } = require('../../utils/config.js');
const { WaitUtils } = require('../../utils/waitUtils.js');

class CreditUsageHistoryPage{
    constructor(page){
        this.page=page;
        this.waitUtils = new WaitUtils(page);
        this.creditUsageHistoryIcon=page.locator("//*[@data-label='CREDIT_USAGE_HISTORY']");
        this.startDate=page.locator('input[name="from"]');
        this.showHistory=page.getByText("Show History");
        this.transactionDetail=page.locator("//*[@class='modifyProfile__cms_summary']");
        this.balanceCredit=page.locator("//*[@class='modifyProfile__cms_credits']");
    }

async clickCreditUsageHistoryIcon(){
    try {
        await this.creditUsageHistoryIcon.click();
    } catch (e) {
        try { await this.page.keyboard.press('Escape'); } catch (_) {}
        await this.creditUsageHistoryIcon.click({ force: true });
    }
}

async calender()
{
    try {
        // Calculate date 7 days ago
        const today = new Date();
        const pastDate = new Date(today);
        pastDate.setDate(today.getDate() - 7);

        // Format date as YYYY-MM-DD
        const year = pastDate.getFullYear();
        const month = String(pastDate.getMonth() + 1).padStart(2, '0');
        const day = String(pastDate.getDate()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;

        // Wait for the date input to be visible before filling (from config)
        await this.startDate.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
        await this.startDate.fill(formattedDate);
    } catch (e) {
        console.log('Error in calender: ' + e.message);
        throw e;
    }
}

async ShowHistory()
{
    try {
        // Wait for the button to be visible before clicking (from config)
        await this.showHistory.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
        await this.showHistory.click();
        // Wait for history to load (from config)
        await this.waitUtils.waitForPageStable();
    } catch (e) {
        console.log('Error in ShowHistory: ' + e.message);
        try { 
            await this.page.keyboard.press('Escape'); 
        } catch (_) {}
        try {
            await this.showHistory.click({ force: true });
        } catch (forceErr) {
            console.log('Force click also failed: ' + forceErr.message);
            throw e;
        }
    }
}

async TransactionData()
{
    try {
        // Wait for transaction detail to be visible
        await this.transactionDetail.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
        const textContent = await this.transactionDetail.innerText();
        console.log('Extracted Text from Form:\n');
        console.log(textContent);
    } catch (e) {
        console.log('Error getting TransactionData: ' + e.message);
        // Don't throw - just log the error
    }
}

async BalanceCreditData()
{
    try {
        // Wait for balance credit to be visible
        await this.balanceCredit.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
        const textContent = await this.balanceCredit.innerText();
        console.log('Extracted Text from Form:\n');
        console.log(textContent);
    } catch (e) {
        console.log('Error getting BalanceCreditData: ' + e.message);
        // Don't throw - just log the error
    }
}


}
module.exports = { CreditUsageHistoryPage };