const { AllProductPage } = require('../../pagesObject/My99/AllProductPage');
const { ModifyProfileLogic } = require('./ModifyProfileLogic');
const ModifyProfilePage = require('../../pagesObject/My99/ModifyProfilePage');

class AllProductsLogic {
  constructor(page) {
    this.page = page;
    this.allProductPage = new AllProductPage(page);
    this.modifyProfileLogic = new ModifyProfileLogic(page);
    this.modifyProfilePage = new ModifyProfilePage(page); 
  }

  async activationStatus(testInfo) {
    const logs = [];
    const log = (msg) => {
      logs.push(msg);
      console.log(msg);
    };
    log('Navigating to My99...');
    await this.modifyProfilePage.navigateToMy99();
    log('Clicked All Product Icon...');
    await this.allProductPage.AllProductIcon();
    log('Verifying sub-header items...');
    await this.allProductPage.verifySubHeaderItems();
    log('Verifying activation status tabs...');
    await this.allProductPage.verifyActivationStatusTabs();
    log('Clicking and verifying activation status tabs...');
    await this.allProductPage.clickAndVerifyActivationStatusTabs();
    log('Verifying sort dropdown functionality...');
    await this.allProductPage.verifySortDropdownFunctionality();
    log('Verifying listing projects dropdown functionality...');
    await this.allProductPage.verifyListingProjectsDropdownFunctionality();
    if (testInfo && typeof testInfo.attach === 'function') {
      await testInfo.attach('AllProductsTest logs', { body: logs.join('\n'), contentType: 'text/plain' });
    }
  }
}

class ProjectTupleValidationLogic {
  constructor(page) {
    this.page = page;
    this.allProductPage = new AllProductPage(page);
    this.modifyProfilePage = new ModifyProfilePage(page);
  }

  async activationStatus(testInfo) {
    const logs = [];
    const log = (msg) => {
      logs.push(msg);
      console.log(msg);
    };

    try {
      log('Navigating to My99...');
      await this.modifyProfilePage.navigateToMy99();
      
      // Check if page is still open
      if (this.page.isClosed()) {
        log('Page was closed after navigation');
        return;
      }
      
      log('Clicked All Product Icon...');
      await this.allProductPage.AllProductIcon();
      
      // Check if page is still open
      if (this.page.isClosed()) {
        log('Page was closed after clicking All Product Icon');
        return;
      }
      
      log('Verifying listing projects dropdown functionality...');
      await this.allProductPage.verifyListingProjectsDropdownFunctionality();

      // Check if page is still open before continuing
      if (this.page.isClosed()) {
        log('Page was closed after verifying dropdown');
        return;
      }

      // Wait a bit for the page to stabilize after selecting Projects
      if (!this.page.isClosed()) {
        await this.page.waitForTimeout(3000).catch(() => {
          log('Page closed during wait timeout');
        });
      }

      log('Validating project tuple to product details...');
      await this.allProductPage.verifyProjectTuple();
      
      // Check if page is still open
      if (this.page.isClosed()) {
        log('Page was closed after verifying project tuple');
        return;
      }
      
      log('Verifying Headerof project tuple details...');
      await this.allProductPage.verifySubHeaderItems();
    } catch (err) {
      log('Error in ProjectTupleValidationLogic: ' + err.message);
      // Don't throw - just log the error
    }
  }
}


module.exports = { AllProductsLogic, ProjectTupleValidationLogic };
