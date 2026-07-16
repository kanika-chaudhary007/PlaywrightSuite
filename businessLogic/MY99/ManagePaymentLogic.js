const { test, expect } = require("@playwright/test");
const { ManagePaymentPage } = require("../pagesObject/ManagePaymentPage");
const { ModifyProfileLogic } = require("./ModifyProfileLogic");
const ModifyProfilePage = require("../pagesObject/ModifyProfilePage");

class ManagePaymentLogic{
    constructor(page){
        this.page=page;
        this.managePaymentPage=new ManagePaymentPage(page);
        this.modifyProfileLogic=new ModifyProfileLogic(page);
        this.modifyProfilePage=new ModifyProfilePage(page);
    }

    async ensureActivePage() {
        if (!this.page || (this.page.isClosed && this.page.isClosed())) {
            const pageWithLogin = require('../../utils/setupHelper');
            this.page = await pageWithLogin();
            this.modifyProfilePage = new ModifyProfilePage(this.page);
            this.managePaymentPage = new ManagePaymentPage(this.page);
        }
    }

    async managePaymentIcon()
    {
        await this.ensureActivePage();
        try {
            await this.modifyProfilePage.navigateToMy99();
            // Use a timeout for networkidle to prevent indefinite waiting
            await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {
                console.log('Network idle timeout, continuing anyway...');
            });
            await this.managePaymentPage.clickManagePaymentIcon();
        } catch (e) {
            console.log('Error in managePaymentIcon: ' + e.message);
            //await this.ensureActivePage();
            //await this.modifyProfilePage.navigateToMy99();
            await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {
                console.log('Network idle timeout on retry, continuing anyway...');
            });
            //await this.managePaymentPage.clickManagePaymentIcon();
        }
        await this.managePaymentPage.clickOnMakePaymentButton();
    }
}
module.exports = { ManagePaymentLogic };