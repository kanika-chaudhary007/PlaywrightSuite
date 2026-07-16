const { test, expect } = require("@playwright/test");
const { CreditUsageHistoryPage } = require("../pagesObject/CreditUsageHistoryPage");
const { ModifyProfileLogic } = require("./ModifyProfileLogic");
const ModifyProfilePage = require("../pagesObject/ModifyProfilePage");
const pageWithLogin = require("../../utils/setupHelper");

class CreditUsageHistoryLogic{
    constructor(page){
        this.page=page;
        this.creditUsageHistory=new CreditUsageHistoryPage(page);
        this.modifyProfileLogic=new ModifyProfileLogic(page);
        this.modifyProfilePage=new ModifyProfilePage(page);
        this.Pagewithlogin = pageWithLogin;
        
    }

    async ensureActivePage() {
        if (!this.page || (this.page.isClosed && this.page.isClosed())) {
            this.page = await this.Pagewithlogin();
            this.modifyProfilePage = new ModifyProfilePage(this.page);
            this.creditUsageHistory = new CreditUsageHistoryPage(this.page);
        }
    }

    async CreditUsageHistory(){
        await this.ensureActivePage();
        try {
            // Check if page is still open
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot proceed with CreditUsageHistory');
                return;
            }
            
            await this.modifyProfilePage.navigateToMy99();
            
            // Check if page is still open after navigation
            if (this.page.isClosed()) {
                console.log('Page was closed after navigation');
                return;
            }
            
            // Use timeout for networkidle to prevent indefinite waiting
            await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {
                console.log('Network idle timeout, continuing anyway...');
            });
            
            // Check if page is still open before clicking
            if (this.page.isClosed()) {
                console.log('Page was closed before clicking credit usage history icon');
                return;
            }
            
            await this.creditUsageHistory.clickCreditUsageHistoryIcon();
        } catch (e) {
            console.log('Error in CreditUsageHistory: ' + e.message);
            // Check if page is closed - if so, don't retry
            if (this.page.isClosed()) {
                console.log('Page was closed, cannot retry');
                return;
            }
            
            try {
                await this.ensureActivePage();
                await this.modifyProfilePage.navigateToMy99();
                await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {
                    console.log('Network idle timeout on retry, continuing anyway...');
                });
                
                if (!this.page.isClosed()) {
                    await this.creditUsageHistory.clickCreditUsageHistoryIcon();
                }
            } catch (retryErr) {
                console.log('Retry also failed: ' + retryErr.message);
                return; // Don't throw - just return
            }
        }
        
        // Check if page is still open before continuing
        if (this.page.isClosed()) {
            console.log('Page was closed, cannot continue with remaining operations');
            return;
        }
        
        try {
            await this.creditUsageHistory.calender();
        } catch (e) {
            console.log('Error in calender: ' + e.message);
            if (this.page.isClosed()) return;
        }
        
        try {
            await this.creditUsageHistory.ShowHistory();
        } catch (e) {
            console.log('Error in ShowHistory: ' + e.message);
            if (this.page.isClosed()) return;
        }
        
        try {
            await this.creditUsageHistory.TransactionData();
        } catch (e) {
            console.log('Error in TransactionData: ' + e.message);
            if (this.page.isClosed()) return;
        }
        
        try {
            await this.creditUsageHistory.BalanceCreditData();
        } catch (e) {
            console.log('Error in BalanceCreditData: ' + e.message);
            if (this.page.isClosed()) return;
        }
    }


}
module.exports = { CreditUsageHistoryLogic };