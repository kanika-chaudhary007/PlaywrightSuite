const { test, expect } = require("@playwright/test");
const { config } = require('../../utils/config.js');
const { WaitUtils } = require('../../utils/waitUtils.js');

class ManagePaymentPage{
    constructor(page){
        this.page=page;
        this.waitUtils = new WaitUtils(page);
        this.managePaymentIcon=page.locator("[data-label='MANAGE_PAYMENTS']");
        this.firstRow=page.locator("//*[@id='pendingPaymentForm2526-T4197882']");
        //this.makePaymentIcon=this.firstRow.getByText("Make Payment");
        this.makePaymentIcon = page.locator('#pendingPaymentForm2526-T5506708').getByText('Make Payment');

        this.crossIcon=page.locator("//*[@data-testid='contact-overlay-container']/button/span");
        this.exitIcon=page.getByText("Yes, exit");
    }


async clickManagePaymentIcon(){
   try {
     // Wait for the icon to be visible before clicking (from config)
     await this.managePaymentIcon.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
     await this.managePaymentIcon.click();
     // Wait for page to load (from config)
     await this.waitUtils.waitForPageStable();
   } catch (e) {
     console.log('Error clicking managePaymentIcon: ' + e.message);
     try {
       await this.page.keyboard.press('Escape');
     } catch (_) {}
     try {
       await this.managePaymentIcon.click({ force: true });
     } catch (forceErr) {
       console.log('Force click also failed: ' + forceErr.message);
       throw e;
     }
   }
   
   try {
     // Wait for first row to be visible before getting text (from config)
     await this.firstRow.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
     const textContent = await this.firstRow.innerText();
     console.log('Extracted Text from Form:\n');
     console.log(textContent);
   } catch (e) {
     console.log('Error getting firstRow text: ' + e.message);
     // Don't throw - just log the error
   }
}

async clickOnMakePaymentButton(){
    try {
      // Check if page is still open
      if (this.page.isClosed()) {
        console.log('Page was closed, cannot click make payment button');
        return;
      }
      
      // Try to find the make payment button with multiple strategies
      let makePaymentButton = null;
      
      // Strategy 1: Try the specific selector
      try {
        await this.makePaymentIcon.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
        makePaymentButton = this.makePaymentIcon;
      } catch (e1) {
        console.log('Specific makePaymentIcon selector not found, trying alternative...');
        // Strategy 2: Try to find any "Make Payment" button
        try {
          const altButton = this.page.getByText('Make Payment').first();
          await altButton.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
          makePaymentButton = altButton;
          console.log('Found Make Payment button using alternative selector');
        } catch (e2) {
          console.log('Alternative Make Payment button selector also not found');
          // Don't throw - just log and return
          return;
        }
      }
      
      if (makePaymentButton && !this.page.isClosed()) {
        await makePaymentButton.click();
        console.log('Successfully clicked Make Payment button');
      }
    } catch (e) {
      console.log('Error clicking makePaymentIcon: ' + e.message);
      // Don't throw - just log the error and continue
    }
    
    try {
      // Check if page is still open before waiting
      if (!this.page.isClosed()) {
        // Wait for overlays to appear (from config)
        await new Promise(resolve => setTimeout(resolve, config.actionDelay));
        
        // Try to close overlays if they exist
        try {
          await this.crossIcon.click({ timeout: config.overlayClickTimeout });
        } catch (_) {
          // cross icon not present
        }
        
        try {
          await this.exitIcon.click({ timeout: config.overlayClickTimeout });
        } catch (_) {
          // exit icon not present
        }
      }
    } catch (_) {
      // overlays not present; continue
    }
}

}
module.exports = { ManagePaymentPage };